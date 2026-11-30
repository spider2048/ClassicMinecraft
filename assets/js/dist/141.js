var n = require("./core-js-_object-dp.js");
var r = require("./core-js-_an-object.js");
var o = require("./core-js-_object-keys.js");
module.exports = require("./core-js-_descriptors.js") ? Object.defineProperties : function (e, t) {
  r(e);
  var i;
  var a = o(t);
  for (var s = a.length, c = 0; s > c;) {
    n.f(e, i = a[c++], t[i]);
  }
  return e;
};