var n = require("./core-js-_to-integer.js");
var r = require("./10.js");
module.exports = function (e) {
  if (e === undefined) {
    return 0;
  }
  var t = n(e);
  var i = r(t);
  if (t !== i) {
    throw RangeError("Wrong length!");
  }
  return i;
};