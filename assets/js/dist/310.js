var n = require("./core-js-_fails.js");
var r = Date.prototype.getTime;
var o = Date.prototype.toISOString;
function a(e) {
  if (e > 9) {
    return e;
  } else {
    return "0" + e;
  }
}
module.exports = n(function () {
  return o.call(new Date(-50000000000001)) != "0385-07-25T07:06:39.999Z";
}) || !n(function () {
  o.call(new Date(NaN));
}) ? function () {
  if (!isFinite(r.call(this))) {
    throw RangeError("Invalid time value");
  }
  var e = this;
  var t = e.getUTCFullYear();
  var i = e.getUTCMilliseconds();
  var n = t < 0 ? "-" : t > 9999 ? "+" : "";
  return n + ("00000" + Math.abs(t)).slice(n ? -6 : -4) + "-" + a(e.getUTCMonth() + 1) + "-" + a(e.getUTCDate()) + "T" + a(e.getUTCHours()) + ":" + a(e.getUTCMinutes()) + ":" + a(e.getUTCSeconds()) + "." + (i > 99 ? i : "0" + a(i)) + "Z";
} : o;