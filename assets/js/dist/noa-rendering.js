var n = require("./extend-3.0.2.js");
var r = require("./gl-matrix-vec3.js");
var o = require("./aabb-3d.js");
var a = require("./voxel-aabb-sweep.js");
var s = require("./noa-util.js").removeUnorderedListItem;
if (!BABYLON) {
  throw new Error("Babylon.js reference not found! Abort! Abort!");
}
module.exports = function (e, t, i) {
  return new h(e, t, i);
};
var c = BABYLON.Vector3;
var u = BABYLON.Color3;
window.BABYLON = BABYLON;
var l = {
  showFPS: false,
  antiAlias: true,
  clearColor: [0.588, 0.835, 1],
  ambientColor: [1, 1, 1],
  lightDiffuse: [1, 1, 1],
  lightSpecular: [1, 1, 1],
  groundLightColor: [0.5, 0.5, 0.5],
  initialCameraZoom: 0,
  cameraZoomSpeed: 0.2,
  cameraMaxAngle: Math.PI / 2 - 0.01,
  useAO: true,
  AOmultipliers: [0.93, 0.8, 0.5],
  reverseAOmultiplier: 1
};
function h(e, t, i) {
  this.noa = e;
  var r = n({}, l, t);
  this.zoomDistance = r.initialCameraZoom;
  this._currentZoom = this.zoomDistance;
  this._cameraZoomSpeed = r.cameraZoomSpeed;
  this._maxCamAngle = r.cameraMaxAngle;
  (function (e, t, i) {
    if (!BABYLON) {
      throw new Error("BABYLON.js engine not found!");
    }
    e._engine = new BABYLON.Engine(t, i.antiAlias, undefined, true);
    e._scene = new BABYLON.Scene(e._engine);
    var n = e._scene;
    function r(e) {
      return new u(e[0], e[1], e[2]);
    }
    n.detachControl();
    e._octree = new BABYLON.Octree();
    e._octree.blocks = [];
    n._selectionOctree = e._octree;
    e._rotationHolder = new BABYLON.Mesh("rotHolder", n);
    e._cameraHolder = new BABYLON.Mesh("camHolder", n);
    e._camera = new BABYLON.FreeCamera("camera", new c(0, 0, 0), n);
    e._camera.parent = e._cameraHolder;
    e._camera.minZ = 0.01;
    e._cameraHolder.visibility = false;
    e._rotationHolder.visibility = false;
    e._camScreen = BABYLON.Mesh.CreatePlane("camScreen", 10, n);
    e.addDynamicMesh(e._camScreen);
    e._camScreen.position.z = 0.11;
    e._camScreen.parent = e._camera;
    e._camScreenMat = e.makeStandardMaterial("camscreenmat");
    e._camScreenMat.specularColor = new u(0, 0, 0);
    e._camScreen.material = e._camScreenMat;
    e._camScreen.setEnabled(false);
    e._camLocBlock = 0;
    e._light = new BABYLON.HemisphericLight("light", new c(0.1, 1, 0.3), n);
    n.clearColor = r(i.clearColor);
    n.ambientColor = r(i.ambientColor);
    e._light.diffuse = r(i.lightDiffuse);
    e._light.specular = r(i.lightSpecular);
    e._light.groundColor = r(i.groundLightColor);
    e.flatMaterial = e.makeStandardMaterial("flatmat");
    e.flatMaterial.specularColor = BABYLON.Color3.Black();
  })(this, i, r);
  this._meshedChunks = {};
  this._numMeshedChunks = 0;
  this.useAO = !!r.useAO;
  this.aoVals = r.AOmultipliers;
  this.revAoVal = r.reverseAOmultiplier;
  this.meshingCutoffTime = 6;
  window.scene = this._scene;
  if (r.showFPS) {
    (function () {
      var e = document.createElement("div");
      e.id = "noa_fps";
      "color:white; background-color:rgba(0,0,0,0.5);";
      "font:14px monospace; text-align:center;";
      "min-width:2em; margin:4px;";
      e.style = "position:absolute; top:0; right:0; z-index:0;color:white; background-color:rgba(0,0,0,0.5);font:14px monospace; text-align:center;min-width:2em; margin:4px;";
      document.body.appendChild(e);
      var t = 0;
      var i = 0;
      var n = performance.now();
      var r = n;
      E = function () {
        t++;
        var o = performance.now();
        if (o - r > i) {
          i = o - r;
        }
        r = o;
        if (!(o - n < 1000)) {
          var a = Math.round(t / (o - n) * 1000);
          var s = Math.round(1 / i * 1000);
          e.innerHTML = a + "<br>" + s;
          t = 0;
          i = 0;
          n = o;
        }
      };
    })();
  }
}
h.prototype.initScene = function () {
  this.cameraTarget = this.noa.ents.createEntity(["position"]);
  this.noa.ents.addComponent(this.cameraTarget, "followsEntity", {
    entity: this.noa.playerEntity,
    offset: [0, this.noa.playerEyeOffset, 0]
  });
};
h.prototype.getScene = function () {
  return this._scene;
};
h.prototype.tick = function (e) {};
var f = 0;
h.prototype.render = function (e) {
  f += e;
  (function (e) {
    e._cameraHolder.rotation.copyFrom(e._rotationHolder.rotation);
    var t = e.noa.ents.getPositionData(e.cameraTarget).renderPosition;
    e._cameraHolder.position.copyFromFloats(t[0], t[1], t[2]);
    var i = e.zoomDistance;
    var n = e._cameraZoomSpeed;
    if (i > 0 && (i = function (e) {
      if (!m) {
        m = new o([0, 0, 0], [0.4, 0.4, 0.4]);
        g = function (t, i, n) {
          return e.noa.world.getBlockSolidity(t, i, n);
        };
      }
      var t = e._cameraHolder.position;
      r.set(_, t.x - 0.2, t.y - 0.2, t.z - 0.2);
      m.setPosition(_);
      var i = -e.zoomDistance;
      var n = e.getCameraVector();
      r.set(v, i * n.x, i * n.y, i * n.z);
      return a(g, m, v, function (e, t, i, n) {
        return true;
      }, true);
    }(e)) < e._currentZoom) {
      e._currentZoom = i;
    }
    e._currentZoom += n * (i - e._currentZoom);
    e._camera.position.z = -e._currentZoom;
    var s = e.getCameraPosition();
    var c = e.noa.world.getBlockID(Math.floor(s.x), Math.floor(s.y), Math.floor(s.z));
    (function (e, t) {
      if (t === e._camLocBlock) {
        return;
      }
      if (t === 0 || t === 40) {
        e._camScreen.setEnabled(false);
        e._scene.fogColor = new BABYLON.Color3(0.9, 0.95, 1);
        e._scene.fogDensity = e.fogWorld;
        e._scene.clearColor = e._scene.fogColor;
      } else {
        var i = e.noa.registry.getBlockFaceMaterialAccessor();
        var n = i(t, 1);
        var r = e.noa.registry.getMaterialData(n);
        var o = r.color;
        var a = r.alpha;
        if (o && a && a < 1) {
          if (t == 17) {
            e._camScreenMat.diffuseColor = new u(0.8, 0, 0);
            e._camScreenMat.alpha = 0.8;
            e._camScreen.setEnabled(true);
            e._scene.fogColor = new BABYLON.Color3(0.1, 0, 0);
            e._scene.fogDensity = e.fogLava;
            e._scene.clearColor = e._scene.fogColor;
          }
          if (t == 7 || t == 41) {
            e._camScreenMat.diffuseColor = new u(0, 0, 0.8);
            e._camScreenMat.alpha = 0.5;
            e._camScreen.setEnabled(true);
            e._scene.fogColor = new BABYLON.Color3(0, 0, 0.1);
            e._scene.fogDensity = e.fogWater;
            e._scene.clearColor = e._scene.fogColor;
          }
        }
      }
      e._camLocBlock = t;
    })(e, c);
  })(this);
  this._engine.beginFrame();
  this._scene.render();
  if (!this.noa.addMode) {
    y(this, f);
  }
  if (this.noa.addMode) {
    b(this, f);
  }
  E();
  this._engine.endFrame();
  if (this.noa.version) {
    this.noa.version.fps = Math.round(1000 / this._scene.getEngine().getDeltaTime());
    this.noa.version.chunkUpdates += this.noa.world._blockChanges;
    this.noa.version.redraw();
    this.noa.world._blockChanges = 0;
  }
  this.noa.inputs.tick();
};
h.prototype.resize = function (e) {
  this._engine.resize();
};
h.prototype.highlightBlockFace = function (e, t, i, n) {
  var o = function (e) {
    var t = e._highlightMesh;
    if (!t) {
      var i = BABYLON.Mesh.CreateBox("highlight", 1.005, e._scene);
      var n = e.makeDynamicStandardMaterial("highlightMat");
      n.disableLighting = true;
      n.backFaceCulling = false;
      n.emissiveColor = new u(1, 1, 1);
      n.alpha = 0.2;
      i.material = n;
      t = e._highlightMesh = i;
      var r = 0.5;
      var o = BABYLON.Mesh.CreateLines("hightlightLines", [new c(r, r, r), new c(r, -r, r), new c(-r, -r, r), new c(-r, r, r), new c(r, r, r), new c(r, r, -r), new c(r, -r, -r), new c(-r, -r, -r), new c(-r, r, -r), new c(r, r, -r), new c(r, r, r), new c(r, -r, r), new c(r, -r, -r), new c(r, r, -r), new c(r, r, r), new c(-r, r, r), new c(-r, -r, r), new c(-r, -r, -r), new c(-r, r, -r), new c(-r, r, r)], e._scene);
      o.color = new u(0, 0, 0);
      o.parent = i;
      e.addDynamicMesh(t);
      e.addDynamicMesh(o);
    }
    return t;
  }(this);
  if (e && !n) {
    this._currentZoom;
    r.distance(this.noa.getPlayerEyePosition(), t);
    var a = 0;
    var s = d;
    for (var l = 0; l < 3; ++l) {
      s[l] = t[l] + 0.5;
    }
    o.position.copyFromFloats(s[0], s[1], s[2]);
    o.setEnabled(true);
  } else {
    o.setEnabled(false);
  }
  o = function (e) {
    function t() {
      var e = noa.rendering.getScene();
      var t = Math.PI * 0.25;
      var i = BABYLON.Mesh.CreatePlane("plane1", 1, e);
      var n = BABYLON.Mesh.CreatePlane("plane2", 1, e);
      i.rotation.y = t;
      n.rotation.y = Math.PI + t;
      var r = BABYLON.Mesh.CreatePlane("plane3", 1, e);
      var o = BABYLON.Mesh.CreatePlane("plane4", 1, e);
      r.rotation.y = -Math.PI * 0.5 + t;
      o.rotation.y = Math.PI * 0.5 + t;
      i.position = new BABYLON.Vector3(0, 0, 0.5);
      n.position = new BABYLON.Vector3(0, 0, 0.5);
      r.position = new BABYLON.Vector3(0, 0, 0.5);
      o.position = new BABYLON.Vector3(0, 0, 0.5);
      var a = BABYLON.Mesh.MergeMeshes([i, n, r, o]);
      return a;
    }
    var i = e._previewMesh;
    if (!i) {
      var n = BABYLON.Mesh.CreatePlane("preview0", 1, e._scene);
      var r = e.makeDynamicStandardMaterial("previewMat0");
      r.diffuseTexture = new BABYLON.Texture(null, e._scene);
      n.material = r;
      var o = BABYLON.Mesh.CreatePlane("preview1", 1, e._scene);
      var r = e.makeDynamicStandardMaterial("previewMat1");
      r.diffuseTexture = new BABYLON.Texture(null, e._scene);
      o.material = r;
      o.parent = n;
      o.rotation.y = Math.PI;
      o.position = new BABYLON.Vector3(0, 0, 1);
      var a = BABYLON.Mesh.CreatePlane("preview2", 1, e._scene);
      var r = e.makeDynamicStandardMaterial("previewMat2");
      r.diffuseTexture = new BABYLON.Texture(null, e._scene);
      a.material = r;
      a.parent = n;
      a.rotation.y = Math.PI * 0.5;
      a.position = new BABYLON.Vector3(-0.5, 0, 0.5);
      var s = BABYLON.Mesh.CreatePlane("preview3", 1, e._scene);
      var r = e.makeDynamicStandardMaterial("previewMat3");
      r.diffuseTexture = new BABYLON.Texture(null, e._scene);
      s.material = r;
      s.parent = n;
      s.rotation.y = Math.PI * -0.5;
      s.position = new BABYLON.Vector3(0.5, 0, 0.5);
      var l = BABYLON.Mesh.CreatePlane("preview4", 1, e._scene);
      var r = e.makeDynamicStandardMaterial("previewMat4");
      r.diffuseTexture = new BABYLON.Texture(null, e._scene);
      l.material = r;
      l.parent = n;
      l.rotation.x = Math.PI * -0.5;
      l.rotation.y = Math.PI;
      l.position = new BABYLON.Vector3(0, -0.5, 0.5);
      var h = BABYLON.Mesh.CreatePlane("preview5", 1, e._scene);
      var r = e.makeDynamicStandardMaterial("previewMat5");
      r.diffuseTexture = new BABYLON.Texture(null, e._scene);
      h.material = r;
      h.parent = n;
      h.rotation.x = Math.PI * 0.5;
      h.position = new BABYLON.Vector3(0, 0.5, 0.5);
      var f = 0.5;
      var d = BABYLON.Mesh.CreateLines("previewLines", [new c(f, f, f), new c(f, -f, f), new c(-f, -f, f), new c(-f, f, f), new c(f, f, f), new c(f, f, -f), new c(f, -f, -f), new c(-f, -f, -f), new c(-f, f, -f), new c(f, f, -f), new c(f, f, f), new c(f, -f, f), new c(f, -f, -f), new c(f, f, -f), new c(f, f, f), new c(-f, f, f), new c(-f, -f, f), new c(-f, -f, -f), new c(-f, f, -f), new c(-f, f, f)], e._scene);
      d.color = new u(0, 0, 0);
      d.position = new BABYLON.Vector3(0, 0, 0.5);
      d.parent = n;
      var t = t();
      t.parent = n;
      var r = e.makeStandardMaterial("crossMat");
      r.diffuseTexture = new BABYLON.Texture(null, e._scene);
      t.material = r;
      i = e._previewMesh = n;
      e.addDynamicMesh(i);
      e.addDynamicMesh(o);
      e.addDynamicMesh(a);
      e.addDynamicMesh(s);
      e.addDynamicMesh(l);
      e.addDynamicMesh(h);
      e.addDynamicMesh(d);
      e.addDynamicMesh(t);
    }
    return i;
  }(this);
  if (e && n) {
    this._currentZoom;
    r.distance(this.noa.getPlayerEyePosition(), t);
    a = 0;
    s = d;
    l = 0;
    for (; l < 3; ++l) {
      s[l] = t[l] + 0.5 + (1 + a) * i[l];
    }
    o.position.copyFromFloats(s[0], s[1], s[2] - 0.5);
    o.setEnabled(true);
  } else {
    o.setEnabled(false);
  }
};
var d = r.create();
h.prototype.getCameraVector = function () {
  return c.TransformCoordinates(BABYLON.Axis.Z, this._rotationHolder.getWorldMatrix());
};
var p = c.Zero();
h.prototype.getCameraPosition = function () {
  return c.TransformCoordinates(p, this._camera.getWorldMatrix());
};
h.prototype.getCameraRotation = function () {
  var e = this._rotationHolder.rotation;
  return [e.x, e.y];
};
h.prototype.setCameraRotation = function (e, t) {
  var i = this._rotationHolder.rotation;
  i.x = Math.max(-this._maxCamAngle, Math.min(this._maxCamAngle, e));
  i.y = t;
};
h.prototype.addDynamicMesh = function (e) {
  if (!((t = this._octree.dynamicContent.indexOf(e)) >= 0)) {
    this._octree.dynamicContent.push(e);
    for (var t = 0; t < e.getChildren().length; t++) {
      this._octree.dynamicContent.push(e.getChildren()[t]);
      e.getChildren()[t].useOctreeForCollisions = true;
    }
    var i = s.bind(null, this._octree.dynamicContent, e);
    if (e.onDisposeObservable) {
      e.onDisposeObservable.add(i);
    } else {
      var n = e.onDispose || function () {};
      e.onDispose = function () {
        n();
        i();
      };
    }
  }
};
h.prototype.removeDynamicMesh = function (e) {
  s(this._octree.dynamicContent, e);
};
h.prototype.makeMeshInstance = function (e, t) {
  var i = e.createInstance(e.name + " instance" || false);
  if (e.billboardMode) {
    i.billboardMode = e.billboardMode;
  }
  if (!t) {
    this.addDynamicMesh(i);
  }
  e.getLOD = i.getLOD = function () {
    return e;
  };
  i._currentLOD = e;
  if (t) {
    i.isInFrustum = function () {
      return true;
    };
  }
  return i;
};
h.prototype.makeStandardMaterial = function (e) {
  var t = new BABYLON.StandardMaterial(e, this._scene);
  setTimeout(function () {
    t.freeze();
  }, 10);
  return t;
};
h.prototype.makeDynamicStandardMaterial = function (e) {
  return new BABYLON.StandardMaterial(e, this._scene);
};
h.prototype.prepareChunkForRendering = function (e) {
  var t = e.size;
  var i = new c(e.x, e.y, e.z);
  var n = new c(e.x + t, e.y + t, e.z + t);
  e.octreeBlock = new BABYLON.OctreeBlock(i, n);
  this._octree.blocks.push(e.octreeBlock);
  window.chunk = e;
};
h.prototype.disposeChunkForRendering = function (e) {
  this.removeTerrainMesh(e);
  s(this._octree.blocks, e.octreeBlock);
  e.octreeBlock.entries.length = 0;
  e.octreeBlock = null;
};
h.prototype.addTerrainMesh = function (e, t) {
  this._meshedChunks[e.id] = t;
  this._numMeshedChunks++;
  if (t.getIndices().length) {
    e.octreeBlock.entries.push(t);
  }
  t.getChildren().map(function (t) {
    e.octreeBlock.entries.push(t);
  });
};
h.prototype.removeTerrainMesh = function (e) {
  var t = this._meshedChunks[e.id];
  if (t) {
    s(e.octreeBlock.entries, t);
    t.getChildren().map(function (t) {
      s(e.octreeBlock.entries, t);
    });
    t.dispose();
    delete this._meshedChunks[e.id];
    this._numMeshedChunks--;
  }
};
var m;
var g;
var _ = r.create();
var v = r.create();
function y(e, t) {
  var i = e._highlightMesh;
  if (i) {
    i.material.alpha = 0.05 + Math.abs(Math.sin(t * 0.005)) * 0.25;
  }
}
function b(e, t) {
  var i = e._previewMesh;
  if (i) {
    var n = 0.35 + Math.abs(Math.sin(t * 0.003)) * 0.35;
    i.material.alpha = n;
    i._children[0].material.alpha = n;
    i._children[1].material.alpha = n;
    i._children[2].material.alpha = n;
    i._children[3].material.alpha = n;
    i._children[4].material.alpha = n;
    i._children[6].material.alpha = n;
  }
}
h.prototype.debug_SceneCheck = function () {
  var e = this._scene.meshes;
  var t = this._octree.dynamicContent;
  var i = [];
  var n = this._scene.materials;
  var r = [];
  n.forEach(function (e) {
    if (e.subMaterials) {
      e.subMaterials.forEach(function (e) {
        return r.push(e);
      });
    } else {
      r.push(e);
    }
  });
  this._octree.blocks.forEach(function (e) {
    for (var t in e.entries) {
      i.push(e.entries[t]);
    }
  });
  e.forEach(function (e) {
    if (e._isDisposed) {
      a(e, "disposed mesh in scene");
    }
    if (e.getIndices().length !== 0) {
      if (s(e, t, i)) {
        a(e, "non-empty mesh missing from octree");
      }
      if (e.material) {
        (e.material.subMaterials || [e.material]).forEach(function (e) {
          if (s(e, n)) {
            a(e, "mesh material not in scene");
          }
        });
      } else {
        a(e, "non-empty scene mesh with no material");
      }
    }
  });
  var o = [];
  function a(e, t) {
    console.warn(e.name + " --- " + t);
  }
  function s(e, t, i) {
    return !!e && (i ? !t.includes(e) && !i.includes(e) : !t.includes(e));
  }
  r.forEach(function (t) {
    var i = false;
    e.forEach(function (e) {
      if (e.material === t) {
        i = true;
      }
      if (e.material && e.material.subMaterials && e.material.subMaterials.includes(t)) {
        i = true;
      }
    });
    if (!i) {
      o.push(t.name);
    }
  });
  if (o.length) {
    console.warn("Materials unused by any mesh: ", o.join(", "));
  }
  t.forEach(function (t) {
    if (s(t, e)) {
      a(t, "octree/dynamic mesh not in scene");
    }
  });
  i.forEach(function (t) {
    if (s(t, e)) {
      a(t, "octree block mesh not in scene");
    }
  });
  return "done.";
};
h.prototype.debug_MeshCount = function () {
  var e = {};
  this._scene.meshes.forEach(function (t) {
    var i = t.name || "";
    i = (i = (i = (i = i.replace(/-\d+.*/, "#")).replace(/\d+.*/, "#")).replace(/(rotHolder|camHolder|camScreen)/, "rendering use")).replace(/atlas sprite .*/, "atlas sprites");
    e[i] = e[i] || 0;
    e[i]++;
  });
  for (var t in e) {
    console.log("   " + (e[t] + "       ").substr(0, 7) + t);
  }
};
function E() {}