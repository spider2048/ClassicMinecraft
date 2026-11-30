var e = require("./webpack-module-polyfill.js")(module);
var t = require("./es6-promise-alias.js");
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
(function (n) {
  "use strict";

  var r;
  var o = Object.prototype;
  var a = o.hasOwnProperty;
  var s = typeof Symbol == "function" ? Symbol : {};
  var c = s.iterator || "@@iterator";
  var u = s.asyncIterator || "@@asyncIterator";
  var l = s.toStringTag || "@@toStringTag";
  var h = i(e) === "object";
  var f = n.regeneratorRuntime;
  if (f) {
    if (h) {
      e.exports = f;
    }
  } else {
    (f = n.regeneratorRuntime = h ? e.exports : {}).wrap = T;
    var d = "suspendedStart";
    var p = "suspendedYield";
    var m = "executing";
    var g = "completed";
    var _ = {};
    var v = {
      [c]: function () {
        return this;
      }
    };
    var y = Object.getPrototypeOf;
    var b = y && y(y(D([])));
    if (b && b !== o && a.call(b, c)) {
      v = b;
    }
    var E = C.prototype = x.prototype = Object.create(v);
    S.prototype = E.constructor = C;
    C.constructor = S;
    C[l] = S.displayName = "GeneratorFunction";
    f.isGeneratorFunction = function (e) {
      var t = typeof e == "function" && e.constructor;
      return !!t && (t === S || (t.displayName || t.name) === "GeneratorFunction");
    };
    f.mark = function (e) {
      if (Object.setPrototypeOf) {
        Object.setPrototypeOf(e, C);
      } else {
        e.__proto__ = C;
        if (!(l in e)) {
          e[l] = "GeneratorFunction";
        }
      }
      e.prototype = Object.create(E);
      return e;
    };
    f.awrap = function (e) {
      return {
        __await: e
      };
    };
    P(R.prototype);
    R.prototype[u] = function () {
      return this;
    };
    f.AsyncIterator = R;
    f.async = function (e, t, i, n) {
      var r = new R(T(e, t, i, n));
      if (f.isGeneratorFunction(t)) {
        return r;
      } else {
        return r.next().then(function (e) {
          if (e.done) {
            return e.value;
          } else {
            return r.next();
          }
        });
      }
    };
    P(E);
    E[l] = "Generator";
    E[c] = function () {
      return this;
    };
    E.toString = function () {
      return "[object Generator]";
    };
    f.keys = function (e) {
      var t = [];
      for (var i in e) {
        t.push(i);
      }
      t.reverse();
      return function i() {
        while (t.length) {
          var n = t.pop();
          if (n in e) {
            i.value = n;
            i.done = false;
            return i;
          }
        }
        i.done = true;
        return i;
      };
    };
    f.values = D;
    I.prototype = {
      constructor: I,
      reset: function (e) {
        this.prev = 0;
        this.next = 0;
        this.sent = this._sent = r;
        this.done = false;
        this.delegate = null;
        this.method = "next";
        this.arg = r;
        this.tryEntries.forEach(w);
        if (!e) {
          for (var t in this) {
            if (t.charAt(0) === "t" && a.call(this, t) && !isNaN(+t.slice(1))) {
              this[t] = r;
            }
          }
        }
      },
      stop: function () {
        this.done = true;
        var e = this.tryEntries[0].completion;
        if (e.type === "throw") {
          throw e.arg;
        }
        return this.rval;
      },
      dispatchException: function (e) {
        if (this.done) {
          throw e;
        }
        var t = this;
        function i(i, n) {
          s.type = "throw";
          s.arg = e;
          t.next = i;
          if (n) {
            t.method = "next";
            t.arg = r;
          }
          return !!n;
        }
        for (var n = this.tryEntries.length - 1; n >= 0; --n) {
          var o = this.tryEntries[n];
          var s = o.completion;
          if (o.tryLoc === "root") {
            return i("end");
          }
          if (o.tryLoc <= this.prev) {
            var c = a.call(o, "catchLoc");
            var u = a.call(o, "finallyLoc");
            if (c && u) {
              if (this.prev < o.catchLoc) {
                return i(o.catchLoc, true);
              }
              if (this.prev < o.finallyLoc) {
                return i(o.finallyLoc);
              }
            } else if (c) {
              if (this.prev < o.catchLoc) {
                return i(o.catchLoc, true);
              }
            } else {
              if (!u) {
                throw new Error("try statement without catch or finally");
              }
              if (this.prev < o.finallyLoc) {
                return i(o.finallyLoc);
              }
            }
          }
        }
      },
      abrupt: function (e, t) {
        for (var i = this.tryEntries.length - 1; i >= 0; --i) {
          var n = this.tryEntries[i];
          if (n.tryLoc <= this.prev && a.call(n, "finallyLoc") && this.prev < n.finallyLoc) {
            var r = n;
            break;
          }
        }
        if (r && (e === "break" || e === "continue") && r.tryLoc <= t && t <= r.finallyLoc) {
          r = null;
        }
        var o = r ? r.completion : {};
        o.type = e;
        o.arg = t;
        if (r) {
          this.method = "next";
          this.next = r.finallyLoc;
          return _;
        } else {
          return this.complete(o);
        }
      },
      complete: function (e, t) {
        if (e.type === "throw") {
          throw e.arg;
        }
        if (e.type === "break" || e.type === "continue") {
          this.next = e.arg;
        } else if (e.type === "return") {
          this.rval = this.arg = e.arg;
          this.method = "return";
          this.next = "end";
        } else if (e.type === "normal" && t) {
          this.next = t;
        }
        return _;
      },
      finish: function (e) {
        for (var t = this.tryEntries.length - 1; t >= 0; --t) {
          var i = this.tryEntries[t];
          if (i.finallyLoc === e) {
            this.complete(i.completion, i.afterLoc);
            w(i);
            return _;
          }
        }
      },
      catch: function (e) {
        for (var t = this.tryEntries.length - 1; t >= 0; --t) {
          var i = this.tryEntries[t];
          if (i.tryLoc === e) {
            var n = i.completion;
            if (n.type === "throw") {
              var r = n.arg;
              w(i);
            }
            return r;
          }
        }
        throw new Error("illegal catch attempt");
      },
      delegateYield: function (e, t, i) {
        this.delegate = {
          iterator: D(e),
          resultName: t,
          nextLoc: i
        };
        if (this.method === "next") {
          this.arg = r;
        }
        return _;
      }
    };
  }
  function T(e, t, i, n) {
    var r = t && t.prototype instanceof x ? t : x;
    var o = Object.create(r.prototype);
    var a = new I(n || []);
    o._invoke = function (e, t, i) {
      var n = d;
      return function (r, o) {
        if (n === m) {
          throw new Error("Generator is already running");
        }
        if (n === g) {
          if (r === "throw") {
            throw o;
          }
          return L();
        }
        i.method = r;
        i.arg = o;
        while (true) {
          var a = i.delegate;
          if (a) {
            var s = M(a, i);
            if (s) {
              if (s === _) {
                continue;
              }
              return s;
            }
          }
          if (i.method === "next") {
            i.sent = i._sent = i.arg;
          } else if (i.method === "throw") {
            if (n === d) {
              n = g;
              throw i.arg;
            }
            i.dispatchException(i.arg);
          } else if (i.method === "return") {
            i.abrupt("return", i.arg);
          }
          n = m;
          var c = A(e, t, i);
          if (c.type === "normal") {
            n = i.done ? g : p;
            if (c.arg === _) {
              continue;
            }
            return {
              value: c.arg,
              done: i.done
            };
          }
          if (c.type === "throw") {
            n = g;
            i.method = "throw";
            i.arg = c.arg;
          }
        }
      };
    }(e, i, a);
    return o;
  }
  function A(e, t, i) {
    try {
      return {
        type: "normal",
        arg: e.call(t, i)
      };
    } catch (e) {
      return {
        type: "throw",
        arg: e
      };
    }
  }
  function x() {}
  function S() {}
  function C() {}
  function P(e) {
    ["next", "throw", "return"].forEach(function (t) {
      e[t] = function (e) {
        return this._invoke(t, e);
      };
    });
  }
  function R(e) {
    var n;
    this._invoke = function (r, o) {
      function s() {
        return new t(function (n, s) {
          (function n(r, o, s, c) {
            var u = A(e[r], e, o);
            if (u.type !== "throw") {
              var l = u.arg;
              var h = l.value;
              if (h && i(h) === "object" && a.call(h, "__await")) {
                return t.resolve(h.__await).then(function (e) {
                  n("next", e, s, c);
                }, function (e) {
                  n("throw", e, s, c);
                });
              } else {
                return t.resolve(h).then(function (e) {
                  l.value = e;
                  s(l);
                }, function (e) {
                  return n("throw", e, s, c);
                });
              }
            }
            c(u.arg);
          })(r, o, n, s);
        });
      }
      return n = n ? n.then(s, s) : s();
    };
  }
  function M(e, t) {
    var i = e.iterator[t.method];
    if (i === r) {
      t.delegate = null;
      if (t.method === "throw") {
        if (e.iterator.return && (t.method = "return", t.arg = r, M(e, t), t.method === "throw")) {
          return _;
        }
        t.method = "throw";
        t.arg = new TypeError("The iterator does not provide a 'throw' method");
      }
      return _;
    }
    var n = A(i, e.iterator, t.arg);
    if (n.type === "throw") {
      t.method = "throw";
      t.arg = n.arg;
      t.delegate = null;
      return _;
    }
    var o = n.arg;
    if (o) {
      if (o.done) {
        t[e.resultName] = o.value;
        t.next = e.nextLoc;
        if (t.method !== "return") {
          t.method = "next";
          t.arg = r;
        }
        t.delegate = null;
        return _;
      } else {
        return o;
      }
    } else {
      t.method = "throw";
      t.arg = new TypeError("iterator result is not an object");
      t.delegate = null;
      return _;
    }
  }
  function O(e) {
    var t = {
      tryLoc: e[0]
    };
    if (1 in e) {
      t.catchLoc = e[1];
    }
    if (2 in e) {
      t.finallyLoc = e[2];
      t.afterLoc = e[3];
    }
    this.tryEntries.push(t);
  }
  function w(e) {
    var t = e.completion || {};
    t.type = "normal";
    delete t.arg;
    e.completion = t;
  }
  function I(e) {
    this.tryEntries = [{
      tryLoc: "root"
    }];
    e.forEach(O, this);
    this.reset(true);
  }
  function D(e) {
    if (e) {
      var t = e[c];
      if (t) {
        return t.call(e);
      }
      if (typeof e.next == "function") {
        return e;
      }
      if (!isNaN(e.length)) {
        var i = -1;
        var n = function t() {
          while (++i < e.length) {
            if (a.call(e, i)) {
              t.value = e[i];
              t.done = false;
              return t;
            }
          }
          t.value = r;
          t.done = true;
          return t;
        };
        return n.next = n;
      }
    }
    return {
      next: L
    };
  }
  function L() {
    return {
      value: r,
      done: true
    };
  }
})(function () {
  return this || (typeof self == "undefined" ? "undefined" : i(self)) === "object" && self;
}() || Function("return this")());