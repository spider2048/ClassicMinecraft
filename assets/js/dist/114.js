var n = require("./12.js");
var r = require("./45.js");
module.exports = function (e, t, i) {
  if (t in e) {
    n.f(e, t, r(0, i));
  } else {
    e[t] = i;
  }
};