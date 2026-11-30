var n = require("./28.js");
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