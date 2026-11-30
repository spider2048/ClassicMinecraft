var n = require("./core-js-_an-object.js");
module.exports = function () {
  var e = n(this);
  var t = "";
  if (e.global) {
    t += "g";
  }
  if (e.ignoreCase) {
    t += "i";
  }
  if (e.multiline) {
    t += "m";
  }
  if (e.unicode) {
    t += "u";
  }
  if (e.sticky) {
    t += "y";
  }
  return t;
};