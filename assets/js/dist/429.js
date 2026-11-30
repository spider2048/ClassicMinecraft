module.exports = function (e, t, i, n) {
  e[0] = t[0] + i[0] * n;
  e[1] = t[1] + i[1] * n;
  e[2] = t[2] + i[2] * n;
  return e;
};