var n = require("./117.js");
var r = require("./48.js");
var o = require("./19.js");
var a = require("./5.js");
var s = require("./23.js");
var c = require("./57.js");
var u = require("./8.js");
var l = u("iterator");
var h = u("toStringTag");
var f = c.Array;
var d = {
  CSSRuleList: true,
  CSSStyleDeclaration: false,
  CSSValueList: false,
  ClientRectList: false,
  DOMRectList: false,
  DOMStringList: false,
  DOMTokenList: true,
  DataTransferItemList: false,
  FileList: false,
  HTMLAllCollection: false,
  HTMLCollection: false,
  HTMLFormElement: false,
  HTMLSelectElement: false,
  MediaList: true,
  MimeTypeArray: false,
  NamedNodeMap: false,
  NodeList: true,
  PaintRequestList: false,
  Plugin: false,
  PluginArray: false,
  SVGLengthList: false,
  SVGNumberList: false,
  SVGPathSegList: false,
  SVGPointList: false,
  SVGStringList: false,
  SVGTransformList: false,
  SourceBufferList: false,
  StyleSheetList: true,
  TextTrackCueList: false,
  TextTrackList: false,
  TouchList: false
};
for (var p = r(d), m = 0; m < p.length; m++) {
  var g;
  var _ = p[m];
  var v = d[_];
  var y = a[_];
  var b = y && y.prototype;
  if (b && (b[l] || s(b, l, f), b[h] || s(b, h, _), c[_] = f, v)) {
    for (g in n) {
      if (!b[g]) {
        o(b, g, n[g], true);
      }
    }
  }
}