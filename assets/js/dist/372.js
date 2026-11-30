var n = require("./0.js");
var r = require("./102.js");
if (r) {
  n(n.S, "Reflect", {
    setPrototypeOf: function (e, t) {
      r.check(e, t);
      try {
        r.set(e, t);
        return true;
      } catch (e) {
        return false;
      }
    }
  });
}