var n = require("./12.js").f;
var r = require("./22.js");
var o = require("./8.js")("toStringTag");
module.exports = function (e, t, i) {
  if (e && !r(e = i ? e : e.prototype, o)) {
    n(e, o, {
      configurable: true,
      value: t
    });
  }
};