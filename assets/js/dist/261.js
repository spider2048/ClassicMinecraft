var n = require("./0.js");
n(n.S, "Number", {
  isNaN: function (e) {
    return e != e;
  }
});