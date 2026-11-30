module.exports = function (e) {
  var t = e.rendering.getScene();
  var i = BABYLON.Mesh.CreatePlane("plane1", 1, t);
  i.rotation.x = -Math.PI * 0.5;
  i.position = new BABYLON.Vector3(0, 0.9299999999999999, 0);
  return BABYLON.Mesh.MergeMeshes([i]);
};