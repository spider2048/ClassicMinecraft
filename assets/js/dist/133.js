var n = {
  ECB: require("./533.js"),
  CBC: require("./534.js"),
  CFB: require("./535.js"),
  CFB8: require("./536.js"),
  CFB1: require("./537.js"),
  OFB: require("./538.js"),
  CTR: require("./206.js"),
  GCM: require("./206.js")
};
var r = require("./208.js");
for (var o in r) {
  r[o].module = n[r[o].mode];
}
module.exports = r;