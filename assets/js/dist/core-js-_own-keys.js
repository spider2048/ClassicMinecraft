var n = require("./core-js-_object-gopn.js");
var r = require("./core-js-_object-gops.js");
var o = require("./core-js-_an-object.js");
var a = require("./core-js-_global.js").Reflect;
module.exports = a && a.ownKeys || function (e) {
  var t = n.f(o(e));
  var i = r.f;
  if (i) {
    return t.concat(i(e));
  } else {
    return t;
  }
};