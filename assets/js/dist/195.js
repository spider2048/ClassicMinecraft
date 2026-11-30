module.exports = function (e) {
  var t = e.rendering._scene;
  var i = new BABYLON.StandardMaterial("head", t);
  var n = new BABYLON.Texture("assets/textures/stevehead.png", t, true, false, BABYLON.Texture.NEAREST_SAMPLINGMODE);
  i.diffuseTexture = n;
  i.specularColor = new BABYLON.Color3(0, 0, 0);
  var r = new Array(6);
  for (var o = 0; o < 6; o++) {
    r[o] = new BABYLON.Vector4(o / 8, 0, (o + 1) / 8, 1);
  }
  var a = {
    width: 0.45,
    height: 0.45,
    depth: 0.45,
    faceUV: r
  };
  var s = BABYLON.MeshBuilder.CreateBox("head", a, t);
  s.material = i;
  s.rotate(BABYLON.Axis.Y, Math.PI, BABYLON.Space.WORLD);
  var c = new BABYLON.StandardMaterial("torso", t);
  n = new BABYLON.Texture("assets/textures/stevetorso.png", t, true, false, BABYLON.Texture.NEAREST_SAMPLINGMODE);
  c.diffuseTexture = n;
  c.specularColor = new BABYLON.Color3(0, 0, 0);
  r = new Array(6);
  o = 0;
  for (; o < 6; o++) {
    r[o] = new BABYLON.Vector4(o / 8, 0, (o + 1) / 8, 1);
  }
  a = {
    width: 0.45,
    height: 0.675,
    depth: 0.225,
    faceUV: r
  };
  var u = BABYLON.MeshBuilder.CreateBox("torso", a, t);
  u.material = c;
  var l = new BABYLON.StandardMaterial("arm", t);
  n = new BABYLON.Texture("assets/textures/stevearm.png", t, true, false, BABYLON.Texture.NEAREST_SAMPLINGMODE);
  l.diffuseTexture = n;
  l.specularColor = new BABYLON.Color3(0, 0, 0);
  r = new Array(6);
  o = 0;
  for (; o < 6; o++) {
    r[o] = new BABYLON.Vector4(o / 8, 0, (o + 1) / 8, 1);
  }
  a = {
    width: 0.225,
    height: 0.675,
    depth: 0.225,
    faceUV: r
  };
  var h = BABYLON.MeshBuilder.CreateBox("leftArm", a, t);
  h.material = l;
  var f = BABYLON.MeshBuilder.CreateBox("rightLeg", a, t);
  f.material = l;
  var d = new BABYLON.StandardMaterial("leg", t);
  n = new BABYLON.Texture("assets/textures/steveleg.png", t, true, false, BABYLON.Texture.NEAREST_SAMPLINGMODE);
  d.diffuseTexture = n;
  d.specularColor = new BABYLON.Color3(0, 0, 0);
  r = new Array(6);
  o = 0;
  for (; o < 6; o++) {
    r[o] = new BABYLON.Vector4(o / 8, 0, (o + 1) / 8, 1);
  }
  a = {
    width: 0.225,
    height: 0.675,
    depth: 0.225,
    faceUV: r
  };
  var p = BABYLON.MeshBuilder.CreateBox("leftLeg", a, t);
  p.material = d;
  var m = BABYLON.MeshBuilder.CreateBox("rightLeg", a, t);
  m.material = d;
  h.setPivotPoint(new BABYLON.Vector3(0, 0.225, 0));
  f.setPivotPoint(new BABYLON.Vector3(0, 0.225, 0));
  p.setPivotPoint(new BABYLON.Vector3(0, 0.3375, 0));
  m.setPivotPoint(new BABYLON.Vector3(0, 0.3375, 0));
  s.parent = u;
  p.parent = u;
  m.parent = u;
  h.parent = u;
  f.parent = u;
  s.position = new BABYLON.Vector3(0, 0.5625, 0);
  p.position = new BABYLON.Vector3(0.1125, -0.3375, 0);
  m.position = new BABYLON.Vector3(-0.1125, -0.3375, 0);
  h.position = new BABYLON.Vector3(0.3375, 0.225, 0);
  f.position = new BABYLON.Vector3(-0.3375, 0.225, 0);
  var g = 0;
  var _ = 0;
  var v = 0;
  u.walking = true;
  u.animate = function (e) {
    var t = (g += e) * 0.01;
    var i = g * 0.0005;
    var n = g * 0.00065;
    var r = 1.2;
    var o = 1;
    if (!this.walking) {
      r = 0;
      o = 0;
    }
    _ += (r - _) / 4;
    v += (o - v) / 4;
    p.rotation.x = Math.sin(t) * _;
    m.rotation.x = -Math.sin(t) * _;
    h.rotation.x = -Math.sin(t) * _;
    f.rotation.x = Math.sin(t) * _;
    h.rotation.z = Math.abs(Math.sin(i)) * v;
    f.rotation.z = -Math.abs(Math.sin(n)) * v;
  };
  return u;
};