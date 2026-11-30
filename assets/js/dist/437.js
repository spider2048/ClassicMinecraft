module.exports = function (e, t, i, n) {
  var r = t[0];
  var o = t[1];
  var a = t[2];
  e[0] = r + n * (i[0] - r);
  e[1] = o + n * (i[1] - o);
  e[2] = a + n * (i[2] - a);
  return e;
};