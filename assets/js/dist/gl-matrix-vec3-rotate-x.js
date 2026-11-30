module.exports = function (e, t, i, n) {
  var r = i[1];
  var o = i[2];
  var a = t[1] - r;
  var s = t[2] - o;
  var c = Math.sin(n);
  var u = Math.cos(n);
  e[0] = t[0];
  e[1] = r + a * u - s * c;
  e[2] = o + a * c + s * u;
  return e;
};