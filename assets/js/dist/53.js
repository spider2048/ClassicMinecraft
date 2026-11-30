var t = require("./core-js-global.js");
var n = require("./process-browser.js");
var r = require("./safe-buffer.js").Buffer;
var o = t.crypto || t.msCrypto;
if (o && o.getRandomValues) {
  module.exports = function (e, i) {
    if (e > 65536) {
      throw new Error("requested too many random bytes");
    }
    var a = new t.Uint8Array(e);
    if (e > 0) {
      o.getRandomValues(a);
    }
    var s = r.from(a.buffer);
    if (typeof i == "function") {
      return n.nextTick(function () {
        i(null, s);
      });
    }
    return s;
  };
} else {
  module.exports = function () {
    throw new Error("Secure random number generation is not supported by this browser.\nUse Chrome, Firefox or Internet Explorer 11");
  };
}