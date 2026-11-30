module.exports = function (e, t, i) {
  var n = t[0];
  var r = t[1];
  var o = t[2];
  var a = i[0];
  var s = i[1];
  var c = i[2];
  e[0] = r * c - o * s;
  e[1] = o * a - n * c;
  e[2] = n * s - r * a;
  return e;
};