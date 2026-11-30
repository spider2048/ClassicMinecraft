var n = require("./core-js-_an-object.js");
var r = require("./core-js-_to-primitive.js");
module.exports = function (e) {
  if (e !== "string" && e !== "number" && e !== "default") {
    throw TypeError("Incorrect hint");
  }
  return r(n(this), e != "number");
};