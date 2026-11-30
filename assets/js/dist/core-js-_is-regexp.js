var n = require("./core-js-_is-object.js");
var r = require("./core-js-_cof.js");
var o = require("./core-js-_wks.js")("match");
module.exports = function (e) {
  var t;
  return n(e) && ((t = e[o]) !== undefined ? !!t : r(e) == "RegExp");
};