var n = require("./noa-util.js").removeUnorderedListItem;
module.exports = new function () {
  function e(e) {
    for (var t = e._mergedObjectSystems; t.length;) {
      var i = t.pop();
      if (i.mesh && e.octreeBlock && e.octreeBlock.entries) {
        n(e.octreeBlock.entries, i.mesh);
      }
      if (i.mesh) {
        i.mesh.dispose();
      }
      i.dispose();
    }
  }
  function t(e, t, i, n, r, o) {
    var a = e._objectBlocks;
    var s = new BABYLON.SolidParticleSystem("object_sps_" + e.id, t, {
      updatable: false
    });
    var c = e.noa.registry._blockHandlers;
    var u = e.noa.registry._blockMesh;
    for (var l in i) {
      var h;
      var f = u[l];
      var d = i[l];
      var p = d.length;
      var m = c[l];
      if (m) {
        h = m.onCustomMeshCreate;
      }
      s.addShape(f, p, {
        positionFunction: function (e, t, i) {
          var s = d[i];
          var c = a[s];
          e.position.copyFromFloats(n + c.x + 0.5, r + c.y, o + c.z + 0.5);
          if (h) {
            h(e, n + c.x, r + c.y, o + c.z);
          }
          e.position.x -= n;
          e.position.y -= r;
          e.position.z -= o;
        }
      });
      d.length = 0;
    }
    return s;
  }
  this.initChunk = function (e) {
    e._objectBlocks = {};
    e._mergedObjectSystems = [];
  };
  this.disposeChunk = function (t) {
    e(t);
    t._objectBlocks = null;
  };
  this.addObjectBlock = function (e, t, i, n, o) {
    var a = i + "|" + n + "|" + o;
    e._objectBlocks[a] = new r(t, i, n, o, null);
  };
  this.removeObjectBlock = function (e, t, i, n) {
    var r = t + "|" + i + "|" + n;
    if (e._objectBlocks[r]) {
      delete e._objectBlocks[r];
    }
  };
  this.buildObjectMesh = function (i) {
    o("start");
    e(i);
    var n = i.noa.rendering.getScene();
    var r = i.noa.registry._blockMesh;
    var a = {};
    for (var s in i._objectBlocks) {
      var c = i._objectBlocks[s];
      var u = c.id;
      var l = r[u].material;
      var h = l ? n.materials.indexOf(l) : -1;
      a[h] ||= {};
      a[h][u] ||= [];
      a[h][u].push(s);
    }
    o("preprocess");
    var f = i.i * i.size;
    var d = i.j * i.size;
    var p = i.k * i.size;
    for (var m in a) {
      var g = a[m];
      var _ = t(i, n, g, f, d, p);
      o("made SPS");
      var v = _.buildMesh();
      o("built mesh");
      v.material = m > -1 ? n.materials[m] : null;
      v.position.x = f;
      v.position.y = d;
      v.position.z = p;
      v.freezeWorldMatrix();
      v.freezeNormals();
      i.octreeBlock.entries.push(v);
      i._mergedObjectSystems.push(_);
    }
    o("end");
  };
}();
function r(e, t, i, n) {
  this.id = e | 0;
  this.x = t | 0;
  this.y = i | 0;
  this.z = n | 0;
}
function o() {}