// The Last Dance · Gen IA 2026 — receptor de respuestas en Google Apps Script.
//
// Cómo instalarlo (una sola vez):
// 1. En la planilla: Extensiones > Apps Script. Borrá lo que haya y pegá este archivo entero.
// 2. Implementar > Nueva implementación > tipo "Aplicación web".
//    Ejecutar como: Yo. Quién tiene acceso: Cualquier usuario.
// 3. Autorizá los permisos y copiá la URL que termina en /exec.
//
// Durante el juego los datos viven en la memoria del script (rápido). El botón
// "Guardar en la planilla" de la pantalla del docente vuelca todo en hojas de esta planilla.
// "Nueva partida" guarda todo en la planilla y recién después borra los datos de esa sala del script:
// los resultados de cada partida quedan en sus propias pestañas y en la pestaña "Partidas".
// Los votos de las encuestas son privados: el script nunca los devuelve a ninguna página,
// solo los escribe en la planilla, así que únicamente los ve quien tiene acceso a ella.

var PROPS = PropertiesService.getScriptProperties();
var CACHE = CacheService.getScriptCache();
var SIX_HOURS = 21600;

function doGet(e) {
  return handle_(e.parameter || {}, {});
}

function doPost(e) {
  var body = {};
  try { body = JSON.parse((e.postData && e.postData.contents) || "{}"); } catch (err) {}
  return handle_(e.parameter || {}, body);
}

