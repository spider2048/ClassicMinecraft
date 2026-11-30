var n = require("./36.js");
module.exports = Array.isArray || function (e) {
  return n(e) == "Array";
};