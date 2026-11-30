var n = require("./bn.js");
var r = require("./elliptic.js").utils;
var o = r.assert;
function a(e, t) {
  if (e instanceof a) {
    return e;
  }
  if (!this._importDER(e, t)) {
    o(e.r && e.s, "Signature without r or s");
    this.r = new n(e.r, 16);
    this.s = new n(e.s, 16);
    if (e.recoveryParam === undefined) {
      this.recoveryParam = null;
    } else {
      this.recoveryParam = e.recoveryParam;
    }
  }
}
function s() {
  this.place = 0;
}
function c(e, t) {
  var i = e[t.place++];
  if (!(i & 128)) {
    return i;
  }
  for (var n = i & 15, r = 0, o = 0, a = t.place; o < n; o++, a++) {
    r <<= 8;
    r |= e[a];
  }
  t.place = a;
  return r;
}
function u(e) {
  for (var t = 0, i = e.length - 1; !e[t] && !(e[t + 1] & 128) && t < i;) {
    t++;
  }
  if (t === 0) {
    return e;
  } else {
    return e.slice(t);
  }
}
function l(e, t) {
  if (t < 128) {
    e.push(t);
  } else {
    var i = 1 + (Math.log(t) / Math.LN2 >>> 3);
    for (e.push(i | 128); --i;) {
      e.push(t >>> (i << 3) & 255);
    }
    e.push(t);
  }
}
module.exports = a;
a.prototype._importDER = function (e, t) {
  e = r.toArray(e, t);
  var i = new s();
  if (e[i.place++] !== 48) {
    return false;
  }
  if (c(e, i) + i.place !== e.length) {
    return false;
  }
  if (e[i.place++] !== 2) {
    return false;
  }
  var o = c(e, i);
  var a = e.slice(i.place, o + i.place);
  i.place += o;
  if (e[i.place++] !== 2) {
    return false;
  }
  var u = c(e, i);
  if (e.length !== u + i.place) {
    return false;
  }
  var l = e.slice(i.place, u + i.place);
  if (a[0] === 0 && a[1] & 128) {
    a = a.slice(1);
  }
  if (l[0] === 0 && l[1] & 128) {
    l = l.slice(1);
  }
  this.r = new n(a);
  this.s = new n(l);
  this.recoveryParam = null;
  return true;
};
a.prototype.toDER = function (e) {
  var t = this.r.toArray();
  var i = this.s.toArray();
  if (t[0] & 128) {
    t = [0].concat(t);
  }
  if (i[0] & 128) {
    i = [0].concat(i);
  }
  t = u(t);
  i = u(i);
  while (!i[0] && !(i[1] & 128)) {
    i = i.slice(1);
  }
  var n = [2];
  l(n, t.length);
  (n = n.concat(t)).push(2);
  l(n, i.length);
  var o = n.concat(i);
  var a = [48];
  l(a, o.length);
  a = a.concat(o);
  return r.encode(a, e);
};