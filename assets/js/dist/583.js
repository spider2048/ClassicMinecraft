var t = require("./buffer-browser.js").Buffer;
var n = /Proc-Type: 4,ENCRYPTED[\n\r]+DEK-Info: AES-((?:128)|(?:192)|(?:256))-CBC,([0-9A-H]+)[\n\r]+([0-9A-z\n\r\+\/\=]+)[\n\r]+/m;
var r = /^-----BEGIN ((?:.* KEY)|CERTIFICATE)-----/m;
var o = /^-----BEGIN ((?:.* KEY)|CERTIFICATE)-----([0-9A-z\n\r\+\/\=]+)-----END \1-----$/m;
var a = require("./evp_bytestokey.js");
var s = require("./browserify-aes-browser.js");
module.exports = function (e, i) {
  var c;
  var u = e.toString();
  var l = u.match(n);
  if (l) {
    var h = "aes" + l[1];
    var f = new t(l[2], "hex");
    var d = new t(l[3].replace(/[\r\n]/g, ""), "base64");
    var p = a(i, f.slice(0, 8), parseInt(l[1], 10)).key;
    var m = [];
    var g = s.createDecipheriv(h, p, f);
    m.push(g.update(d));
    m.push(g.final());
    c = t.concat(m);
  } else {
    var _ = u.match(o);
    c = new t(_[2].replace(/[\r\n]/g, ""), "base64");
  }
  return {
    tag: u.match(r)[1],
    data: c
  };
};