var n = require("./process-browser.js");
var r = require("./core-js-global.js");
var o;
var a;
var s;
function c(e) {
  return (c = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
/*!
 * @overview es6-promise - a tiny implementation of Promises/A+.
 * @copyright Copyright (c) 2014 Yehuda Katz, Tom Dale, Stefan Penner and contributors (Conversion to ES6 API by Jake Archibald)
 * @license   Licensed under MIT license
 *            See https://raw.githubusercontent.com/stefanpenner/es6-promise/master/LICENSE
 * @version   3.3.1
 */
/*!
 * @overview es6-promise - a tiny implementation of Promises/A+.
 * @copyright Copyright (c) 2014 Yehuda Katz, Tom Dale, Stefan Penner and contributors (Conversion to ES6 API by Jake Archibald)
 * @license   Licensed under MIT license
 *            See https://raw.githubusercontent.com/stefanpenner/es6-promise/master/LICENSE
 * @version   3.3.1
 */
s = function () {
  "use strict";

  function e(e) {
    return typeof e == "function";
  }
  var t = Array.isArray ? Array.isArray : function (e) {
    return Object.prototype.toString.call(e) === "[object Array]";
  };
  var o = 0;
  var a = undefined;
  var s = undefined;
  function u(e, t) {
    g[o] = e;
    g[o + 1] = t;
    if ((o += 2) === 2) {
      if (s) {
        s(_);
      } else {
        T();
      }
    }
  }
  var l = typeof window != "undefined" ? window : undefined;
  var h = l || {};
  var f = h.MutationObserver || h.WebKitMutationObserver;
  var d = typeof self == "undefined" && n !== undefined && {}.toString.call(n) === "[object process]";
  var p = typeof Uint8ClampedArray != "undefined" && typeof importScripts != "undefined" && typeof MessageChannel != "undefined";
  function m() {
    var e = setTimeout;
    return function () {
      return e(_, 1);
    };
  }
  var g = new Array(1000);
  function _() {
    for (var e = 0; e < o; e += 2) {
      (0, g[e])(g[e + 1]);
      g[e] = undefined;
      g[e + 1] = undefined;
    }
    o = 0;
  }
  var v;
  var y;
  var b;
  var E;
  var T = undefined;
  function A(e, t) {
    var i = arguments;
    var n = this;
    var r = new this.constructor(C);
    if (r[S] === undefined) {
      j(r);
    }
    var o;
    var a = n._state;
    if (a) {
      o = i[a - 1];
      u(function () {
        return G(a, r, o, n._result);
      });
    } else {
      N(n, r, e, t);
    }
    return r;
  }
  function x(e) {
    if (e && c(e) === "object" && e.constructor === this) {
      return e;
    }
    var t = new this(C);
    D(t, e);
    return t;
  }
  if (d) {
    T = function () {
      return n.nextTick(_);
    };
  } else if (f) {
    y = 0;
    b = new f(_);
    E = document.createTextNode("");
    b.observe(E, {
      characterData: true
    });
    T = function () {
      E.data = y = ++y % 2;
    };
  } else if (p) {
    (v = new MessageChannel()).port1.onmessage = _;
    T = function () {
      return v.port2.postMessage(0);
    };
  } else {
    T = l === undefined ? function () {
      try {
        var e = require("./395.js");
        a = e.runOnLoop || e.runOnContext;
        return function () {
          a(_);
        };
      } catch (e) {
        return m();
      }
    }() : m();
  }
  var S = Math.random().toString(36).substring(16);
  function C() {}
  var P = undefined;
  var R = 1;
  var M = 2;
  var O = new U();
  function w(e) {
    try {
      return e.then;
    } catch (e) {
      O.error = e;
      return O;
    }
  }
  function I(t, i, n) {
    if (i.constructor === t.constructor && n === A && i.constructor.resolve === x) {
      (function (e, t) {
        if (t._state === R) {
          F(e, t._result);
        } else if (t._state === M) {
          B(e, t._result);
        } else {
          N(t, undefined, function (t) {
            return D(e, t);
          }, function (t) {
            return B(e, t);
          });
        }
      })(t, i);
    } else if (n === O) {
      B(t, O.error);
    } else if (n === undefined) {
      F(t, i);
    } else if (e(n)) {
      (function (e, t, i) {
        u(function (e) {
          var n = false;
          var r = function (e, t, i, n) {
            try {
              e.call(t, i, n);
            } catch (e) {
              return e;
            }
          }(i, t, function (i) {
            if (!n) {
              n = true;
              if (t !== i) {
                D(e, i);
              } else {
                F(e, i);
              }
            }
          }, function (t) {
            if (!n) {
              n = true;
              B(e, t);
            }
          }, e._label);
          if (!n && r) {
            n = true;
            B(e, r);
          }
        }, e);
      })(t, i, n);
    } else {
      F(t, i);
    }
  }
  function D(e, t) {
    var i;
    if (e === t) {
      B(e, new TypeError("You cannot resolve a promise with itself"));
    } else if (typeof (i = t) == "function" || c(i) === "object" && i !== null) {
      I(e, t, w(t));
    } else {
      F(e, t);
    }
  }
  function L(e) {
    if (e._onerror) {
      e._onerror(e._result);
    }
    k(e);
  }
  function F(e, t) {
    if (e._state === P) {
      e._result = t;
      e._state = R;
      if (e._subscribers.length !== 0) {
        u(k, e);
      }
    }
  }
  function B(e, t) {
    if (e._state === P) {
      e._state = M;
      e._result = t;
      u(L, e);
    }
  }
  function N(e, t, i, n) {
    var r = e._subscribers;
    var o = r.length;
    e._onerror = null;
    r[o] = t;
    r[o + R] = i;
    r[o + M] = n;
    if (o === 0 && e._state) {
      u(k, e);
    }
  }
  function k(e) {
    var t = e._subscribers;
    var i = e._state;
    if (t.length !== 0) {
      var n = undefined;
      var r = undefined;
      var o = e._result;
      for (var a = 0; a < t.length; a += 3) {
        n = t[a];
        r = t[a + i];
        if (n) {
          G(i, n, r, o);
        } else {
          r(o);
        }
      }
      e._subscribers.length = 0;
    }
  }
  function U() {
    this.error = null;
  }
  var V = new U();
  function G(t, i, n, r) {
    var o = e(n);
    var a = undefined;
    var s = undefined;
    var c = undefined;
    var u = undefined;
    if (o) {
      if ((a = function (e, t) {
        try {
          return e(t);
        } catch (e) {
          V.error = e;
          return V;
        }
      }(n, r)) === V) {
        u = true;
        s = a.error;
        a = null;
      } else {
        c = true;
      }
      if (i === a) {
        B(i, new TypeError("A promises callback cannot return that same promise."));
        return;
      }
    } else {
      a = r;
      c = true;
    }
    if (i._state === P) {
      if (o && c) {
        D(i, a);
      } else if (u) {
        B(i, s);
      } else if (t === R) {
        F(i, a);
      } else if (t === M) {
        B(i, a);
      }
    }
  }
  var z = 0;
  function j(e) {
    e[S] = z++;
    e._state = undefined;
    e._result = undefined;
    e._subscribers = [];
  }
  function H(e, i) {
    this._instanceConstructor = e;
    this.promise = new e(C);
    if (!this.promise[S]) {
      j(this.promise);
    }
    if (t(i)) {
      this._input = i;
      this.length = i.length;
      this._remaining = i.length;
      this._result = new Array(this.length);
      if (this.length === 0) {
        F(this.promise, this._result);
      } else {
        this.length = this.length || 0;
        this._enumerate();
        if (this._remaining === 0) {
          F(this.promise, this._result);
        }
      }
    } else {
      B(this.promise, new Error("Array Methods must be provided an Array"));
    }
  }
  function W(e) {
    this[S] = z++;
    this._result = this._state = undefined;
    this._subscribers = [];
    if (C !== e) {
      if (typeof e != "function") {
        (function () {
          throw new TypeError("You must pass a resolver function as the first argument to the promise constructor");
        })();
      }
      if (this instanceof W) {
        (function (e, t) {
          try {
            t(function (t) {
              D(e, t);
            }, function (t) {
              B(e, t);
            });
          } catch (t) {
            B(e, t);
          }
        })(this, e);
      } else {
        (function () {
          throw new TypeError("Failed to construct 'Promise': Please use the 'new' operator, this object constructor cannot be called as a function.");
        })();
      }
    }
  }
  function X() {
    var e = undefined;
    if (r !== undefined) {
      e = r;
    } else if (typeof self != "undefined") {
      e = self;
    } else {
      try {
        e = Function("return this")();
      } catch (e) {
        throw new Error("polyfill failed because global object is unavailable in this environment");
      }
    }
    var t = e.Promise;
    if (t) {
      var i = null;
      try {
        i = Object.prototype.toString.call(t.resolve());
      } catch (e) {}
      if (i === "[object Promise]" && !t.cast) {
        return;
      }
    }
    e.Promise = W;
  }
  H.prototype._enumerate = function () {
    for (var e = this.length, t = this._input, i = 0; this._state === P && i < e; i++) {
      this._eachEntry(t[i], i);
    }
  };
  H.prototype._eachEntry = function (e, t) {
    var i = this._instanceConstructor;
    var n = i.resolve;
    if (n === x) {
      var r = w(e);
      if (r === A && e._state !== P) {
        this._settledAt(e._state, t, e._result);
      } else if (typeof r != "function") {
        this._remaining--;
        this._result[t] = e;
      } else if (i === W) {
        var o = new i(C);
        I(o, e, r);
        this._willSettleAt(o, t);
      } else {
        this._willSettleAt(new i(function (t) {
          return t(e);
        }), t);
      }
    } else {
      this._willSettleAt(n(e), t);
    }
  };
  H.prototype._settledAt = function (e, t, i) {
    var n = this.promise;
    if (n._state === P) {
      this._remaining--;
      if (e === M) {
        B(n, i);
      } else {
        this._result[t] = i;
      }
    }
    if (this._remaining === 0) {
      F(n, this._result);
    }
  };
  H.prototype._willSettleAt = function (e, t) {
    var i = this;
    N(e, undefined, function (e) {
      return i._settledAt(R, t, e);
    }, function (e) {
      return i._settledAt(M, t, e);
    });
  };
  W.all = function (e) {
    return new H(this, e).promise;
  };
  W.race = function (e) {
    var i = this;
    if (t(e)) {
      return new i(function (t, n) {
        for (var r = e.length, o = 0; o < r; o++) {
          i.resolve(e[o]).then(t, n);
        }
      });
    } else {
      return new i(function (e, t) {
        return t(new TypeError("You must pass an array to race."));
      });
    }
  };
  W.resolve = x;
  W.reject = function (e) {
    var t = new this(C);
    B(t, e);
    return t;
  };
  W._setScheduler = function (e) {
    s = e;
  };
  W._setAsap = function (e) {
    u = e;
  };
  W._asap = u;
  W.prototype = {
    constructor: W,
    then: A,
    catch: function (e) {
      return this.then(null, e);
    }
  };
  X();
  W.polyfill = X;
  W.Promise = W;
  return W;
};
if (c(exports) === "object" && module !== undefined) {
  module.exports = s();
} else if ((a = typeof (o = s) == "function" ? o.call(exports, require, exports, module) : o) !== undefined) {
  module.exports = a;
}