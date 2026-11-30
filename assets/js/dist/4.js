var n = require("./6.js");
module.exports = function (e) {
  if (!n(e)) {
    throw TypeError(e + " is not an object!");
  }
  return e;
};