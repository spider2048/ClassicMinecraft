var n = require("./core-js-_an-object.js");
var r = require("./core-js-_a-function.js");
var o = require("./core-js-_wks.js")("species");
module.exports = function (e, t) {
  var i;
  var a = n(e).constructor;
  if (a === undefined || (i = n(a)[o]) == null) {
    return t;
  } else {
    return r(i);
  }
};