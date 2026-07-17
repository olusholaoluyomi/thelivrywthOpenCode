/* ============================================
   LIVRY — Particle Systems & Visual Effects
   Network pings, wireframes, motion trails
   ============================================ */

/* ============================================
   Network Particle Field
   ============================================ */
class NetworkParticles {
  constructor(scene, count = 500) {
    this.scene = scene;
    this.count = count;

    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const palette = [
      new THREE.Color(0x00e5ff),
      new THREE.Color(0x7c4dff),
      new THREE.Color(0xe040fb),
      new THREE.Color(0x00e676),
      new THREE.Color(0x2979ff),
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = Math.random() * 15;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;

      const color = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = Math.random() * 3 + 1;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const mat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.particles = new THREE.Points(geo, mat);
    this.scene.add(this.particles);

    this._createConnections();
  }

  _createConnections() {
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.05,
      blending: THREE.AdditiveBlending,
    });

    this.connections = [];
    const positions = this.particles.geometry.attributes.position.array;

    for (let i = 0; i < Math.min(this.count, 100); i++) {
      const idx = Math.floor(Math.random() * this.count);
      const idx2 = Math.floor(Math.random() * this.count);

      const geo = new THREE.BufferGeometry();
      const line = new THREE.Line(geo, lineMat.clone());
      this.scene.add(line);
      this.connections.push({ line, idx, idx2 });
    }
  }

  update(time) {
    const positions = this.particles.geometry.attributes.position.array;

    for (let i = 0; i < this.count; i++) {
      positions[i * 3 + 1] += Math.sin(time + i * 0.1) * 0.002;
      positions[i * 3] += Math.cos(time * 0.5 + i * 0.05) * 0.001;
    }

    this.particles.geometry.attributes.position.needsUpdate = true;

    this.connections.forEach(conn => {
      const positions = this.particles.geometry.attributes.position.array;
      const x1 = positions[conn.idx * 3];
      const y1 = positions[conn.idx * 3 + 1];
      const z1 = positions[conn.idx * 3 + 2];
      const x2 = positions[conn.idx2 * 3];
      const y2 = positions[conn.idx2 * 3 + 1];
      const z2 = positions[conn.idx2 * 3 + 2];

      const dx = x2 - x1;
      const dy = y2 - y1;
      const dz = z2 - z1;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (dist < 8) {
        conn.line.geometry.setFromPoints([
          new THREE.Vector3(x1, y1, z1),
          new THREE.Vector3(x2, y2, z2),
        ]);
        conn.line.material.opacity = 0.08 * (1 - dist / 8);
        conn.line.visible = true;
      } else {
        conn.line.visible = false;
      }
    });
  }

  setIntensity(val) {
    this.particles.material.opacity = val;
  }
}

/* ============================================
   Dispatch Ping System
   ============================================ */
class DispatchPingSystem {
  constructor(scene, count = 15) {
    this.scene = scene;
    this.pings = [];

    for (let i = 0; i < count; i++) {
      this._createPing(i);
    }
  }

  _createPing(index) {
    const group = new THREE.Group();

    const ringGeo = new THREE.RingGeometry(0.1, 0.2, 16);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    group.add(ring);

    const dotGeo = new THREE.SphereGeometry(0.06, 8, 8);
    const dotMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0,
    });
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.y = 0.1;
    group.add(dot);

    const x = (Math.random() - 0.5) * 30;
    const z = (Math.random() - 0.5) * 30;
    group.position.set(x, 0.1, z);

    this.scene.add(group);

    this.pings.push({
      group, ring, dot, ringMat, dotMat,
      delay: index * (0.5 + Math.random() * 1.5),
      cycleDuration: 3 + Math.random() * 2,
    });
  }

  update(time) {
    this.pings.forEach(p => {
      const t = ((time + p.delay) % p.cycleDuration) / p.cycleDuration;

      if (t < 0.3) {
        const progress = t / 0.3;
        p.dotMat.opacity = progress;
        p.ringMat.opacity = 0;
        p.ring.scale.set(1, 1, 1);
      } else if (t < 0.6) {
        const progress = (t - 0.3) / 0.3;
        p.dotMat.opacity = 1 - progress;
        p.ringMat.opacity = 0.6 * (1 - progress);
        p.ring.scale.set(1 + progress * 3, 1 + progress * 3, 1);
      } else {
        p.dotMat.opacity = 0;
        p.ringMat.opacity = 0;
      }
    });
  }
}

/* ============================================
   Motion Trail System
   ============================================ */
class MotionTrailSystem {
  constructor(scene) {
    this.scene = scene;
    this.trails = [];
    this.maxTrails = 8;

    for (let i = 0; i < this.maxTrails; i++) {
      this._createTrail(i);
    }
  }

  _createTrail(index) {
    const segments = 30;
    const angle = (index / this.maxTrails) * Math.PI * 2;
    const radius = 3 + Math.random() * 5;
    const y = Math.random() * 3;

    const points = [];
    for (let i = 0; i < segments; i++) {
      points.push(new THREE.Vector3(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius
      ));
    }

    const geo = new THREE.BufferGeometry().setFromPoints(points);
    const mat = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
    });

    const line = new THREE.Line(geo, mat);
    this.scene.add(line);

    this.trails.push({
      line, geo, mat, angle, radius, y,
      speed: 0.2 + Math.random() * 0.3,
      points: points.slice(),
    });
  }

  update(time) {
    this.trails.forEach(trail => {
      const x = Math.cos(trail.angle + time * trail.speed) * trail.radius;
      const z = Math.sin(trail.angle + time * trail.speed) * trail.radius;
      const y = trail.y + Math.sin(time * 2 + trail.angle) * 0.5;

      trail.points.unshift(new THREE.Vector3(x, y, z));
      if (trail.points.length > 30) trail.points.pop();

      const positions = trail.geo.attributes.position.array;
      for (let i = 0; i < trail.points.length; i++) {
        positions[i * 3] = trail.points[i].x;
        positions[i * 3 + 1] = trail.points[i].y;
        positions[i * 3 + 2] = trail.points[i].z;
      }
      trail.geo.attributes.position.needsUpdate = true;
      trail.geo.setDrawRange(0, trail.points.length);
    });
  }
}

/* ============================================
   Wireframe Sphere Pulse
   ============================================ */
class WireframePulse {
  constructor(scene, x = 0, y = 2, z = 0, color = 0x00e5ff) {
    this.scene = scene;

    const geo = new THREE.IcosahedronGeometry(1.5, 1);
    const mat = new THREE.MeshBasicMaterial({
      color: color,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.position.set(x, y, z);
    this.scene.add(this.mesh);

    this.baseScale = 1;
  }

  update(time) {
    this.mesh.rotation.x = time * 0.3;
    this.mesh.rotation.y = time * 0.5;
    const s = this.baseScale + Math.sin(time * 2) * 0.1;
    this.mesh.scale.set(s, s, s);
    this.mesh.material.opacity = 0.1 + Math.sin(time * 1.5) * 0.05;
  }
}
