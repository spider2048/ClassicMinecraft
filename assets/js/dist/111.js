var n = require("./6.js");
var r = require("./core-js-_cof.js");
var o = require("./8.js")("match");
module.exports = function (e) {
  var t;
  return n(e) && ((t = e[o]) !== undefined ? !!t : r(e) == "RegExp");
};