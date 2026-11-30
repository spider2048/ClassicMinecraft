var n = require("./asn1-api.js");
var r = require("./inherits.js");
function o(e, t) {
  this.name = e;
  this.body = t;
  this.decoders = {};
  this.encoders = {};
}
exports.define = function (e, t) {
  return new o(e, t);
};
o.prototype._createNamed = function (e) {
  var t;
  try {
    t = require("./asn1-vm-browser.js").runInThisContext("(function " + this.name + "(entity) {\n  this._initNamed(entity);\n})");
  } catch (e) {
    t = function (e) {
      this._initNamed(e);
    };
  }
  r(t, e);
  t.prototype._initNamed = function (t) {
    e.call(this, t);
  };
  return new t(this);
};
o.prototype._getDecoder = function (e) {
  e = e || "der";
  if (!this.decoders.hasOwnProperty(e)) {
    this.decoders[e] = this._createNamed(n.decoders[e]);
  }
  return this.decoders[e];
};
o.prototype.decode = function (e, t, i) {
  return this._getDecoder(t).decode(e, i);
};
o.prototype._getEncoder = function (e) {
  e = e || "der";
  if (!this.encoders.hasOwnProperty(e)) {
    this.encoders[e] = this._createNamed(n.encoders[e]);
  }
  return this.encoders[e];
};
o.prototype.encode = function (e, t, i) {
  return this._getEncoder(t).encode(e, i);
};