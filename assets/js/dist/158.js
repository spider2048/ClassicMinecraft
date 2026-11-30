if (require("./13.js") && /./g.flags != "g") {
  require("./12.js").f(RegExp.prototype, "flags", {
    configurable: true,
    get: require("./78.js")
  });
}