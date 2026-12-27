(function () {
  "use strict";
  var API = "https://vpic.nhtsa.dot.gov/api/vehicles";
  var BASE = window.VPIC_BASE || "";
  var VIN = "1HGCM82633A004352";
  function $(s, r) { return (r || document).querySelector(s); }
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x !== undefined && x !== null) n.textContent = String(x); return n; }
  function stripHtml(s) { var d = document.createElement("div"); d.innerHTML = String(s || ""); return d.textContent || ""; }
  function api(url, opts) {
    var t0 = performance.now();
    return fetch(url, opts).then(function (r) {
      return r.text().then(function (text) {
        var j = null; try { j = JSON.parse(text); } catch (e) {}
        return { status: r.status, ms: Math.round(performance.now() - t0), text: text, json: j };
      });
    });
  }
  function errorCodeOf(j) { return j && Array.isArray(j.Results) && j.Results[0] && typeof j.Results[0] === "object" ? (j.Results[0].ErrorCode || null) : null; }
  function setStrip(node, res, note) {
    node.textContent = "";
    node.appendChild(el("span", "pill " + (res.status >= 200 && res.status < 300 ? "ok" : "err"), "HTTP " + res.status));
    node.appendChild(el("span", "pill", res.ms + " ms"));
    node.appendChild(el("span", "pill", "Count " + (res.json && res.json.Count !== undefined ? res.json.Count : "—")));
    var c = errorCodeOf(res.json);
    node.appendChild(el("span", "pill" + (c && c !== "0" ? " warn" : ""), "ErrorCode " + (c || "—")));
    if (note) node.appendChild(el("span", "pill warn", note));
  }
  function tableFromRows(rows, cols) {
    var wrap = el("div", "table-scroll"), table = el("table"), thead = el("thead"), hr = el("tr");
    cols.forEach(function (c) { hr.appendChild(el("th", null, c)); });
    thead.appendChild(hr); table.appendChild(thead);
    var tbody = el("tbody");
    rows.forEach(function (row) {
      var tr = el("tr");
      cols.forEach(function (c) { var v = row[c]; tr.appendChild(el("td", null, v === null || v === undefined || v === "" ? "—" : v)); });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody); wrap.appendChild(table); return wrap;
  }
  function renderData(container, json) {
    container.textContent = "";
    if (!json || !Array.isArray(json.Results)) { container.appendChild(el("p", "muted", "No structured results.")); return; }
    var res = json.Results;
    if (res.length === 1 && typeof res[0] === "object" && Object.keys(res[0]).length > 20) {
      container.appendChild(tableFromRows(Object.keys(res[0]).map(function (k) { return { Field: k, Value: res[0][k] }; }), ["Field", "Value"])); return;
    }
    if (res.length && typeof res[0] === "object") {
      var keys = Object.keys(res[0]);
      var cols = keys.length > 20 ? ["VIN", "Make", "Model", "ModelYear", "BodyClass", "ErrorCode"].filter(function (c) { return keys.indexOf(c) >= 0; }) : keys;
      container.appendChild(tableFromRows(res, cols));
      if (keys.length > 20) container.appendChild(el("p", "muted", "Summary columns; switch to JSON for all " + keys.length + " fields."));
      return;
    }
    container.appendChild(el("p", "muted", "Empty results."));
  }
  function renderJson(container, json, text) { container.textContent = ""; var p = el("pre"); p.textContent = json ? JSON.stringify(json, null, 2) : text; container.appendChild(p); }
  function parseCsv(text) {
    var rows = [], row = [], cell = "", q = false, t = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
      else if (c === '"') q = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
      else cell += c;
    }
    if (cell.length || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (x) { return x !== ""; }); });
  }
  function prettyXml(x) {
    var parts = x.replace(/>\s+</g, "><").replace(/></g, ">\n<").split("\n"), depth = 0;
    return parts.map(function (line) {
      if (/^<\//.test(line)) depth = Math.max(0, depth - 1);
      var out = new Array(depth + 1).join("  ") + line;
      if (/^<[^!?/][^>]*[^/]>$/.test(line)) depth++;
      return out;
    }).join("\n");
  }
  function curlFor(method, url, body) { return method === "POST" ? "curl -X POST '" + url + "' -d 'data=" + encodeURIComponent(body.data) + "&format=" + body.format + "'" : "curl '" + url + "'"; }
  function copyBtn(label, getText) {
    var b = el("button", "ghost", label); b.type = "button";
    b.addEventListener("click", function () {
      var t = getText(); if (!t) return;
      navigator.clipboard.writeText(t).then(function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = label; }, 1200); });
    });
    return b;
  }
  var ENDPOINTS = [
    { id: "decode-vin", title: "Decode VIN (pair list)", path: "/DecodeVin/{vin}", params: [{ k: "vin", v: VIN }, { k: "modelyear", v: "", q: true }] },
    { id: "decode-vin-values", title: "Decode VIN (flat)", path: "/DecodeVinValues/{vin}", params: [{ k: "vin", v: VIN }, { k: "modelyear", v: "", q: true }] },
    { id: "decode-vin-extended", title: "Decode VIN Extended (pair list)", path: "/DecodeVinExtended/{vin}", params: [{ k: "vin", v: VIN }, { k: "modelyear", v: "", q: true }] },
    { id: "decode-vin-values-extended", title: "Decode VIN Extended (flat)", path: "/DecodeVinValuesExtended/{vin}", params: [{ k: "vin", v: VIN }, { k: "modelyear", v: "", q: true }] },
    { id: "decode-wmi", title: "Decode WMI", path: "/DecodeWMI/{wmi}", params: [{ k: "wmi", v: "1FD" }] },
    { id: "wmis-for-manufacturer", title: "WMIs for Manufacturer", path: "/GetWMIsForManufacturer/{manufacturer}", params: [{ k: "manufacturer", v: "hon" }, { k: "vehicleType", v: "", q: true }] },
    { id: "all-makes", title: "Get All Makes", path: "/GetAllMakes", params: [] },
    { id: "all-manufacturers", title: "Get All Manufacturers (paged)", path: "/GetAllManufacturers", params: [{ k: "page", v: "1", q: true }, { k: "manufacturerType", v: "", q: true }] },
    { id: "manufacturer-details", title: "Get Manufacturer Details", path: "/GetManufacturerDetails/{manufacturer}", params: [{ k: "manufacturer", v: "988" }, { k: "vehicleType", v: "", q: true }], note: "Official example 989 returns Count 0; 988 works." },
    { id: "make-for-manufacturer", title: "Get Make for Manufacturer", path: "/GetMakeForManufacturer/{manufacturer}", params: [{ k: "manufacturer", v: "honda" }] },
    { id: "makes-for-manufacturer-year", title: "Get Makes for Manufacturer and Year", path: "/GetMakesForManufacturerAndYear/{manufacturer}", params: [{ k: "manufacturer", v: "mer" }, { k: "year", v: "2013", q: true }] },
    { id: "makes-for-vehicle-type", title: "Get Makes for Vehicle Type", path: "/GetMakesForVehicleType/{vehicleType}", params: [{ k: "vehicleType", v: "car" }] },
    { id: "vehicle-types-for-make", title: "Get Vehicle Types for Make", path: "/GetVehicleTypesForMake/{make}", params: [{ k: "make", v: "mercedes" }] },
    { id: "vehicle-types-for-make-id", title: "Get Vehicle Types for Make ID", path: "/GetVehicleTypesForMakeId/{makeId}", params: [{ k: "makeId", v: "450" }] },
    { id: "models-for-make", title: "Get Models for Make", path: "/GetModelsForMake/{make}", params: [{ k: "make", v: "honda" }] },
    { id: "models-for-make-id", title: "Get Models for Make ID", path: "/GetModelsForMakeId/{makeId}", params: [{ k: "makeId", v: "474" }] },
    { id: "models-make-year", title: "Get Models for Make + Year", path: "/GetModelsForMakeYear/make/{make}/modelyear/{modelyear}", params: [{ k: "make", v: "honda" }, { k: "modelyear", v: "2015" }] },
    { id: "models-make-type", title: "Get Models for Make + Vehicle Type", path: "/GetModelsForMakeYear/make/{make}/vehicletype/{vehicletype}", params: [{ k: "make", v: "honda" }, { k: "vehicletype", v: "truck" }] },
    { id: "models-make-year-type", title: "Get Models for Make + Year + Type", path: "/GetModelsForMakeYear/make/{make}/modelyear/{modelyear}/vehicletype/{vehicletype}", params: [{ k: "make", v: "honda" }, { k: "modelyear", v: "2015" }, { k: "vehicletype", v: "truck" }] },
    { id: "models-makeid-year", title: "Get Models for Make ID + Year", path: "/GetModelsForMakeIdYear/makeId/{makeId}/modelyear/{modelyear}", params: [{ k: "makeId", v: "474" }, { k: "modelyear", v: "2015" }] },
    { id: "models-makeid-year-type", title: "Get Models for Make ID + Year + Type", path: "/GetModelsForMakeIdYear/makeId/{makeId}/modelyear/{modelyear}/vehicletype/{vehicletype}", params: [{ k: "makeId", v: "474" }, { k: "modelyear", v: "2015" }, { k: "vehicletype", v: "truck" }] },
    { id: "variable-list", title: "Get Vehicle Variable List", path: "/GetVehicleVariableList", params: [] },
    { id: "variable-values", title: "Get Vehicle Variable Values List", path: "/GetVehicleVariableValuesList/{variable}", params: [{ k: "variable", v: "battery type" }], note: "Accepts a name or numeric ID. 143 = error codes." },
    { id: "canadian-specs", title: "Get Canadian Vehicle Specifications", path: "/GetCanadianVehicleSpecifications/", params: [{ k: "year", v: "2015", q: true }, { k: "make", v: "audi", q: true }, { k: "model", v: "a4", q: true }] },
    { id: "parts", title: "Get Parts", path: "/GetParts", params: [{ k: "type", v: "565", q: true }, { k: "fromDate", v: "1/1/2015", q: true }, { k: "toDate", v: "5/5/2015", q: true }, { k: "page", v: "1", q: true }] },
    { id: "equipment-plant-codes", title: "Get Equipment Plant Codes", path: "/GetEquipmentPlantCodes/{year}", params: [{ k: "year", v: "2015" }], note: "Broken upstream: returns 404 in every documented form (verified 2026-12-18).", expect: "expected 404" }
  ];
  function buildUrl(def, inputs, format) {
    var path = def.path, query = [];
    def.params.forEach(function (p) {
      var val = inputs[p.k] ? inputs[p.k].value.trim() : "";
      if (p.q) { if (val !== "") query.push(p.k + "=" + encodeURIComponent(val)); }
      else path = path.replace("{" + p.k + "}", encodeURIComponent(val));
    });
    query.push("format=" + format);
    return API + path + "?" + query.join("&");
  }
  function buildDetail(def) {
    var panel = el("div", "ep-panel");
    var h = el("h3"); h.appendChild(el("span", "method", "GET")); h.appendChild(document.createTextNode(def.title)); panel.appendChild(h);
    panel.appendChild(el("div", "ep-path", def.path));
    if (def.note) panel.appendChild(el("p", "ep-note", def.note));
    var controls = el("div", "controls"), inputs = {};
    def.params.forEach(function (p) {
      var lab = el("label"); lab.appendChild(document.createTextNode(p.k + (p.q ? " (query)" : " (path)")));
      var inp = el("input"); inp.value = p.v; inp.size = Math.max(8, Math.min(24, p.v.length + 4));
      lab.appendChild(inp); controls.appendChild(lab); inputs[p.k] = inp;
    });
    var flab = el("label"); flab.appendChild(document.createTextNode("format"));
    var fmt = el("select");
    ["json", "csv", "xml"].forEach(function (f) { var o = el("option", null, f); o.value = f; fmt.appendChild(o); });
    flab.appendChild(fmt); controls.appendChild(flab);
    var run = el("button", null, "Run Live"); run.type = "button"; controls.appendChild(run);
    var toggle = el("span", "view-toggle"), bT = el("button", "active", "Table"), bJ = el("button", null, "JSON");
    bT.type = bJ.type = "button"; toggle.appendChild(bT); toggle.appendChild(bJ); controls.appendChild(toggle);
    panel.appendChild(controls);
    var strip = el("div", "strip"); strip.setAttribute("aria-live", "polite"); panel.appendChild(strip);
    var out = el("div", "out"); panel.appendChild(out);
    var tools = el("div", "controls"), lastUrl = "", lastRes = null, view = "table";
    function paint() {
      if (!lastRes) return;
      if (fmt.value === "json") { if (view === "table") renderData(out, lastRes.json); else renderJson(out, lastRes.json, lastRes.text); }
      else if (fmt.value === "csv") {
        out.textContent = "";
        if (view === "table" && lastRes.text) {
          var rows = parseCsv(lastRes.text);
          if (rows.length > 1) { var cols = rows[0]; out.appendChild(tableFromRows(rows.slice(1).map(function (r) { var o = {}; cols.forEach(function (c, i) { o[c] = r[i]; }); return o; }), cols)); }
        } else { var p = el("pre"); p.textContent = lastRes.text.replace(/\r\n/g, "\n").replace(/\r/g, "\n"); out.appendChild(p); }
      } else { out.textContent = ""; var px = el("pre"); px.textContent = prettyXml(lastRes.text); out.appendChild(px); }
    }
    bT.addEventListener("click", function () { view = "table"; bT.className = "active"; bJ.className = ""; paint(); });
    bJ.addEventListener("click", function () { view = "json"; bJ.className = "active"; bT.className = ""; paint(); });
    run.addEventListener("click", function () {
      lastUrl = buildUrl(def, inputs, fmt.value); run.disabled = true; run.textContent = "Running…";
      api(lastUrl).then(function (res) { lastRes = res; setStrip(strip, res, def.expect); paint(); })
        .catch(function (e) { strip.textContent = ""; strip.appendChild(el("span", "pill err", "Network error: " + e.message)); })
        .finally(function () { run.disabled = false; run.textContent = "Run Live"; });
    });
    tools.appendChild(copyBtn("Copy cURL", function () { return curlFor("GET", lastUrl || buildUrl(def, inputs, fmt.value)); }));
    var open = el("button", "ghost", "Open raw JSON"); open.type = "button";
    open.addEventListener("click", function () { window.open(lastUrl || buildUrl(def, inputs, "json"), "_blank", "noopener"); });
    tools.appendChild(open); panel.appendChild(tools);
    return panel;
  }
  function renderExplorer() {
    var host = $("#explorer-list"); if (!host) return;
    host.classList.add("explorer");
    var master = el("div", "ep-master"), search = el("input", "ep-search"), list = el("div", "ep-list"), detail = el("div", "ep-detail");
    search.type = "search"; search.placeholder = "Filter endpoints…"; search.setAttribute("aria-label", "Filter endpoints");
    master.appendChild(search); master.appendChild(list); host.appendChild(master); host.appendChild(detail);
    var buttons = [];
    function select(def, btn) {
      buttons.forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-current", "false"); });
      btn.classList.add("active"); btn.setAttribute("aria-current", "true");
      detail.textContent = ""; detail.appendChild(buildDetail(def));
    }
    ENDPOINTS.forEach(function (def, i) {
      var b = el("button", "ep-item"); b.type = "button";
      b.appendChild(el("span", "method", "GET")); b.appendChild(el("span", "ep-name", def.title));
      b.addEventListener("click", function () { select(def, b); });
      list.appendChild(b); buttons.push(b);
      if (i === 0) select(def, b);
    });
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      buttons.forEach(function (b, i) { b.style.display = !q || ENDPOINTS[i].title.toLowerCase().indexOf(q) >= 0 ? "" : "none"; });
    });
  }
  function renderBatch() {
    var runBtn = $("#batch-run"); if (!runBtn) return;
    var input = $("#batch-input"), fmt = $("#batch-format"), strip = $("#batch-status"), out = $("#batch-output"), info = $("#batch-info");
    runBtn.addEventListener("click", function () {
      var vins = input.value.split(/[\n;]+/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (!vins.length) return;
      var chunks = []; for (var i = 0; i < vins.length; i += 50) chunks.push(vins.slice(i, i + 50));
      info.textContent = vins.length + " VINs → " + chunks.length + " request(s) of max 50.";
      runBtn.disabled = true; runBtn.textContent = "Running…"; out.textContent = ""; strip.textContent = "";
      var all = [], seq = Promise.resolve();
      chunks.forEach(function (chunk, idx) {
        seq = seq.then(function () {
          var body = new URLSearchParams(); body.set("data", chunk.join(";")); body.set("format", fmt.value);
          return api(API + "/DecodeVINValuesBatch/", { method: "POST", body: body }).then(function (res) {
            var line = el("div", "strip"); line.appendChild(el("span", "pill", "Chunk " + (idx + 1)));
            setStrip(line, res, chunk.length > 50 ? "over 50: silent failure" : ""); strip.appendChild(line);
            if (res.json && Array.isArray(res.json.Results)) all = all.concat(res.json.Results);
            if (fmt.value !== "json") { var pre = el("pre"); pre.textContent = fmt.value === "csv" ? res.text.replace(/\r\n/g, "\n").replace(/\r/g, "\n") : prettyXml(res.text); out.appendChild(pre); }
          });
        }).then(function () { return new Promise(function (r) { setTimeout(r, 300); }); });
      });
      seq.then(function () {
        if (fmt.value === "json") { renderData(out, { Results: all }); var pre = el("pre"); pre.textContent = JSON.stringify({ Count: all.length, Results: all }, null, 2); out.appendChild(pre); }
      }).catch(function (e) { strip.appendChild(el("span", "pill err", "Network error: " + e.message)); })
        .finally(function () { runBtn.disabled = false; runBtn.textContent = "Run Batch"; });
    });
  }
  var dictRows = [];
  function renderDictionary() {
    var btn = $("#dict-load"); if (!btn) return;
    var count = $("#dict-count"), filter = $("#dict-filter"), out = $("#dict-output");
    function paint() {
      var q = filter.value.trim().toLowerCase();
      var rows = dictRows.filter(function (r) { return !q || r.Name.toLowerCase().indexOf(q) >= 0 || String(r.GroupName || "").toLowerCase().indexOf(q) >= 0; });
      out.textContent = "";
      out.appendChild(tableFromRows(rows.map(function (r) { return { ID: r.ID, Name: r.Name, Group: r.GroupName, Type: r.DataType, Description: stripHtml(r.Description) }; }), ["ID", "Name", "Group", "Type", "Description"]));
    }
    btn.addEventListener("click", function () {
      btn.disabled = true; btn.textContent = "Loading…";
      api(API + "/GetVehicleVariableList?format=json").then(function (res) {
        if (res.json && Array.isArray(res.json.Results)) { dictRows = res.json.Results; count.textContent = dictRows.length + " variables"; count.className = "badge ok"; paint(); }
      }).finally(function () { btn.disabled = false; btn.textContent = "Load Variables (Live)"; });
    });
    filter.addEventListener("input", function () { if (dictRows.length) paint(); });
  }
  function renderErrorCodes() {
    var btn = $("#codes-load"); if (!btn) return;
    var count = $("#codes-count"), out = $("#codes-output");
    btn.addEventListener("click", function () {
      btn.disabled = true; btn.textContent = "Loading…";
      api(API + "/GetVehicleVariableValuesList/143?format=json").then(function (res) {
        if (res.json && Array.isArray(res.json.Results)) {
          count.textContent = res.json.Results.length + " codes"; count.className = "badge ok"; out.textContent = "";
          out.appendChild(tableFromRows(res.json.Results.map(function (r) { var n = String(r.Name || ""); var c = n.split(" - ")[0]; return { Code: c, Meaning: n.slice(c.length + 3) }; }), ["Code", "Meaning"]));
        }
      }).finally(function () { btn.disabled = false; btn.textContent = "Load Error Codes (Live)"; });
    });
  }
  var TR = { A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9, S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9 };
  var WEIGHTS = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];
  function checkDigit(vin) {
    if (!/^[A-HJ-NPR-Z0-9]{17}$/i.test(vin)) return { ok: false, msg: "VIN must be 17 characters; I, O, Q are illegal." };
    var sum = 0;
    for (var i = 0; i < 17; i++) { var c = vin[i].toUpperCase(); sum += (/[0-9]/.test(c) ? Number(c) : TR[c]) * WEIGHTS[i]; }
    var rem = sum % 11, expect = rem === 10 ? "X" : String(rem), actual = vin[8].toUpperCase();
    return { ok: expect === actual, expect: expect, actual: actual, msg: expect === actual ? "Check digit valid." : "Check digit mismatch: position 9 is " + actual + ", computed " + expect + ". Non-US VINs often fail this legally." };
  }
  function renderCheckDigit() {
    var btn = $("#cd-run"); if (!btn) return;
    var inp = $("#cd-vin"), out = $("#cd-output");
    btn.addEventListener("click", function () {
      var r = checkDigit(inp.value.trim()); out.textContent = "";
      var p = el("p"); p.appendChild(el("span", "pill " + (r.ok ? "ok" : "err"), r.ok ? "VALID" : "INVALID")); p.appendChild(document.createTextNode(" " + r.msg)); out.appendChild(p);
      if (r.expect) { var a = el("a", null, "Decode this VIN live →"); a.href = API + "/DecodeVinValues/" + encodeURIComponent(inp.value.trim()) + "?format=json"; a.target = "_blank"; a.rel = "noopener"; out.appendChild(a); }
    });
  }
  var SMOKE = [
    { name: "Flat decode, clean VIN", run: function () { return api(API + "/DecodeVinValues/" + VIN + "?format=json").then(function (r) { var d = r.json.Results[0]; return { pass: d.ErrorCode === "0" && d.Make === "HONDA", detail: "ErrorCode " + d.ErrorCode + ", Make " + d.Make }; }); } },
    { name: "Pair-list decode", run: function () { return api(API + "/DecodeVin/" + VIN + "?format=json").then(function (r) { return { pass: r.json.Count >= 100, detail: "Count " + r.json.Count }; }); } },
    { name: "Partial VIN + modelyear", run: function () { return api(API + "/DecodeVinValues/5UXWX7C5*BA?format=json&modelyear=2011").then(function (r) { var d = r.json.Results[0]; return { pass: d.ModelYear === "2011", detail: "ModelYear " + d.ModelYear }; }); } },
    { name: "Bad check digit → code 1", run: function () { return api(API + "/DecodeVinValues/1HGCM82643A004352?format=json").then(function (r) { var c = r.json.Results[0].ErrorCode; return { pass: c.split(",").indexOf("1") >= 0, detail: "ErrorCode " + c }; }); } },
    { name: "Illegal char O → code 400", run: function () { return api(API + "/DecodeVinValues/1HGCM82633A00435O?format=json").then(function (r) { var c = r.json.Results[0].ErrorCode; return { pass: c.split(",").indexOf("400") >= 0, detail: "ErrorCode " + c }; }); } },
    { name: "Batch of 3", run: function () { var b = new URLSearchParams(); b.set("data", "5UXWX7C5*BA,2011;" + VIN + ";JN1TBNT30Z0000001"); b.set("format", "json"); return api(API + "/DecodeVINValuesBatch/", { method: "POST", body: b }).then(function (r) { return { pass: r.json.Count === 3, detail: "Count " + r.json.Count }; }); } },
    { name: "Batch overflow signature", run: function () { var b = new URLSearchParams(); b.set("data", new Array(52).join(VIN + ";")); b.set("format", "json"); return api(API + "/DecodeVINValuesBatch/", { method: "POST", body: b }).then(function (r) { return { pass: r.json.Count === 0 && /Execution Error/.test(r.json.Message || ""), detail: "Count " + r.json.Count + ", Message " + r.json.Message }; }); } },
    { name: "CSV format", run: function () { return api(API + "/GetModelsForMake/honda?format=csv").then(function (r) { return { pass: r.text.indexOf("make_id") >= 0, detail: r.status + ", " + r.text.length + " bytes" }; }); } },
    { name: "XML format", run: function () { return api(API + "/GetModelsForMake/honda?format=xml").then(function (r) { return { pass: r.text.indexOf("<Response") >= 0, detail: r.status }; }); } },
    { name: "Variable catalog", run: function () { return api(API + "/GetVehicleVariableList?format=json").then(function (r) { return { pass: r.json.Count >= 140, detail: "Count " + r.json.Count }; }); } },
    { name: "Error codes (143)", run: function () { return api(API + "/GetVehicleVariableValuesList/143?format=json").then(function (r) { return { pass: r.json.Count >= 15, detail: "Count " + r.json.Count }; }); } },
    { name: "Equipment endpoint still 404", run: function () { return api(API + "/GetEquipmentPlantCodes/2015?format=json").then(function (r) { return { pass: r.status === 404, detail: "HTTP " + r.status + " (expected 404; if 200, update docs)" }; }); } }
  ];
  function renderSmoke() {
    var btn = $("#smoke-run"); if (!btn) return;
    var out = $("#smoke-output"), summary = $("#smoke-summary");
    btn.addEventListener("click", function () {
      btn.disabled = true; btn.textContent = "Running…"; out.textContent = ""; summary.textContent = "";
      var rows = [], seq = Promise.resolve();
      SMOKE.forEach(function (t) {
        seq = seq.then(function () {
          return t.run().then(function (r) { rows.push({ Test: t.name, Result: r.pass ? "PASS" : "FAIL", Detail: r.detail }); })
            .catch(function (e) { rows.push({ Test: t.name, Result: "FAIL", Detail: e.message }); })
            .then(function () { out.textContent = ""; out.appendChild(tableFromRows(rows, ["Test", "Result", "Detail"])); });
        }).then(function () { return new Promise(function (r) { setTimeout(r, 250); }); });
      });
      seq.then(function () {
        var passed = rows.filter(function (r) { return r.Result === "PASS"; }).length;
        summary.appendChild(el("span", "pill " + (passed === rows.length ? "ok" : "err"), passed + "/" + rows.length + " passed"));
      }).finally(function () { btn.disabled = false; btn.textContent = "Run All Smoke Tests"; });
    });
  }
  function loadReports() {
    var badge = $("#verify-badge"), vout = $("#verify-output");
    fetch(BASE + "reports/endpoint-verification.json").then(function (r) { return r.json(); }).then(function (rep) {
      var date = String(rep.generated_utc).slice(0, 10);
      if (badge) { badge.textContent = rep.passed + "/" + rep.total + " checks passed · " + date; badge.className = "badge " + (rep.failed === 0 ? "ok" : "warn"); }
      if (vout) {
        vout.textContent = "";
        vout.appendChild(el("p", "muted", "Last published verification: " + rep.generated_utc + " — " + rep.passed + "/" + rep.total + " passed."));
        vout.appendChild(tableFromRows(rep.checks.map(function (c) { return { Check: c.id, HTTP: c.http, ms: c.ms, Count: c.count, ErrorCode: c.error_code, Result: c.passed ? "PASS" : "FAIL: " + c.detail }; }), ["Check", "HTTP", "ms", "Count", "ErrorCode", "Result"]));
      }
    }).catch(function () {
      if (badge) badge.textContent = "verification not generated yet";
      if (vout) vout.appendChild(el("p", "muted", "Run scripts/verify_endpoints.py to populate this section."));
    });
    var pout = $("#probe-output");
    if (pout) fetch(BASE + "reports/rate-limit-probe.json").then(function (r) { return r.json(); }).then(function (rep) {
      pout.textContent = "";
      pout.appendChild(el("p", "muted", "Probe run " + rep.generated_utc + ". Max clean rate: " + rep.max_clean_rps + " req/s. First blocked: " + (rep.first_blocked_rps || "not reached") + ". " + rep.stopped_reason + "."));
      pout.appendChild(tableFromRows(rep.stages.map(function (s) { return { "req/s": s.rps, Requests: s.requests, Clean: s.clean ? "yes" : "no", Statuses: JSON.stringify(s.status_counts), "Median ms": s.median_ms }; }), ["req/s", "Requests", "Clean", "Statuses", "Median ms"]));
    }).catch(function () { pout.appendChild(el("p", "muted", "Run scripts/probe_rate_limit.py to populate measured thresholds.")); });
  }
  function initSwagger() {
    var node = $("#swagger-ui"); if (!node) return;
    if (window.SwaggerUIBundle) window.SwaggerUIBundle({ url: BASE + "openapi/vpic.yaml", dom_id: "#swagger-ui", deepLinking: true, presets: [window.SwaggerUIBundle.presets.apis], layout: "BaseLayout" });
    else node.appendChild(el("p", "muted", "Swagger UI could not load (offline?). The OpenAPI file is at openapi/vpic.yaml."));
  }
  function enhanceFaq() {
    var prose = $("#faq-accordion"); if (!prose) return;
    var nodes = Array.prototype.slice.call(prose.children), frag = document.createDocumentFragment(), current = null;
    nodes.forEach(function (n) {
      if (n.tagName === "H3") {
        current = document.createElement("details"); current.className = "faq-item";
        var s = document.createElement("summary"); s.textContent = n.textContent; current.appendChild(s); frag.appendChild(current);
      } else if (current) current.appendChild(n);
      else frag.appendChild(n);
    });
    prose.textContent = ""; prose.appendChild(frag);
    var ex = $("#faq-expand"), co = $("#faq-collapse");
    if (ex) ex.addEventListener("click", function () { prose.querySelectorAll("details").forEach(function (d) { d.open = true; }); });
    if (co) co.addEventListener("click", function () { prose.querySelectorAll("details").forEach(function (d) { d.open = false; }); });
  }
  document.addEventListener("DOMContentLoaded", function () {
    renderExplorer(); renderBatch(); renderDictionary(); renderErrorCodes();
    renderCheckDigit(); renderSmoke(); loadReports(); initSwagger(); enhanceFaq();
  });
})();