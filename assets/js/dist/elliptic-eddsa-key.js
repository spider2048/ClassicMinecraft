var n = require("./elliptic.js").utils;
var r = n.assert;
var o = n.parseBytes;
var a = n.cachedProperty;
function s(e, t) {
  this.eddsa = e;
  this._secret = o(t.secret);
  if (e.isPoint(t.pub)) {
    this._pub = t.pub;
  } else {
    this._pubBytes = o(t.pub);
  }
}
s.fromPublic = function (e, t) {
  if (t instanceof s) {
    return t;
  } else {
    return new s(e, {
      pub: t
    });
  }
};
s.fromSecret = function (e, t) {
  if (t instanceof s) {
    return t;
  } else {
    return new s(e, {
      secret: t
    });
  }
};
s.prototype.secret = function () {
  return this._secret;
};
a(s, "pubBytes", function () {
  return this.eddsa.encodePoint(this.pub());
});
a(s, "pub", function () {
  if (this._pubBytes) {
    return this.eddsa.decodePoint(this._pubBytes);
  } else {
    return this.eddsa.g.mul(this.priv());
  }
});
a(s, "privBytes", function () {
  var e = this.eddsa;
  var t = this.hash();
  var i = e.encodingLength - 1;
  var n = t.slice(0, e.encodingLength);
  n[0] &= 248;
  n[i] &= 127;
  n[i] |= 64;
  return n;
});
a(s, "priv", function () {
  return this.eddsa.decodeInt(this.privBytes());
});
a(s, "hash", function () {
  return this.eddsa.hash().update(this.secret()).digest();
});
a(s, "messagePrefix", function () {
  return this.hash().slice(this.eddsa.encodingLength);
});
s.prototype.sign = function (e) {
  r(this._secret, "KeyPair can only verify");
  return this.eddsa.sign(e, this);
};
s.prototype.verify = function (e, t) {
  return this.eddsa.verify(e, t, this);
};
s.prototype.getSecret = function (e) {
  r(this._secret, "KeyPair is public only");
  return n.encode(this.secret(), e);
};
s.prototype.getPublic = function (e) {
  return n.encode(this.pubBytes(), e);
};
module.exports = s;