function out_(o) {
  o.t = Date.now();
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function sala_(p) {
  var s = String(p.s || "").toUpperCase();
  if (!/^[A-Z]{4}$/.test(s)) throw new Error("sala");
  return s;
}

function id_(v) {
  var x = String(v || "");
  if (!/^[A-Za-z0-9_-]{4,40}$/.test(x)) throw new Error("id");
  return x;
}

function getPub_(s) {
  var j = CACHE.get("pub:" + s);
  if (j == null) {
    j = PROPS.getProperty("pub:" + s);
    if (j) CACHE.put("pub:" + s, j, SIX_HOURS);
  }
  return j ? JSON.parse(j) : null;
}

function isClosed_(s) {
  var pub = getPub_(s);
  return !!(pub && pub.state && pub.state.phase === "fin");
}

function checkHost_(s, k) {
  k = String(k || "");
  if (!/^[A-Za-z0-9]{16,64}$/.test(k)) throw new Error("clave");
  var sec = PROPS.getProperty("sec:" + s);
  if (!sec) { PROPS.setProperty("sec:" + s, k); return; }
  if (sec !== k) throw new Error("sala ocupada");
}

function handle_(p, body) {
  var now = Date.now();
  try {
    var s = sala_(p);
    var pid, key;
    switch (p.a) {
      case "pub":
        return out_({ ok: true, pub: getPub_(s) });

      case "join":
        pid = id_(p.p);
        if (isClosed_(s)) return out_({ ok: false, error: "cerrada" });
        var name = String(p.n || "").replace(/\s+/g, " ").trim().slice(0, 28);
        if (!name) return out_({ ok: false, error: "nombre" });
        PROPS.setProperty("ply:" + s + ":" + pid, JSON.stringify({ name: name, at: now }));
        return out_({ ok: true });

      case "ans":
        pid = id_(p.p);
        var k = String(p.k || ""), o = Number(p.o);
        if (!/^\d-\d$/.test(k) || !(o >= 0 && o <= 3)) return out_({ ok: false, error: "datos" });
        var pub = getPub_(s), st = pub && pub.state, r = pub && pub.rounds && pub.rounds[k];
        if (!st || st.phase !== "question" || st.key !== k || !r || !r.startedAt) return out_({ ok: false, error: "cerrada" });
        if (now > r.startedAt + r.dur + 1500) return out_({ ok: false, error: "tiempo" });
        key = "ans:" + s + ":" + k + ":" + pid;
        if (PROPS.getProperty(key)) return out_({ ok: false, error: "ya" });
        PROPS.setProperty(key, JSON.stringify({ o: o, at: now }));
        return out_({ ok: true, at: now });

      case "vote":
        pid = id_(p.p);
        var v = String(p.v || "");
        if (!/^(exp-[a-z]+|pil-\d)$/.test(v)) return out_({ ok: false, error: "datos" });
        if (isClosed_(s)) return out_({ ok: false, error: "cerrada" });
        key = "vot:" + s + ":" + v + ":" + pid;
        if (p.d == null || p.d === "") { PROPS.deleteProperty(key); return out_({ ok: true }); }
        var d = JSON.parse(p.d), clean = {};
        ["o", "b", "a"].forEach(function (f) { if (typeof d[f] === "number" && d[f] >= 0 && d[f] <= 5) clean[f] = d[f]; });
        PROPS.setProperty(key, JSON.stringify(clean));
        return out_({ ok: true });

      case "host":
        checkHost_(s, p.k);
        if (isClosed_(s)) return out_({ ok: false, error: "cerrada" });
        if (body.pub) {
          var j = JSON.stringify(body.pub);
          PROPS.setProperty("pub:" + s, j);
          CACHE.put("pub:" + s, j, SIX_HOURS);
        }
        return out_({ ok: true });

      case "all":
        checkHost_(s, p.k);
        return out_({ ok: true, all: collect_(s) });

      case "clear":
        checkHost_(s, p.k);
        var q = String(p.q || "*");
        var prefix = "ans:" + s + ":" + (q === "*" ? "" : q + ":");
        Object.keys(PROPS.getProperties()).forEach(function (name) {
          if (name.indexOf(prefix) === 0) PROPS.deleteProperty(name);
        });
        return out_({ ok: true });

      case "export":
        checkHost_(s, p.k);
        var tables = body.tables || {};
        delete tables.Expectativa; delete tables.Pilares;
        var votes = votesTables_(s, body.labels || {});
        Object.keys(votes).forEach(function (t) { tables[t] = votes[t]; });
        exportTables_(s, tables);
        logPartida_(s, body.summary || {});
        return out_({ ok: true });

      case "close":
        checkHost_(s, p.k);
        Object.keys(PROPS.getProperties()).forEach(function (name) {
          var parts = name.split(":");
          if (parts[1] === s && ["ply", "ans", "vot", "sec", "pub"].indexOf(parts[0]) !== -1) PROPS.deleteProperty(name);
        });
        var fin = JSON.stringify({ state: { phase: "fin" }, rounds: {}, scores: {} });
        PROPS.setProperty("pub:" + s, fin);
        CACHE.put("pub:" + s, fin, SIX_HOURS);
        return out_({ ok: true });
    }
    return out_({ ok: false, error: "accion" });
  } catch (err) {
    return out_({ ok: false, error: String(err && err.message || err) });
  }
}

function collect_(s) {
  var all = PROPS.getProperties();
  var res = { players: {}, answers: {}, voteCounts: {} };
  Object.keys(all).forEach(function (name) {
    var parts = name.split(":");
    if (parts[1] !== s) return;
    var val;
    try { val = JSON.parse(all[name]); } catch (e) { return; }
    if (parts[0] === "ply" && parts.length === 3) res.players[parts[2]] = val;
    else if (parts[0] === "ans" && parts.length === 4) {
      (res.answers[parts[2]] = res.answers[parts[2]] || {})[parts[3]] = val;
    } else if (parts[0] === "vot" && parts.length === 4) {
      res.voteCounts[parts[2]] = (res.voteCounts[parts[2]] || 0) + 1;
    }
  });
  return res;
}

function votesTables_(s, labels) {
  var all = PROPS.getProperties(), votes = {};
  Object.keys(all).forEach(function (name) {
    var parts = name.split(":");
    if (parts[0] !== "vot" || parts[1] !== s || parts.length !== 4) return;
    try { (votes[parts[2]] = votes[parts[2]] || []).push(JSON.parse(all[name])); } catch (e) {}
  });
  var scale = labels.scale || ["1", "2", "3", "4", "5"];
  var exp = [["Pregunta", "Al empezar (1 a 5)", "Hoy (1 a 5)", "Al empezar", "Hoy"]];
  (labels.expect || []).forEach(function (e) {
    (votes["exp-" + e.id] || []).forEach(function (x) {
      exp.push([e.q, x.b != null ? x.b + 1 : "", x.a != null ? x.a + 1 : "", x.b != null ? scale[x.b] : "", x.a != null ? scale[x.a] : ""]);
    });
  });
  var pil = [["Pilar", "Pregunta", "Opción", "Votos"]];
  (labels.pillars || []).forEach(function (p, i) {
    var opts = p.opts || [], c = opts.map(function () { return 0; });
    (votes["pil-" + i] || []).forEach(function (x) { if (x.o >= 0 && x.o < opts.length) c[x.o]++; });
    opts.forEach(function (o, j) { pil.push([p.tag, p.q, "ABCDEF"[j] + " · " + o, c[j]]); });
  });
  return { Expectativa: exp, Pilares: pil };
}

function logPartida_(s, summary) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName("Partidas") || ss.insertSheet("Partidas", 0);
  if (sh.getLastRow() === 0) {
    sh.appendRow(["Sala", "Última actualización", "Jugadores", "Preguntas jugadas", "Respuestas de trivia", "Respuestas de encuesta", "Primer puesto"]);
    sh.setFrozenRows(1);
  }
  var survey = 0;
  Object.keys(PROPS.getProperties()).forEach(function (name) { if (name.indexOf("vot:" + s + ":") === 0) survey++; });
  var row = [s, new Date(), summary.players || 0, summary.rounds || 0, summary.answers || 0, survey, String(summary.leader || "")];
  var ids = sh.getRange(1, 1, sh.getLastRow(), 1).getValues();
  for (var i = 1; i < ids.length; i++) {
    if (ids[i][0] === s) { sh.getRange(i + 1, 1, 1, row.length).setValues([row]); return; }
  }
  sh.appendRow(row);
}

function exportTables_(s, tables) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(tables).forEach(function (title) {
    var rows = tables[title];
    if (!Array.isArray(rows) || !rows.length) return;
    var name = (s + " · " + title).slice(0, 90);
    var sh = ss.getSheetByName(name) || ss.insertSheet(name);
    sh.clearContents();
    var width = rows.reduce(function (m, r) { return Math.max(m, r.length); }, 0);
    var grid = rows.map(function (r) { var x = r.slice(); while (x.length < width) x.push(""); return x; });
    sh.getRange(1, 1, grid.length, width).setValues(grid);
    sh.setFrozenRows(1);
  });
}
