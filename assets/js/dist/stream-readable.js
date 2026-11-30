var t = require("./core-js-global.js");
var n = require("./process-browser.js");
var r = require("./process-nextick-args.js");
module.exports = y;
var o;
var a = require("./core-js-_is-array-stringtag.js");
y.ReadableState = v;
require("./events.js").EventEmitter;
function s(e, t) {
  return e.listeners(t).length;
}
var c = require("./readable-stream-event-emitter.js");
var u = require("./safe-buffer.js").Buffer;
var l = t.Uint8Array || function () {};
var h = require("./core-util-is.js");
h.inherits = require("./inherits.js");
var f = require("./404.js");
var d = undefined;
d = f && f.debuglog ? f.debuglog("stream") : function () {};
var p;
var m = require("./readable-stream-buffer-list.js");
var g = require("./readable-stream-destroy.js");
h.inherits(y, c);
var _ = ["error", "close", "destroy", "pause", "resume"];
function v(e, t) {
  e = e || {};
  var n = t instanceof (o = o || require("./stream-duplex.js"));
  this.objectMode = !!e.objectMode;
  if (n) {
    this.objectMode = this.objectMode || !!e.readableObjectMode;
  }
  var r = e.highWaterMark;
  var a = e.readableHighWaterMark;
  var s = this.objectMode ? 16 : 16384;
  this.highWaterMark = r || r === 0 ? r : n && (a || a === 0) ? a : s;
  this.highWaterMark = Math.floor(this.highWaterMark);
  this.buffer = new m();
  this.length = 0;
  this.pipes = null;
  this.pipesCount = 0;
  this.flowing = null;
  this.ended = false;
  this.endEmitted = false;
  this.reading = false;
  this.sync = true;
  this.needReadable = false;
  this.emittedReadable = false;
  this.readableListening = false;
  this.resumeScheduled = false;
  this.destroyed = false;
  this.defaultEncoding = e.defaultEncoding || "utf8";
  this.awaitDrain = 0;
  this.readingMore = false;
  this.decoder = null;
  this.encoding = null;
  if (e.encoding) {
    p ||= require("./string_decoder.js").StringDecoder;
    this.decoder = new p(e.encoding);
    this.encoding = e.encoding;
  }
}
function y(e) {
  o = o || require("./stream-duplex.js");
  if (!(this instanceof y)) {
    return new y(e);
  }
  this._readableState = new v(e, this);
  this.readable = true;
  if (e) {
    if (typeof e.read == "function") {
      this._read = e.read;
    }
    if (typeof e.destroy == "function") {
      this._destroy = e.destroy;
    }
  }
  c.call(this);
}
function b(e, t, i, n, r) {
  var o;
  var a = e._readableState;
  if (t === null) {
    a.reading = false;
    (function (e, t) {
      if (t.ended) {
        return;
      }
      if (t.decoder) {
        var i = t.decoder.end();
        if (i && i.length) {
          t.buffer.push(i);
          t.length += t.objectMode ? 1 : i.length;
        }
      }
      t.ended = true;
      x(e);
    })(e, a);
  } else {
    if (!r) {
      o = function (e, t) {
        var i;
        n = t;
        if (!u.isBuffer(n) && !(n instanceof l) && typeof t != "string" && t !== undefined && !e.objectMode) {
          i = new TypeError("Invalid non-string/buffer chunk");
        }
        var n;
        return i;
      }(a, t);
    }
    if (o) {
      e.emit("error", o);
    } else if (a.objectMode || t && t.length > 0) {
      if (typeof t != "string" && !a.objectMode && Object.getPrototypeOf(t) !== u.prototype) {
        t = function (e) {
          return u.from(e);
        }(t);
      }
      if (n) {
        if (a.endEmitted) {
          e.emit("error", new Error("stream.unshift() after end event"));
        } else {
          E(e, a, t, true);
        }
      } else if (a.ended) {
        e.emit("error", new Error("stream.push() after EOF"));
      } else {
        a.reading = false;
        if (a.decoder && !i) {
          t = a.decoder.write(t);
          if (a.objectMode || t.length !== 0) {
            E(e, a, t, false);
          } else {
            C(e, a);
          }
        } else {
          E(e, a, t, false);
        }
      }
    } else if (!n) {
      a.reading = false;
    }
  }
  return function (e) {
    return !e.ended && (e.needReadable || e.length < e.highWaterMark || e.length === 0);
  }(a);
}
function E(e, t, i, n) {
  if (t.flowing && t.length === 0 && !t.sync) {
    e.emit("data", i);
    e.read(0);
  } else {
    t.length += t.objectMode ? 1 : i.length;
    if (n) {
      t.buffer.unshift(i);
    } else {
      t.buffer.push(i);
    }
    if (t.needReadable) {
      x(e);
    }
  }
  C(e, t);
}
Object.defineProperty(y.prototype, "destroyed", {
  get: function () {
    return this._readableState !== undefined && this._readableState.destroyed;
  },
  set: function (e) {
    if (this._readableState) {
      this._readableState.destroyed = e;
    }
  }
});
y.prototype.destroy = g.destroy;
y.prototype._undestroy = g.undestroy;
y.prototype._destroy = function (e, t) {
  this.push(null);
  t(e);
};
y.prototype.push = function (e, t) {
  var i;
  var n = this._readableState;
  if (n.objectMode) {
    i = true;
  } else if (typeof e == "string") {
    if ((t = t || n.defaultEncoding) !== n.encoding) {
      e = u.from(e, t);
      t = "";
    }
    i = true;
  }
  return b(this, e, t, false, i);
};
y.prototype.unshift = function (e) {
  return b(this, e, null, true, false);
};
y.prototype.isPaused = function () {
  return this._readableState.flowing === false;
};
y.prototype.setEncoding = function (e) {
  p ||= require("./string_decoder.js").StringDecoder;
  this._readableState.decoder = new p(e);
  this._readableState.encoding = e;
  return this;
};
var T = 8388608;
function A(e, t) {
  if (e <= 0 || t.length === 0 && t.ended) {
    return 0;
  } else if (t.objectMode) {
    return 1;
  } else if (e != e) {
    if (t.flowing && t.length) {
      return t.buffer.head.data.length;
    } else {
      return t.length;
    }
  } else {
    if (e > t.highWaterMark) {
      t.highWaterMark = function (e) {
        if (e >= T) {
          e = T;
        } else {
          e--;
          e |= e >>> 1;
          e |= e >>> 2;
          e |= e >>> 4;
          e |= e >>> 8;
          e |= e >>> 16;
          e++;
        }
        return e;
      }(e);
    }
    if (e <= t.length) {
      return e;
    } else if (t.ended) {
      return t.length;
    } else {
      t.needReadable = true;
      return 0;
    }
  }
}
function x(e) {
  var t = e._readableState;
  t.needReadable = false;
  if (!t.emittedReadable) {
    d("emitReadable", t.flowing);
    t.emittedReadable = true;
    if (t.sync) {
      r.nextTick(S, e);
    } else {
      S(e);
    }
  }
}
function S(e) {
  d("emit readable");
  e.emit("readable");
  O(e);
}
function C(e, t) {
  if (!t.readingMore) {
    t.readingMore = true;
    r.nextTick(P, e, t);
  }
}
function P(e, t) {
  for (var i = t.length; !t.reading && !t.flowing && !t.ended && t.length < t.highWaterMark && (d("maybeReadMore read 0"), e.read(0), i !== t.length);) {
    i = t.length;
  }
  t.readingMore = false;
}
function R(e) {
  d("readable nexttick read 0");
  e.read(0);
}
function M(e, t) {
  if (!t.reading) {
    d("resume read 0");
    e.read(0);
  }
  t.resumeScheduled = false;
  t.awaitDrain = 0;
  e.emit("resume");
  O(e);
  if (t.flowing && !t.reading) {
    e.read(0);
  }
}
function O(e) {
  var t = e._readableState;
  for (d("flow", t.flowing); t.flowing && e.read() !== null;);
}
function w(e, t) {
  if (t.length === 0) {
    return null;
  } else {
    if (t.objectMode) {
      i = t.buffer.shift();
    } else if (!e || e >= t.length) {
      i = t.decoder ? t.buffer.join("") : t.buffer.length === 1 ? t.buffer.head.data : t.buffer.concat(t.length);
      t.buffer.clear();
    } else {
      i = function (e, t, i) {
        var n;
        if (e < t.head.data.length) {
          n = t.head.data.slice(0, e);
          t.head.data = t.head.data.slice(e);
        } else {
          n = e === t.head.data.length ? t.shift() : i ? function (e, t) {
            var i = t.head;
            var n = 1;
            var r = i.data;
            e -= r.length;
            while (i = i.next) {
              var o = i.data;
              var a = e > o.length ? o.length : e;
              if (a === o.length) {
                r += o;
              } else {
                r += o.slice(0, e);
              }
              if ((e -= a) === 0) {
                if (a === o.length) {
                  ++n;
                  if (i.next) {
                    t.head = i.next;
                  } else {
                    t.head = t.tail = null;
                  }
                } else {
                  t.head = i;
                  i.data = o.slice(a);
                }
                break;
              }
              ++n;
            }
            t.length -= n;
            return r;
          }(e, t) : function (e, t) {
            var i = u.allocUnsafe(e);
            var n = t.head;
            var r = 1;
            n.data.copy(i);
            e -= n.data.length;
            while (n = n.next) {
              var o = n.data;
              var a = e > o.length ? o.length : e;
              o.copy(i, i.length - e, 0, a);
              if ((e -= a) === 0) {
                if (a === o.length) {
                  ++r;
                  if (n.next) {
                    t.head = n.next;
                  } else {
                    t.head = t.tail = null;
                  }
                } else {
                  t.head = n;
                  n.data = o.slice(a);
                }
                break;
              }
              ++r;
            }
            t.length -= r;
            return i;
          }(e, t);
        }
        return n;
      }(e, t.buffer, t.decoder);
    }
    return i;
  }
  var i;
}
function I(e) {
  var t = e._readableState;
  if (t.length > 0) {
    throw new Error("\"endReadable()\" called on non-empty stream");
  }
  if (!t.endEmitted) {
    t.ended = true;
    r.nextTick(D, t, e);
  }
}
function D(e, t) {
  if (!e.endEmitted && e.length === 0) {
    e.endEmitted = true;
    t.readable = false;
    t.emit("end");
  }
}
function L(e, t) {
  for (var i = 0, n = e.length; i < n; i++) {
    if (e[i] === t) {
      return i;
    }
  }
  return -1;
}
y.prototype.read = function (e) {
  d("read", e);
  e = parseInt(e, 10);
  var t = this._readableState;
  var i = e;
  if (e !== 0) {
    t.emittedReadable = false;
  }
  if (e === 0 && t.needReadable && (t.length >= t.highWaterMark || t.ended)) {
    d("read: emitReadable", t.length, t.ended);
    if (t.length === 0 && t.ended) {
      I(this);
    } else {
      x(this);
    }
    return null;
  }
  if ((e = A(e, t)) === 0 && t.ended) {
    if (t.length === 0) {
      I(this);
    }
    return null;
  }
  var n;
  var r = t.needReadable;
  d("need readable", r);
  if (t.length === 0 || t.length - e < t.highWaterMark) {
    d("length less than watermark", r = true);
  }
  if (t.ended || t.reading) {
    d("reading or ended", r = false);
  } else if (r) {
    d("do read");
    t.reading = true;
    t.sync = true;
    if (t.length === 0) {
      t.needReadable = true;
    }
    this._read(t.highWaterMark);
    t.sync = false;
    if (!t.reading) {
      e = A(i, t);
    }
  }
  if ((n = e > 0 ? w(e, t) : null) === null) {
    t.needReadable = true;
    e = 0;
  } else {
    t.length -= e;
  }
  if (t.length === 0) {
    if (!t.ended) {
      t.needReadable = true;
    }
    if (i !== e && t.ended) {
      I(this);
    }
  }
  if (n !== null) {
    this.emit("data", n);
  }
  return n;
};
y.prototype._read = function (e) {
  this.emit("error", new Error("_read() is not implemented"));
};
y.prototype.pipe = function (e, t) {
  var i = this;
  var o = this._readableState;
  switch (o.pipesCount) {
    case 0:
      o.pipes = e;
      break;
    case 1:
      o.pipes = [o.pipes, e];
      break;
    default:
      o.pipes.push(e);
  }
  o.pipesCount += 1;
  d("pipe count=%d opts=%j", o.pipesCount, t);
  var c = (!t || t.end !== false) && e !== n.stdout && e !== n.stderr ? l : y;
  function u(t, n) {
    d("onunpipe");
    if (t === i && n && n.hasUnpiped === false) {
      n.hasUnpiped = true;
      d("cleanup");
      e.removeListener("close", _);
      e.removeListener("finish", v);
      e.removeListener("drain", h);
      e.removeListener("error", g);
      e.removeListener("unpipe", u);
      i.removeListener("end", l);
      i.removeListener("end", y);
      i.removeListener("data", m);
      f = true;
      if (!!o.awaitDrain && (!e._writableState || !!e._writableState.needDrain)) {
        h();
      }
    }
  }
  function l() {
    d("onend");
    e.end();
  }
  if (o.endEmitted) {
    r.nextTick(c);
  } else {
    i.once("end", c);
  }
  e.on("unpipe", u);
  var h = function (e) {
    return function () {
      var t = e._readableState;
      d("pipeOnDrain", t.awaitDrain);
      if (t.awaitDrain) {
        t.awaitDrain--;
      }
      if (t.awaitDrain === 0 && s(e, "data")) {
        t.flowing = true;
        O(e);
      }
    };
  }(i);
  e.on("drain", h);
  var f = false;
  var p = false;
  function m(t) {
    d("ondata");
    p = false;
    if (e.write(t) === false && !p) {
      if ((o.pipesCount === 1 && o.pipes === e || o.pipesCount > 1 && L(o.pipes, e) !== -1) && !f) {
        d("false write response, pause", i._readableState.awaitDrain);
        i._readableState.awaitDrain++;
        p = true;
      }
      i.pause();
    }
  }
  function g(t) {
    d("onerror", t);
    y();
    e.removeListener("error", g);
    if (s(e, "error") === 0) {
      e.emit("error", t);
    }
  }
  function _() {
    e.removeListener("finish", v);
    y();
  }
  function v() {
    d("onfinish");
    e.removeListener("close", _);
    y();
  }
  function y() {
    d("unpipe");
    i.unpipe(e);
  }
  i.on("data", m);
  (function (e, t, i) {
    if (typeof e.prependListener == "function") {
      return e.prependListener(t, i);
    }
    if (e._events && e._events[t]) {
      if (a(e._events[t])) {
        e._events[t].unshift(i);
      } else {
        e._events[t] = [i, e._events[t]];
      }
    } else {
      e.on(t, i);
    }
  })(e, "error", g);
  e.once("close", _);
  e.once("finish", v);
  e.emit("pipe", i);
  if (!o.flowing) {
    d("pipe resume");
    i.resume();
  }
  return e;
};
y.prototype.unpipe = function (e) {
  var t = this._readableState;
  var i = {
    hasUnpiped: false
  };
  if (t.pipesCount === 0) {
    return this;
  }
  if (t.pipesCount === 1) {
    if (e && e !== t.pipes) {
      return this;
    } else {
      e ||= t.pipes;
      t.pipes = null;
      t.pipesCount = 0;
      t.flowing = false;
      if (e) {
        e.emit("unpipe", this, i);
      }
      return this;
    }
  }
  if (!e) {
    var n = t.pipes;
    var r = t.pipesCount;
    t.pipes = null;
    t.pipesCount = 0;
    t.flowing = false;
    for (var o = 0; o < r; o++) {
      n[o].emit("unpipe", this, i);
    }
    return this;
  }
  var a = L(t.pipes, e);
  if (a === -1) {
    return this;
  } else {
    t.pipes.splice(a, 1);
    t.pipesCount -= 1;
    if (t.pipesCount === 1) {
      t.pipes = t.pipes[0];
    }
    e.emit("unpipe", this, i);
    return this;
  }
};
y.prototype.on = function (e, t) {
  var i = c.prototype.on.call(this, e, t);
  if (e === "data") {
    if (this._readableState.flowing !== false) {
      this.resume();
    }
  } else if (e === "readable") {
    var n = this._readableState;
    if (!n.endEmitted && !n.readableListening) {
      n.readableListening = n.needReadable = true;
      n.emittedReadable = false;
      if (n.reading) {
        if (n.length) {
          x(this);
        }
      } else {
        r.nextTick(R, this);
      }
    }
  }
  return i;
};
y.prototype.addListener = y.prototype.on;
y.prototype.resume = function () {
  var e = this._readableState;
  if (!e.flowing) {
    d("resume");
    e.flowing = true;
    (function (e, t) {
      if (!t.resumeScheduled) {
        t.resumeScheduled = true;
        r.nextTick(M, e, t);
      }
    })(this, e);
  }
  return this;
};
y.prototype.pause = function () {
  d("call pause flowing=%j", this._readableState.flowing);
  if (this._readableState.flowing !== false) {
    d("pause");
    this._readableState.flowing = false;
    this.emit("pause");
  }
  return this;
};
y.prototype.wrap = function (e) {
  var t = this;
  var i = this._readableState;
  var n = false;
  e.on("end", function () {
    d("wrapped end");
    if (i.decoder && !i.ended) {
      var e = i.decoder.end();
      if (e && e.length) {
        t.push(e);
      }
    }
    t.push(null);
  });
  e.on("data", function (r) {
    if (!(d("wrapped data"), i.decoder && (r = i.decoder.write(r)), i.objectMode && r == null)) {
      if (i.objectMode || r && r.length) {
        if (!t.push(r)) {
          n = true;
          e.pause();
        }
      }
    }
  });
  for (var r in e) {
    if (this[r] === undefined && typeof e[r] == "function") {
      this[r] = function (t) {
        return function () {
          return e[t].apply(e, arguments);
        };
      }(r);
    }
  }
  for (var o = 0; o < _.length; o++) {
    e.on(_[o], this.emit.bind(this, _[o]));
  }
  this._read = function (t) {
    d("wrapped _read", t);
    if (n) {
      n = false;
      e.resume();
    }
  };
  return this;
};
Object.defineProperty(y.prototype, "readableHighWaterMark", {
  enumerable: false,
  get: function () {
    return this._readableState.highWaterMark;
  }
});
y._fromList = w;