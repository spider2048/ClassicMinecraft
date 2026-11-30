module.exports = function (e, t) {
  var i = {};
  i.setBlock = function (i) {
    var n = t[i];
    var r = e.registry.getBlockFaceMaterialAccessor();
    if (e.rendering._previewMesh) {
      var o = r(n, 0);
      var a = e.registry._matData[o];
      e.rendering._previewMesh.material.diffuseTexture = new BABYLON.Texture(a.texture, e.rendering._scene, false, true, BABYLON.Texture.NEAREST_SAMPLINGMODE);
      e.rendering._previewMesh.material.diffuseTexture.hasAlpha = true;
      var s = e.rendering._previewMesh._children[0];
      var c = e.rendering._previewMesh._children[1];
      var u = e.rendering._previewMesh._children[2];
      var l = e.rendering._previewMesh._children[3];
      var h = e.rendering._previewMesh._children[4];
      o = r(n, 1);
      a = e.registry._matData[o];
      s.material.diffuseTexture = new BABYLON.Texture(a.texture, e.rendering._scene, false, true, BABYLON.Texture.NEAREST_SAMPLINGMODE);
      s.material.diffuseTexture.hasAlpha = true;
      o = r(n, 4);
      a = e.registry._matData[o];
      c.material.diffuseTexture = new BABYLON.Texture(a.texture, e.rendering._scene, false, true, BABYLON.Texture.NEAREST_SAMPLINGMODE);
      c.material.diffuseTexture.hasAlpha = true;
      o = r(n, 5);
      a = e.registry._matData[o];
      u.material.diffuseTexture = new BABYLON.Texture(a.texture, e.rendering._scene, false, true, BABYLON.Texture.NEAREST_SAMPLINGMODE);
      u.material.diffuseTexture.hasAlpha = true;
      o = r(n, 2);
      a = e.registry._matData[o];
      h.material.diffuseTexture = new BABYLON.Texture(a.texture, e.rendering._scene, false, true, BABYLON.Texture.NEAREST_SAMPLINGMODE);
      h.material.diffuseTexture.hasAlpha = true;
      o = r(n, 3);
      a = e.registry._matData[o];
      l.material.diffuseTexture = new BABYLON.Texture(a.texture, e.rendering._scene, false, true, BABYLON.Texture.NEAREST_SAMPLINGMODE);
      l.material.diffuseTexture.hasAlpha = true;
      o = r(n, 1);
      a = e.registry._matData[o];
      var f = e.rendering._previewMesh._children[6];
      f.material.diffuseTexture = new BABYLON.Texture(a.texture, e.rendering._scene, false, true, BABYLON.Texture.NEAREST_SAMPLINGMODE);
      f.material.diffuseTexture.hasAlpha = true;
      f.material.opacityTexture = f.material.diffuseTexture;
      e.rendering._previewMesh.material.opacityTexture = e.rendering._previewMesh.material.diffuseTexture;
      s.material.opacityTexture = s.material.diffuseTexture;
      c.material.opacityTexture = c.material.diffuseTexture;
      u.material.opacityTexture = u.material.diffuseTexture;
      l.material.opacityTexture = l.material.diffuseTexture;
      h.material.opacityTexture = h.material.diffuseTexture;
      if (n == 8 || n == 5 || n == 6 || n == 15 || n == 16) {
        e.rendering._previewMesh.isVisible = false;
        s.isVisible = false;
        c.isVisible = false;
        u.isVisible = false;
        l.isVisible = false;
        h.isVisible = false;
        f.isVisible = true;
      } else {
        e.rendering._previewMesh.isVisible = true;
        s.isVisible = true;
        c.isVisible = true;
        u.isVisible = true;
        l.isVisible = true;
        h.isVisible = true;
        f.isVisible = false;
      }
    }
  };
  return i;
};