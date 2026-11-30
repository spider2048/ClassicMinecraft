function i(e) {
  return (i = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
function n() {
  this._events = this._events || {};
  this._maxListeners = this._maxListeners || undefined;
}
function r(e) {
  return typeof e == "function";
}
function o(e) {
  return i(e) === "object" && e !== null;
}
function a(e) {
  return e === undefined;
}
module.exports = n;
n.EventEmitter = n;
n.prototype._events = undefined;
n.prototype._maxListeners = undefined;
n.defaultMaxListeners = 10;
n.prototype.setMaxListeners = function (e) {
  if (typeof e != "number" || e < 0 || isNaN(e)) {
    throw TypeError("n must be a positive number");
  }
  this._maxListeners = e;
  return this;
};
n.prototype.emit = function (e) {
  var t;
  var i;
  var n;
  var s;
  var c;
  var u;
  this._events ||= {};
  if (e === "error" && (!this._events.error || o(this._events.error) && !this._events.error.length)) {
    if ((t = arguments[1]) instanceof Error) {
      throw t;
    }
    var l = new Error("Uncaught, unspecified \"error\" event. (" + t + ")");
    l.context = t;
    throw l;
  }
  if (a(i = this._events[e])) {
    return false;
  }
  if (r(i)) {
    switch (arguments.length) {
      case 1:
        i.call(this);
        break;
      case 2:
        i.call(this, arguments[1]);
        break;
      case 3:
        i.call(this, arguments[1], arguments[2]);
        break;
      default:
        s = Array.prototype.slice.call(arguments, 1);
        i.apply(this, s);
    }
  } else if (o(i)) {
    s = Array.prototype.slice.call(arguments, 1);
    n = (u = i.slice()).length;
    c = 0;
    for (; c < n; c++) {
      u[c].apply(this, s);
    }
  }
  return true;
};
n.prototype.addListener = function (e, t) {
  var i;
  if (!r(t)) {
    throw TypeError("listener must be a function");
  }
  this._events ||= {};
  if (this._events.newListener) {
    this.emit("newListener", e, r(t.listener) ? t.listener : t);
  }
  if (this._events[e]) {
    if (o(this._events[e])) {
      this._events[e].push(t);
    } else {
      this._events[e] = [this._events[e], t];
    }
  } else {
    this._events[e] = t;
  }
  if (o(this._events[e]) && !this._events[e].warned && (i = a(this._maxListeners) ? n.defaultMaxListeners : this._maxListeners) && i > 0 && this._events[e].length > i) {
    this._events[e].warned = true;
    console.error("(node) warning: possible EventEmitter memory leak detected. %d listeners added. Use emitter.setMaxListeners() to increase limit.", this._events[e].length);
    if (typeof console.trace == "function") {
      console.trace();
    }
  }
  return this;
};
n.prototype.on = n.prototype.addListener;
n.prototype.once = function (e, t) {
  if (!r(t)) {
    throw TypeError("listener must be a function");
  }
  var i = false;
  function n() {
    this.removeListener(e, n);
    if (!i) {
      i = true;
      t.apply(this, arguments);
    }
  }
  n.listener = t;
  this.on(e, n);
  return this;
};
n.prototype.removeListener = function (e, t) {
  var i;
  var n;
  var a;
  var s;
  if (!r(t)) {
    throw TypeError("listener must be a function");
  }
  if (!this._events || !this._events[e]) {
    return this;
  }
  a = (i = this._events[e]).length;
  n = -1;
  if (i === t || r(i.listener) && i.listener === t) {
    delete this._events[e];
    if (this._events.removeListener) {
      this.emit("removeListener", e, t);
    }
  } else if (o(i)) {
    for (s = a; s-- > 0;) {
      if (i[s] === t || i[s].listener && i[s].listener === t) {
        n = s;
        break;
      }
    }
    if (n < 0) {
      return this;
    }
    if (i.length === 1) {
      i.length = 0;
      delete this._events[e];
    } else {
      i.splice(n, 1);
    }
    if (this._events.removeListener) {
      this.emit("removeListener", e, t);
    }
  }
  return this;
};
n.prototype.removeAllListeners = function (e) {
  var t;
  var i;
  if (!this._events) {
    return this;
  }
  if (!this._events.removeListener) {
    if (arguments.length === 0) {
      this._events = {};
    } else if (this._events[e]) {
      delete this._events[e];
    }
    return this;
  }
  if (arguments.length === 0) {
    for (t in this._events) {
      if (t !== "removeListener") {
        this.removeAllListeners(t);
      }
    }
    this.removeAllListeners("removeListener");
    this._events = {};
    return this;
  }
  if (r(i = this._events[e])) {
    this.removeListener(e, i);
  } else if (i) {
    while (i.length) {
      this.removeListener(e, i[i.length - 1]);
    }
  }
  delete this._events[e];
  return this;
};
n.prototype.listeners = function (e) {
  if (this._events && this._events[e]) {
    if (r(this._events[e])) {
      return [this._events[e]];
    } else {
      return this._events[e].slice();
    }
  } else {
    return [];
  }
};
n.prototype.listenerCount = function (e) {
  if (this._events) {
    var t = this._events[e];
    if (r(t)) {
      return 1;
    }
    if (t) {
      return t.length;
    }
  }
  return 0;
};
n.listenerCount = function (e, t) {
  return e.listenerCount(t);
};