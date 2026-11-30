var n = require("./core-js-_to-integer.js");
var r = Math.max;
var o = Math.min;
module.exports = function (e, t) {
  if ((e = n(e)) < 0) {
    return r(e + t, 0);
  } else {
    return o(e, t);
  }
};