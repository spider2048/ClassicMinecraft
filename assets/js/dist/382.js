var n = require("./core-js-_export.js");
var r = require("./core-js-_own-keys.js");
var o = require("./core-js-_to-iobject.js");
var a = require("./core-js-_object-gopd.js");
var s = require("./core-js-_create-property.js");
n(n.S, "Object", {
  getOwnPropertyDescriptors: function (e) {
    var t;
    var i;
    var n = o(e);
    var c = a.f;
    for (var u = r(n), l = {}, h = 0; u.length > h;) {
      if ((i = c(n, t = u[h++])) !== undefined) {
        s(l, t, i);
      }
    }
    return l;
  }
});