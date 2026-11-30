var n = require("./core-js-_shared.js")("keys");
var r = require("./core-js-_uid.js");
module.exports = function (e) {
  return n[e] ||= r(e);
};