var n = require("./core-js-_is-object.js");
var r = require("./core-js-_is-array.js");
var o = require("./core-js-_wks.js")("species");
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