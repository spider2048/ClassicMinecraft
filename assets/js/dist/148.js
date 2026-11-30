var n = require("./core-js-_global.js").parseFloat;
var r = require("./core-js-_string-trim.js").trim;
module.exports = 1 / n(require("./core-js-_string-ws.js") + "-0") != -Infinity ? function (e) {
  var t = r(String(e), 3);
  var i = n(t);
  if (i === 0 && t.charAt(0) == "-") {
    return -0;
  } else {
    return i;
  }
} : n;