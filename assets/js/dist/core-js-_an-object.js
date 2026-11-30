var n = require("./core-js-_is-object.js");
module.exports = function (e) {
  if (!n(e)) {
    throw TypeError(e + " is not an object!");
  }
  return e;
};