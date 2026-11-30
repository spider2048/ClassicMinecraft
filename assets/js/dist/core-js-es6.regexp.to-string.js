require("./core-js-es6.regexp.flags.js");
var n = require("./core-js-_an-object.js");
var r = require("./core-js-_flags.js");
var o = require("./core-js-_descriptors.js");
var a = /./.toString;
function s(e) {
  require("./core-js-_redefine.js")(RegExp.prototype, "toString", e, true);
}
if (require("./core-js-_fails.js")(function () {
  return a.call({
    source: "a",
    flags: "b"
  }) != "/a/b";
})) {
  s(function () {
    var e = n(this);
    return `/${e.source}/${"flags" in e ? e.flags : !o && e instanceof RegExp ? r.call(e) : undefined}`;
  });
} else if (a.name != "toString") {
  s(function () {
    return a.call(this);
  });
}