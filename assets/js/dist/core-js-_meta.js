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
var r = require("./core-js-_uid.js")("meta");
var o = require("./core-js-_is-object.js");
var a = require("./core-js-_has.js");
var s = require("./core-js-_object-dp.js").f;
var c = 0;
var u = Object.isExtensible || function () {
  return true;
};
var l = !require("./core-js-_fails.js")(function () {
  return u(Object.preventExtensions({}));
});
function h(e) {
  s(e, r, {
    value: {
      i: "O" + ++c,
      w: {}
    }
  });
}
var f = module.exports = {
  KEY: r,
  NEED: false,
  fastKey: function (e, t) {
    if (!o(e)) {
      if (n(e) == "symbol") {
        return e;
      } else {
        return (typeof e == "string" ? "S" : "P") + e;
      }
    }
    if (!a(e, r)) {
      if (!u(e)) {
        return "F";
      }
      if (!t) {
        return "E";
      }
      h(e);
    }
    return e[r].i;
  },
  getWeak: function (e, t) {
    if (!a(e, r)) {
      if (!u(e)) {
        return true;
      }
      if (!t) {
        return false;
      }
      h(e);
    }
    return e[r].w;
  },
  onFreeze: function (e) {
    if (l && f.NEED && u(e) && !a(e, r)) {
      h(e);
    }
    return e;
  }
};