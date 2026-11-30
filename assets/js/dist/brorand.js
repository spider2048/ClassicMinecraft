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
var r;
function o(e) {
  this.rand = e;
}
module.exports = function (e) {
  r ||= new o(null);
  return r.generate(e);
};
module.exports.Rand = o;
o.prototype.generate = function (e) {
  return this._rand(e);
};
o.prototype._rand = function (e) {
  if (this.rand.getBytes) {
    return this.rand.getBytes(e);
  }
  for (var t = new Uint8Array(e), i = 0; i < t.length; i++) {
    t[i] = this.rand.getByte();
  }
  return t;
};
if ((typeof self == "undefined" ? "undefined" : n(self)) === "object") {
  if (self.crypto && self.crypto.getRandomValues) {
    o.prototype._rand = function (e) {
      var t = new Uint8Array(e);
      self.crypto.getRandomValues(t);
      return t;
    };
  } else if (self.msCrypto && self.msCrypto.getRandomValues) {
    o.prototype._rand = function (e) {
      var t = new Uint8Array(e);
      self.msCrypto.getRandomValues(t);
      return t;
    };
  } else if ((typeof window == "undefined" ? "undefined" : n(window)) === "object") {
    o.prototype._rand = function () {
      throw new Error("Not implemented yet");
    };
  }
} else {
  try {
    var a = require("./crypto-browser-shim.js");
    if (typeof a.randomBytes != "function") {
      throw new Error("Not supported");
    }
    o.prototype._rand = function (e) {
      return a.randomBytes(e);
    };
  } catch (e) {}
}