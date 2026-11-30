var n = require("./65.js");
var r = require("./45.js");
var o = require("./24.js");
var a = require("./39.js");
var s = require("./22.js");
var c = require("./138.js");
var u = Object.getOwnPropertyDescriptor;
exports.f = require("./13.js") ? u : function (e, t) {
  e = o(e);
  t = a(t, true);
  if (c) {
    try {
      return u(e, t);
    } catch (e) {}
  }
  if (s(e, t)) {
    return r(!n.f.call(e, t), e[t]);
  }
};