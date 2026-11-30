module.exports = function (e, t, i, n) {
  var r = i[0];
  var o = i[1];
  var a = t[0] - r;
  var s = t[1] - o;
  var c = Math.sin(n);
  var u = Math.cos(n);
  e[0] = r + a * u - s * c;
  e[1] = o + a * c + s * u;
  e[2] = t[2];
  return e;
};