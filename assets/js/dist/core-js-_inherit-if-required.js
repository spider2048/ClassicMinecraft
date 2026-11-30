var n = require("./core-js-_is-object.js");
var r = require("./core-js-_set-proto.js").set;
module.exports = function (e, t, i) {
  var o;
  var a = t.constructor;
  if (a !== i && typeof a == "function" && (o = a.prototype) !== i.prototype && n(o) && r) {
    r(e, o);
  }
  return e;
};