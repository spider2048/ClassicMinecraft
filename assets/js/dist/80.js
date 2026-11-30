require("./core-js-es6.regexp.exec.js");
var n = require("./core-js-_redefine.js");
var r = require("./core-js-_hide.js");
var o = require("./core-js-_fails.js");
var a = require("./core-js-_defined.js");
var s = require("./core-js-_wks.js");
var c = require("./core-js-_regexp-exec.js");
var u = s("species");
var l = !o(function () {
  var e = /./;
  e.exec = function () {
    var e = [];
    e.groups = {
      a: "7"
    };
    return e;
  };
  return "".replace(e, "$<a>") !== "7";
});
var h = function () {
  var e = /(?:)/;
  var t = e.exec;
  e.exec = function () {
    return t.apply(this, arguments);
  };
  var i = "ab".split(e);
  return i.length === 2 && i[0] === "a" && i[1] === "b";
}();
module.exports = function (e, t, i) {
  var f = s(e);
  var d = !o(function () {
    var t = {
      [f]: function () {
        return 7;
      }
    };
    return ""[e](t) != 7;
  });
  var p = d ? !o(function () {
    var t = false;
    var i = /a/;
    i.exec = function () {
      t = true;
      return null;
    };
    if (e === "split") {
      i.constructor = {};
      i.constructor[u] = function () {
        return i;
      };
    }
    i[f]("");
    return !t;
  }) : undefined;
  if (!d || !p || e === "replace" && !l || e === "split" && !h) {
    var m = /./[f];
    var g = i(a, f, ""[e], function (e, t, i, n, r) {
      if (t.exec === c) {
        if (d && !r) {
          return {
            done: true,
            value: m.call(t, i, n)
          };
        } else {
          return {
            done: true,
            value: e.call(i, t, n)
          };
        }
      } else {
        return {
          done: false
        };
      }
    });
    var _ = g[0];
    var v = g[1];
    n(String.prototype, e, _);
    r(RegExp.prototype, f, t == 2 ? function (e, t) {
      return v.call(e, this, t);
    } : function (e) {
      return v.call(e, this);
    });
  }
};