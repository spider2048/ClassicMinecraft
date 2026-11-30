var n = require("./extend-3.0.2.js");
module.exports = function (e, t) {
  return new o(e, t);
};
var r = {
  rotationScale: 0.0008,
  inverseY: false
};
function o(e, t) {
  this.noa = e;
  t = n({}, r, t);
  this.rotationScale = t.rotationScale;
  this.inverseY = t.inverseY;
}
o.prototype.updateForRender = function () {
  var e;
  var t;
  var i = this.noa.inputs.state;
  var n = this.rotationScale * i.dy * (this.inverseY ? -1 : 1);
  var r = this.rotationScale * i.dx;
  var o = this.noa.rendering.getCameraRotation();
  e = o[0] + n;
  t = a;
  var s = isFinite(t) ? Math.max(Math.min(e, t), -t) : e;
  var c = (o[1] + r) % (Math.PI * 2);
  this.noa.rendering.setCameraRotation(s, c);
};
var a = Math.PI / 2 - 0.0001;