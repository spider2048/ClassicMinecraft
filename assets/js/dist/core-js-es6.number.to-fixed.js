var n = require("./core-js-_export.js");
var r = require("./core-js-_to-integer.js");
var o = require("./core-js-_a-number-value.js");
var a = require("./core-js-_string-repeat.js");
var s = 1 .toFixed;
var c = Math.floor;
var u = [0, 0, 0, 0, 0, 0];
var l = "Number.toFixed: incorrect invocation!";
function h(e, t) {
  for (var i = -1, n = t; ++i < 6;) {
    n += e * u[i];
    u[i] = n % 10000000;
    n = c(n / 10000000);
  }
}
function f(e) {
  for (var t = 6, i = 0; --t >= 0;) {
    i += u[t];
    u[t] = c(i / e);
    i = i % e * 10000000;
  }
}
function d() {
  for (var e = 6, t = ""; --e >= 0;) {
    if (t !== "" || e === 0 || u[e] !== 0) {
      var i = String(u[e]);
      t = t === "" ? i : t + a.call("0", 7 - i.length) + i;
    }
  }
  return t;
}
var p = function e(t, i, n) {
  if (i === 0) {
    return n;
  } else if (i % 2 == 1) {
    return e(t, i - 1, n * t);
  } else {
    return e(t * t, i / 2, n);
  }
};
n(n.P + n.F * (!!s && (0.00008.toFixed(3) !== "0.000" || 0.9.toFixed(0) !== "1" || 1.255.toFixed(2) !== "1.25" || 1000000000000000100 .toFixed(0) !== "1000000000000000128") || !require("./core-js-_fails.js")(function () {
  s.call({});
})), "Number", {
  toFixed: function (e) {
    var t;
    var i;
    var n;
    var s;
    var c = o(this, l);
    var u = r(e);
    var m = "";
    var g = "0";
    if (u < 0 || u > 20) {
      throw RangeError(l);
    }
    if (c != c) {
      return "NaN";
    }
    if (c <= -1e+21 || c >= 1e+21) {
      return String(c);
    }
    if (c < 0) {
      m = "-";
      c = -c;
    }
    if (c > 1e-21) {
      i = (t = function (e) {
        var t = 0;
        for (var i = e; i >= 4096;) {
          t += 12;
          i /= 4096;
        }
        while (i >= 2) {
          t += 1;
          i /= 2;
        }
        return t;
      }(c * p(2, 69, 1)) - 69) < 0 ? c * p(2, -t, 1) : c / p(2, t, 1);
      i *= 4503599627370496;
      if ((t = 52 - t) > 0) {
        h(0, i);
        n = u;
        while (n >= 7) {
          h(10000000, 0);
          n -= 7;
        }
        h(p(10, n, 1), 0);
        n = t - 1;
        while (n >= 23) {
          f(8388608);
          n -= 23;
        }
        f(1 << n);
        h(1, 1);
        f(2);
        g = d();
      } else {
        h(0, i);
        h(1 << -t, 0);
        g = d() + a.call("0", u);
      }
    }
    return g = u > 0 ? m + ((s = g.length) <= u ? "0." + a.call("0", u - s) + g : g.slice(0, s - u) + "." + g.slice(s - u)) : m + g;
  }
});