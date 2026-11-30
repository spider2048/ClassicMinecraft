function n(e) {
  return function (e) {
    if (Array.isArray(e)) {
      for (var t = 0, i = new Array(e.length); t < e.length; t++) {
        i[t] = e[t];
      }
      return i;
    }
  }(e) || function (e) {
    if (Symbol.iterator in Object(e) || Object.prototype.toString.call(e) === "[object Arguments]") {
      return Array.from(e);
    }
  }(e) || function () {
    throw new TypeError("Invalid attempt to spread non-iterable instance");
  }();
}
module.exports = function (e) {
  function t(e) {
    var t = 0;
    for (var i = 0; i < e.length; i++) {
      t = (t << 5) - t + e.charCodeAt(i);
      t |= 0;
    }
    return r.colors[Math.abs(t) % r.colors.length];
  }
  function r(e) {
    var i;
    function n() {
      for (var e = arguments.length, t = new Array(e), o = 0; o < e; o++) {
        t[o] = arguments[o];
      }
      if (n.enabled) {
        var a = n;
        var s = Number(new Date());
        var c = s - (i || s);
        a.diff = c;
        a.prev = i;
        a.curr = s;
        i = s;
        t[0] = r.coerce(t[0]);
        if (typeof t[0] != "string") {
          t.unshift("%O");
        }
        var u = 0;
        t[0] = t[0].replace(/%([a-zA-Z%])/g, function (e, i) {
          if (e === "%%") {
            return e;
          }
          u++;
          var n = r.formatters[i];
          if (typeof n == "function") {
            var o = t[u];
            e = n.call(a, o);
            t.splice(u, 1);
            u--;
          }
          return e;
        });
        r.formatArgs.call(a, t);
        (a.log || r.log).apply(a, t);
      }
    }
    n.namespace = e;
    n.enabled = r.enabled(e);
    n.useColors = r.useColors();
    n.color = t(e);
    n.destroy = o;
    n.extend = a;
    if (typeof r.init == "function") {
      r.init(n);
    }
    r.instances.push(n);
    return n;
  }
  function o() {
    var e = r.instances.indexOf(this);
    return e !== -1 && (r.instances.splice(e, 1), true);
  }
  function a(e, t) {
    var i = r(this.namespace + (t === undefined ? ":" : t) + e);
    i.log = this.log;
    return i;
  }
  function s(e) {
    return e.toString().substring(2, e.toString().length - 2).replace(/\.\*\?$/, "*");
  }
  r.debug = r;
  r.default = r;
  r.coerce = function (e) {
    if (e instanceof Error) {
      return e.stack || e.message;
    } else {
      return e;
    }
  };
  r.disable = function () {
    var e = n(r.names.map(s)).concat(n(r.skips.map(s).map(function (e) {
      return "-" + e;
    }))).join(",");
    r.enable("");
    return e;
  };
  r.enable = function (e) {
    var t;
    r.save(e);
    r.names = [];
    r.skips = [];
    var i = (typeof e == "string" ? e : "").split(/[\s,]+/);
    var n = i.length;
    for (t = 0; t < n; t++) {
      if (i[t]) {
        if ((e = i[t].replace(/\*/g, ".*?"))[0] === "-") {
          r.skips.push(new RegExp("^" + e.substr(1) + "$"));
        } else {
          r.names.push(new RegExp("^" + e + "$"));
        }
      }
    }
    for (t = 0; t < r.instances.length; t++) {
      var o = r.instances[t];
      o.enabled = r.enabled(o.namespace);
    }
  };
  r.enabled = function (e) {
    if (e[e.length - 1] === "*") {
      return true;
    }
    var t;
    var i;
    t = 0;
    i = r.skips.length;
    for (; t < i; t++) {
      if (r.skips[t].test(e)) {
        return false;
      }
    }
    t = 0;
    i = r.names.length;
    for (; t < i; t++) {
      if (r.names[t].test(e)) {
        return true;
      }
    }
    return false;
  };
  r.humanize = require("./402.js");
  Object.keys(e).forEach(function (t) {
    r[t] = e[t];
  });
  r.instances = [];
  r.names = [];
  r.skips = [];
  r.formatters = {};
  r.selectColor = t;
  r.enable(r.load());
  return r;
};