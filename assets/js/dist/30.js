var n = require("./0.js");
var r = require("./14.js");
var o = require("./3.js");
module.exports = function (e, t) {
  var i = (r.Object || {})[e] || Object[e];
  var a = {};
  a[e] = t(i);
  n(n.S + n.F * o(function () {
    i(1);
  }), "Object", a);
};