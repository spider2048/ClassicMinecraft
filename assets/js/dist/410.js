module.exports = o;
var n = require("./172.js");
var r = require("./core-util-is.js");
function o(e) {
  if (!(this instanceof o)) {
    return new o(e);
  }
  n.call(this, e);
}
r.inherits = require("./inherits.js");
r.inherits(o, n);
o.prototype._transform = function (e, t, i) {
  i(null, e);
};