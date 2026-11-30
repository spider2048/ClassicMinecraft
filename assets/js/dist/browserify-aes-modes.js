var n = {
  ECB: require("./browserify-aes-mode-ecb.js"),
  CBC: require("./browserify-aes-mode-cbc.js"),
  CFB: require("./browserify-aes-mode-cfb.js"),
  CFB8: require("./browserify-aes-mode-cfb8.js"),
  CFB1: require("./browserify-aes-mode-cfb1.js"),
  OFB: require("./browserify-aes-mode-ofb.js"),
  CTR: require("./browserify-aes-ctr-mode.js"),
  GCM: require("./browserify-aes-ctr-mode.js")
};
var r = require("./browserify-aes-modes-list.js");
for (var o in r) {
  r[o].module = n[r[o].mode];
}
module.exports = r;