/* ============================================
   LIVRY — Procedural 3D Vehicle Models
   Cars, bikes, mopeds, tricycles, trucks, walkers
   ============================================ */

class VehicleBuilder {

  static _wireMat(color = 0x00e5ff) {
    return new THREE.MeshPhongMaterial({
      color: 0x0a0a2e,
      emissive: color,
      emissiveIntensity: 0.15,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
  }

  static _edgeMat(color = 0x00e5ff) {
    return new THREE.LineBasicMaterial({
      color: color,
      transparent: true,
      opacity: 0.6,
    });
  }

  static _glowMat(color = 0x00e5ff) {
    return new THREE.MeshBasicMaterial({
      color: color,
      transparent: true,
      opacity: 0.9,
    });
  }

  static createWalker() {
    const group = new THREE.Group();
    const mat = VehicleBuilder._wireMat(0x00e5ff);

    // Body
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.7, 0.3), mat);
    torso.position.y = 1.3;
    group.add(torso);

    // Head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), mat);
    head.position.y = 1.85;
    group.add(head);

    // Legs
    const legGeo = new THREE.BoxGeometry(0.12, 0.6, 0.12);
    const leftLeg = new THREE.Mesh(legGeo, mat);
    leftLeg.position.set(-0.1, 0.6, 0);
    group.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeo, mat);
    rightLeg.position.set(0.1, 0.6, 0);
    group.add(rightLeg);

    // Arms
    const armGeo = new THREE.BoxGeometry(0.1, 0.5, 0.1);
    const leftArm = new THREE.Mesh(armGeo, mat);
    leftArm.position.set(-0.3, 1.3, 0);
    group.add(leftArm);

    const rightArm = new THREE.Mesh(armGeo, mat);
    rightArm.position.set(0.3, 1.3, 0);
    group.add(rightArm);

