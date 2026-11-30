var e = require("./core-js-global.js");
var n = e !== undefined && e || typeof self != "undefined" && self || window;
var r = Function.prototype.apply;
function o(e, t) {
  this._id = e;
  this._clearFn = t;
}
exports.setTimeout = function () {
  return new o(r.call(setTimeout, n, arguments), clearTimeout);
};
exports.setInterval = function () {
  return new o(r.call(setInterval, n, arguments), clearInterval);
};
exports.clearTimeout = exports.clearInterval = function (e) {
  if (e) {
    e.close();
  }
};
o.prototype.unref = o.prototype.ref = function () {};
o.prototype.close = function () {
  this._clearFn.call(n, this._id);
};
exports.enroll = function (e, t) {
  clearTimeout(e._idleTimeoutId);
  e._idleTimeout = t;
};
exports.unenroll = function (e) {
  clearTimeout(e._idleTimeoutId);
  e._idleTimeout = -1;
};
exports._unrefActive = exports.active = function (e) {
  clearTimeout(e._idleTimeoutId);
  var t = e._idleTimeout;
  if (t >= 0) {
    e._idleTimeoutId = setTimeout(function () {
      if (e._onTimeout) {
        e._onTimeout();
      }
    }, t);
  }
};
require("./set-immediate.js");
exports.setImmediate = typeof self != "undefined" && self.setImmediate || e !== undefined && e.setImmediate || this && this.setImmediate;
exports.clearImmediate = typeof self != "undefined" && self.clearImmediate || e !== undefined && e.clearImmediate || this && this.clearImmediate;