var t = require("./buffer-browser.js").Buffer;
var n = require("./bn.js");
var r = new (require("./miller-rabin.js"))();
var o = new n(24);
var a = new n(11);
var s = new n(10);
var c = new n(3);
var u = new n(7);
var l = require("./diffie-hellman-generate-prime.js");
var h = require("./randombytes-browser.js");
function f(e, i) {
  i = i || "utf8";
  if (!t.isBuffer(e)) {
    e = new t(e, i);
  }
  this._pub = new n(e);
  return this;
}
function d(e, i) {
  i = i || "utf8";
  if (!t.isBuffer(e)) {
    e = new t(e, i);
  }
  this._priv = new n(e);
  return this;
}
module.exports = m;
var p = {};
function m(e, t, i) {
  this.setGenerator(t);
  this.__prime = new n(e);
  this._prime = n.mont(this.__prime);
  this._primeLen = e.length;
  this._pub = undefined;
  this._priv = undefined;
  this._primeCode = undefined;
  if (i) {
    this.setPublicKey = f;
    this.setPrivateKey = d;
  } else {
    this._primeCode = 8;
  }
}
function g(e, i) {
  var n = new t(e.toArray());
  if (i) {
    return n.toString(i);
  } else {
    return n;
  }
}
Object.defineProperty(m.prototype, "verifyError", {
  enumerable: true,
  get: function () {
    if (typeof this._primeCode != "number") {
      this._primeCode = function (e, t) {
        var i = t.toString("hex");
        var n = [i, e.toString(16)].join("_");
        if (n in p) {
          return p[n];
        }
        var h;
        var f = 0;
        if (e.isEven() || !l.simpleSieve || !l.fermatTest(e) || !r.test(e)) {
          f += 1;
          f += i === "02" || i === "05" ? 8 : 4;
          p[n] = f;
          return f;
        }
        if (!r.test(e.shrn(1))) {
          f += 2;
        }
        switch (i) {
          case "02":
            if (e.mod(o).cmp(a)) {
              f += 8;
            }
            break;
          case "05":
            if ((h = e.mod(s)).cmp(c) && h.cmp(u)) {
              f += 8;
            }
            break;
          default:
            f += 4;
        }
        p[n] = f;
        return f;
      }(this.__prime, this.__gen);
    }
    return this._primeCode;
  }
});
m.prototype.generateKeys = function () {
  this._priv ||= new n(h(this._primeLen));
  this._pub = this._gen.toRed(this._prime).redPow(this._priv).fromRed();
  return this.getPublicKey();
};
m.prototype.computeSecret = function (e) {
  var i = (e = (e = new n(e)).toRed(this._prime)).redPow(this._priv).fromRed();
  var r = new t(i.toArray());
  var o = this.getPrime();
  if (r.length < o.length) {
    var a = new t(o.length - r.length);
    a.fill(0);
    r = t.concat([a, r]);
  }
  return r;
};
m.prototype.getPublicKey = function (e) {
  return g(this._pub, e);
};
m.prototype.getPrivateKey = function (e) {
  return g(this._priv, e);
};
m.prototype.getPrime = function (e) {
  return g(this.__prime, e);
};
m.prototype.getGenerator = function (e) {
  return g(this._gen, e);
};
m.prototype.setGenerator = function (e, i) {
  i = i || "utf8";
  if (!t.isBuffer(e)) {
    e = new t(e, i);
  }
  this.__gen = e;
  this._gen = new n(e);
  return this;
};