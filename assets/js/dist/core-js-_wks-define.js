var n = require("./core-js-_global.js");
var r = require("./core-js-_core.js");
var o = require("./core-js-_library.js");
var a = require("./core-js-_wks-ext.js");
var s = require("./core-js-_object-dp.js").f;
module.exports = function (e) {
  var t = r.Symbol ||= o ? {} : n.Symbol || {};
  if (e.charAt(0) != "_" && !(e in t)) {
    s(t, e, {
      value: a.f(e)
    });
  }
};