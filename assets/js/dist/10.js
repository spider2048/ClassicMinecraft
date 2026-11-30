var n = require("./28.js");
var r = Math.min;
module.exports = function (e) {
  if (e > 0) {
    return r(n(e), 9007199254740991);
  } else {
    return 0;
  }
};