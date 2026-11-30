var n = require("./core-js-_export.js");
var r = require("./core-js-_core.js");
var o = require("./core-js-_fails.js");
module.exports = function (e, t) {
  var i = (r.Object || {})[e] || Object[e];
  var a = {};
  a[e] = t(i);
  n(n.S + n.F * o(function () {
    i(1);
  }), "Object", a);
};