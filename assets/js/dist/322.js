var n = require("./6.js");
var r = require("./100.js");
var o = require("./8.js")("species");
module.exports = function (e) {
  var t;
  if (r(e)) {
    if (typeof (t = e.constructor) == "function" && (t === Array || !!r(t.prototype))) {
      t = undefined;
    }
    if (n(t) && (t = t[o]) === null) {
      t = undefined;
    }
  }
  if (t === undefined) {
    return Array;
  } else {
    return t;
  }
};