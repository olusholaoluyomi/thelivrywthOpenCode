/* ============================================
   LIVRY — Three.js 3D Scene Manager
   Shared renderer, stylized city, procedural vehicles
   ============================================ */

class SharedRenderer {
  constructor() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    this._currentCanvas = null;
  }

  render(scene, camera, canvas) {
    if (canvas !== this._currentCanvas) {
      this.renderer.setSize(canvas.width || window.innerWidth, canvas.height || window.innerHeight, false);
      this.renderer.domElement = canvas;
      this._currentCanvas = canvas;
    }
    this.renderer.render(scene, camera);
  }

  dispose() {
    this.renderer.dispose();
  }
}

let _sharedRenderer = null;
function getSharedRenderer() {
  if (!_sharedRenderer) _sharedRenderer = new SharedRenderer();
  return _sharedRenderer;
}

class LivryScene {
  constructor(canvasId, options = {}) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) {
      this.scene = null;
      this.camera = null;
      this.valid = false;
      return;
    }
    this.valid = true;

    this.scene = new THREE.Scene();
    this.clock = new THREE.Clock();
    this.buildings = [];
    this.routeLines = [];
    this.pulses = [];
    this._resizeBound = null;

    const rect = this.canvas.getBoundingClientRect();
    this.width = rect.width || window.innerWidth;
    this.height = rect.height || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(50, this.width / this.height, 0.1, 200);
    this.camera.position.set(0, 8, 20);
    this.camera.lookAt(0, 0, 0);

    this.options = {
      cityDensity: options.cityDensity || 12,
      wireframe: options.wireframe !== false,
      ...options
    };

    this._resizeBound = () => this._onResize();
    window.addEventListener('resize', this._resizeBound);

    this._setupLights();
    this._setupCity();
    this._setupGrid();
    this._setupRouteLines();
  }

  _setupLights() {
    this.scene.add(new THREE.AmbientLight(0x1a1a3e, 0.4));

    const p1 = new THREE.PointLight(0x00e5ff, 1.5, 50);
    p1.position.set(10, 15, 10);
    this.scene.add(p1);

    const p2 = new THREE.PointLight(0x7c4dff, 1, 40);
    p2.position.set(-10, 10, -5);
    this.scene.add(p2);

    const dir = new THREE.DirectionalLight(0x2979ff, 0.6);
    dir.position.set(0, 20, 10);
    this.scene.add(dir);

    const rim = new THREE.PointLight(0xe040fb, 0.8, 30);
    rim.position.set(5, 3, -10);
    this.scene.add(rim);
  }

  _setupCity() {
    const cityGroup = new THREE.Group();
    const buildingMat = new THREE.MeshPhongMaterial({
      color: 0x0a0a1e,
      emissive: 0x050510,
      wireframe: this.options.wireframe,
      transparent: true,
      opacity: 0.6,
    });

    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.15,
    });

    for (let i = 0; i < this.options.cityDensity; i++) {
      const w = 1 + Math.random() * 3;
      const h = 2 + Math.random() * 10;
      const d = 1 + Math.random() * 3;
      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, buildingMat.clone());
      const x = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 40 - 5;
      mesh.position.set(x, h / 2, z);
      mesh.userData = { baseHeight: h, floatSpeed: Math.random() * 0.5 + 0.2 };
      cityGroup.add(mesh);
      this.buildings.push(mesh);

      const edgeGeo = new THREE.EdgesGeometry(geo);
      const edgeLine = new THREE.LineSegments(edgeGeo, edgeMat.clone());
      edgeLine.position.copy(mesh.position);
      cityGroup.add(edgeLine);
    }

    this.scene.add(cityGroup);
  }

  _setupGrid() {
    const gridMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.08 });
    const size = 60, div = 30, step = size / div, half = size / 2;
    const pts = [];
    for (let i = 0; i <= div; i++) {
      const p = -half + i * step;
      pts.push(-half, -0.01, p, half, -0.01, p);
      pts.push(p, -0.01, -half, p, -0.01, half);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.scene.add(new THREE.LineSegments(geo, gridMat));
  }

  _setupRouteLines() {
    const lineMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.3 });
    for (let i = 0; i < 6; i++) {
      const points = [new THREE.Vector3((Math.random() - 0.5) * 30, 0.05, (Math.random() - 0.5) * 30)];
      let c = points[0].clone();
      for (let j = 0; j < 4; j++) {
        c = c.clone().add(new THREE.Vector3((Math.random() - 0.5) * 10, 0, (Math.random() - 0.5) * 10));
        c.y = 0.05;
        points.push(c);
      }
      const curve = new THREE.CatmullRomCurve3(points);
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(50));
      this.scene.add(new THREE.Line(geo, lineMat.clone()));
      this.routeLines.push({ curve, progress: Math.random() });
      this._addPulseOnRoute(curve);
    }
  }

  _addPulseOnRoute(curve) {
    const pulse = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.8 })
    );
    this.scene.add(pulse);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.2, 0.4, 16),
      new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.3, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    this.scene.add(ring);
    pulse.userData.ring = ring;

    this.pulses.push({ mesh: pulse, curve, t: Math.random(), speed: 0.002 + Math.random() * 0.003 });
  }

  update(time) {
    this.pulses.forEach(p => {
      p.t = (p.t + p.speed) % 1;
      const pos = p.curve.getPointAt(p.t);
      p.mesh.position.copy(pos);
      if (p.mesh.userData.ring) {
        p.mesh.userData.ring.position.copy(pos);
        const s = 1 + Math.sin(time * 3) * 0.3;
        p.mesh.userData.ring.scale.set(s, s, 1);
      }
    });
    this.buildings.forEach(b => {
      b.position.y = b.userData.baseHeight / 2 + Math.sin(time * b.userData.floatSpeed) * 0.05;
    });
  }

  renderSelf() {
    if (!this.valid) return;
    const sr = getSharedRenderer();
    this.canvas.width = this.canvas.clientWidth || window.innerWidth;
    this.canvas.height = this.canvas.clientHeight || window.innerHeight;
    this.camera.aspect = this.canvas.width / this.canvas.height;
    this.camera.updateProjectionMatrix();
    sr.render(this.scene, this.camera, this.canvas);
  }

  _onResize() {
    if (!this.valid || !this.canvas) return;
    this.width = this.canvas.clientWidth || window.innerWidth;
    this.height = this.canvas.clientHeight || window.innerHeight;
  }

  destroy() {
    if (this._resizeBound) {
      window.removeEventListener('resize', this._resizeBound);
      this._resizeBound = null;
    }
    this.scene.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
        else obj.material.dispose();
      }
    });
  }

  setCameraPosition(x, y, z, lookAt) {
    this.camera.position.set(x, y, z);
    if (lookAt) this.camera.lookAt(lookAt);
  }

  setWireframe(val) {
    this.buildings.forEach(b => { b.material.wireframe = val; });
  }
}

