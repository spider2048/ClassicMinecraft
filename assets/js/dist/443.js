module.exports = function (e, t, i, n) {
  var r = i[0];
  var o = i[2];
  var a = t[0] - r;
  var s = t[2] - o;
  var c = Math.sin(n);
  var u = Math.cos(n);
  e[0] = r + s * c + a * u;
  e[1] = t[1];
  e[2] = o + s * u - a * c;
  return e;
};