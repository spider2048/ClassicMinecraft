var n = require("./core-js-_add-to-unscopables.js");
var r = require("./core-js-_iter-step.js");
var o = require("./core-js-_iterators.js");
var a = require("./core-js-_to-iobject.js");
module.exports = require("./core-js-_iter-define.js")(Array, "Array", function (e, t) {
  this._t = a(e);
  this._i = 0;
  this._k = t;
}, function () {
  var e = this._t;
  var t = this._k;
  var i = this._i++;
  if (!e || i >= e.length) {
    this._t = undefined;
    return r(1);
  } else {
    return r(0, t == "keys" ? i : t == "values" ? e[i] : [i, e[i]]);
  }
}, "values");
o.Arguments = o.Array;
n("keys");
n("values");
n("entries");