    // Backpack
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.35, 0.2), mat);
    pack.position.set(0, 1.35, -0.25);
    group.add(pack);

    // Edge wireframes
    [torso, head, leftLeg, rightLeg, pack].forEach(mesh => {
      const edges = new THREE.EdgesGeometry(mesh.geometry);
      const line = new THREE.LineSegments(edges, VehicleBuilder._edgeMat(0x00e5ff));
      line.position.copy(mesh.position);
      group.add(line);
    });

    group.userData.type = 'walker';
    group.userData.animParts = { leftLeg, rightLeg, leftArm, rightArm };
    return group;
  }

  static createBike() {
    const group = new THREE.Group();
    const mat = VehicleBuilder._wireMat(0x00e676);

    // Frame
    const frameGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.5, 4);
    const frame1 = new THREE.Mesh(frameGeo, mat);
    frame1.rotation.z = Math.PI / 4;
    frame1.position.set(0, 0.7, 0);
    group.add(frame1);

    const frame2 = new THREE.Mesh(frameGeo, mat);
    frame2.rotation.z = -Math.PI / 4;
    frame2.position.set(0, 0.7, 0);
    group.add(frame2);

    // Wheels
    const wheelGeo = new THREE.TorusGeometry(0.35, 0.04, 8, 16);
    const frontWheel = new THREE.Mesh(wheelGeo, mat);
    frontWheel.position.set(0.7, 0.35, 0);
    group.add(frontWheel);

    const rearWheel = new THREE.Mesh(wheelGeo, mat);
    rearWheel.position.set(-0.7, 0.35, 0);
    group.add(rearWheel);

    // Wheel spokes
    [frontWheel, rearWheel].forEach(wheel => {
      const edges = new THREE.EdgesGeometry(wheel.geometry);
      const line = new THREE.LineSegments(edges, VehicleBuilder._edgeMat(0x00e676));
      line.position.copy(wheel.position);
      group.add(line);
    });

    // Seat
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.12), mat);
    seat.position.set(-0.1, 1.05, 0);
    group.add(seat);

    // Handlebars
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 4), mat);
    handle.rotation.x = Math.PI / 2;
    handle.position.set(0.65, 1.1, 0);
    group.add(handle);

    // Courier silhouette on bike
    const riderBody = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.5, 0.2), mat);
    riderBody.position.set(-0.05, 1.3, 0);
    group.add(riderBody);

    const riderHead = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 6), mat);
    riderHead.position.set(0.05, 1.65, 0);
    group.add(riderHead);

    // Delivery box
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.25, 0.25), mat);
    box.position.set(-0.3, 1.15, 0);
    group.add(box);

    const edges = new THREE.EdgesGeometry(box.geometry);
    const line = new THREE.LineSegments(edges, VehicleBuilder._edgeMat(0x00e676));
    line.position.copy(box.position);
    group.add(line);

    group.userData.type = 'bike';
    group.userData.wheels = [frontWheel, rearWheel];
    return group;
  }

  static createMoped() {
    const group = new THREE.Group();
    const mat = VehicleBuilder._wireMat(0xff9100);

    // Body
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.4, 0.5), mat);
    body.position.set(0, 0.5, 0);
    group.add(body);

    // Seat
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.3), mat);
    seat.position.set(-0.1, 0.8, 0);
    group.add(seat);

    // Handlebar
    const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 4), mat);
    handlebar.rotation.x = Math.PI / 2;
    handlebar.position.set(0.5, 0.9, 0);
    group.add(handlebar);

    // Wheels
    const wheelGeo = new THREE.TorusGeometry(0.3, 0.04, 8, 16);
    const frontWheel = new THREE.Mesh(wheelGeo, mat);
    frontWheel.position.set(0.65, 0.3, 0);
    group.add(frontWheel);

    const rearWheel = new THREE.Mesh(wheelGeo, mat);
    rearWheel.position.set(-0.6, 0.3, 0);
    group.add(rearWheel);

    [frontWheel, rearWheel].forEach(wheel => {
      const edges = new THREE.EdgesGeometry(wheel.geometry);
      const line = new THREE.LineSegments(edges, VehicleBuilder._edgeMat(0xff9100));
      line.position.copy(wheel.position);
      group.add(line);
    });

    // Rider
    const rider = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.5, 0.25), mat);
    rider.position.set(-0.1, 1.1, 0);
    group.add(rider);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 6, 6), mat);
    head.position.set(0.1, 1.45, 0);
    group.add(head);

    // Headlight glow
    const light = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 8, 8),
      VehicleBuilder._glowMat(0xffcc00)
    );
    light.position.set(0.65, 0.55, 0);
    group.add(light);

    group.userData.type = 'moped';
    group.userData.wheels = [frontWheel, rearWheel];
    return group;
  }

  static createTricycle() {
    const group = new THREE.Group();
    const mat = VehicleBuilder._wireMat(0xe040fb);

    // Main frame
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.15, 0.4), mat);
    frame.position.set(0, 0.5, 0);
    group.add(frame);

    // Cargo bed
    const bed = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.3, 0.7), mat);
    bed.position.set(-0.3, 0.7, 0);
    group.add(bed);

    const bedEdges = new THREE.EdgesGeometry(bed.geometry);
    const bedLine = new THREE.LineSegments(bedEdges, VehicleBuilder._edgeMat(0xe040fb));
    bedLine.position.copy(bed.position);
    group.add(bedLine);

    // Seat
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.25), mat);
    seat.position.set(0.3, 0.65, 0);
    group.add(seat);

    // Handlebar
    const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 4), mat);
    handlebar.rotation.x = Math.PI / 2;
    handlebar.position.set(0.6, 0.85, 0);
    group.add(handlebar);

    // Three wheels
    const wheelGeo = new THREE.TorusGeometry(0.25, 0.035, 8, 16);
    const frontWheel = new THREE.Mesh(wheelGeo, mat);
    frontWheel.position.set(0.7, 0.25, 0);
    group.add(frontWheel);

    const rearLeft = new THREE.Mesh(wheelGeo, mat);
    rearLeft.position.set(-0.5, 0.25, 0.4);
    group.add(rearLeft);

    const rearRight = new THREE.Mesh(wheelGeo, mat);
    rearRight.position.set(-0.5, 0.25, -0.4);
    group.add(rearRight);

    [frontWheel, rearLeft, rearRight].forEach(wheel => {
      const edges = new THREE.EdgesGeometry(wheel.geometry);
      const line = new THREE.LineSegments(edges, VehicleBuilder._edgeMat(0xe040fb));
      line.position.copy(wheel.position);
      group.add(line);
    });

    // Rider
    const rider = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.45, 0.2), mat);
    rider.position.set(0.3, 1.0, 0);
    group.add(rider);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), mat);
    head.position.set(0.4, 1.3, 0);
    group.add(head);

    group.userData.type = 'tricycle';
    group.userData.wheels = [frontWheel, rearLeft, rearRight];
    return group;
  }

  static createCar() {
    const group = new THREE.Group();
    const mat = VehicleBuilder._wireMat(0x2979ff);

    // Body
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.4, 0.8), mat);
    body.position.set(0, 0.4, 0);
    group.add(body);

    // Cabin
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.35, 0.7), mat);
    cabin.position.set(-0.1, 0.8, 0);
    group.add(cabin);

    // Windshield
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.3, 0.65), mat);
    windshield.position.set(0.35, 0.75, 0);
    windshield.rotation.z = 0.3;
    group.add(windshield);

    // Wheels
    const wheelGeo = new THREE.TorusGeometry(0.22, 0.04, 8, 16);
    const wheelPositions = [
      [0.55, 0.22, 0.45],
      [0.55, 0.22, -0.45],
      [-0.55, 0.22, 0.45],
      [-0.55, 0.22, -0.45],
    ];

    wheelPositions.forEach(([x, y, z]) => {
      const wheel = new THREE.Mesh(wheelGeo, mat);
      wheel.position.set(x, y, z);
      wheel.rotation.y = Math.PI / 2;
      group.add(wheel);
      const edges = new THREE.EdgesGeometry(wheel.geometry);
      const line = new THREE.LineSegments(edges, VehicleBuilder._edgeMat(0x2979ff));
      line.position.copy(wheel.position);
      line.rotation.y = Math.PI / 2;
      group.add(line);
    });

    // Headlights
    const headlightMat = VehicleBuilder._glowMat(0x00e5ff);
    [0.3, -0.3].forEach(z => {
      const hl = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), headlightMat);
      hl.position.set(0.92, 0.4, z);
      group.add(hl);
    });

    // Tail lights
    const tailMat = VehicleBuilder._glowMat(0xff3333);
    [0.3, -0.3].forEach(z => {
      const tl = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), tailMat);
      tl.position.set(-0.92, 0.4, z);
      group.add(tl);
    });

    // Body edges
    const bodyEdges = new THREE.EdgesGeometry(body.geometry);
    const bodyLine = new THREE.LineSegments(bodyEdges, VehicleBuilder._edgeMat(0x2979ff));
    bodyLine.position.copy(body.position);
    group.add(bodyLine);

    const cabinEdges = new THREE.EdgesGeometry(cabin.geometry);
    const cabinLine = new THREE.LineSegments(cabinEdges, VehicleBuilder._edgeMat(0x2979ff));
    cabinLine.position.copy(cabin.position);
    group.add(cabinLine);

    group.userData.type = 'car';
    return group;
  }

  static createTruck() {
    const group = new THREE.Group();
    const mat = VehicleBuilder._wireMat(0xff9100);

    // Cab
    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.6, 0.9), mat);
    cab.position.set(0.9, 0.6, 0);
    group.add(cab);

    // Cargo
    const cargo = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.8, 0.9), mat);
    cargo.position.set(-0.3, 0.65, 0);
    group.add(cargo);

    const cargoEdges = new THREE.EdgesGeometry(cargo.geometry);
    const cargoLine = new THREE.LineSegments(cargoEdges, VehicleBuilder._edgeMat(0xff9100));
    cargoLine.position.copy(cargo.position);
    group.add(cargoLine);

    // Chassis
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.15, 0.6), mat);
    chassis.position.set(0.2, 0.25, 0);
    group.add(chassis);

    // Wheels (6)
    const wheelGeo = new THREE.TorusGeometry(0.25, 0.05, 8, 16);
    const positions = [
      [1.0, 0.25, 0.5],
      [1.0, 0.25, -0.5],
      [-0.2, 0.25, 0.5],
      [-0.2, 0.25, -0.5],
      [-0.8, 0.25, 0.5],
      [-0.8, 0.25, -0.5],
    ];

    positions.forEach(([x, y, z]) => {
      const wheel = new THREE.Mesh(wheelGeo, mat);
      wheel.position.set(x, y, z);
      wheel.rotation.y = Math.PI / 2;
      group.add(wheel);
      const edges = new THREE.EdgesGeometry(wheel.geometry);
      const line = new THREE.LineSegments(edges, VehicleBuilder._edgeMat(0xff9100));
      line.position.copy(wheel.position);
      line.rotation.y = Math.PI / 2;
      group.add(line);
    });

    // Headlights
    [0.35, -0.35].forEach(z => {
      const hl = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), VehicleBuilder._glowMat(0xffcc00));
      hl.position.set(1.32, 0.55, z);
      group.add(hl);
    });

    group.userData.type = 'truck';
    return group;
  }

  static create(type) {
    switch (type) {
      case 'walker': return VehicleBuilder.createWalker();
      case 'bike': return VehicleBuilder.createBike();
      case 'moped': return VehicleBuilder.createMoped();
      case 'tricycle': return VehicleBuilder.createTricycle();
      case 'car': return VehicleBuilder.createCar();
      case 'truck': return VehicleBuilder.createTruck();
      default: return VehicleBuilder.createWalker();
    }
  }

  static getAllTypes() {
    return ['walker', 'bike', 'moped', 'tricycle', 'car', 'truck'];
  }
}

