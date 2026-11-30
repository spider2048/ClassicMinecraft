module.exports = function (e) {
  return {
    name: "steveAI",
    state: {
      id: null,
      lastJump: 0.1,
      stand_frame: "",
      jump_frame: "",
      direction: Math.random() * Math.PI * 2,
      lifetime: 60000,
      starttime: performance.now(),
      shouldRemove: false
    },
    remove: function () {
      e.entities.removeComponent(this.state.id, e.entities.names.mesh);
      e.entities.removeComponent(this.state.id, e.entities.names.position);
      e.entities.removeComponent(this.state.id, e.entities.names.physics);
    },
    tick: function (t) {
      var i = performance.now();
      var n = this.state.id;
      if (i > this.state.starttime + this.state.lifetime) {
        this.state.shouldRemove = true;
      } else {
        var r = e.entities.getPhysicsBody(n);
        var o = r.resting[1] < 0;
        if (o) {
          this.state.stand_frame;
        } else {
          this.state.jump_frame;
        }
        var a = e.entities.getMeshData(n).mesh;
        this.state.direction += Math.sin(i * 0.000001) * (Math.random() - 0.5);
        var s = Math.sin(this.state.direction) * 3;
        var c = Math.cos(this.state.direction) * 3;
        r.applyForce([s, 0, c]);
        a.animate(t);
        Math.atan2(r.velocity[0], r.velocity[2]);
        a.rotation.y = this.state.direction;
        if (i > this.state.lastJump + 500 && o && Math.random() < 0.05) {
          r.applyImpulse([0, 7, 0]);
          this.state.lastJump = i;
        }
      }
    }
  };
};