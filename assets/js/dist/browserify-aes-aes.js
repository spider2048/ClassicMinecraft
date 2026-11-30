var n = require("./safe-buffer.js").Buffer;
function r(e) {
  if (!n.isBuffer(e)) {
    e = n.from(e);
  }
  for (var t = e.length / 4 | 0, i = new Array(t), r = 0; r < t; r++) {
    i[r] = e.readUInt32BE(r * 4);
  }
  return i;
}
function o(e) {
  for (; e.length > 0; e++) {
    e[0] = 0;
  }
}
function a(e, t, i, n, r) {
  var o;
  var a;
  var s;
  var c;
  var u = i[0];
  var l = i[1];
  var h = i[2];
  var f = i[3];
  var d = e[0] ^ t[0];
  var p = e[1] ^ t[1];
  var m = e[2] ^ t[2];
  var g = e[3] ^ t[3];
  var _ = 4;
  for (var v = 1; v < r; v++) {
    o = u[d >>> 24] ^ l[p >>> 16 & 255] ^ h[m >>> 8 & 255] ^ f[g & 255] ^ t[_++];
    a = u[p >>> 24] ^ l[m >>> 16 & 255] ^ h[g >>> 8 & 255] ^ f[d & 255] ^ t[_++];
    s = u[m >>> 24] ^ l[g >>> 16 & 255] ^ h[d >>> 8 & 255] ^ f[p & 255] ^ t[_++];
    c = u[g >>> 24] ^ l[d >>> 16 & 255] ^ h[p >>> 8 & 255] ^ f[m & 255] ^ t[_++];
    d = o;
    p = a;
    m = s;
    g = c;
  }
  o = (n[d >>> 24] << 24 | n[p >>> 16 & 255] << 16 | n[m >>> 8 & 255] << 8 | n[g & 255]) ^ t[_++];
  a = (n[p >>> 24] << 24 | n[m >>> 16 & 255] << 16 | n[g >>> 8 & 255] << 8 | n[d & 255]) ^ t[_++];
  s = (n[m >>> 24] << 24 | n[g >>> 16 & 255] << 16 | n[d >>> 8 & 255] << 8 | n[p & 255]) ^ t[_++];
  c = (n[g >>> 24] << 24 | n[d >>> 16 & 255] << 16 | n[p >>> 8 & 255] << 8 | n[m & 255]) ^ t[_++];
  return [o >>>= 0, a >>>= 0, s >>>= 0, c >>>= 0];
}
var s = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
var c = function () {
  var e = new Array(256);
  for (var t = 0; t < 256; t++) {
    e[t] = t < 128 ? t << 1 : t << 1 ^ 283;
  }
  var i = [];
  var n = [];
  var r = [[], [], [], []];
  var o = [[], [], [], []];
  var a = 0;
  var s = 0;
  for (var c = 0; c < 256; ++c) {
    var u = s ^ s << 1 ^ s << 2 ^ s << 3 ^ s << 4;
    u = u >>> 8 ^ u & 255 ^ 99;
    i[a] = u;
    n[u] = a;
    var l = e[a];
    var h = e[l];
    var f = e[h];
    var d = e[u] * 257 ^ u * 16843008;
    r[0][a] = d << 24 | d >>> 8;
    r[1][a] = d << 16 | d >>> 16;
    r[2][a] = d << 8 | d >>> 24;
    r[3][a] = d;
    d = f * 16843009 ^ h * 65537 ^ l * 257 ^ a * 16843008;
    o[0][u] = d << 24 | d >>> 8;
    o[1][u] = d << 16 | d >>> 16;
    o[2][u] = d << 8 | d >>> 24;
    o[3][u] = d;
    if (a === 0) {
      a = s = 1;
    } else {
      a = l ^ e[e[e[f ^ l]]];
      s ^= e[e[s]];
    }
  }
  return {
    SBOX: i,
    INV_SBOX: n,
    SUB_MIX: r,
    INV_SUB_MIX: o
  };
}();
function u(e) {
  this._key = r(e);
  this._reset();
}
u.blockSize = 16;
u.keySize = 32;
u.prototype.blockSize = u.blockSize;
u.prototype.keySize = u.keySize;
u.prototype._reset = function () {
  var e = this._key;
  for (var t = e.length, i = t + 6, n = (i + 1) * 4, r = [], o = 0; o < t; o++) {
    r[o] = e[o];
  }
  for (o = t; o < n; o++) {
    var a = r[o - 1];
    if (o % t == 0) {
      a = a << 8 | a >>> 24;
      a = c.SBOX[a >>> 24] << 24 | c.SBOX[a >>> 16 & 255] << 16 | c.SBOX[a >>> 8 & 255] << 8 | c.SBOX[a & 255];
      a ^= s[o / t | 0] << 24;
    } else if (t > 6 && o % t == 4) {
      a = c.SBOX[a >>> 24] << 24 | c.SBOX[a >>> 16 & 255] << 16 | c.SBOX[a >>> 8 & 255] << 8 | c.SBOX[a & 255];
    }
    r[o] = r[o - t] ^ a;
  }
  var u = [];
  for (var l = 0; l < n; l++) {
    var h = n - l;
    var f = r[h - (l % 4 ? 0 : 4)];
    u[l] = l < 4 || h <= 4 ? f : c.INV_SUB_MIX[0][c.SBOX[f >>> 24]] ^ c.INV_SUB_MIX[1][c.SBOX[f >>> 16 & 255]] ^ c.INV_SUB_MIX[2][c.SBOX[f >>> 8 & 255]] ^ c.INV_SUB_MIX[3][c.SBOX[f & 255]];
  }
  this._nRounds = i;
  this._keySchedule = r;
  this._invKeySchedule = u;
};
u.prototype.encryptBlockRaw = function (e) {
  return a(e = r(e), this._keySchedule, c.SUB_MIX, c.SBOX, this._nRounds);
};
u.prototype.encryptBlock = function (e) {
  var t = this.encryptBlockRaw(e);
  var i = n.allocUnsafe(16);
  i.writeUInt32BE(t[0], 0);
  i.writeUInt32BE(t[1], 4);
  i.writeUInt32BE(t[2], 8);
  i.writeUInt32BE(t[3], 12);
  return i;
};
u.prototype.decryptBlock = function (e) {
  var t = (e = r(e))[1];
  e[1] = e[3];
  e[3] = t;
  var i = a(e, this._invKeySchedule, c.INV_SUB_MIX, c.INV_SBOX, this._nRounds);
  var o = n.allocUnsafe(16);
  o.writeUInt32BE(i[0], 0);
  o.writeUInt32BE(i[3], 4);
  o.writeUInt32BE(i[2], 8);
  o.writeUInt32BE(i[1], 12);
  return o;
};
u.prototype.scrub = function () {
  o(this._keySchedule);
  o(this._invKeySchedule);
  o(this._key);
};
module.exports.AES = u;