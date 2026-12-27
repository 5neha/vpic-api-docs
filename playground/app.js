(function () {
  "use strict";
  var API = "https://vpic.nhtsa.dot.gov/api/vehicles";
  function $(s) { return document.querySelector(s); }
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x !== undefined) n.textContent = String(x); return n; }
  function call(url) {
    var t0 = performance.now();
    return fetch(url).then(function (r) {
      return r.text().then(function (text) {
        var j = null;
        try { j = JSON.parse(text); } catch (e) {}
        return { status: r.status, ms: Math.round(performance.now() - t0), text: text, json: j };
      });
    });
  }
  function strip(node, res) {
    node.textContent = "";
    node.appendChild(el("span", "pill " + (res.status < 300 ? "ok" : "err"), "HTTP " + res.status));
    node.appendChild(el("span", "pill", res.ms + " ms"));
    node.appendChild(el("span", "pill", "Count " + (res.json ? res.json.Count : "—")));
    var code = res.json && res.json.Results && res.json.Results[0] ? res.json.Results[0].ErrorCode : null;
    node.appendChild(el("span", "pill", "ErrorCode " + (code || "—")));
  }
  function show(out, res) {
    out.textContent = "";
    if (res.json && res.json.Results && res.json.Results[0] && typeof res.json.Results[0] === "object") {
      var d = res.json.Results[0];
      var wrap = el("div", "table-scroll");
      var table = el("table");
      var head = el("tr");
      head.appendChild(el("th", null, "Field"));
      head.appendChild(el("th", null, "Value"));
      table.appendChild(head);
      Object.keys(d).forEach(function (k) {
        var tr = el("tr");
        tr.appendChild(el("td", null, k));
        tr.appendChild(el("td", null, d[k] === "" || d[k] === null ? "—" : d[k]));
        table.appendChild(tr);
      });
      wrap.appendChild(table);
      out.appendChild(wrap);
    }
    var pre = el("pre");
    pre.textContent = res.json ? JSON.stringify(res.json, null, 2) : res.text;
    out.appendChild(pre);
  }
  document.addEventListener("DOMContentLoaded", function () {
    $("#pg-run").addEventListener("click", function () {
      var vin = encodeURIComponent($("#pg-vin").value.trim());
      var year = $("#pg-year").value.trim();
      var url = API + "/DecodeVinValues/" + vin + "?format=" + $("#pg-format").value + (year ? "&modelyear=" + encodeURIComponent(year) : "");
      call(url).then(function (res) { strip($("#pg-strip"), res); show($("#pg-out"), res); });
    });
    var quick = [
      ["All Makes", "/GetAllMakes?format=json"],
      ["Honda Models", "/GetModelsForMakeId/474?format=json"],
      ["Variables", "/GetVehicleVariableList?format=json"],
      ["Error Codes", "/GetVehicleVariableValuesList/143?format=json"],
      ["WMI 1FD", "/DecodeWMI/1FD?format=json"]
    ];
    quick.forEach(function (q) {
      var b = el("button", "ghost", q[0]);
      b.type = "button";
      b.addEventListener("click", function () {
        call(API + q[1]).then(function (res) { strip($("#pg-strip"), res); show($("#pg-quick-out"), res); });
      });
      $("#pg-quick").appendChild(b);
    });
  });
})();