var n = require("./core-js-_core.js");
var r = require("./core-js-_global.js");
var o = r["__core-js_shared__"] ||= {};
(module.exports = function (e, t) {
  return o[e] ||= t !== undefined ? t : {};
})("versions", []).push({
  version: n.version,
  mode: require("./core-js-_library.js") ? "pure" : "global",
  copyright: "┬⌐ 2018 Denis Pushkarev (zloirock.ru)"
});