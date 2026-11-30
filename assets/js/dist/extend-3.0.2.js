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
var r = Object.prototype.hasOwnProperty;
var o = Object.prototype.toString;
var a = Object.defineProperty;
var s = Object.getOwnPropertyDescriptor;
function c(e) {
  if (typeof Array.isArray == "function") {
    return Array.isArray(e);
  } else {
    return o.call(e) === "[object Array]";
  }
}
function u(e) {
  if (!e || o.call(e) !== "[object Object]") {
    return false;
  }
  var t;
  var i = r.call(e, "constructor");
  var n = e.constructor && e.constructor.prototype && r.call(e.constructor.prototype, "isPrototypeOf");
  if (e.constructor && !i && !n) {
    return false;
  }
  for (t in e);
  return t === undefined || r.call(e, t);
}
function l(e, t) {
  if (a && t.name === "__proto__") {
    a(e, t.name, {
      enumerable: true,
      configurable: true,
      value: t.newValue,
      writable: true
    });
  } else {
    e[t.name] = t.newValue;
  }
}
function h(e, t) {
  if (t === "__proto__") {
    if (!r.call(e, t)) {
      return;
    }
    if (s) {
      return s(e, t).value;
    }
  }
  return e[t];
}
module.exports = function e() {
  var t;
  var i;
  var r;
  var o;
  var a;
  var s;
  var f = arguments[0];
  var d = 1;
  var p = arguments.length;
  var m = false;
  if (typeof f == "boolean") {
    m = f;
    f = arguments[1] || {};
    d = 2;
  }
  if (f == null || n(f) !== "object" && typeof f != "function") {
    f = {};
  }
  for (; d < p; ++d) {
    if ((t = arguments[d]) != null) {
      for (i in t) {
        r = h(f, i);
        if (f !== (o = h(t, i))) {
          if (m && o && (u(o) || (a = c(o)))) {
            if (a) {
              a = false;
              s = r && c(r) ? r : [];
            } else {
              s = r && u(r) ? r : {};
            }
            l(f, {
              name: i,
              newValue: e(m, s, o)
            });
          } else if (o !== undefined) {
            l(f, {
              name: i,
              newValue: o
            });
          }
        }
      }
    }
  }
  return f;
};