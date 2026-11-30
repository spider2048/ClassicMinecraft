module.exports = function (e, t, i) {
  var n = t[0];
  var r = t[1];
  var o = t[2];
  var a = i[3] * n + i[7] * r + i[11] * o + i[15];
  a = a || 1;
  e[0] = (i[0] * n + i[4] * r + i[8] * o + i[12]) / a;
  e[1] = (i[1] * n + i[5] * r + i[9] * o + i[13]) / a;
  e[2] = (i[2] * n + i[6] * r + i[10] * o + i[14]) / a;
  return e;
};