/* ============================================
   Vehicle Fleet Manager
   ============================================ */
class VehicleFleet {
  constructor(scene) {
    this.scene = scene;
    this.fleet = [];
    this.activeVehicle = null;
    this.vehicleTypes = VehicleBuilder.getAllTypes();
  }

  spawnFleet(count = 8) {
    for (let i = 0; i < count; i++) {
      const type = this.vehicleTypes[i % this.vehicleTypes.length];
      const vehicle = VehicleBuilder.create(type);
      const angle = (i / count) * Math.PI * 2;
      const radius = 4 + Math.random() * 6;
      vehicle.position.set(
        Math.cos(angle) * radius,
        0,
        Math.sin(angle) * radius
      );
      vehicle.rotation.y = angle + Math.PI / 2;
      vehicle.userData.targetPos = vehicle.position.clone();
      vehicle.userData.speed = 0.005 + Math.random() * 0.01;
      vehicle.userData.angle = angle;
      vehicle.userData.radius = radius;
      this.scene.add(vehicle);
      this.fleet.push(vehicle);
    }
  }

  setActiveVehicle(type) {
    this.fleet.forEach(v => {
      const targetOpacity = v.userData.type === type ? 1 : 0.2;
      v.traverse(child => {
        if (child.material && child.material.transparent) {
          gsap.to(child.material, { opacity: targetOpacity, duration: 0.8, ease: 'power2.out' });
        }
      });
    });
  }

