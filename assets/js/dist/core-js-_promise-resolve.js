var n = require("./core-js-_an-object.js");
var r = require("./core-js-_is-object.js");
var o = require("./core-js-_new-promise-capability.js");
module.exports = function (e, t) {
  n(e);
  if (r(t) && t.constructor === e) {
    return t;
  }
  var i = o.f(e);
  (0, i.resolve)(t);
  return i.promise;
};