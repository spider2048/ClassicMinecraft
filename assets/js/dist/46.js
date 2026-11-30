var i = 0;
var n = Math.random();
module.exports = function (e) {
  return `Symbol(${e === undefined ? "" : e})_${(++i + n).toString(36)}`;
};