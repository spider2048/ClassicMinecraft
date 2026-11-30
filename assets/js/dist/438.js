module.exports = function (e, t) {
  t = t || 1;
  var i = Math.random() * 2 * Math.PI;
  var n = Math.random() * 2 - 1;
  var r = Math.sqrt(1 - n * n) * t;
  e[0] = Math.cos(i) * r;
  e[1] = Math.sin(i) * r;
  e[2] = n * t;
  return e;
};