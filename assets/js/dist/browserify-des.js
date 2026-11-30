var n = require("./cipher-base.js");
var r = require("./des.js");
var o = require("./inherits.js");
var a = require("./safe-buffer.js").Buffer;
var s = {
  "des-ede3-cbc": r.CBC.instantiate(r.EDE),
  "des-ede3": r.EDE,
  "des-ede-cbc": r.CBC.instantiate(r.EDE),
  "des-ede": r.EDE,
  "des-cbc": r.CBC.instantiate(r.DES),
  "des-ecb": r.DES
};
function c(e) {
  n.call(this);
  var t;
  var i = e.mode.toLowerCase();
  var r = s[i];
  t = e.decrypt ? "decrypt" : "encrypt";
  var o = e.key;
  if (!a.isBuffer(o)) {
    o = a.from(o);
  }
  if (i === "des-ede" || i === "des-ede-cbc") {
    o = a.concat([o, o.slice(0, 8)]);
  }
  var c = e.iv;
  if (!a.isBuffer(c)) {
    c = a.from(c);
  }
  this._des = r.create({
    key: o,
    iv: c,
    type: t
  });
}
s.des = s["des-cbc"];
s.des3 = s["des-ede3-cbc"];
module.exports = c;
o(c, n);
c.prototype._update = function (e) {
  return a.from(this._des.update(e));
};
c.prototype._final = function () {
  return a.from(this._des.final());
};