module.exports = function (e, t, i) {
  e[0] = Math.min(t[0], i[0]);
  e[1] = Math.min(t[1], i[1]);
  e[2] = Math.min(t[2], i[2]);
  return e;
};