var n = require("./core-js-_cof.js");
var r = require("./core-js-_wks.js")("toStringTag");
var o = n(function () {
  return arguments;
}()) == "Arguments";
module.exports = function (e) {
  var t;
  var i;
  var a;
  if (e === undefined) {
    return "Undefined";
  } else if (e === null) {
    return "Null";
  } else if (typeof (i = function (e, t) {
    try {
      return e[t];
    } catch (e) {}
  }(t = Object(e), r)) == "string") {
    return i;
  } else if (o) {
    return n(t);
  } else if ((a = n(t)) == "Object" && typeof t.callee == "function") {
    return "Arguments";
  } else {
    return a;
  }
};