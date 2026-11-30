var n = require("./core-js-_export.js");
n(n.S, "Math", {
  clz32: function (e) {
    if (e >>>= 0) {
      return 31 - Math.floor(Math.log(e + 0.5) * Math.LOG2E);
    } else {
      return 32;
    }
  }
});