  update(time) {
    this.fleet.forEach(v => {
      v.userData.angle += v.userData.speed * 0.3;
      const r = v.userData.radius;
      v.position.x = Math.cos(v.userData.angle) * r;
      v.position.z = Math.sin(v.userData.angle) * r;
      v.position.y = Math.sin(time * 1.5 + v.userData.angle) * 0.1;
      v.rotation.y = v.userData.angle + Math.PI / 2;

      // Animate walker legs
      if (v.userData.type === 'walker' && v.userData.animParts) {
        const parts = v.userData.animParts;
        parts.leftLeg.rotation.x = Math.sin(time * 4) * 0.3;
        parts.rightLeg.rotation.x = Math.sin(time * 4 + Math.PI) * 0.3;
        parts.leftArm.rotation.x = Math.sin(time * 4 + Math.PI) * 0.2;
        parts.rightArm.rotation.x = Math.sin(time * 4) * 0.2;
      }

      // Animate bike wheels
      if (v.userData.wheels) {
        v.userData.wheels.forEach(w => {
          w.rotation.x += 0.05;
        });
      }
    });
  }

  hideAll() {
    this.fleet.forEach(v => {
      v.visible = false;
    });
  }

  showAll() {
    this.fleet.forEach(v => {
      v.visible = true;
    });
  }
}
