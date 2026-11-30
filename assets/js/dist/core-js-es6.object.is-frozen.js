var n = require("./6.js");
require("./30.js")("isFrozen", function (e) {
  return function (t) {
    return !n(t) || !!e && e(t);
  };
});