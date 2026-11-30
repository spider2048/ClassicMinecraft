var n = require("./0.js");
n(n.S, "Reflect", {
  has: function (e, t) {
    return t in e;
  }
});