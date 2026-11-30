module.exports = Object.is || function (e, t) {
  if (e === t) {
    return e !== 0 || 1 / e == 1 / t;
  } else {
    return e != e && t != t;
  }
};