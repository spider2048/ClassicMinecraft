var n = require("./0.js");
var r = require("./120.js");
n(n.G + n.B, {
  setImmediate: r.set,
  clearImmediate: r.clear
});