var n = require("./game-inputs.js");
var r = require("./extend-3.0.2.js");
module.exports = function (e, t, i) {
  return function (e, t, i) {
    t = r({}, o, t);
    var a = n(i, t);
    var s = t.bindings;
    for (var c in s) {
      var u = Array.isArray(s[c]) ? s[c] : [s[c]];
      u.unshift(c);
      a.bind.apply(a, u);
    }
    return a;
  }(0, t, i);
};
var o = {
  bindings: {
    forward: "W",
    left: "A",
    backward: "S",
    right: "D",
    fire: "<mouse 1>",
    "mid-fire": "<mouse 2>",
    "alt-fire": "<mouse 3>",
    jump: "<space>",
    build: "B",
    chat: "T",
    fog: "F",
    saveLoc: "<enter>",
    loadLoc: "R",
    spawnSteve: "G"
  }
};