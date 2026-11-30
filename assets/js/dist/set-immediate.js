var e = require("./core-js-global.js");
var t = require("./process-browser.js");
(function (e, i) {
  "use strict";

  if (!e.setImmediate) {
    var n;
    var r;
    var o;
    var a;
    var s;
    var c = 1;
    var u = {};
    var l = false;
    var h = e.document;
    var f = Object.getPrototypeOf && Object.getPrototypeOf(e);
    f = f && f.setTimeout ? f : e;
    if ({}.toString.call(e.process) === "[object process]") {
      n = function (e) {
        t.nextTick(function () {
          p(e);
        });
      };
    } else if (!function () {
      if (e.postMessage && !e.importScripts) {
        var t = true;
        var i = e.onmessage;
        e.onmessage = function () {
          t = false;
        };
        e.postMessage("", "*");
        e.onmessage = i;
        return t;
      }
    }()) {
      if (e.MessageChannel) {
        (o = new MessageChannel()).port1.onmessage = function (e) {
          p(e.data);
        };
        n = function (e) {
          o.port2.postMessage(e);
        };
      } else if (h && "onreadystatechange" in h.createElement("script")) {
        r = h.documentElement;
        n = function (e) {
          var t = h.createElement("script");
          t.onreadystatechange = function () {
            p(e);
            t.onreadystatechange = null;
            r.removeChild(t);
            t = null;
          };
          r.appendChild(t);
        };
      } else {
        n = function (e) {
          setTimeout(p, 0, e);
        };
      }
    } else {
      a = "setImmediate$" + Math.random() + "$";
      s = function (t) {
        if (t.source === e && typeof t.data == "string" && t.data.indexOf(a) === 0) {
          p(+t.data.slice(a.length));
        }
      };
      if (e.addEventListener) {
        e.addEventListener("message", s, false);
      } else {
        e.attachEvent("onmessage", s);
      }
      n = function (t) {
        e.postMessage(a + t, "*");
      };
    }
    f.setImmediate = function (e) {
      if (typeof e != "function") {
        e = new Function("" + e);
      }
      for (var t = new Array(arguments.length - 1), i = 0; i < t.length; i++) {
        t[i] = arguments[i + 1];
      }
      var r = {
        callback: e,
        args: t
      };
      u[c] = r;
      n(c);
      return c++;
    };
    f.clearImmediate = d;
  }
  function d(e) {
    delete u[e];
  }
  function p(e) {
    if (l) {
      setTimeout(p, 0, e);
    } else {
      var t = u[e];
      if (t) {
        l = true;
        try {
          (function (e) {
            var t = e.callback;
            var n = e.args;
            switch (n.length) {
              case 0:
                t();
                break;
              case 1:
                t(n[0]);
                break;
              case 2:
                t(n[0], n[1]);
                break;
              case 3:
                t(n[0], n[1], n[2]);
                break;
              default:
                t.apply(i, n);
            }
          })(t);
        } finally {
          d(e);
          l = false;
        }
      }
    }
  }
})(typeof self == "undefined" ? e === undefined ? this : e : self);