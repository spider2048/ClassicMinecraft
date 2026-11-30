module.exports = function (e, t, i) {
  e[0] = Math.max(t[0], i[0]);
  e[1] = Math.max(t[1], i[1]);
  e[2] = Math.max(t[2], i[2]);
  return e;
};