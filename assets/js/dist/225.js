var n = require("./11.js");
var r = require("./2.js").Buffer;
module.exports = function (e, t) {
  return r.from(e.toRed(n.mont(t.modulus)).redPow(new n(t.publicExponent)).fromRed().toArray());
};