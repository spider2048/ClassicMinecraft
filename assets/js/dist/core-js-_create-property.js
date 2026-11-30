var n = require("./core-js-_object-dp.js");
var r = require("./core-js-_property-desc.js");
module.exports = function (e, t, i) {
  if (t in e) {
    n.f(e, t, r(0, i));
  } else {
    e[t] = i;
  }
};