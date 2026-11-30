var n = require("./51.js");
var r = require("./75.js");
var o = require("./4.js");
var a = require("./5.js").Reflect;
module.exports = a && a.ownKeys || function (e) {
  var t = n.f(o(e));
  var i = r.f;
  if (i) {
    return t.concat(i(e));
  } else {
    return t;
  }
};