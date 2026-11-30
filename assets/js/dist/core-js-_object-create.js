var n = require("./core-js-_an-object.js");
var r = require("./core-js-_object-dps.js");
var o = require("./core-js-_enum-bug-keys.js");
var a = require("./core-js-_shared-key.js")("IE_PROTO");
function s() {}
function c() {
  var e;
  var t = require("./core-js-_dom-create.js")("iframe");
  var n = o.length;
  t.style.display = "none";
  require("./core-js-_html.js").appendChild(t);
  t.src = "javascript:";
  (e = t.contentWindow.document).open();
  e.write("<script>document.F=Object</script>");
  e.close();
  c = e.F;
  while (n--) {
    delete c.prototype[o[n]];
  }
  return c();
}
module.exports = Object.create || function (e, t) {
  var i;
  if (e !== null) {
    s.prototype = n(e);
    i = new s();
    s.prototype = null;
    i[a] = e;
  } else {
    i = c();
  }
  if (t === undefined) {
    return i;
  } else {
    return r(i, t);
  }
};