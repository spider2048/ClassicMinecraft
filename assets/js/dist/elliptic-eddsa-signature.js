function n(e) {
  return (n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
var r = require("./bn.js");
var o = require("./elliptic.js").utils;
var a = o.assert;
var s = o.cachedProperty;
var c = o.parseBytes;
function u(e, t) {
  this.eddsa = e;
  if (n(t) !== "object") {
    t = c(t);
  }
  if (Array.isArray(t)) {
    t = {
      R: t.slice(0, e.encodingLength),
      S: t.slice(e.encodingLength)
    };
  }
  a(t.R && t.S, "Signature without R or S");
  if (e.isPoint(t.R)) {
    this._R = t.R;
  }
  if (t.S instanceof r) {
    this._S = t.S;
  }
  this._Rencoded = Array.isArray(t.R) ? t.R : t.Rencoded;
  this._Sencoded = Array.isArray(t.S) ? t.S : t.Sencoded;
}
s(u, "S", function () {
  return this.eddsa.decodeInt(this.Sencoded());
});
s(u, "R", function () {
  return this.eddsa.decodePoint(this.Rencoded());
});
s(u, "Rencoded", function () {
  return this.eddsa.encodePoint(this.R());
});
s(u, "Sencoded", function () {
  return this.eddsa.encodeInt(this.S());
});
u.prototype.toBytes = function () {
  return this.Rencoded().concat(this.Sencoded());
};
u.prototype.toHex = function () {
  return o.encode(this.toBytes(), "hex").toUpperCase();
};
module.exports = u;