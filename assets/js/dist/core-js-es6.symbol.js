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
var r = require("./core-js-_global.js");
var o = require("./core-js-_has.js");
var a = require("./core-js-_descriptors.js");
var s = require("./core-js-_export.js");
var c = require("./core-js-_redefine.js");
var u = require("./core-js-_meta.js").KEY;
var l = require("./core-js-_fails.js");
var h = require("./core-js-_shared.js");
var f = require("./core-js-_set-to-string-tag.js");
var d = require("./core-js-_uid.js");
var p = require("./core-js-_wks.js");
var m = require("./core-js-_wks-ext.js");
var g = require("./core-js-_wks-define.js");
var _ = require("./core-js-_enum-keys.js");
var v = require("./core-js-_is-array.js");
var y = require("./core-js-_an-object.js");
var b = require("./core-js-_is-object.js");
var E = require("./core-js-_to-iobject.js");
var T = require("./core-js-_to-primitive.js");
var A = require("./core-js-_property-desc.js");
var x = require("./core-js-_object-create.js");
var S = require("./core-js-_object-gopn-ext.js");
var C = require("./core-js-_object-gopd.js");
var P = require("./core-js-_object-dp.js");
var R = require("./core-js-_object-keys.js");
var M = C.f;
var O = P.f;
var w = S.f;
var I = r.Symbol;
var D = r.JSON;
var L = D && D.stringify;
var F = p("_hidden");
var B = p("toPrimitive");
var N = {}.propertyIsEnumerable;
var k = h("symbol-registry");
var U = h("symbols");
var V = h("op-symbols");
var G = Object.prototype;
var z = typeof I == "function";
var j = r.QObject;
var H = !j || !j.prototype || !j.prototype.findChild;
var W = a && l(function () {
  return x(O({}, "a", {
    get: function () {
      return O(this, "a", {
        value: 7
      }).a;
    }
  })).a != 7;
}) ? function (e, t, i) {
  var n = M(G, t);
  if (n) {
    delete G[t];
  }
  O(e, t, i);
  if (n && e !== G) {
    O(G, t, n);
  }
} : O;
function X(e) {
  var t = U[e] = x(I.prototype);
  t._k = e;
  return t;
}
var Y = z && n(I.iterator) == "symbol" ? function (e) {
  return n(e) == "symbol";
} : function (e) {
  return e instanceof I;
};
function K(e, t, i) {
  if (e === G) {
    K(V, t, i);
  }
  y(e);
  t = T(t, true);
  y(i);
  if (o(U, t)) {
    if (i.enumerable) {
      if (o(e, F) && e[F][t]) {
        e[F][t] = false;
      }
      i = x(i, {
        enumerable: A(0, false)
      });
    } else {
      if (!o(e, F)) {
        O(e, F, A(1, {}));
      }
      e[F][t] = true;
    }
    return W(e, t, i);
  } else {
    return O(e, t, i);
  }
}
function Q(e, t) {
  y(e);
  var i;
  var n = _(t = E(t));
  for (var r = 0, o = n.length; o > r;) {
    K(e, i = n[r++], t[i]);
  }
  return e;
}
function q(e) {
  var t = N.call(this, e = T(e, true));
  return (this !== G || !o(U, e) || !!o(V, e)) && (!t && !!o(this, e) && !!o(U, e) && (!o(this, F) || !this[F][e]) || t);
}
function Z(e, t) {
  e = E(e);
  t = T(t, true);
  if (e !== G || !o(U, t) || o(V, t)) {
    var i = M(e, t);
    if (!!i && !!o(U, t) && (!o(e, F) || !e[F][t])) {
      i.enumerable = true;
    }
    return i;
  }
}
function J(e) {
  var t;
  for (var i = w(E(e)), n = [], r = 0; i.length > r;) {
    if (!o(U, t = i[r++]) && t != F && t != u) {
      n.push(t);
    }
  }
  return n;
}
function $(e) {
  var t;
  var i = e === G;
  for (var n = w(i ? V : E(e)), r = [], a = 0; n.length > a;) {
    if (!!o(U, t = n[a++]) && (!i || !!o(G, t))) {
      r.push(U[t]);
    }
  }
  return r;
}
if (!z) {
  c((I = function () {
    if (this instanceof I) {
      throw TypeError("Symbol is not a constructor!");
    }
    var e = d(arguments.length > 0 ? arguments[0] : undefined);
    if (a && H) {
      W(G, e, {
        configurable: true,
        set: function t(i) {
          if (this === G) {
            t.call(V, i);
          }
          if (o(this, F) && o(this[F], e)) {
            this[F][e] = false;
          }
          W(this, e, A(1, i));
        }
      });
    }
    return X(e);
  }).prototype, "toString", function () {
    return this._k;
  });
  C.f = Z;
  P.f = K;
  require("./core-js-_object-gopn.js").f = S.f = J;
  require("./core-js-_object-pie.js").f = q;
  require("./core-js-_object-gops.js").f = $;
  if (a && !require("./core-js-_library.js")) {
    c(G, "propertyIsEnumerable", q, true);
  }
  m.f = function (e) {
    return X(p(e));
  };
}
s(s.G + s.W + s.F * !z, {
  Symbol: I
});
for (var ee = "hasInstance,isConcatSpreadable,iterator,match,replace,search,species,split,toPrimitive,toStringTag,unscopables".split(","), te = 0; ee.length > te;) {
  p(ee[te++]);
}
for (var ie = R(p.store), ne = 0; ie.length > ne;) {
  g(ie[ne++]);
}
s(s.S + s.F * !z, "Symbol", {
  for: function (e) {
    if (o(k, e += "")) {
      return k[e];
    } else {
      return k[e] = I(e);
    }
  },
  keyFor: function (e) {
    if (!Y(e)) {
      throw TypeError(e + " is not a symbol!");
    }
    for (var t in k) {
      if (k[t] === e) {
        return t;
      }
    }
  },
  useSetter: function () {
    H = true;
  },
  useSimple: function () {
    H = false;
  }
});
s(s.S + s.F * !z, "Object", {
  create: function (e, t) {
    if (t === undefined) {
      return x(e);
    } else {
      return Q(x(e), t);
    }
  },
  defineProperty: K,
  defineProperties: Q,
  getOwnPropertyDescriptor: Z,
  getOwnPropertyNames: J,
  getOwnPropertySymbols: $
});
if (D) {
  s(s.S + s.F * (!z || l(function () {
    var e = I();
    return L([e]) != "[null]" || L({
      a: e
    }) != "{}" || L(Object(e)) != "{}";
  })), "JSON", {
    stringify: function (e) {
      var t;
      var i;
      var n = [e];
      for (var r = 1; arguments.length > r;) {
        n.push(arguments[r++]);
      }
      i = t = n[1];
      if ((b(t) || e !== undefined) && !Y(e)) {
        if (!v(t)) {
          t = function (e, t) {
            if (typeof i == "function") {
              t = i.call(this, e, t);
            }
            if (!Y(t)) {
              return t;
            }
          };
        }
        n[1] = t;
        return L.apply(D, n);
      }
    }
  });
}
if (!I.prototype[B]) {
  require("./core-js-_hide.js")(I.prototype, B, I.prototype.valueOf);
}
f(I, "Symbol");
f(Math, "Math", true);
f(r.JSON, "JSON", true);