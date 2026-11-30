var n = require("./4.js");
var r = require("./6.js");
var o = require("./160.js");
module.exports = function (e, t) {
  n(e);
  if (r(t) && t.constructor === e) {
    return t;
  }
  var i = o.f(e);
  (0, i.resolve)(t);
  return i.promise;
};