require("./158.js");
var n = require("./4.js");
var r = require("./78.js");
var o = require("./13.js");
var a = /./.toString;
function s(e) {
  require("./19.js")(RegExp.prototype, "toString", e, true);
}
if (require("./3.js")(function () {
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