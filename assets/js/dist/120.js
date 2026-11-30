var n;
var r;
var o;
var a = require("./core-js-_ctx.js");
var s = require("./core-js-_invoke.js");
var c = require("./core-js-_html.js");
var u = require("./core-js-_dom-create.js");
var l = require("./core-js-_global.js");
var h = l.process;
var f = l.setImmediate;
var d = l.clearImmediate;
var p = l.MessageChannel;
var m = l.Dispatch;
var g = 0;
var _ = {};
function v() {
  var e = +this;
  if (_.hasOwnProperty(e)) {
    var t = _[e];
    delete _[e];
    t();
  }
}
function y(e) {
  v.call(e.data);
}
if (!f || !d) {
  f = function (e) {
    var t = [];
    for (var i = 1; arguments.length > i;) {
      t.push(arguments[i++]);
    }
    _[++g] = function () {
      s(typeof e == "function" ? e : Function(e), t);
    };
    n(g);
    return g;
  };
  d = function (e) {
    delete _[e];
  };
  if (require("./core-js-_cof.js")(h) == "process") {
    n = function (e) {
      h.nextTick(a(v, e, 1));
    };
  } else if (m && m.now) {
    n = function (e) {
      m.now(a(v, e, 1));
    };
  } else if (p) {
    o = (r = new p()).port2;
    r.port1.onmessage = y;
    n = a(o.postMessage, o, 1);
  } else if (l.addEventListener && typeof postMessage == "function" && !l.importScripts) {
    n = function (e) {
      l.postMessage(e + "", "*");
    };
    l.addEventListener("message", y, false);
  } else {
    n = "onreadystatechange" in u("script") ? function (e) {
      c.appendChild(u("script")).onreadystatechange = function () {
        c.removeChild(this);
        v.call(e);
      };
    } : function (e) {
      setTimeout(a(v, e, 1), 0);
    };
  }
}
module.exports = {
  set: f,
  clear: d
};