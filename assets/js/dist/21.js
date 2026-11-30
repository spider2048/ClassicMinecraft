var n = require("./core-js-_export.js");
var r = require("./core-js-_fails.js");
var o = require("./core-js-_defined.js");
var a = /"/g;
function s(e, t, i, n) {
  var r = String(o(e));
  var s = "<" + t;
  if (i !== "") {
    s += " " + i + "=\"" + String(n).replace(a, "&quot;") + "\"";
  }
  return s + ">" + r + "</" + t + ">";
}
module.exports = function (e, t) {
  var i = {};
  i[e] = t(s);
  n(n.P + n.F * r(function () {
    var t = ""[e]("\"");
    return t !== t.toLowerCase() || t.split("\"").length > 3;
  }), "String", i);
};