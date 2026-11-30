module.exports = function (e, t) {
  var i = t[0];
  var n = t[1];
  var r = t[2];
  var o = i * i + n * n + r * r;
  if (o > 0) {
    o = 1 / Math.sqrt(o);
    e[0] = t[0] * o;
    e[1] = t[1] * o;
    e[2] = t[2] * o;
  }
  return e;
};