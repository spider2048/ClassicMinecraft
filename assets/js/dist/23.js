var n = require("./12.js");
var r = require("./45.js");
module.exports = require("./13.js") ? function (e, t, i) {
  return n.f(e, t, r(1, i));
} : function (e, t, i) {
  e[t] = i;
  return e;
};