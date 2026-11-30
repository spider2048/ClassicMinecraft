var n = require("./hash-js-utils.js");
var r = require("./hash-js-sha512.js");
function o() {
  if (!(this instanceof o)) {
    return new o();
  }
  r.call(this);
  this.h = [3418070365, 3238371032, 1654270250, 914150663, 2438529370, 812702999, 355462360, 4144912697, 1731405415, 4290775857, 2394180231, 1750603025, 3675008525, 1694076839, 1203062813, 3204075428];
}
n.inherits(o, r);
module.exports = o;
o.blockSize = 1024;
o.outSize = 384;
o.hmacStrength = 192;
o.padLength = 128;
o.prototype._digest = function (e) {
  if (e === "hex") {
    return n.toHex32(this.h.slice(0, 12), "big");
  } else {
    return n.split32(this.h.slice(0, 12), "big");
  }
};