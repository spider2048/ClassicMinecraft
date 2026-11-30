var e = require("./core-js-global.js");
var n = require("./process-browser.js");
function r(e) {
  return (r = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
var o = /%[sdj%]/g;
exports.format = function (e) {
  if (!v(e)) {
    var t = [];
    for (var i = 0; i < arguments.length; i++) {
      t.push(c(arguments[i]));
    }
    return t.join(" ");
  }
  i = 1;
  for (var n = arguments, r = n.length, a = String(e).replace(o, function (e) {
      if (e === "%%") {
        return "%";
      }
      if (i >= r) {
        return e;
      }
      switch (e) {
        case "%s":
          return String(n[i++]);
        case "%d":
          return Number(n[i++]);
        case "%j":
          try {
            return JSON.stringify(n[i++]);
          } catch (e) {
            return "[Circular]";
          }
        default:
          return e;
      }
    }), s = n[i]; i < r; s = n[++i]) {
    if (g(s) || !E(s)) {
      a += " " + s;
    } else {
      a += " " + c(s);
    }
  }
  return a;
};
exports.deprecate = function (i, r) {
  if (y(e.process)) {
    return function () {
      return exports.deprecate(i, r).apply(this, arguments);
    };
  }
  if (n.noDeprecation === true) {
    return i;
  }
  var o = false;
  return function () {
    if (!o) {
      if (n.throwDeprecation) {
        throw new Error(r);
      }
      if (n.traceDeprecation) {
        console.trace(r);
      } else {
        console.error(r);
      }
      o = true;
    }
    return i.apply(this, arguments);
  };
};
var a;
var s = {};
function c(e, i) {
  var n = {
    seen: [],
    stylize: l
  };
  if (arguments.length >= 3) {
    n.depth = arguments[2];
  }
  if (arguments.length >= 4) {
    n.colors = arguments[3];
  }
  if (m(i)) {
    n.showHidden = i;
  } else if (i) {
    exports._extend(n, i);
  }
  if (y(n.showHidden)) {
    n.showHidden = false;
  }
  if (y(n.depth)) {
    n.depth = 2;
  }
  if (y(n.colors)) {
    n.colors = false;
  }
  if (y(n.customInspect)) {
    n.customInspect = true;
  }
  if (n.colors) {
    n.stylize = u;
  }
  return h(n, e, n.depth);
}
function u(e, t) {
  var i = c.styles[t];
  if (i) {
    return "[" + c.colors[i][0] + "m" + e + "[" + c.colors[i][1] + "m";
  } else {
    return e;
  }
}
function l(e, t) {
  return e;
}
function h(e, i, n) {
  if (e.customInspect && i && x(i.inspect) && i.inspect !== exports.inspect && (!i.constructor || i.constructor.prototype !== i)) {
    var r = i.inspect(n, e);
    if (!v(r)) {
      r = h(e, r, n);
    }
    return r;
  }
  var o = function (e, t) {
    if (y(t)) {
      return e.stylize("undefined", "undefined");
    }
    if (v(t)) {
      var i = "'" + JSON.stringify(t).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, "\"") + "'";
      return e.stylize(i, "string");
    }
    if (_(t)) {
      return e.stylize("" + t, "number");
    }
    if (m(t)) {
      return e.stylize("" + t, "boolean");
    }
    if (g(t)) {
      return e.stylize("null", "null");
    }
  }(e, i);
  if (o) {
    return o;
  }
  var a = Object.keys(i);
  var s = function (e) {
    var t = {};
    e.forEach(function (e, i) {
      t[e] = true;
    });
    return t;
  }(a);
  if (e.showHidden) {
    a = Object.getOwnPropertyNames(i);
  }
  if (A(i) && (a.indexOf("message") >= 0 || a.indexOf("description") >= 0)) {
    return f(i);
  }
  if (a.length === 0) {
    if (x(i)) {
      var c = i.name ? ": " + i.name : "";
      return e.stylize("[Function" + c + "]", "special");
    }
    if (b(i)) {
      return e.stylize(RegExp.prototype.toString.call(i), "regexp");
    }
    if (T(i)) {
      return e.stylize(Date.prototype.toString.call(i), "date");
    }
    if (A(i)) {
      return f(i);
    }
  }
  var u;
  var l = "";
  var E = false;
  var S = ["{", "}"];
  if (p(i)) {
    E = true;
    S = ["[", "]"];
  }
  if (x(i)) {
    l = " [Function" + (i.name ? ": " + i.name : "") + "]";
  }
  if (b(i)) {
    l = " " + RegExp.prototype.toString.call(i);
  }
  if (T(i)) {
    l = " " + Date.prototype.toUTCString.call(i);
  }
  if (A(i)) {
    l = " " + f(i);
  }
  if (a.length !== 0 || E && i.length != 0) {
    if (n < 0) {
      if (b(i)) {
        return e.stylize(RegExp.prototype.toString.call(i), "regexp");
      } else {
        return e.stylize("[Object]", "special");
      }
    } else {
      e.seen.push(i);
      u = E ? function (e, t, i, n, r) {
        var o = [];
        for (var a = 0, s = t.length; a < s; ++a) {
          if (R(t, String(a))) {
            o.push(d(e, t, i, n, String(a), true));
          } else {
            o.push("");
          }
        }
        r.forEach(function (r) {
          if (!r.match(/^\d+$/)) {
            o.push(d(e, t, i, n, r, true));
          }
        });
        return o;
      }(e, i, n, s, a) : a.map(function (t) {
        return d(e, i, n, s, t, E);
      });
      e.seen.pop();
      return function (e, t, i) {
        if (e.reduce(function (e, t) {
          0;
          if (t.indexOf("\n") >= 0) {
            0;
          }
          return e + t.replace(/\u001b\[\d\d?m/g, "").length + 1;
        }, 0) > 60) {
          return i[0] + (t === "" ? "" : t + "\n ") + " " + e.join(",\n  ") + " " + i[1];
        }
        return i[0] + t + " " + e.join(", ") + " " + i[1];
      }(u, l, S);
    }
  } else {
    return S[0] + l + S[1];
  }
}
function f(e) {
  return "[" + Error.prototype.toString.call(e) + "]";
}
function d(e, t, i, n, r, o) {
  var a;
  var s;
  var c;
  if ((c = Object.getOwnPropertyDescriptor(t, r) || {
    value: t[r]
  }).get) {
    s = c.set ? e.stylize("[Getter/Setter]", "special") : e.stylize("[Getter]", "special");
  } else if (c.set) {
    s = e.stylize("[Setter]", "special");
  }
  if (!R(n, r)) {
    a = "[" + r + "]";
  }
  if (!s) {
    if (e.seen.indexOf(c.value) < 0) {
      if ((s = g(i) ? h(e, c.value, null) : h(e, c.value, i - 1)).indexOf("\n") > -1) {
        s = o ? s.split("\n").map(function (e) {
          return "  " + e;
        }).join("\n").substr(2) : "\n" + s.split("\n").map(function (e) {
          return "   " + e;
        }).join("\n");
      }
    } else {
      s = e.stylize("[Circular]", "special");
    }
  }
  if (y(a)) {
    if (o && r.match(/^\d+$/)) {
      return s;
    }
    if ((a = JSON.stringify("" + r)).match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/)) {
      a = a.substr(1, a.length - 2);
      a = e.stylize(a, "name");
    } else {
      a = a.replace(/'/g, "\\'").replace(/\\"/g, "\"").replace(/(^"|"$)/g, "'");
      a = e.stylize(a, "string");
    }
  }
  return a + ": " + s;
}
function p(e) {
  return Array.isArray(e);
}
function m(e) {
  return typeof e == "boolean";
}
function g(e) {
  return e === null;
}
function _(e) {
  return typeof e == "number";
}
function v(e) {
  return typeof e == "string";
}
function y(e) {
  return e === undefined;
}
function b(e) {
  return E(e) && S(e) === "[object RegExp]";
}
function E(e) {
  return r(e) === "object" && e !== null;
}
function T(e) {
  return E(e) && S(e) === "[object Date]";
}
function A(e) {
  return E(e) && (S(e) === "[object Error]" || e instanceof Error);
}
function x(e) {
  return typeof e == "function";
}
function S(e) {
  return Object.prototype.toString.call(e);
}
function C(e) {
  if (e < 10) {
    return "0" + e.toString(10);
  } else {
    return e.toString(10);
  }
}
exports.debuglog = function (e) {
  if (y(a)) {
    a = n.env.NODE_DEBUG || "";
  }
  e = e.toUpperCase();
  if (!s[e]) {
    if (new RegExp("\\b" + e + "\\b", "i").test(a)) {
      var i = n.pid;
      s[e] = function () {
        var n = exports.format.apply(exports, arguments);
        console.error("%s %d: %s", e, i, n);
      };
    } else {
      s[e] = function () {};
    }
  }
  return s[e];
};
exports.inspect = c;
c.colors = {
  bold: [1, 22],
  italic: [3, 23],
  underline: [4, 24],
  inverse: [7, 27],
  white: [37, 39],
  grey: [90, 39],
  black: [30, 39],
  blue: [34, 39],
  cyan: [36, 39],
  green: [32, 39],
  magenta: [35, 39],
  red: [31, 39],
  yellow: [33, 39]
};
c.styles = {
  special: "cyan",
  number: "yellow",
  boolean: "yellow",
  undefined: "grey",
  null: "bold",
  string: "green",
  date: "magenta",
  regexp: "red"
};
exports.isArray = p;
exports.isBoolean = m;
exports.isNull = g;
exports.isNullOrUndefined = function (e) {
  return e == null;
};
exports.isNumber = _;
exports.isString = v;
exports.isSymbol = function (e) {
  return r(e) === "symbol";
};
exports.isUndefined = y;
exports.isRegExp = b;
exports.isObject = E;
exports.isDate = T;
exports.isError = A;
exports.isFunction = x;
exports.isPrimitive = function (e) {
  return e === null || typeof e == "boolean" || typeof e == "number" || typeof e == "string" || r(e) === "symbol" || e === undefined;
};
exports.isBuffer = require("./legacy-is-buffer.js");
var P = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function R(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
exports.log = function () {
  var e;
  var i;
  console.log("%s - %s", (e = new Date(), i = [C(e.getHours()), C(e.getMinutes()), C(e.getSeconds())].join(":"), [e.getDate(), P[e.getMonth()], i].join(" ")), exports.format.apply(exports, arguments));
};
exports.inherits = require("./inherits.js");
exports._extend = function (e, t) {
  if (!t || !E(t)) {
    return e;
  }
  var i = Object.keys(t);
  for (var n = i.length; n--;) {
    e[i[n]] = t[i[n]];
  }
  return e;
};