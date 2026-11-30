var n = require("./118.js");
require("./0.js")({
  target: "RegExp",
  proto: true,
  forced: n !== /./.exec
}, {
  exec: n
});