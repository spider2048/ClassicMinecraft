module.exports = function (e, t, i) {
  var n = t[0];
  var r = t[1];
  var o = t[2];
  e[0] = n * i[0] + r * i[3] + o * i[6];
  e[1] = n * i[1] + r * i[4] + o * i[7];
  e[2] = n * i[2] + r * i[5] + o * i[8];
  return e;
};