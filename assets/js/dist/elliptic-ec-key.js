var n = require("./bn.js");
var r = require("./elliptic.js").utils.assert;
function o(e, t) {
  this.ec = e;
  this.priv = null;
  this.pub = null;
  if (t.priv) {
    this._importPrivate(t.priv, t.privEnc);
  }
  if (t.pub) {
    this._importPublic(t.pub, t.pubEnc);
  }
}
module.exports = o;
o.fromPublic = function (e, t, i) {
  if (t instanceof o) {
    return t;
  } else {
    return new o(e, {
      pub: t,
      pubEnc: i
    });
  }
};
o.fromPrivate = function (e, t, i) {
  if (t instanceof o) {
    return t;
  } else {
    return new o(e, {
      priv: t,
      privEnc: i
    });
  }
};
o.prototype.validate = function () {
  var e = this.getPublic();
  if (e.isInfinity()) {
    return {
      result: false,
      reason: "Invalid public key"
    };
  } else if (e.validate()) {
    if (e.mul(this.ec.curve.n).isInfinity()) {
      return {
        result: true,
        reason: null
      };
    } else {
      return {
        result: false,
        reason: "Public key * N != O"
      };
    }
  } else {
    return {
      result: false,
      reason: "Public key is not a point"
    };
  }
};
o.prototype.getPublic = function (e, t) {
  if (typeof e == "string") {
    t = e;
    e = null;
  }
  this.pub ||= this.ec.g.mul(this.priv);
  if (t) {
    return this.pub.encode(t, e);
  } else {
    return this.pub;
  }
};
o.prototype.getPrivate = function (e) {
  if (e === "hex") {
    return this.priv.toString(16, 2);
  } else {
    return this.priv;
  }
};
o.prototype._importPrivate = function (e, t) {
  this.priv = new n(e, t || 16);
  this.priv = this.priv.umod(this.ec.curve.n);
};
o.prototype._importPublic = function (e, t) {
  if (e.x || e.y) {
    if (this.ec.curve.type === "mont") {
      r(e.x, "Need x coordinate");
    } else if (this.ec.curve.type === "short" || this.ec.curve.type === "edwards") {
      r(e.x && e.y, "Need both x and y coordinate");
    }
    this.pub = this.ec.curve.point(e.x, e.y);
    return;
  }
  this.pub = this.ec.curve.decodePoint(e, t);
};
o.prototype.derive = function (e) {
  return e.mul(this.priv).getX();
};
o.prototype.sign = function (e, t, i) {
  return this.ec.sign(e, this, t, i);
};
o.prototype.verify = function (e, t) {
  return this.ec.verify(e, t, this);
};
o.prototype.inspect = function () {
  return "<Key priv: " + (this.priv && this.priv.toString(16, 2)) + " pub: " + (this.pub && this.pub.inspect()) + " >";
};