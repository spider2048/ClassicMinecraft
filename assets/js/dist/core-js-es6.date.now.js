var n = require("./0.js");
n(n.S, "Date", {
  now: function () {
    return new Date().getTime();
  }
});