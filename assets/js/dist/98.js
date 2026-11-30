var n = require("./96.js")("keys");
var r = require("./46.js");
module.exports = function (e) {
  return n[e] ||= r(e);
};