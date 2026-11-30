var n;
var r;
var o;
var a;
var s = require("./core-js-_library.js");
var c = require("./core-js-_global.js");
var u = require("./core-js-_ctx.js");
var l = require("./core-js-_classof.js");
var h = require("./core-js-_export.js");
var f = require("./core-js-_is-object.js");
var d = require("./core-js-_a-function.js");
var p = require("./core-js-_an-instance.js");
var m = require("./core-js-_for-of.js");
var g = require("./core-js-_species-constructor.js");
var _ = require("./core-js-_task.js").set;
var v = require("./core-js-_microtask.js")();
var y = require("./core-js-_new-promise-capability.js");
var b = require("./core-js-_perform.js");
var E = require("./core-js-_user-agent.js");
var T = require("./core-js-_promise-resolve.js");
var A = c.TypeError;
var x = c.process;
var S = x && x.versions;
var C = S && S.v8 || "";
var P = c.Promise;
var R = l(x) == "process";
function M() {}
var O = r = y.f;
var w = !!function () {
  try {
    var e = P.resolve(1);
    var t = (e.constructor = {})[require("./core-js-_wks.js")("species")] = function (e) {
      e(M, M);
    };
    return (R || typeof PromiseRejectionEvent == "function") && e.then(M) instanceof t && C.indexOf("6.6") !== 0 && E.indexOf("Chrome/66") === -1;
  } catch (e) {}
}();
function I(e) {
  var t;
  return !!f(e) && typeof (t = e.then) == "function" && t;
}
function D(e, t) {
  if (!e._n) {
    e._n = true;
    var i = e._c;
    v(function () {
      var n = e._v;
      for (var r = e._s == 1, o = 0, a = function (t) {
          var i;
          var o;
          var a;
          var s = r ? t.ok : t.fail;
          var c = t.resolve;
          var u = t.reject;
          var l = t.domain;
          try {
            if (s) {
              if (!r) {
                if (e._h == 2) {
                  B(e);
                }
                e._h = 1;
              }
              if (s === true) {
                i = n;
              } else {
                if (l) {
                  l.enter();
                }
                i = s(n);
                if (l) {
                  l.exit();
                  a = true;
                }
              }
              if (i === t.promise) {
                u(A("Promise-chain cycle"));
              } else if (o = I(i)) {
                o.call(i, c, u);
              } else {
                c(i);
              }
            } else {
              u(n);
            }
          } catch (e) {
            if (l && !a) {
              l.exit();
            }
            u(e);
          }
        }; i.length > o;) {
        a(i[o++]);
      }
      e._c = [];
      e._n = false;
      if (t && !e._h) {
        L(e);
      }
    });
  }
}
function L(e) {
  _.call(c, function () {
    var t;
    var i;
    var n;
    var r = e._v;
    var o = F(e);
    if (o) {
      t = b(function () {
        if (R) {
          x.emit("unhandledRejection", r, e);
        } else if (i = c.onunhandledrejection) {
          i({
            promise: e,
            reason: r
          });
        } else if ((n = c.console) && n.error) {
          n.error("Unhandled promise rejection", r);
        }
      });
      e._h = R || F(e) ? 2 : 1;
    }
    e._a = undefined;
    if (o && t.e) {
      throw t.v;
    }
  });
}
function F(e) {
  return e._h !== 1 && (e._a || e._c).length === 0;
}
function B(e) {
  _.call(c, function () {
    var t;
    if (R) {
      x.emit("rejectionHandled", e);
    } else if (t = c.onrejectionhandled) {
      t({
        promise: e,
        reason: e._v
      });
    }
  });
}
function N(e) {
  var t = this;
  if (!t._d) {
    t._d = true;
    (t = t._w || t)._v = e;
    t._s = 2;
    t._a ||= t._c.slice();
    D(t, true);
  }
}
var k = function e(t) {
  var i;
  var n = this;
  if (!n._d) {
    n._d = true;
    n = n._w || n;
    try {
      if (n === t) {
        throw A("Promise can't be resolved itself");
      }
      if (i = I(t)) {
        v(function () {
          var r = {
            _w: n,
            _d: false
          };
          try {
            i.call(t, u(e, r, 1), u(N, r, 1));
          } catch (e) {
            N.call(r, e);
          }
        });
      } else {
        n._v = t;
        n._s = 1;
        D(n, false);
      }
    } catch (e) {
      N.call({
        _w: n,
        _d: false
      }, e);
    }
  }
};
if (!w) {
  P = function (e) {
    p(this, P, "Promise", "_h");
    d(e);
    n.call(this);
    try {
      e(u(k, this, 1), u(N, this, 1));
    } catch (e) {
      N.call(this, e);
    }
  };
  (n = function (e) {
    this._c = [];
    this._a = undefined;
    this._s = 0;
    this._d = false;
    this._v = undefined;
    this._h = 0;
    this._n = false;
  }).prototype = require("./core-js-_redefine-all.js")(P.prototype, {
    then: function (e, t) {
      var i = O(g(this, P));
      i.ok = typeof e != "function" || e;
      i.fail = typeof t == "function" && t;
      i.domain = R ? x.domain : undefined;
      this._c.push(i);
      if (this._a) {
        this._a.push(i);
      }
      if (this._s) {
        D(this, false);
      }
      return i.promise;
    },
    catch: function (e) {
      return this.then(undefined, e);
    }
  });
  o = function () {
    var e = new n();
    this.promise = e;
    this.resolve = u(k, e, 1);
    this.reject = u(N, e, 1);
  };
  y.f = O = function (e) {
    if (e === P || e === a) {
      return new o(e);
    } else {
      return r(e);
    }
  };
}
h(h.G + h.W + h.F * !w, {
  Promise: P
});
require("./core-js-_set-to-string-tag.js")(P, "Promise");
require("./core-js-_set-species.js")("Promise");
a = require("./core-js-_core.js").Promise;
h(h.S + h.F * !w, "Promise", {
  reject: function (e) {
    var t = O(this);
    (0, t.reject)(e);
    return t.promise;
  }
});
h(h.S + h.F * (s || !w), "Promise", {
  resolve: function (e) {
    return T(s && this === a ? P : this, e);
  }
});
h(h.S + h.F * (!w || !require("./core-js-_iter-detect.js")(function (e) {
  P.all(e).catch(M);
})), "Promise", {
  all: function (e) {
    var t = this;
    var i = O(t);
    var n = i.resolve;
    var r = i.reject;
    var o = b(function () {
      var i = [];
      var o = 0;
      var a = 1;
      m(e, false, function (e) {
        var s = o++;
        var c = false;
        i.push(undefined);
        a++;
        t.resolve(e).then(function (e) {
          if (!c) {
            c = true;
            i[s] = e;
            if (! --a) {
              n(i);
            }
          }
        }, r);
      });
      if (! --a) {
        n(i);
      }
    });
    if (o.e) {
      r(o.v);
    }
    return i.promise;
  },
  race: function (e) {
    var t = this;
    var i = O(t);
    var n = i.reject;
    var r = b(function () {
      m(e, false, function (e) {
        t.resolve(e).then(i.resolve, n);
      });
    });
    if (r.e) {
      n(r.v);
    }
    return i.promise;
  }
});