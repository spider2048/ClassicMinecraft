module.exports = function (e, t, n, r, o, a) {
  var s = require("./195.js")(e);
  var c = e.entities.add([t, n, r], 0.8, 1.8, s, [0, 1, 0], true, false);
  e.entities.addComponent(c, e.entities.names.collideTerrain);
  var u = function (e, t) {
    var i = new BABYLON.DynamicTexture(t, {
      width: 256,
      height: 32
    }, e.rendering._scene, true, false, BABYLON.Texture.NEAREST_SAMPLINGMODE);
    i.hasAlpha = true;
    i.getAlphaFromRGB = true;
    var n = i.getContext();
    n.font = "24px Minecraft";
    n.textBaseline = "alphabetic";
    n.textAlign = "center";
    n.fillStyle = "rgb(63,63,63)";
    n.fillText(t, 130, 22);
    n.fillStyle = "rgb(255,255,255)";
    n.fillText(t, 128, 20);
    i.update();
    return i;
  }(e, o);
  var l = BABYLON.MeshBuilder.CreatePlane(o, {
    height: 0.16,
    width: 1.28
  }, e.rendering._scene);
  l.material = noa.rendering.makeStandardMaterial(o + "Mat");
  l.material.diffuseTexture = u;
  l.parent = s;
  l.material.diffuseTexture.anisotropicFilteringLevel = 0;
  l.billboardMode = BABYLON.Mesh.BILLBOARDMODE_Y;
  l.position = new BABYLON.Vector3(0, 1.05, 0);
  e.rendering.addDynamicMesh(l);
  var h = {
    name: o,
    id: a,
    noa_id: c,
    mesh: s,
    walking: false
  };
  h.tick = function (e) {
    s.walking = h.walking;
    s.animate(e);
  };
  h.setPosition = function (t, i, n) {
    e.entities.setPosition(h.noa_id, t, i, n);
  };
  h.setRotation = function (e, t, i) {
    s.rotation.x = e;
    s.rotation.y = t;
    s.rotation.z = i;
  };
  h.getPosition = function () {
    return e.entities.getPosition(h.noa_id);
  };
  h.getRotation = function () {
    return s.rotation;
  };
  h.remove = function () {
    e.entities.removeComponent(h.noa_id, e.entities.names.mesh);
    e.entities.removeComponent(h.noa_id, e.entities.names.position);
    e.entities.removeComponent(h.noa_id, e.entities.names.physics);
    e.entities.removeComponent(h.noa_id, e.entities.names.collideTerrain);
    e.removeListener("tick", h.tick);
    h = null;
  };
  e.on("tick", h.tick);
  return h;
};