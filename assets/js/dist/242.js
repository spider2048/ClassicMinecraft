var n = require("./6.js");
var r = require("./40.js").onFreeze;
require("./30.js")("preventExtensions", function (e) {
  return function (t) {
    if (e && n(t)) {
      return e(r(t));
    } else {
      return t;
    }
  };
});