/* Scenes */

class HeroScene extends LivryScene {
  constructor() {
    super('hero-canvas', { cityDensity: 18 });
    if (!this.valid) return;
    this.camera.position.set(0, 6, 25);
    this.camera.lookAt(0, 1, 0);
  }
}

class ProblemScene extends LivryScene {
  constructor() {
    super('problem-canvas', { cityDensity: 8, wireframe: true });
    if (!this.valid) return;
    this.camera.position.set(5, 8, 15);
    this.camera.lookAt(0, 2, 0);
    this.buildings.forEach(b => {
      b.material.color.set(0x1a0505);
      b.material.emissive.set(0x0a0000);
    });
  }
}

class VisionScene extends LivryScene {
  constructor() {
    super('vision-canvas', { cityDensity: 14, wireframe: true });
    if (!this.valid) return;
    this.camera.position.set(0, 12, 20);
    this.camera.lookAt(0, 0, 0);
  }
}

class ModesScene extends LivryScene {
  constructor() {
    super('modes-canvas', { cityDensity: 10 });
    if (!this.valid) return;
    this.camera.position.set(0, 8, 22);
    this.camera.lookAt(0, 0, 0);
  }
}

class HowScene extends LivryScene {
  constructor() {
    super('how-canvas', { cityDensity: 8 });
    if (!this.valid) return;
    this.camera.position.set(0, 6, 18);
    this.camera.lookAt(0, 1, 0);
  }
}

class NetworkScene extends LivryScene {
  constructor() {
    super('network-canvas', { cityDensity: 16 });
    if (!this.valid) return;
    this.camera.position.set(0, 20, 15);
    this.camera.lookAt(0, 0, 0);
  }
}

class CTAScene extends LivryScene {
  constructor() {
    super('cta-canvas', { cityDensity: 12 });
    if (!this.valid) return;
    this.camera.position.set(0, 5, 20);
    this.camera.lookAt(0, 0, 0);
  }
}
