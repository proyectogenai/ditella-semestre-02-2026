// Conexión con la planilla (Apps Script). La pantalla del docente manda el estado
// del juego y lee respuestas; cada celular lee el estado y manda lo suyo.
window.LD = window.LD || {};

(function () {
  var override = /[?&]api=([^&]+)/.exec(location.search);
  var API = override ? decodeURIComponent(override[1]) : (window.LD_SCRIPT_URL || "");
  LD.API = API;
  LD.apiParam = override ? "&api=" + encodeURIComponent(API) : "";
  var offset = 0;
  var TS = { ".sv": "timestamp" };

  function now() { return Date.now() + offset; }
  function qs(o) {
    return Object.keys(o).filter(function (k) { return o[k] != null; })
      .map(function (k) { return encodeURIComponent(k) + "=" + encodeURIComponent(o[k]); }).join("&");
  }
  function call(params, body) {
    if (!API) return Promise.reject(new Error("sin-url"));
    var t0 = Date.now();
    var opt = body
      ? { method: "POST", body: JSON.stringify(body), headers: { "Content-Type": "text/plain;charset=utf-8" } }
      : { method: "GET" };
    return fetch(API + "?" + qs(params), opt).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function (j) {
      if (j && j.t) { var t1 = Date.now(); offset = j.t + (t1 - t0) / 2 - t1; }
      return j;
    });
  }
  function retry(fn, n) {
    return fn().catch(function (e) {
      if (n <= 0) throw e;
      return new Promise(function (r) { setTimeout(r, 400 + Math.random() * 900); }).then(function () { return retry(fn, n - 1); });
    });
  }
  function load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function randomId(n) {
    var abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", s = "";
    var arr = new Uint32Array(n);
    (window.crypto || window.msCrypto).getRandomValues(arr);
    for (var i = 0; i < n; i++) s += abc[arr[i] % abc.length];
    return s;
  }
  function resolve(v) {
    if (v && typeof v === "object") {
      if (v[".sv"] === "timestamp") return now();
      var o = {};
      Object.keys(v).forEach(function (k) { o[k] = resolve(v[k]); });
      return o;
    }
    return v;
  }

  // árbol de datos con suscripciones por ruta
  function makeStore() {
    var tree = {}, subs = [], timer = null;
    function parts(path) { return path.split("/").filter(Boolean); }
    function get(path) {
      var node = tree, ps = parts(path);
      for (var i = 0; i < ps.length; i++) { if (node == null || typeof node !== "object") return null; node = node[ps[i]]; }
      return node === undefined ? null : node;
    }
    function put(path, v) {
      var ps = parts(path), node = tree;
      for (var i = 0; i < ps.length - 1; i++) {
        if (node[ps[i]] == null || typeof node[ps[i]] !== "object") node[ps[i]] = {};
        node = node[ps[i]];
      }
      if (v == null) delete node[ps[ps.length - 1]]; else node[ps[ps.length - 1]] = v;
    }
    function notify() {
      subs.forEach(function (s) {
        var v = get(s.path), j = JSON.stringify(v);
        if (j !== s.last) { s.last = j; s.cb(v == null ? null : JSON.parse(j)); }
      });
    }
    function on(path, cb) {
      var s = { path: path, cb: cb, last: undefined };
      subs.push(s);
      clearTimeout(timer); timer = setTimeout(notify, 0);
      return function () { subs = subs.filter(function (x) { return x !== s; }); };
    }
    return { get: get, put: put, notify: notify, on: on };
  }

  function connTracker() {
    var state = null, cbs = [];
    return {
      set: function (v) { if (v !== state) { state = v; cbs.forEach(function (cb) { cb(v); }); } },
      on: function (cb) { cbs.push(cb); if (state != null) cb(state); }
    };
  }

  // ---------------- pantalla del docente ----------------
  LD.hostApi = function (sala) {
    var base = "rooms/" + sala;
    var store = makeStore();
    var conn = connTracker();
    var KEY = "ld-host-" + sala;
    var secret = load("ld-secret-" + sala) || randomId(32);
    var saved = load(KEY);
    if (saved) { store.put(base + "/state", saved.state); store.put(base + "/rounds", saved.rounds); store.put(base + "/scores", saved.scores); }
    var fails = 0, pushTimer = null, pushing = false, dirty = false, polling = false, stopped = false;

    function persist() {
      save(KEY, { state: store.get(base + "/state"), rounds: store.get(base + "/rounds"), scores: store.get(base + "/scores") });
    }
    function schedulePush() { dirty = true; clearTimeout(pushTimer); pushTimer = setTimeout(push, 150); }
    function push() {
      if (pushing || stopped) return;
      pushing = true; dirty = false;
      var pub = { state: store.get(base + "/state") || { phase: "lobby" }, rounds: store.get(base + "/rounds") || {}, scores: store.get(base + "/scores") || {} };
      retry(function () { return call({ a: "host", s: sala, k: secret }, { pub: pub }); }, 3)
        .then(function (j) { if (!j.ok) throw new Error(j.error); conn.set(true); })
        .catch(function () { conn.set(false); dirty = true; })
        .then(function () { pushing = false; if (dirty) schedulePush(); });
    }
    function poll() {
      if (stopped) return;
      call({ a: "all", s: sala, k: secret }).then(function (j) {
        if (!j.ok) throw new Error(j.error);
        fails = 0; conn.set(true);
        store.put(base + "/players", j.all.players || {});
        store.put(base + "/answers", j.all.answers || {});
        store.put(base + "/voteCounts", j.all.voteCounts || {});
        store.notify();
      }).catch(function () { if (++fails >= 3) conn.set(false); })
        .then(function () { setTimeout(poll, 1500); });
    }
    function hostPath(path) { return /\/(state|rounds|scores)(\/|$)/.test(path); }
    function after(path) { store.notify(); if (hostPath(path)) { persist(); schedulePush(); } }

    return {
      sala: sala,
      test: !!override,
      claim: function () {
        return call({ a: "host", s: sala, k: secret }, {}).then(function (j) {
          if (!j.ok) throw new Error(j.error || "error");
          save("ld-secret-" + sala, secret);
          conn.set(true);
          schedulePush();
          if (!polling) { polling = true; poll(); }
          return sala;
        });
      },
      stop: function () { stopped = true; clearTimeout(pushTimer); },
      on: store.on,
      set: function (path, v) { store.put(path, resolve(v)); after(path); return Promise.resolve(); },
      update: function (path, obj) {
        Object.keys(obj).forEach(function (k) { store.put(path + "/" + k, resolve(obj[k])); });
        after(path); return Promise.resolve();
      },
      remove: function (path) {
        var m = /\/answers(?:\/([^/]+))?$/.exec(path);
        store.put(path, null); store.notify();
        if (m) return call({ a: "clear", s: sala, k: secret, q: m[1] || "*" }).catch(function () {});
        after(path); return Promise.resolve();
      },
      closeRoom: function () {
        stopped = true; clearTimeout(pushTimer);
        return call({ a: "close", s: sala, k: secret }).then(function (j) { if (!j.ok) throw new Error(j.error); });
      },
      exportTables: function (tables, labels, summary) {
        return call({ a: "export", s: sala, k: secret }, { tables: tables, labels: labels, summary: summary }).then(function (j) { if (!j.ok) throw new Error(j.error); });
      },
      TS: TS,
      now: now,
      onConnected: conn.on
    };
  };

  // ---------------- celular del alumno ----------------
  LD.playerApi = function (sala) {
    var base = "rooms/" + sala;
    var store = makeStore();
    var conn = connTracker();
    var pid = load("ld-pid");
    if (!pid) { pid = "p" + randomId(14); save("ld-pid", pid); }
    var MINE = "ld-mine-" + sala;
    var mine = load(MINE) || {};
    ["players", "answers", "votes"].forEach(function (k) { if (mine[k]) store.put(base + "/" + k, mine[k]); });
    function persistMine() {
      save(MINE, { players: store.get(base + "/players"), answers: store.get(base + "/answers"), votes: store.get(base + "/votes") });
    }
    var fails = 0;
    function poll() {
      call({ a: "pub", s: sala }).then(function (j) {
        if (!j.ok) throw new Error(j.error);
        fails = 0; conn.set(true);
        var p = j.pub || {};
        store.put(base + "/state", p.state || { phase: "lobby" });
        store.put(base + "/rounds", p.rounds || {});
        store.put(base + "/scores", p.scores || {});
        store.notify();
      }).catch(function () { if (++fails >= 3) conn.set(false); })
        .then(function () { setTimeout(poll, 1600 + Math.random() * 800); });
    }
    poll();

    function local(path, v) { store.put(path, v); store.notify(); persistMine(); }

    return {
      local: false,
      ready: Promise.resolve(pid),
      on: store.on,
      set: function (path, v) {
        var m;
        if ((m = /\/players\/([^/]+)$/.exec(path))) {
          return retry(function () { return call({ a: "join", s: sala, p: pid, n: v.name }); }, 4).then(function (j) {
            if (!j.ok) throw new Error(j.error);
            local(path, { name: v.name });
          });
        }
        if ((m = /\/answers\/([^/]+)\/([^/]+)$/.exec(path))) {
          return retry(function () { return call({ a: "ans", s: sala, p: pid, k: m[1], o: v.o }); }, 3).then(function (j) {
            if (j.ok || j.error === "ya") { local(path, { o: v.o, at: j.at || now() }); return; }
            throw new Error(j.error);
          });
        }
        if ((m = /\/votes\/([^/]+)\/([^/]+)$/.exec(path))) {
          var d = {};
          ["o", "b", "a"].forEach(function (f) { if (v[f] != null) d[f] = v[f]; });
          return retry(function () { return call({ a: "vote", s: sala, p: pid, v: m[1], d: JSON.stringify(d) }); }, 4).then(function (j) {
            if (!j.ok) throw new Error(j.error);
            local(path, d);
          });
        }
        return Promise.reject(new Error("ruta"));
      },
      remove: function (path) {
        var m = /\/votes\/([^/]+)\/([^/]+)$/.exec(path);
        if (!m) return Promise.resolve();
        local(path, null);
        return retry(function () { return call({ a: "vote", s: sala, p: pid, v: m[1], d: "" }); }, 4);
      },
      TS: TS,
      now: now,
      onConnected: conn.on
    };
  };

  // Puntaje de una respuesta correcta: la mitad fija y la otra mitad según la velocidad.
  LD.score = function (pts, startedAt, durationMs, at) {
    var frac = Math.max(0, Math.min(1, 1 - (at - startedAt) / durationMs));
    return Math.round(pts * 0.5 + pts * 0.5 * frac);
  };

  LD.sanitizeName = function (s) {
    return String(s || "").replace(/\s+/g, " ").trim().slice(0, 28);
  };
})();
