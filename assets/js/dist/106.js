module.exports = Math.sign || function (e) {
  if ((e = +e) == 0 || e != e) {
    return e;
  } else if (e < 0) {
    return -1;
  } else {
    return 1;
  }
};