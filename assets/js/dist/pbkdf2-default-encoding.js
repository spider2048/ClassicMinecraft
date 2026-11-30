var t = require("./process-browser.js");
var i;
if (t.browser) {
  i = "utf-8";
} else {
  i = parseInt(t.version.split(".")[0].slice(1), 10) >= 6 ? "utf-8" : "binary";
}
module.exports = i;