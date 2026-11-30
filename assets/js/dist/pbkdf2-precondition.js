var t = require("./buffer-browser.js").Buffer;
var i = Math.pow(2, 30) - 1;
function n(e, i) {
  if (typeof e != "string" && !t.isBuffer(e)) {
    throw new TypeError(i + " must be a buffer or string");
  }
}
module.exports = function (e, t, r, o) {
  n(e, "Password");
  n(t, "Salt");
  if (typeof r != "number") {
    throw new TypeError("Iterations not a number");
  }
  if (r < 0) {
    throw new TypeError("Bad iterations");
  }
  if (typeof o != "number") {
    throw new TypeError("Key length not a number");
  }
  if (o < 0 || o > i || o != o) {
    throw new TypeError("Bad key length");
  }
};