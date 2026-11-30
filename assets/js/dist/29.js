var n = require("./core-js-_object-pie.js");
var r = require("./core-js-_property-desc.js");
var o = require("./core-js-_to-iobject.js");
var a = require("./core-js-_to-primitive.js");
var s = require("./core-js-_has.js");
var c = require("./core-js-_ie8-dom-define.js");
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