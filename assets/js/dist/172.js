module.exports = a;
var n = require("./stream-duplex.js");
var r = require("./core-util-is.js");
function o(e, t) {
  var i = this._transformState;
  i.transforming = false;
  var n = i.writecb;
  if (!n) {
    return this.emit("error", new Error("write callback called multiple times"));
  }
  i.writechunk = null;
  i.writecb = null;
  if (t != null) {
    this.push(t);
  }
  n(e);
  var r = this._readableState;
  r.reading = false;
  if (r.needReadable || r.length < r.highWaterMark) {
    this._read(r.highWaterMark);
  }
}
function a(e) {
  if (!(this instanceof a)) {
    return new a(e);
  }
  n.call(this, e);
  this._transformState = {
    afterTransform: o.bind(this),
    needTransform: false,
    transforming: false,
    writecb: null,
    writechunk: null,
    writeencoding: null
  };
  this._readableState.needReadable = true;
  this._readableState.sync = false;
  if (e) {
    if (typeof e.transform == "function") {
      this._transform = e.transform;
    }
    if (typeof e.flush == "function") {
      this._flush = e.flush;
    }
  }
  this.on("prefinish", s);
}
function s() {
  var e = this;
  if (typeof this._flush == "function") {
    this._flush(function (t, i) {
      c(e, t, i);
    });
  } else {
    c(this, null, null);
  }
}
function c(e, t, i) {
  if (t) {
    return e.emit("error", t);
  }
  if (i != null) {
    e.push(i);
  }
  if (e._writableState.length) {
    throw new Error("Calling transform done when ws.length != 0");
  }
  if (e._transformState.transforming) {
    throw new Error("Calling transform done when still transforming");
  }
  return e.push(null);
}
r.inherits = require("./inherits.js");
r.inherits(a, n);
a.prototype.push = function (e, t) {
  this._transformState.needTransform = false;
  return n.prototype.push.call(this, e, t);
};
a.prototype._transform = function (e, t, i) {
  throw new Error("_transform() is not implemented");
};
a.prototype._write = function (e, t, i) {
  var n = this._transformState;
  n.writecb = i;
  n.writechunk = e;
  n.writeencoding = t;
  if (!n.transforming) {
    var r = this._readableState;
    if (n.needTransform || r.needReadable || r.length < r.highWaterMark) {
      this._read(r.highWaterMark);
    }
  }
};
a.prototype._read = function (e) {
  var t = this._transformState;
  if (t.writechunk !== null && t.writecb && !t.transforming) {
    t.transforming = true;
    this._transform(t.writechunk, t.writeencoding, t.afterTransform);
  } else {
    t.needTransform = true;
  }
};
a.prototype._destroy = function (e, t) {
  var i = this;
  n.prototype._destroy.call(this, e, function (e) {
    t(e);
    i.emit("close");
  });
};