var n = require("./core-js-_object-keys-internal.js");
var r = require("./core-js-_enum-bug-keys.js");
module.exports = Object.keys || function (e) {
  return n(e, r);
};