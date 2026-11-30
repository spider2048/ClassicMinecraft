var n = require("./core-js-_is-object.js");
var r = Math.floor;
module.exports = function (e) {
  return !n(e) && isFinite(e) && r(e) === e;
};