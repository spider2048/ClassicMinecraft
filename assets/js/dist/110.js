var n = require("./111.js");
var r = require("./core-js-_defined.js");
module.exports = function (e, t, i) {
  if (n(t)) {
    throw TypeError("String#" + i + " doesn't accept regex!");
  }
  return String(r(e));
};