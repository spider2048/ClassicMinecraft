if (require("./core-js-_descriptors.js") && /./g.flags != "g") {
  require("./core-js-_object-dp.js").f(RegExp.prototype, "flags", {
    configurable: true,
    get: require("./core-js-_flags.js")
  });
}