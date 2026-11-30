var n = require("./core-js-_object-dp.js").f;
var r = require("./core-js-_has.js");
var o = require("./core-js-_wks.js")("toStringTag");
module.exports = function (e, t, i) {
  if (e && !r(e = i ? e : e.prototype, o)) {
    n(e, o, {
      configurable: true,
      value: t
    });
  }
};