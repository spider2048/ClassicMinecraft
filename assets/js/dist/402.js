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
var n = 1000;
var r = n * 60;
var o = r * 60;
var a = o * 24;
var s = a * 7;
var c = a * 365.25;
function u(e, t, i, n) {
  var r = t >= i * 1.5;
  return Math.round(e / i) + " " + n + (r ? "s" : "");
}
module.exports = function (e, t) {
  t = t || {};
  var l = i(e);
  if (l === "string" && e.length > 0) {
    return function (e) {
      if ((e = String(e)).length > 100) {
        return;
      }
      var t = /^((?:\d+)?\-?\d?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(e);
      if (!t) {
        return;
      }
      var i = parseFloat(t[1]);
      switch ((t[2] || "ms").toLowerCase()) {
        case "years":
        case "year":
        case "yrs":
        case "yr":
        case "y":
          return i * c;
        case "weeks":
        case "week":
        case "w":
          return i * s;
        case "days":
        case "day":
        case "d":
          return i * a;
        case "hours":
        case "hour":
        case "hrs":
        case "hr":
        case "h":
          return i * o;
        case "minutes":
        case "minute":
        case "mins":
        case "min":
        case "m":
          return i * r;
        case "seconds":
        case "second":
        case "secs":
        case "sec":
        case "s":
          return i * n;
        case "milliseconds":
        case "millisecond":
        case "msecs":
        case "msec":
        case "ms":
          return i;
        default:
          return;
      }
    }(e);
  }
  if (l === "number" && isNaN(e) === false) {
    if (t.long) {
      return function (e) {
        var t = Math.abs(e);
        if (t >= a) {
          return u(e, t, a, "day");
        }
        if (t >= o) {
          return u(e, t, o, "hour");
        }
        if (t >= r) {
          return u(e, t, r, "minute");
        }
        if (t >= n) {
          return u(e, t, n, "second");
        }
        return e + " ms";
      }(e);
    } else {
      return function (e) {
        var t = Math.abs(e);
        if (t >= a) {
          return Math.round(e / a) + "d";
        }
        if (t >= o) {
          return Math.round(e / o) + "h";
        }
        if (t >= r) {
          return Math.round(e / r) + "m";
        }
        if (t >= n) {
          return Math.round(e / n) + "s";
        }
        return e + "ms";
      }(e);
    }
  }
  throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(e));
};