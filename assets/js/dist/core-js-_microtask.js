var n = require("./core-js-_global.js");
var r = require("./core-js-_task.js").set;
var o = n.MutationObserver || n.WebKitMutationObserver;
var a = n.process;
var s = n.Promise;
var c = require("./core-js-_cof.js")(a) == "process";
module.exports = function () {
  var e;
  var t;
  var i;
  function u() {
    var n;
    var r;
    for (c && (n = a.domain) && n.exit(); e;) {
      r = e.fn;
      e = e.next;
      try {
        r();
      } catch (n) {
        if (e) {
          i();
        } else {
          t = undefined;
        }
        throw n;
      }
    }
    t = undefined;
    if (n) {
      n.enter();
    }
  }
  if (c) {
    i = function () {
      a.nextTick(u);
    };
  } else if (!o || n.navigator && n.navigator.standalone) {
    if (s && s.resolve) {
      var l = s.resolve(undefined);
      i = function () {
        l.then(u);
      };
    } else {
      i = function () {
        r.call(n, u);
      };
    }
  } else {
    var h = true;
    var f = document.createTextNode("");
    new o(u).observe(f, {
      characterData: true
    });
    i = function () {
      f.data = h = !h;
    };
  }
  return function (n) {
    var r = {
      fn: n,
      next: undefined
    };
    if (t) {
      t.next = r;
    }
    if (!e) {
      e = r;
      i();
    }
    t = r;
  };
};