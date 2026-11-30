var n = require("./0.js");
n(n.S, "Math", {
  trunc: function (e) {
    return (e > 0 ? Math.floor : Math.ceil)(e);
  }
});