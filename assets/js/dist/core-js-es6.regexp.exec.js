var n = require("./core-js-_regexp-exec.js");
require("./core-js-_export.js")({
  target: "RegExp",
  proto: true,
  forced: n !== /./.exec
}, {
  exec: n
});