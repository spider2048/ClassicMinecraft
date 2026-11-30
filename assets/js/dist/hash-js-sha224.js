var n = require("./hash-js-utils.js");
var r = require("./hash-js-sha256.js");
function o() {
  if (!(this instanceof o)) {
    return new o();
  }
  r.call(this);
  this.h = [3238371032, 914150663, 812702999, 4144912697, 4290775857, 1750603025, 1694076839, 3204075428];
}
n.inherits(o, r);
module.exports = o;
o.blockSize = 512;
o.outSize = 224;
o.hmacStrength = 192;
o.padLength = 64;
o.prototype._digest = function (e) {
  if (e === "hex") {
    return n.toHex32(this.h.slice(0, 7), "big");
  } else {
    return n.split32(this.h.slice(0, 7), "big");
  }
};