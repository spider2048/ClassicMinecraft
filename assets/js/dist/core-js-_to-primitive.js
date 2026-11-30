var n = require("./core-js-_is-object.js");
module.exports = function (e, t) {
  if (!n(e)) {
    return e;
  }
  var i;
  var r;
  if (t && typeof (i = e.toString) == "function" && !n(r = i.call(e))) {
    return r;
  }
  if (typeof (i = e.valueOf) == "function" && !n(r = i.call(e))) {
    return r;
  }
  if (!t && typeof (i = e.toString) == "function" && !n(r = i.call(e))) {
    return r;
  }
  throw TypeError("Can't convert object to primitive value");
};