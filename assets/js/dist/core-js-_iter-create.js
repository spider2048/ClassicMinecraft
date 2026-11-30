var n = require("./core-js-_object-create.js");
var r = require("./core-js-_property-desc.js");
var o = require("./core-js-_set-to-string-tag.js");
var a = {};
require("./core-js-_hide.js")(a, require("./core-js-_wks.js")("iterator"), function () {
  return this;
});
module.exports = function (e, t, i) {
  e.prototype = n(a, {
    next: r(1, i)
  });
  o(e, t + " Iterator");
};