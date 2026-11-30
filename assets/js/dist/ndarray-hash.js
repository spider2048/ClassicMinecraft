var n = require("./ndarray.js");
var r = typeof Map != "undefined";
function o(e) {
  this.length = e;
  this.store = r ? new Map() : {};
}
if (r) {
  o.prototype.get = function (e) {
    return this.store.get(e) || 0;
  };
  o.prototype.set = function (e, t) {
    if (t === 0) {
      this.store.delete(e);
    } else {
      this.store.set(e, t);
    }
    return t;
  };
} else {
  o.prototype.get = function (e) {
    return this.store[e] || 0;
  };
  o.prototype.set = function (e, t) {
    if (t === 0) {
      delete this.store[e];
    } else {
      this.store[e] = t;
    }
    return t;
  };
}
module.exports = function (e) {
  var t = 1;
  for (var i = 0; i < e.length; ++i) {
    t *= e[i];
  }
  return n(new o(t), e);
};