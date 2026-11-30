module.exports = function (e, t, i) {
  var n = t[0];
  var r = t[1];
  var o = t[2];
  var a = i[0];
  var s = i[1];
  var c = i[2];
  var u = i[3];
  var l = u * n + s * o - c * r;
  var h = u * r + c * n - a * o;
  var f = u * o + a * r - s * n;
  var d = -a * n - s * r - c * o;
  e[0] = l * u + d * -a + h * -c - f * -s;
  e[1] = h * u + d * -s + f * -a - l * -c;
  e[2] = f * u + d * -c + l * -s - h * -a;
  return e;
};