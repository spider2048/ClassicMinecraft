var n = require("./14.js");
var r = require("./5.js");
var o = r["__core-js_shared__"] ||= {};
(module.exports = function (e, t) {
  return o[e] ||= t !== undefined ? t : {};
})("versions", []).push({
  version: n.version,
  mode: require("./47.js") ? "pure" : "global",
  copyright: "┬⌐ 2018 Denis Pushkarev (zloirock.ru)"
});