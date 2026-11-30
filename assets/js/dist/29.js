var n = require("./core-js-_object-pie.js");
var r = require("./core-js-_property-desc.js");
var o = require("./24.js");
var a = require("./core-js-_to-primitive.js");
var s = require("./core-js-_has.js");
var c = require("./138.js");
var u = Object.getOwnPropertyDescriptor;
exports.f = require("./core-js-_descriptors.js") ? u : function (e, t) {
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