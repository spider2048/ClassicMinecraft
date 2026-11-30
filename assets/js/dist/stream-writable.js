var t = require("./process-browser.js");
var n = require("./readable-stream-timers.js").setImmediate;
var r = require("./core-js-global.js");
var o = require("./process-nextick-args.js");
function a(e) {
  var t = this;
  this.next = null;
  this.entry = null;
  this.finish = function () {
    (function (e, t, i) {
      var n = e.entry;
      e.entry = null;
      while (n) {
        var r = n.callback;
        t.pendingcb--;
        r(i);
        n = n.next;
      }
      if (t.corkedRequestsFree) {
        t.corkedRequestsFree.next = e;
      } else {
        t.corkedRequestsFree = e;
      }
    })(t, e);
  };
}
module.exports = v;
var s;
var c = !t.browser && ["v0.10", "v0.9."].indexOf(t.version.slice(0, 5)) > -1 ? n : o.nextTick;
v.WritableState = _;
var u = require("./core-util-is.js");
u.inherits = require("./inherits.js");
var l = {
  deprecate: require("./util-deprecate.js")
};
var h = require("./readable-stream-event-emitter.js");
var f = require("./safe-buffer.js").Buffer;
var d = r.Uint8Array || function () {};
var p;
var m = require("./readable-stream-destroy.js");
function g() {}
function _(e, t) {
  s = s || require("./stream-duplex.js");
  e = e || {};
  var n = t instanceof s;
  this.objectMode = !!e.objectMode;
  if (n) {
    this.objectMode = this.objectMode || !!e.writableObjectMode;
  }
  var r = e.highWaterMark;
  var u = e.writableHighWaterMark;
  var l = this.objectMode ? 16 : 16384;
  this.highWaterMark = r || r === 0 ? r : n && (u || u === 0) ? u : l;
  this.highWaterMark = Math.floor(this.highWaterMark);
  this.finalCalled = false;
  this.needDrain = false;
  this.ending = false;
  this.ended = false;
  this.finished = false;
  this.destroyed = false;
  var h = e.decodeStrings === false;
  this.decodeStrings = !h;
  this.defaultEncoding = e.defaultEncoding || "utf8";
  this.length = 0;
  this.writing = false;
  this.corked = 0;
  this.sync = true;
  this.bufferProcessing = false;
  this.onwrite = function (e) {
    (function (e, t) {
      var i = e._writableState;
      var n = i.sync;
      var r = i.writecb;
      (function (e) {
        e.writing = false;
        e.writecb = null;
        e.length -= e.writelen;
        e.writelen = 0;
      })(i);
      if (t) {
        (function (e, t, i, n, r) {
          --t.pendingcb;
          if (i) {
            o.nextTick(r, n);
            o.nextTick(x, e, t);
            e._writableState.errorEmitted = true;
            e.emit("error", n);
          } else {
            r(n);
            e._writableState.errorEmitted = true;
            e.emit("error", n);
            x(e, t);
          }
        })(e, i, n, t, r);
      } else {
        var a = T(i);
        if (!a && !i.corked && !i.bufferProcessing && !!i.bufferedRequest) {
          E(e, i);
        }
        if (n) {
          c(b, e, i, a, r);
        } else {
          b(e, i, a, r);
        }
      }
    })(t, e);
  };
  this.writecb = null;
  this.writelen = 0;
  this.bufferedRequest = null;
  this.lastBufferedRequest = null;
  this.pendingcb = 0;
  this.prefinished = false;
  this.errorEmitted = false;
  this.bufferedRequestCount = 0;
  this.corkedRequestsFree = new a(this);
}
function v(e) {
  s = s || require("./stream-duplex.js");
  if (!p.call(v, this) && !(this instanceof s)) {
    return new v(e);
  }
  this._writableState = new _(e, this);
  this.writable = true;
  if (e) {
    if (typeof e.write == "function") {
      this._write = e.write;
    }
    if (typeof e.writev == "function") {
      this._writev = e.writev;
    }
    if (typeof e.destroy == "function") {
      this._destroy = e.destroy;
    }
    if (typeof e.final == "function") {
      this._final = e.final;
    }
  }
  h.call(this);
}
function y(e, t, i, n, r, o, a) {
  t.writelen = n;
  t.writecb = a;
  t.writing = true;
  t.sync = true;
  if (i) {
    e._writev(r, t.onwrite);
  } else {
    e._write(r, o, t.onwrite);
  }
  t.sync = false;
}
function b(e, t, i, n) {
  if (!i) {
    (function (e, t) {
      if (t.length === 0 && t.needDrain) {
        t.needDrain = false;
        e.emit("drain");
      }
    })(e, t);
  }
  t.pendingcb--;
  n();
  x(e, t);
}
function E(e, t) {
  t.bufferProcessing = true;
  var i = t.bufferedRequest;
  if (e._writev && i && i.next) {
    var n = t.bufferedRequestCount;
    var r = new Array(n);
    var o = t.corkedRequestsFree;
    o.entry = i;
    var s = 0;
    var c = true;
    while (i) {
      r[s] = i;
      if (!i.isBuf) {
        c = false;
      }
      i = i.next;
      s += 1;
    }
    r.allBuffers = c;
    y(e, t, true, t.length, r, "", o.finish);
    t.pendingcb++;
    t.lastBufferedRequest = null;
    if (o.next) {
      t.corkedRequestsFree = o.next;
      o.next = null;
    } else {
      t.corkedRequestsFree = new a(t);
    }
    t.bufferedRequestCount = 0;
  } else {
    while (i) {
      var u = i.chunk;
      var l = i.encoding;
      var h = i.callback;
      y(e, t, false, t.objectMode ? 1 : u.length, u, l, h);
      i = i.next;
      t.bufferedRequestCount--;
      if (t.writing) {
        break;
      }
    }
    if (i === null) {
      t.lastBufferedRequest = null;
    }
  }
  t.bufferedRequest = i;
  t.bufferProcessing = false;
}
function T(e) {
  return e.ending && e.length === 0 && e.bufferedRequest === null && !e.finished && !e.writing;
}
function A(e, t) {
  e._final(function (i) {
    t.pendingcb--;
    if (i) {
      e.emit("error", i);
    }
    t.prefinished = true;
    e.emit("prefinish");
    x(e, t);
  });
}
function x(e, t) {
  var i = T(t);
  if (i) {
    (function (e, t) {
      if (!t.prefinished && !t.finalCalled) {
        if (typeof e._final == "function") {
          t.pendingcb++;
          t.finalCalled = true;
          o.nextTick(A, e, t);
        } else {
          t.prefinished = true;
          e.emit("prefinish");
        }
      }
    })(e, t);
    if (t.pendingcb === 0) {
      t.finished = true;
      e.emit("finish");
    }
  }
  return i;
}
u.inherits(v, h);
_.prototype.getBuffer = function () {
  for (var e = this.bufferedRequest, t = []; e;) {
    t.push(e);
    e = e.next;
  }
  return t;
};
(function () {
  try {
    Object.defineProperty(_.prototype, "buffer", {
      get: l.deprecate(function () {
        return this.getBuffer();
      }, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003")
    });
  } catch (e) {}
})();
if (typeof Symbol == "function" && Symbol.hasInstance && typeof Function.prototype[Symbol.hasInstance] == "function") {
  p = Function.prototype[Symbol.hasInstance];
  Object.defineProperty(v, Symbol.hasInstance, {
    value: function (e) {
      return !!p.call(this, e) || this === v && e && e._writableState instanceof _;
    }
  });
} else {
  p = function (e) {
    return e instanceof this;
  };
}
v.prototype.pipe = function () {
  this.emit("error", new Error("Cannot pipe, not readable"));
};
v.prototype.write = function (e, t, i) {
  var n;
  var r = this._writableState;
  var a = false;
  var s = !r.objectMode && (n = e, f.isBuffer(n) || n instanceof d);
  if (s && !f.isBuffer(e)) {
    e = function (e) {
      return f.from(e);
    }(e);
  }
  if (typeof t == "function") {
    i = t;
    t = null;
  }
  if (s) {
    t = "buffer";
  } else {
    t ||= r.defaultEncoding;
  }
  if (typeof i != "function") {
    i = g;
  }
  if (r.ended) {
    (function (e, t) {
      var i = new Error("write after end");
      e.emit("error", i);
      o.nextTick(t, i);
    })(this, i);
  } else if (s || function (e, t, i, n) {
    var r = true;
    var a = false;
    if (i === null) {
      a = new TypeError("May not write null values to stream");
    } else if (typeof i != "string" && i !== undefined && !t.objectMode) {
      a = new TypeError("Invalid non-string/buffer chunk");
    }
    if (a) {
      e.emit("error", a);
      o.nextTick(n, a);
      r = false;
    }
    return r;
  }(this, r, e, i)) {
    r.pendingcb++;
    a = function (e, t, i, n, r, o) {
      if (!i) {
        var a = function (e, t, i) {
          if (!e.objectMode && e.decodeStrings !== false && typeof t == "string") {
            t = f.from(t, i);
          }
          return t;
        }(t, n, r);
        if (n !== a) {
          i = true;
          r = "buffer";
          n = a;
        }
      }
      var s = t.objectMode ? 1 : n.length;
      t.length += s;
      var c = t.length < t.highWaterMark;
      if (!c) {
        t.needDrain = true;
      }
      if (t.writing || t.corked) {
        var u = t.lastBufferedRequest;
        t.lastBufferedRequest = {
          chunk: n,
          encoding: r,
          isBuf: i,
          callback: o,
          next: null
        };
        if (u) {
          u.next = t.lastBufferedRequest;
        } else {
          t.bufferedRequest = t.lastBufferedRequest;
        }
        t.bufferedRequestCount += 1;
      } else {
        y(e, t, false, s, n, r, o);
      }
      return c;
    }(this, r, s, e, t, i);
  }
  return a;
};
v.prototype.cork = function () {
  this._writableState.corked++;
};
v.prototype.uncork = function () {
  var e = this._writableState;
  if (e.corked) {
    e.corked--;
    if (!e.writing && !e.corked && !e.finished && !e.bufferProcessing && !!e.bufferedRequest) {
      E(this, e);
    }
  }
};
v.prototype.setDefaultEncoding = function (e) {
  if (typeof e == "string") {
    e = e.toLowerCase();
  }
  if (!(["hex", "utf8", "utf-8", "ascii", "binary", "base64", "ucs2", "ucs-2", "utf16le", "utf-16le", "raw"].indexOf((e + "").toLowerCase()) > -1)) {
    throw new TypeError("Unknown encoding: " + e);
  }
  this._writableState.defaultEncoding = e;
  return this;
};
Object.defineProperty(v.prototype, "writableHighWaterMark", {
  enumerable: false,
  get: function () {
    return this._writableState.highWaterMark;
  }
});
v.prototype._write = function (e, t, i) {
  i(new Error("_write() is not implemented"));
};
v.prototype._writev = null;
v.prototype.end = function (e, t, i) {
  var n = this._writableState;
  if (typeof e == "function") {
    i = e;
    e = null;
    t = null;
  } else if (typeof t == "function") {
    i = t;
    t = null;
  }
  if (e != null) {
    this.write(e, t);
  }
  if (n.corked) {
    n.corked = 1;
    this.uncork();
  }
  if (!n.ending && !n.finished) {
    (function (e, t, i) {
      t.ending = true;
      x(e, t);
      if (i) {
        if (t.finished) {
          o.nextTick(i);
        } else {
          e.once("finish", i);
        }
      }
      t.ended = true;
      e.writable = false;
    })(this, n, i);
  }
};
Object.defineProperty(v.prototype, "destroyed", {
  get: function () {
    return this._writableState !== undefined && this._writableState.destroyed;
  },
  set: function (e) {
    if (this._writableState) {
      this._writableState.destroyed = e;
    }
  }
});
v.prototype.destroy = m.destroy;
v.prototype._undestroy = m.undestroy;
v.prototype._destroy = function (e, t) {
  this.end();
  t(e);
};