var n = require("./0.js");
var r = Math.exp;
n(n.S, "Math", {
  cosh: function (e) {
    return (r(e = +e) + r(-e)) / 2;
  }
});