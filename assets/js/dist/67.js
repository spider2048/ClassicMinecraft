var n = require("./4.js");
var r = require("./35.js");
var o = require("./8.js")("species");
module.exports = function (e, t) {
  var i;
  var a = n(e).constructor;
  if (a === undefined || (i = n(a)[o]) == null) {
    return t;
  } else {
    return r(i);
  }
};