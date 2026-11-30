var n = require("./process-nextick-args.js");
var r = Object.keys || function (e) {
  var t = [];
  for (var i in e) {
    t.push(i);
  }
  return t;
};
module.exports = h;
var o = require("./core-util-is.js");
o.inherits = require("./inherits.js");
var a = require("./stream-readable.js");
var s = require("./stream-writable.js");
o.inherits(h, a);
for (var c = r(s.prototype), u = 0; u < c.length; u++) {
  var l = c[u];
  h.prototype[l] ||= s.prototype[l];
}
function h(e) {
  if (!(this instanceof h)) {
    return new h(e);
  }
  a.call(this, e);
  s.call(this, e);
  if (e && e.readable === false) {
    this.readable = false;
  }
  if (e && e.writable === false) {
    this.writable = false;
  }
  this.allowHalfOpen = true;
  if (e && e.allowHalfOpen === false) {
    this.allowHalfOpen = false;
  }
  this.once("end", f);
}
function f() {
  if (!this.allowHalfOpen && !this._writableState.ended) {
    n.nextTick(d, this);
  }
}
function d(e) {
  e.end();
}
Object.defineProperty(h.prototype, "writableHighWaterMark", {
  enumerable: false,
  get: function () {
    return this._writableState.highWaterMark;
  }
});
Object.defineProperty(h.prototype, "destroyed", {
  get: function () {
    return this._readableState !== undefined && this._writableState !== undefined && this._readableState.destroyed && this._writableState.destroyed;
  },
  set: function (e) {
    if (this._readableState !== undefined && this._writableState !== undefined) {
      this._readableState.destroyed = e;
      this._writableState.destroyed = e;
    }
  }
});
h.prototype._destroy = function (e, t) {
  this.push(null);
  this.end();
  n.nextTick(t, e);
};