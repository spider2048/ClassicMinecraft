function n(e) {
  return (n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
if (require("./core-js-_descriptors.js")) {
  var r = require("./core-js-_library.js");
  var o = require("./core-js-_global.js");
  var a = require("./core-js-_fails.js");
  var s = require("./core-js-_export.js");
  var c = require("./core-js-_typed.js");
  var u = require("./core-js-_typed-buffer.js");
  var l = require("./core-js-_ctx.js");
  var h = require("./core-js-_an-instance.js");
  var f = require("./core-js-_property-desc.js");
  var d = require("./core-js-_hide.js");
  var p = require("./core-js-_redefine-all.js");
  var m = require("./core-js-_to-integer.js");
  var g = require("./core-js-_to-length.js");
  var _ = require("./core-js-_to-index.js");
  var v = require("./core-js-_to-absolute-index.js");
  var y = require("./core-js-_to-primitive.js");
  var b = require("./core-js-_has.js");
  var E = require("./core-js-_classof.js");
  var T = require("./core-js-_is-object.js");
  var A = require("./core-js-_to-object.js");
  var x = require("./core-js-_is-array-iter.js");
  var S = require("./core-js-_object-create.js");
  var C = require("./core-js-_object-gpo.js");
  var P = require("./core-js-_object-gopn.js").f;
  var R = require("./core-js-core.get-iterator-method.js");
  var M = require("./core-js-_uid.js");
  var O = require("./core-js-_wks.js");
  var w = require("./core-js-_array-methods.js");
  var I = require("./core-js-_array-includes.js");
  var D = require("./core-js-_species-constructor.js");
  var L = require("./core-js-es6.array.iterator.js");
  var F = require("./core-js-_iterators.js");
  var B = require("./core-js-_iter-detect.js");
  var N = require("./core-js-_set-species.js");
  var k = require("./core-js-_array-fill.js");
  var U = require("./core-js-_array-copy-within.js");
  var V = require("./core-js-_object-dp.js");
  var G = require("./core-js-_object-gopd.js");
  var z = V.f;
  var j = G.f;
  var H = o.RangeError;
  var W = o.TypeError;
  var X = o.Uint8Array;
  var Y = Array.prototype;
  var K = u.ArrayBuffer;
  var Q = u.DataView;
  var q = w(0);
  var Z = w(2);
  var J = w(3);
  var $ = w(4);
  var ee = w(5);
  var te = w(6);
  var ie = I(true);
  var ne = I(false);
  var re = L.values;
  var oe = L.keys;
  var ae = L.entries;
  var se = Y.lastIndexOf;
  var ce = Y.reduce;
  var ue = Y.reduceRight;
  var le = Y.join;
  var he = Y.sort;
  var fe = Y.slice;
  var de = Y.toString;
  var pe = Y.toLocaleString;
  var me = O("iterator");
  var ge = O("toStringTag");
  var _e = M("typed_constructor");
  var ve = M("def_constructor");
  var ye = c.CONSTR;
  var be = c.TYPED;
  var Ee = c.VIEW;
  var Te = w(1, function (e, t) {
    return Pe(D(e, e[ve]), t);
  });
  var Ae = a(function () {
    return new X(new Uint16Array([1]).buffer)[0] === 1;
  });
  var xe = !!X && !!X.prototype.set && a(function () {
    new X(1).set({});
  });
  function Se(e, t) {
    var i = m(e);
    if (i < 0 || i % t) {
      throw H("Wrong offset!");
    }
    return i;
  }
  function Ce(e) {
    if (T(e) && be in e) {
      return e;
    }
    throw W(e + " is not a typed array!");
  }
  function Pe(e, t) {
    if (!T(e) || !(_e in e)) {
      throw W("It is not a typed array constructor!");
    }
    return new e(t);
  }
  function Re(e, t) {
    return Me(D(e, e[ve]), t);
  }
  function Me(e, t) {
    for (var i = 0, n = t.length, r = Pe(e, n); n > i;) {
      r[i] = t[i++];
    }
    return r;
  }
  function Oe(e, t, i) {
    z(e, t, {
      get: function () {
        return this._d[i];
      }
    });
  }
  function we(e) {
    var t;
    var i;
    var n;
    var r;
    var o;
    var a;
    var s = A(e);
    var c = arguments.length;
    var u = c > 1 ? arguments[1] : undefined;
    var h = u !== undefined;
    var f = R(s);
    if (f != null && !x(f)) {
      a = f.call(s);
      n = [];
      t = 0;
      for (; !(o = a.next()).done; t++) {
        n.push(o.value);
      }
      s = n;
    }
    if (h && c > 2) {
      u = l(u, arguments[2], 2);
    }
    t = 0;
    i = g(s.length);
    r = Pe(this, i);
    for (; i > t; t++) {
      r[t] = h ? u(s[t], t) : s[t];
    }
    return r;
  }
  function Ie() {
    for (var e = 0, t = arguments.length, i = Pe(this, t); t > e;) {
      i[e] = arguments[e++];
    }
    return i;
  }
  var De = !!X && a(function () {
    pe.call(new X(1));
  });
  function Le() {
    return pe.apply(De ? fe.call(Ce(this)) : Ce(this), arguments);
  }
  var Fe = {
    copyWithin: function (e, t) {
      return U.call(Ce(this), e, t, arguments.length > 2 ? arguments[2] : undefined);
    },
    every: function (e) {
      return $(Ce(this), e, arguments.length > 1 ? arguments[1] : undefined);
    },
    fill: function (e) {
      return k.apply(Ce(this), arguments);
    },
    filter: function (e) {
      return Re(this, Z(Ce(this), e, arguments.length > 1 ? arguments[1] : undefined));
    },
    find: function (e) {
      return ee(Ce(this), e, arguments.length > 1 ? arguments[1] : undefined);
    },
    findIndex: function (e) {
      return te(Ce(this), e, arguments.length > 1 ? arguments[1] : undefined);
    },
    forEach: function (e) {
      q(Ce(this), e, arguments.length > 1 ? arguments[1] : undefined);
    },
    indexOf: function (e) {
      return ne(Ce(this), e, arguments.length > 1 ? arguments[1] : undefined);
    },
    includes: function (e) {
      return ie(Ce(this), e, arguments.length > 1 ? arguments[1] : undefined);
    },
    join: function (e) {
      return le.apply(Ce(this), arguments);
    },
    lastIndexOf: function (e) {
      return se.apply(Ce(this), arguments);
    },
    map: function (e) {
      return Te(Ce(this), e, arguments.length > 1 ? arguments[1] : undefined);
    },
    reduce: function (e) {
      return ce.apply(Ce(this), arguments);
    },
    reduceRight: function (e) {
      return ue.apply(Ce(this), arguments);
    },
    reverse: function () {
      var e;
      var t = Ce(this).length;
      for (var i = Math.floor(t / 2), n = 0; n < i;) {
        e = this[n];
        this[n++] = this[--t];
        this[t] = e;
      }
      return this;
    },
    some: function (e) {
      return J(Ce(this), e, arguments.length > 1 ? arguments[1] : undefined);
    },
    sort: function (e) {
      return he.call(Ce(this), e);
    },
    subarray: function (e, t) {
      var i = Ce(this);
      var n = i.length;
      var r = v(e, n);
      return new (D(i, i[ve]))(i.buffer, i.byteOffset + r * i.BYTES_PER_ELEMENT, g((t === undefined ? n : v(t, n)) - r));
    }
  };
  function Be(e, t) {
    return Re(this, fe.call(Ce(this), e, t));
  }
  function Ne(e) {
    Ce(this);
    var t = Se(arguments[1], 1);
    var i = this.length;
    var n = A(e);
    var r = g(n.length);
    var o = 0;
    if (r + t > i) {
      throw H("Wrong length!");
    }
    while (o < r) {
      this[t + o] = n[o++];
    }
  }
  var ke = {
    entries: function () {
      return ae.call(Ce(this));
    },
    keys: function () {
      return oe.call(Ce(this));
    },
    values: function () {
      return re.call(Ce(this));
    }
  };
  function Ue(e, t) {
    return T(e) && e[be] && n(t) != "symbol" && t in e && String(+t) == String(t);
  }
  function Ve(e, t) {
    if (Ue(e, t = y(t, true))) {
      return f(2, e[t]);
    } else {
      return j(e, t);
    }
  }
  function Ge(e, t, i) {
    if (!Ue(e, t = y(t, true)) || !T(i) || !b(i, "value") || b(i, "get") || b(i, "set") || i.configurable || b(i, "writable") && !i.writable || b(i, "enumerable") && !i.enumerable) {
      return z(e, t, i);
    } else {
      e[t] = i.value;
      return e;
    }
  }
  if (!ye) {
    G.f = Ve;
    V.f = Ge;
  }
  s(s.S + s.F * !ye, "Object", {
    getOwnPropertyDescriptor: Ve,
    defineProperty: Ge
  });
  if (a(function () {
    de.call({});
  })) {
    de = pe = function () {
      return le.call(this);
    };
  }
  var ze = p({}, Fe);
  p(ze, ke);
  d(ze, me, ke.values);
  p(ze, {
    slice: Be,
    set: Ne,
    constructor: function () {},
    toString: de,
    toLocaleString: Le
  });
  Oe(ze, "buffer", "b");
  Oe(ze, "byteOffset", "o");
  Oe(ze, "byteLength", "l");
  Oe(ze, "length", "e");
  z(ze, ge, {
    get: function () {
      return this[be];
    }
  });
  module.exports = function (e, t, i, n) {
    var u = e + ((n = !!n) ? "Clamped" : "") + "Array";
    var l = "get" + e;
    var f = "set" + e;
    var p = o[u];
    var m = p || {};
    var v = p && C(p);
    var y = !p || !c.ABV;
    var b = {};
    var A = p && p.prototype;
    function x(e, i) {
      z(e, i, {
        get: function () {
          return function (e, i) {
            var n = e._d;
            return n.v[l](i * t + n.o, Ae);
          }(this, i);
        },
        set: function (e) {
          return function (e, i, r) {
            var o = e._d;
            if (n) {
              r = (r = Math.round(r)) < 0 ? 0 : r > 255 ? 255 : r & 255;
            }
            o.v[f](i * t + o.o, r, Ae);
          }(this, i, e);
        },
        enumerable: true
      });
    }
    if (y) {
      p = i(function (e, i, n, r) {
        h(e, p, u, "_d");
        var o;
        var a;
        var s;
        var c;
        var l = 0;
        var f = 0;
        if (T(i)) {
          if (!(i instanceof K) && (c = E(i)) != "ArrayBuffer" && c != "SharedArrayBuffer") {
            if (be in i) {
              return Me(p, i);
            } else {
              return we.call(p, i);
            }
          }
          o = i;
          f = Se(n, t);
          var m = i.byteLength;
          if (r === undefined) {
            if (m % t) {
              throw H("Wrong length!");
            }
            if ((a = m - f) < 0) {
              throw H("Wrong length!");
            }
          } else if ((a = g(r) * t) + f > m) {
            throw H("Wrong length!");
          }
          s = a / t;
        } else {
          s = _(i);
          o = new K(a = s * t);
        }
        for (d(e, "_d", {
          b: o,
          o: f,
          l: a,
          e: s,
          v: new Q(o)
        }); l < s;) {
          x(e, l++);
        }
      });
      A = p.prototype = S(ze);
      d(A, "constructor", p);
    } else if (!a(function () {
      p(1);
    }) || !a(function () {
      new p(-1);
    }) || !B(function (e) {
      new p();
      new p(null);
      new p(1.5);
      new p(e);
    }, true)) {
      p = i(function (e, i, n, r) {
        var o;
        h(e, p, u);
        if (T(i)) {
          if (i instanceof K || (o = E(i)) == "ArrayBuffer" || o == "SharedArrayBuffer") {
            if (r !== undefined) {
              return new m(i, Se(n, t), r);
            } else if (n !== undefined) {
              return new m(i, Se(n, t));
            } else {
              return new m(i);
            }
          } else if (be in i) {
            return Me(p, i);
          } else {
            return we.call(p, i);
          }
        } else {
          return new m(_(i));
        }
      });
      q(v !== Function.prototype ? P(m).concat(P(v)) : P(m), function (e) {
        if (!(e in p)) {
          d(p, e, m[e]);
        }
      });
      p.prototype = A;
      if (!r) {
        A.constructor = p;
      }
    }
    var R = A[me];
    var M = !!R && (R.name == "values" || R.name == null);
    var O = ke.values;
    d(p, _e, true);
    d(A, be, u);
    d(A, Ee, true);
    d(A, ve, p);
    if (!(n ? new p(1)[ge] == u : ge in A)) {
      z(A, ge, {
        get: function () {
          return u;
        }
      });
    }
    b[u] = p;
    s(s.G + s.W + s.F * (p != m), b);
    s(s.S, u, {
      BYTES_PER_ELEMENT: t
    });
    s(s.S + s.F * a(function () {
      m.of.call(p, 1);
    }), u, {
      from: we,
      of: Ie
    });
    if (!("BYTES_PER_ELEMENT" in A)) {
      d(A, "BYTES_PER_ELEMENT", t);
    }
    s(s.P, u, Fe);
    N(u);
    s(s.P + s.F * xe, u, {
      set: Ne
    });
    s(s.P + s.F * !M, u, ke);
    if (!r && A.toString != de) {
      A.toString = de;
    }
    s(s.P + s.F * a(function () {
      new p(1).slice();
    }), u, {
      slice: Be
    });
    s(s.P + s.F * (a(function () {
      return [1, 2].toLocaleString() != new p([1, 2]).toLocaleString();
    }) || !a(function () {
      A.toLocaleString.call([1, 2]);
    })), u, {
      toLocaleString: Le
    });
    F[u] = M ? R : O;
    if (!r && !M) {
      d(A, me, O);
    }
  };
} else {
  module.exports = function () {};
}