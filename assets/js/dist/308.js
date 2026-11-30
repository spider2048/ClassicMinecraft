var n = require("./0.js");
var r = require("./20.js");
var o = require("./39.js");
n(n.P + n.F * require("./3.js")(function () {
  return new Date(NaN).toJSON() !== null || Date.prototype.toJSON.call({
    toISOString: function () {
      return 1;
    }
  }) !== 1;
}), "Date", {
  toJSON: function (e) {
    var t = r(this);
    var i = o(t);
    if (typeof i != "number" || isFinite(i)) {
      return t.toISOString();
    } else {
      return null;
    }
  }
});