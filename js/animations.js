/* LIVRY — GSAP + ScrollTrigger Animations */

class LivryAnimations {
  constructor() {
    this.scenes = {};
    this.particleSystems = {};
    this.motionTrails = {};
    this.wireframePulses = {};
    this.pings = null;
    this.fleet = null;
    this.lenis = null;
    this._rafId = null;

    if (typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

    this._initScenes();
    this._initLenis();
    this._initHeroAnimations();
    this._initNavAnimation();
    this._initProblemAnimations();
    this._initVisionAnimations();
    this._initModesAnimations();
    this._initHowAnimations();
    this._initNetworkAnimations();
    this._initCTAAnimations();
    this._initLoader();
    this._startMainLoop();
  }

  _initScenes() {
    try {
      this.scenes.hero = new HeroScene();
      this.scenes.problem = new ProblemScene();
      this.scenes.vision = new VisionScene();
      this.scenes.modes = new ModesScene();
      this.scenes.how = new HowScene();
      this.scenes.network = new NetworkScene();
      this.scenes.cta = new CTAScene();

      if (this.scenes.network && this.scenes.network.valid) {
        this.particleSystems.network = new NetworkParticles(this.scenes.network.scene, 400);
        this.motionTrails.network = new MotionTrailSystem(this.scenes.network.scene);
        this.pings = new DispatchPingSystem(this.scenes.network.scene, 20);
        this.fleet = new VehicleFleet(this.scenes.network.scene);
        this.fleet.spawnFleet(8);
      }
      if (this.scenes.hero && this.scenes.hero.valid) {
        this.motionTrails.hero = new MotionTrailSystem(this.scenes.hero.scene);
      }
      if (this.scenes.vision && this.scenes.vision.valid) {
        this.wireframePulses.vision = new WireframePulse(this.scenes.vision.scene, 0, 3, 0, 0x7c4dff);
      }
      if (this.scenes.cta && this.scenes.cta.valid) {
        this.particleSystems.cta = new NetworkParticles(this.scenes.cta.scene, 200);
      }
    } catch(e) { console.warn('Scene init error:', e); }
  }

  _startMainLoop() {
    const clock = new THREE.Clock();
    const loop = () => {
      const time = clock.getElapsedTime();
      Object.values(this.scenes).forEach(s => { if (s && s.valid) s.renderSelf(); });
      Object.values(this.particleSystems).forEach(ps => { if (ps) ps.update(time); });
      Object.values(this.motionTrails).forEach(mt => { if (mt) mt.update(time); });
      Object.values(this.wireframePulses).forEach(wp => { if (wp) wp.update(time); });
      if (this.pings) this.pings.update(time);
      if (this.fleet) this.fleet.update(time);
      this._rafId = requestAnimationFrame(loop);
    };
    loop();
  }

  _initLenis() {
    try {
      this.lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      this.lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => { this.lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } catch(e) { console.warn('Lenis init error:', e); }
  }

  _initLoader() {
    const fill = document.getElementById('loader-fill');
    const loader = document.getElementById('loader');
    if (!loader) return;

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          gsap.to(loader, { opacity: 0, duration: 0.6, ease: 'power2.out', onComplete: () => {
            loader.style.display = 'none';
            this._playHeroEntrance();
          }});
        }, 300);
      }
      if (fill) fill.style.width = progress + '%';
    }, 150);
  }

  _playHeroEntrance() {
    const tl = gsap.timeline();
    tl.to('.hero-badge', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
      .to('.title-line[data-line="1"]', { opacity: 1, y: 0, rotationX: 0, duration: 0.9, ease: 'power3.out' }, '-=0.3')
      .to('.title-line[data-line="2"]', { opacity: 1, y: 0, rotationX: 0, duration: 0.9, ease: 'power3.out' }, '-=0.6')
      .to('.title-line[data-line="3"]', { opacity: 1, y: 0, rotationX: 0, duration: 0.9, ease: 'power3.out' }, '-=0.6')
      .to('.title-line[data-line="4"]', { opacity: 1, y: 0, rotationX: 0, duration: 1.0, ease: 'power3.out' }, '-=0.5')
      .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .to('.stat-item', { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out' }, '-=0.4')
      .to('.scroll-indicator', { opacity: 0.6, duration: 0.8, ease: 'power2.out' }, '-=0.2');

    document.querySelectorAll('.stat-number').forEach(el => {
      const target = parseInt(el.getAttribute('data-count'));
      gsap.to({ val: 0 }, {
        val: target, duration: 2.5, ease: 'power2.out',
        onUpdate: function() { el.textContent = Math.floor(this.targets()[0].val).toLocaleString(); }
      });
    });
  }

  _initNavAnimation() {
    gsap.to('.nav', { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: 'power3.out' });
  }

  _initHeroAnimations() {
    ScrollTrigger.create({
      trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1,
      onUpdate: (self) => {
        const p = self.progress;
        gsap.set('.hero-content', { opacity: 1 - p * 1.5, y: -p * 100 });
        gsap.set('.scroll-indicator', { opacity: Math.max(0, 0.6 - p * 2) });
        if (this.scenes.hero && this.scenes.hero.valid) {
          this.scenes.hero.camera.position.y = 6 + p * 4;
          this.scenes.hero.camera.position.z = 25 - p * 5;
        }
        if (this.motionTrails.hero) this.motionTrails.hero.setIntensity && (this.motionTrails.hero.mat && (this.motionTrails.hero.mat.opacity = 0.15 * (1 - p)));
      }
    });
  }

  _initProblemAnimations() {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: '#problem', start: 'top 80%', end: 'center center', toggleActions: 'play none none reverse' }
    });
    tl.to('#problem .section-tag', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .to('#problem .heading-line', { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }, '-=0.3')
      .to('#problem .section-body', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
      .to('.problem-card', { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }, '-=0.3');

    ScrollTrigger.create({
      trigger: '#problem', start: 'top bottom', end: 'bottom top', scrub: 1,
      onUpdate: (self) => {
        if (this.scenes.problem && this.scenes.problem.valid) {
          const p = self.progress;
          this.scenes.problem.camera.position.x = 5 + p * -3;
          this.scenes.problem.camera.position.y = 8 + p * -2;
        }
      }
    });
  }

  _initVisionAnimations() {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: '#vision', start: 'top 60%', end: 'center center', toggleActions: 'play none none reverse' }
    });
    tl.to('#vision .section-tag', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .to('#vision .heading-line', { opacity: 1, y: 0, duration: 1.0, stagger: 0.2, ease: 'power3.out' }, '-=0.3');

    ScrollTrigger.create({
      trigger: '#vision', start: 'top bottom', end: 'bottom top', scrub: 1.5,
      onUpdate: (self) => {
        if (this.scenes.vision && this.scenes.vision.valid) {
          const p = self.progress;
          this.scenes.vision.camera.position.y = 12 - p * 6;
          this.scenes.vision.camera.position.z = 20 - p * 8;
        }
        if (this.wireframePulses.vision) this.wireframePulses.vision.mesh.rotation.y = self.progress * Math.PI * 2;
      }
    });
  }

  _initModesAnimations() {
    ScrollTrigger.create({
      trigger: '#modes', start: 'top 70%',
      onEnter: () => { gsap.to('.mode-card', { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' }); },
      onLeaveBack: () => { gsap.set('.mode-card', { opacity: 0, y: 30, scale: 0.95 }); }
    });

    document.querySelectorAll('.mode-card').forEach(card => {
      const activate = () => {
        const type = card.getAttribute('data-vehicle');
        document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        if (this.fleet) this.fleet.setActiveVehicle(type);
      };
      card.addEventListener('mouseenter', activate);
      card.addEventListener('touchstart', activate, { passive: true });
    });

    ScrollTrigger.create({
      trigger: '#modes', start: 'top bottom', end: 'bottom top', scrub: 1,
      onUpdate: (self) => {
        if (this.scenes.modes && this.scenes.modes.valid) {
          const angle = self.progress * Math.PI * 0.5;
          this.scenes.modes.camera.position.x = Math.sin(angle) * 22;
          this.scenes.modes.camera.position.z = Math.cos(angle) * 22;
          this.scenes.modes.camera.lookAt(0, 0, 0);
        }
      }
    });
  }

  _initHowAnimations() {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: '#how', start: 'top 70%', end: 'center center', toggleActions: 'play none none reverse' }
    });
    tl.to('#how .section-tag', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .to('#how .heading-line', { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }, '-=0.3')
      .to('.step', { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' }, '-=0.2');
  }

  _initNetworkAnimations() {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: '#network', start: 'top 60%', end: 'center center', toggleActions: 'play none none reverse' }
    });
    tl.to('#network .section-tag', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .to('#network .heading-line', { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }, '-=0.3')
      .to('.dispatch-overlay', { opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.3');

    ScrollTrigger.create({
      trigger: '#network', start: 'top bottom', end: 'bottom top', scrub: 1.5,
      onUpdate: (self) => {
        if (this.scenes.network && this.scenes.network.valid) {
          this.scenes.network.camera.position.y = 20 - self.progress * 10;
          this.scenes.network.camera.position.z = 15 + self.progress * 5;
        }
        if (this.particleSystems.network) this.particleSystems.network.setIntensity(0.3 + self.progress * 0.5);
      }
    });
    this._populateDispatchFeed();
  }

  _populateDispatchFeed() {
    const list = document.getElementById('dispatch-list');
    if (!list) return;
    const data = [
      { name: 'Maya R.', vehicle: 'bike', route: 'Downtown to Midtown', status: 'active' },
      { name: 'Carlos M.', vehicle: 'moped', route: 'Eastside Pickup', status: 'active' },
      { name: 'Priya K.', vehicle: 'car', route: 'Airport to Suburbs', status: 'pending' },
      { name: 'Jamal W.', vehicle: 'tricycle', route: 'Market District Loop', status: 'active' },
      { name: 'Lena T.', vehicle: 'walker', route: 'Old Quarter to Cafe Row', status: 'complete' },
      { name: 'Akira S.', vehicle: 'truck', route: 'Warehouse to Retail Hub', status: 'active' },
      { name: 'Sophie D.', vehicle: 'bike', route: 'Riverside to University', status: 'active' },
      { name: 'Diego F.', vehicle: 'moped', route: 'Harbor District Run', status: 'pending' },
    ];
    const avatarEmoji = { walker: 'walk', bike: 'bike', moped: 'ride', tricycle: 'tri', car: 'car', truck: 'haul' };
    data.forEach((d, i) => {
      const item = document.createElement('div');
      item.className = 'dispatch-item';
      item.style.animationDelay = (i * 0.1) + 's';
      item.innerHTML = '<div class="dispatch-avatar">' + d.vehicle.charAt(0).toUpperCase() + '</div>' +
        '<div class="dispatch-info"><div class="dispatch-name">' + d.name + '</div>' +
        '<div class="dispatch-route">' + d.route + '</div></div>' +
        '<span class="dispatch-status ' + d.status + '">' + d.status + '</span>';
      list.appendChild(item);
    });
  }

  _initCTAAnimations() {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: '#cta', start: 'top 60%', end: 'center center', toggleActions: 'play none none reverse' }
    });
    tl.to('#cta .heading-line', { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out' })
      .to('.cta-subtitle', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
      .to('.cta-actions', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
      .to('.cta-couriers', { opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.2');

    ScrollTrigger.create({
      trigger: '#cta', start: 'top bottom', end: 'bottom top', scrub: 1,
      onUpdate: (self) => {
        if (this.scenes.cta && this.scenes.cta.valid) {
          const angle = self.progress * Math.PI * 0.3;
          this.scenes.cta.camera.position.x = Math.sin(angle) * 20;
          this.scenes.cta.camera.position.z = Math.cos(angle) * 20;
          this.scenes.cta.camera.lookAt(0, 0, 0);
        }
      }
    });
  }
}
