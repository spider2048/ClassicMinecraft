var n = require("./36.js");
module.exports = function (e, t) {
  if (typeof e != "number" && n(e) != "Number") {
    throw TypeError(t);
  }
  return +e;
};