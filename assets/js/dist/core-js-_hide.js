var n = require("./core-js-_object-dp.js");
var r = require("./core-js-_property-desc.js");
module.exports = require("./core-js-_descriptors.js") ? function (e, t, i) {
  return n.f(e, t, r(1, i));
} : function (e, t, i) {
  e[t] = i;
  return e;
};