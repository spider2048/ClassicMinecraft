var i;
function n(e, t, i) {
  if (t in e) {
    Object.defineProperty(e, t, {
      value: i,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = i;
  }
  return e;
}
var r;
var o = typeof window != "undefined" ? window.navigator.userAgent : "";
var a = /OS X/.test(o);
var s = /Opera/.test(o);
var c = !/like Gecko/.test(o) && !s;
n(i = {
  0: a ? "<menu>" : "<UNK>",
  1: "<mouse 1>",
  2: "<mouse 2>",
  3: "<break>",
  4: "<mouse 3>",
  5: "<mouse 4>",
  6: "<mouse 5>",
  8: "<backspace>",
  9: "<tab>",
  12: "<clear>",
  13: "<enter>",
  16: "<shift>",
  17: "<control>",
  18: "<alt>",
  19: "<pause>",
  20: "<caps-lock>",
  21: "<ime-hangul>",
  23: "<ime-junja>",
  24: "<ime-final>",
  25: "<ime-kanji>",
  27: "<escape>",
  28: "<ime-convert>",
  29: "<ime-nonconvert>",
  30: "<ime-accept>",
  31: "<ime-mode-change>"
}, "27", "<escape>");
n(i, 32, "<space>");
n(i, 33, "<page-up>");
n(i, 34, "<page-down>");
n(i, 35, "<end>");
n(i, 36, "<home>");
n(i, 37, "<left>");
n(i, 38, "<up>");
n(i, 39, "<right>");
n(i, 40, "<down>");
n(i, 41, "<select>");
n(i, 42, "<print>");
n(i, 43, "<execute>");
n(i, 44, "<snapshot>");
n(i, 45, "<insert>");
n(i, 46, "<delete>");
n(i, 47, "<help>");
n(i, 91, "<meta>");
n(i, 92, "<meta>");
n(i, 93, a ? "<meta>" : "<menu>");
n(i, 95, "<sleep>");
n(i, 106, "<num-*>");
n(i, 107, "<num-+>");
n(i, 108, "<num-enter>");
n(i, 109, "<num-->");
n(i, 110, "<num-.>");
n(i, 111, "<num-/>");
n(i, 144, "<num-lock>");
n(i, 145, "<scroll-lock>");
n(i, 160, "<shift-left>");
n(i, 161, "<shift-right>");
n(i, 162, "<control-left>");
n(i, 163, "<control-right>");
n(i, 164, "<alt-left>");
n(i, 165, "<alt-right>");
n(i, 166, "<browser-back>");
n(i, 167, "<browser-forward>");
n(i, 168, "<browser-refresh>");
n(i, 169, "<browser-stop>");
n(i, 170, "<browser-search>");
n(i, 171, "<browser-favorites>");
n(i, 172, "<browser-home>");
n(i, 173, a && c ? "-" : "<volume-mute>");
n(i, 174, "<volume-down>");
n(i, 175, "<volume-up>");
n(i, 176, "<next-track>");
n(i, 177, "<prev-track>");
n(i, 178, "<stop>");
n(i, 179, "<play-pause>");
n(i, 180, "<launch-mail>");
n(i, 181, "<launch-media-select>");
n(i, 182, "<launch-app 1>");
n(i, 183, "<launch-app 2>");
n(i, 186, ";");
n(i, 187, "=");
n(i, 188, ",");
n(i, 189, "-");
n(i, 190, ".");
n(i, 191, "/");
n(i, 192, "`");
n(i, 219, "[");
n(i, 220, "\\");
n(i, 221, "]");
n(i, 222, "'");
n(i, 223, "<meta>");
n(i, 224, "<meta>");
n(i, 226, "<alt-gr>");
n(i, 229, "<ime-process>");
n(i, 231, s ? "`" : "<unicode>");
n(i, 246, "<attention>");
n(i, 247, "<crsel>");
n(i, 248, "<exsel>");
n(i, 249, "<erase-eof>");
n(i, 250, "<play>");
n(i, 251, "<zoom>");
n(i, 252, "<no-name>");
n(i, 253, "<pa-1>");
n(i, 254, "<clear>");
var u = module.exports = i;
for (r = 58; r < 65; ++r) {
  u[r] = String.fromCharCode(r);
}
for (r = 48; r < 58; ++r) {
  u[r] = r - 48 + "";
}
for (r = 65; r < 91; ++r) {
  u[r] = String.fromCharCode(r);
}
for (r = 96; r < 106; ++r) {
  u[r] = "<num-" + (r - 96) + ">";
}
for (r = 112; r < 136; ++r) {
  u[r] = "F" + (r - 111);
}