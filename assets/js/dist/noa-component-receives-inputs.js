function n(e, t, i) {
  e.jumping = !!t.jump;
  if (e.jumping && e.jumpWasPressed) {
    e.jumping = false;
  }
  e.jumpWasPressed = !!t.jump;
  var n = t.forward ? t.backward ? 0 : 1 : t.backward ? -1 : 0;
  var r = t.right ? t.left ? 0 : 1 : t.left ? -1 : 0;
  if ((n | r) == 0) {
    e.running = false;
  } else {
    e.running = true;
    if (n) {
      if (n == -1) {
        i += Math.PI;
      }
      if (r) {
        i += Math.PI / 4 * n * r;
      }
    } else {
      i += r * Math.PI / 2;
    }
    e.heading = i;
  }
}
module.exports = function (e) {
  return {
    name: "receivesInputs",
    state: {},
    onAdd: null,
    onRemove: null,
    system: function (t, i) {
      var r = e.entities;
      var o = e.inputs.state;
      var a = e.rendering.getCameraRotation()[1];
      for (var s = 0; s < i.length; s++) {
        n(r.getMovement(i[s].__id), o, a);
      }
    }
  };
};