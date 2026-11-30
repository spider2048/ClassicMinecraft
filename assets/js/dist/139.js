var n = require("./5.js");
var r = require("./14.js");
var o = require("./47.js");
var a = require("./97.js");
var s = require("./12.js").f;
module.exports = function (e) {
  var t = r.Symbol ||= o ? {} : n.Symbol || {};
  if (e.charAt(0) != "_" && !(e in t)) {
    s(t, e, {
      value: a.f(e)
    });
  }
};