var n = require("./core-js-_cof.js");
module.exports = function (e, t) {
  if (typeof e != "number" && n(e) != "Number") {
    throw TypeError(t);
  }
  return +e;
};