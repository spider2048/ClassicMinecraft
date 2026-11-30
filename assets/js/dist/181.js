module.exports = function (e, t) {
  var i = t[0] - e[0];
  var n = t[1] - e[1];
  var r = t[2] - e[2];
  return Math.sqrt(i * i + n * n + r * r);
};