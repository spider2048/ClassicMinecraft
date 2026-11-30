var n = require("./core-js-_library.js");
var r = require("./core-js-_export.js");
var o = require("./core-js-_redefine.js");
var a = require("./core-js-_hide.js");
var s = require("./core-js-_iterators.js");
var c = require("./core-js-_iter-create.js");
var u = require("./core-js-_set-to-string-tag.js");
var l = require("./core-js-_object-gpo.js");
var h = require("./core-js-_wks.js")("iterator");
var f = ![].keys || !("next" in [].keys());
function d() {
  return this;
}
module.exports = function (e, t, i, p, m, g, _) {
  c(i, t, p);
  var v;
  var y;
  var b;
  function E(e) {
    if (!f && e in S) {
      return S[e];
    }
    switch (e) {
      case "keys":
      case "values":
        return function () {
          return new i(this, e);
        };
    }
    return function () {
      return new i(this, e);
    };
  }
  var T = t + " Iterator";
  var A = m == "values";
  var x = false;
  var S = e.prototype;
  var C = S[h] || S["@@iterator"] || m && S[m];
  var P = C || E(m);
  var R = m ? A ? E("entries") : P : undefined;
  var M = t == "Array" && S.entries || C;
  if (M && (b = l(M.call(new e()))) !== Object.prototype && b.next) {
    u(b, T, true);
    if (!n && typeof b[h] != "function") {
      a(b, h, d);
    }
  }
  if (A && C && C.name !== "values") {
    x = true;
    P = function () {
      return C.call(this);
    };
  }
  if ((!n || !!_) && (!!f || !!x || !S[h])) {
    a(S, h, P);
  }
  s[t] = P;
  s[T] = d;
  if (m) {
    v = {
      values: A ? P : E("values"),
      keys: g ? P : E("keys"),
      entries: R
    };
    if (_) {
      for (y in v) {
        if (!(y in S)) {
          o(S, y, v[y]);
        }
      }
    } else {
      r(r.P + r.F * (f || x), t, v);
    }
  }
  return v;
};