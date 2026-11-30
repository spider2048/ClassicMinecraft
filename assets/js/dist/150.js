var n = require("./6.js");
var r = Math.floor;
module.exports = function (e) {
  return !n(e) && isFinite(e) && r(e) === e;
};