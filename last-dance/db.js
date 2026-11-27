// Conexión a la base en tiempo real. Usa Firebase si hay configuración;
// si no (o con ?prueba=1), usa un modo local que conecta pestañas del mismo navegador.
window.LD = window.LD || {};

LD.connect = function () {
  var cfg = window.FIREBASE_CONFIG || {};
  var forceLocal = /[?&]prueba=1/.test(location.search);
  if (!forceLocal && cfg.databaseURL && window.firebase) return firebaseDb(cfg);
  return localDb();

  function firebaseDb(cfg) {
    firebase.initializeApp(cfg);
    var db = firebase.database();
    var offset = 0;
    db.ref(".info/serverTimeOffset").on("value", function (s) { offset = s.val() || 0; });
    var ready = new Promise(function (resolve, reject) {
      var done = false;
      firebase.auth().onAuthStateChanged(function (u) { if (u && !done) { done = true; resolve(u.uid); } });
      firebase.auth().signInAnonymously().catch(function (e) { if (!done) { done = true; reject(e); } });
    });
    return {
      local: false,
      ready: ready,
      once: function (path) { return db.ref(path).once("value").then(function (s) { return s.val(); }); },
      on: function (path, cb) {
        var r = db.ref(path);
        var h = function (s) { cb(s.val()); };
        r.on("value", h);
        return function () { r.off("value", h); };
      },
      set: function (path, v) { return db.ref(path).set(v); },
      update: function (path, v) { return db.ref(path).update(v); },
      remove: function (path) { return db.ref(path).remove(); },
      TS: firebase.database.ServerValue.TIMESTAMP,
      now: function () { return Date.now() + offset; },
      onConnected: function (cb) { db.ref(".info/connected").on("value", function (s) { cb(!!s.val()); }); }
    };
  }

  function localDb() {
    var KEY = "ld-local-db";
    var TS = { ".sv": "timestamp" };
    var subs = [];
    var chan = null;
    try { chan = new BroadcastChannel("ld-local-db"); } catch (e) {}

    function read() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
    function write(tree) { try { localStorage.setItem(KEY, JSON.stringify(tree)); } catch (e) {} }
    function parts(path) { return path.split("/").filter(Boolean); }
    function get(tree, path) {
      var node = tree;
      var ps = parts(path);
      for (var i = 0; i < ps.length; i++) { if (node == null || typeof node !== "object") return null; node = node[ps[i]]; }
      return node === undefined ? null : node;
    }
    function resolve(v) {
      if (v && typeof v === "object") {
        if (v[".sv"] === "timestamp") return Date.now();
        var o = {};
        Object.keys(v).forEach(function (k) { o[k] = resolve(v[k]); });
        return o;
      }
      return v;
    }
    function put(tree, path, v) {
      var ps = parts(path);
      if (!ps.length) return v == null ? {} : v;
      var node = tree;
      for (var i = 0; i < ps.length - 1; i++) {
        if (node[ps[i]] == null || typeof node[ps[i]] !== "object") node[ps[i]] = {};
        node = node[ps[i]];
      }
      if (v == null) delete node[ps[ps.length - 1]]; else node[ps[ps.length - 1]] = v;
      return tree;
    }
    function notify() {
      var tree = read();
      subs.forEach(function (s) {
        var v = get(tree, s.path);
        var j = JSON.stringify(v);
        if (j !== s.last) { s.last = j; s.cb(v == null ? null : JSON.parse(j)); }
      });
    }
    function changed() { notify(); if (chan) chan.postMessage(1); }
    if (chan) chan.onmessage = notify;
    window.addEventListener("storage", function (e) { if (e.key === KEY) notify(); });

    var id;
    try { id = localStorage.getItem("ld-local-uid"); } catch (e) {}
    if (!id) {
      id = "u" + Math.random().toString(36).slice(2, 10);
      try { localStorage.setItem("ld-local-uid", id); } catch (e) {}
    }
    // cada pestaña es una persona distinta en modo prueba
    try { id = sessionStorage.getItem("ld-local-tab") || id + Math.random().toString(36).slice(2, 5); sessionStorage.setItem("ld-local-tab", id); } catch (e) {}

    return {
      local: true,
      ready: Promise.resolve(id),
      once: function (path) { var v = get(read(), path); return Promise.resolve(v == null ? null : v); },
      on: function (path, cb) {
        var s = { path: path, cb: cb, last: undefined };
        subs.push(s);
        setTimeout(notify, 0);
        return function () { subs = subs.filter(function (x) { return x !== s; }); };
      },
      set: function (path, v) { write(put(read(), path, resolve(v))); changed(); return Promise.resolve(); },
      update: function (path, obj) {
        var tree = read();
        Object.keys(obj).forEach(function (k) { tree = put(tree, path + "/" + k, resolve(obj[k])); });
        write(tree); changed(); return Promise.resolve();
      },
      remove: function (path) { write(put(read(), path, null)); changed(); return Promise.resolve(); },
      TS: TS,
      now: function () { return Date.now(); },
      onConnected: function (cb) { setTimeout(function () { cb(true); }, 0); }
    };
  }
};

// Puntaje de una respuesta correcta: la mitad fija y la otra mitad según la velocidad.
LD.score = function (pts, startedAt, durationMs, at) {
  var frac = Math.max(0, Math.min(1, 1 - (at - startedAt) / durationMs));
  return Math.round(pts * 0.5 + pts * 0.5 * frac);
};

LD.sanitizeName = function (s) {
  return String(s || "").replace(/\s+/g, " ").trim().slice(0, 28);
};
