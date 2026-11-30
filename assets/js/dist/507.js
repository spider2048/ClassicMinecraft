module.exports = function (e) {
  var t = e.rendering.getScene();
  var i = Math.PI * 0.25;
  var n = BABYLON.Mesh.CreatePlane("plane1", 1, t);
  var r = BABYLON.Mesh.CreatePlane("plane2", 1, t);
  n.rotation.y = i;
  r.rotation.y = Math.PI + i;
  var o = BABYLON.Mesh.CreatePlane("plane3", 1, t);
  var a = BABYLON.Mesh.CreatePlane("plane4", 1, t);
  o.rotation.y = -Math.PI * 0.5 + i;
  a.rotation.y = Math.PI * 0.5 + i;
  n.position = new BABYLON.Vector3(0, 0.5, 0);
  r.position = new BABYLON.Vector3(0, 0.5, 0);
  o.position = new BABYLON.Vector3(0, 0.5, 0);
  a.position = new BABYLON.Vector3(0, 0.5, 0);
  return BABYLON.Mesh.MergeMeshes([n, r, o, a]);
};