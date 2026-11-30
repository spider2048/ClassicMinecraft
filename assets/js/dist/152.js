var n = require("./50.js");
var r = require("./45.js");
var o = require("./56.js");
var a = {};
require("./23.js")(a, require("./8.js")("iterator"), function () {
  return this;
});
module.exports = function (e, t, i) {
  e.prototype = n(a, {
    next: r(1, i)
  });
  o(e, t + " Iterator");
};