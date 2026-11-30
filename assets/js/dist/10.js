var n = require("./core-js-_to-integer.js");
var r = Math.min;
module.exports = function (e) {
  if (e > 0) {
    return r(n(e), 9007199254740991);
  } else {
    return 0;
  }
};