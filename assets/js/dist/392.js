var n = require("./core-js-es6.array.iterator.js");
var r = require("./core-js-_object-keys.js");
var o = require("./core-js-_redefine.js");
var a = require("./core-js-_global.js");
var s = require("./core-js-_hide.js");
var c = require("./core-js-_iterators.js");
var u = require("./core-js-_wks.js");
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