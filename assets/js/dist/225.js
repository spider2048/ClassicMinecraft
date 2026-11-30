var n = require("./bn.js");
var r = require("./safe-buffer.js").Buffer;
module.exports = function (e, t) {
  return r.from(e.toRed(n.mont(t.modulus)).redPow(new n(t.publicExponent)).fromRed().toArray());
};