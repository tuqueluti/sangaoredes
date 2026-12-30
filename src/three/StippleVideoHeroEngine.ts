import * as THREE from 'three';

export type StippleCameraMode = 'arena' | 'closeup';

export interface StippleHeroOptions {
  container: HTMLElement;
  videoSrc: string;
  posterSrc: string;
  reducedMotion?: boolean;
  onReady?: () => void;
}

const VERTEX_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  uniform float uPointBaseSize;
  uniform float uDepthScale;
  uniform vec2 uTexelSize;

  attribute vec2 aUv;
  attribute float aSeed;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vGlow;

  float getLuma(vec3 c) {
    return dot(c, vec3(0.299, 0.587, 0.114));
  }

  void main() {
    vec3 col = texture2D(uTexture, aUv).rgb;
    float luma = getLuma(col);

    // Crisp Sobel edge gradient (detects athletes, jerseys, net mesh, poles & ball contours)
    vec3 cL = texture2D(uTexture, aUv - vec2(uTexelSize.x * 2.0, 0.0)).rgb;
    vec3 cR = texture2D(uTexture, aUv + vec2(uTexelSize.x * 2.0, 0.0)).rgb;
    vec3 cU = texture2D(uTexture, aUv + vec2(0.0, uTexelSize.y * 2.0)).rgb;
    vec3 cD = texture2D(uTexture, aUv - vec2(0.0, uTexelSize.y * 2.0)).rgb;

    float edge = length(cR - cL) + length(cU - cD);
    float edgeMask = smoothstep(0.09, 0.34, edge);

    float maxC = max(col.r, max(col.g, col.b));
    float minC = min(col.r, min(col.g, col.b));
    float sat = (maxC - minC) / max(maxC, 0.001);

    // Strict detector for the saturated neon-yellow footvolley ball ONLY (sand has sat < 0.22)
    float isBall = smoothstep(0.42, 0.65, sat)
      * smoothstep(0.45, 0.72, col.r)
      * smoothstep(0.48, 0.75, col.g)
      * (1.0 - smoothstep(0.28, 0.48, col.b));

    // Suppress flat bright cyan sky at the very top into clean minimal midnight space
    float isFlatSky = smoothstep(0.10, 0.26, col.b - col.r)
      * smoothstep(0.58, 0.86, luma)
      * smoothstep(0.52, 0.78, aUv.y)
      * (1.0 - edgeMask);

    // Crisp halftone stipple across the entire real video frame:
    // - Bright jerseys, skin & highlights read cleanly via luma
    // - Dark shorts, net mesh & poles read cleanly via luminous silver edge contours
    // - Flat sand & sky stay fine and minimalist so the action dominates
    float halftoneLuma = smoothstep(0.08, 0.92, luma);
    float netDarkBoost = smoothstep(0.48, 0.74, aUv.y) * (1.0 - smoothstep(0.15, 0.42, luma)) * 0.52;

    float density = max(halftoneLuma * 0.68, max(edgeMask * 0.95, max(netDarkBoost, isBall)));
    vAlpha = clamp(density * (1.0 - isFlatSky * 0.84), 0.06, 0.98);

    // Subtle controlled position & organic micro-shimmer (keeps video 100% readable)
    vec3 pos = position;
    float micro = 0.006 * (1.0 - edgeMask * 0.6);
    pos.x += sin(uTime * 1.4 + aSeed * 31.4) * micro;
    pos.y += cos(uTime * 1.2 + aSeed * 27.1) * micro;

    // 3D sculptural depth relief from luminance + edge contrast
    pos.z += ((edgeMask * 0.42 + halftoneLuma * 0.28 + isBall * 0.65) - 0.22) * uDepthScale;

    // Gentle magnetic wave under pointer
    vec2 pointerWorld = vec2(uMouse.x * 3.9, uMouse.y * 2.2);
    float distToMouse = length(pos.xy - pointerWorld);
    float mouseWave = exp(-distToMouse * distToMouse * 1.05);
    pos.z += mouseWave * 0.36;

    // Refined minimalist palette inspired by thelasttango.com:
    // Cool monochrome silver-white dot-matrix + authentic RGB color bleeding on vivid subjects & golden ball
    vec3 monoSilver = mix(vec3(0.58, 0.68, 0.84), vec3(0.96, 0.98, 1.0), halftoneLuma);
    vec3 realRgb = clamp(col * 1.18 + vec3(0.06), 0.0, 1.0);
    float colorPop = clamp(smoothstep(0.16, 0.46, sat) * 0.9 + edgeMask * 0.35, 0.0, 1.0);

    vColor = mix(monoSilver, realRgb, colorPop * 0.78);
    // Crisp white-silver outline highlight along net cords & athlete edges
    vColor = mix(vColor, vec3(0.92, 0.96, 1.0), edgeMask * 0.42);
    vColor = mix(vColor, vec3(1.0, 0.92, 0.38), isBall * 0.85);
    vGlow = clamp(isBall * 0.95, 0.0, 1.0);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Fine, uniform halftone dot size (1.6px..3.8px) so faces, jerseys, net and ball stay razor-clear
    float dotScale = mix(0.62, 1.18, halftoneLuma) + edgeMask * 0.32 + isBall * 0.45 + mouseWave * 0.25;
    gl_PointSize = clamp(uPointBaseSize * dotScale * uPixelRatio * (5.0 / max(-mvPosition.z, 1.2)), 1.35, 5.2);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vGlow;

  void main() {
    if (vAlpha < 0.04) discard;

    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.14, d);
    float halo = smoothstep(0.5, 0.0, d) * vGlow * 0.4;
    gl_FragColor = vec4(vColor + vec3(halo), vAlpha * core);
  }
`;

/**
 * StippleVideoHeroEngine — Three.js r187 live Video-to-Point-Cloud renderer
 * transforming E:\sangao\SaveClip.mp4 (public/media/hero-futevolei.mp4) into
 * a crisp, high-legibility animated stippled scene inspired by thelasttango.com.
 */
export class StippleVideoHeroEngine {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private material: THREE.ShaderMaterial;
  private points: THREE.Points;
  private courtLines: THREE.Points;

  private video: HTMLVideoElement;
  private videoTexture: THREE.VideoTexture | null = null;
  private posterTexture: THREE.Texture;

  private rafId: number | null = null;
  private isVisible = true;
  private isPaused = false;
  private isDisposed = false;
  private reducedMotion: boolean;
  private cameraMode: StippleCameraMode = 'arena';

  private pointerX = 0;
  private pointerY = 0;
  private smoothPointerX = 0;
  private smoothPointerY = 0;

  private startMs = performance.now();
  private lastMs = performance.now();
  private resizeObserver: ResizeObserver;

  constructor(options: StippleHeroOptions) {
    this.container = options.container;
    this.reducedMotion = Boolean(options.reducedMotion);

    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    const isMobile = width < 768;

    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    });
    const dpr = Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setClearColor('#050912', 1);

    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.display = 'block';
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(isMobile ? 48 : 37, width / height, 0.1, 60);
    this.camera.position.set(0, 0.04, isMobile ? 6.2 : 4.95);

    const loader = new THREE.TextureLoader();
    this.posterTexture = loader.load(options.posterSrc, () => {
      if (!this.isDisposed) this.renderOnce();
    });
    this.posterTexture.colorSpace = THREE.SRGBColorSpace;
    this.posterTexture.minFilter = THREE.LinearFilter;
    this.posterTexture.magFilter = THREE.LinearFilter;

    this.video = document.createElement('video');
    this.video.src = options.videoSrc;
    this.video.muted = true;
    this.video.loop = true;
    this.video.playsInline = true;
    this.video.preload = 'auto';
    this.video.crossOrigin = 'anonymous';

    // Dense clean dot-matrix grid sampling the 16:9 footvolley arena video
    const cols = isMobile ? 148 : 240;
    const rows = isMobile ? 90 : 136;
    const total = cols * rows;
    const planeW = 8.4;
    const planeH = planeW * (9 / 16);

    const positions = new Float32Array(total * 3);
    const uvs = new Float32Array(total * 2);
    const seeds = new Float32Array(total);

    let ptr = 0;
    let uvPtr = 0;
    let seedPtr = 0;

    for (let r = 0; r < rows; r++) {
      const v = r / (rows - 1);
      const y = (v - 0.5) * planeH;
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const x = (u - 0.5) * planeW;

        positions[ptr++] = x;
        positions[ptr++] = y;
        positions[ptr++] = 0;

        uvs[uvPtr++] = u;
        uvs[uvPtr++] = v;

        const hash = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
        seeds[seedPtr++] = hash - Math.floor(hash);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aUv', new THREE.BufferAttribute(uvs, 2));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: this.posterTexture },
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uPointBaseSize: { value: isMobile ? 2.8 : 2.65 },
        uDepthScale: { value: 0.78 },
        uTexelSize: { value: new THREE.Vector2(1 / 960, 1 / 540) },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    this.points = new THREE.Points(geo, this.material);
    this.scene.add(this.points);

    this.courtLines = this.buildStippledCourtLines();
    this.scene.add(this.courtLines);

    const onVideoCanPlay = () => {
      if (this.isDisposed) return;
      if (!this.videoTexture) {
        const vt = new THREE.VideoTexture(this.video);
        vt.colorSpace = THREE.SRGBColorSpace;
        vt.minFilter = THREE.LinearFilter;
        vt.magFilter = THREE.LinearFilter;
        vt.generateMipmaps = false;
        this.videoTexture = vt;
        this.material.uniforms.uTexture.value = vt;
      }
      if (!this.reducedMotion && !this.isPaused) {
        this.video.play().catch(() => {});
      }
      options.onReady?.();
    };

    this.video.addEventListener('loadeddata', onVideoCanPlay, { once: true });
    this.video.addEventListener('canplay', onVideoCanPlay, { once: true });
    this.video.load();

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.container);
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });

    this.renderOnce();
    if (!this.reducedMotion) {
      this.startLoop();
    }
  }

  private buildStippledCourtLines(): THREE.Points {
    const pts: number[] = [];
    const addLine = (
      x0: number,
      y0: number,
      z0: number,
      x1: number,
      y1: number,
      z1: number,
      steps: number
    ) => {
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        pts.push(
          THREE.MathUtils.lerp(x0, x1, t),
          THREE.MathUtils.lerp(y0, y1, t),
          THREE.MathUtils.lerp(z0, z1, t)
        );
      }
    };

    addLine(-5.2, -2.25, -0.9, 5.2, -2.25, -0.9, 96);
    addLine(-4.2, -1.45, -2.2, 4.2, -1.45, -2.2, 78);
    addLine(-5.2, -2.25, -0.9, -4.2, -1.45, -2.2, 30);
    addLine(5.2, -2.25, -0.9, 4.2, -1.45, -2.2, 30);

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const m = new THREE.PointsMaterial({
      color: '#cbd5e1',
      size: 0.022,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    return new THREE.Points(g, m);
  }

  public setCameraMode(mode: StippleCameraMode): void {
    this.cameraMode = mode;
    if (this.reducedMotion) this.renderOnce();
  }

  public setPaused(paused: boolean): void {
    this.isPaused = paused;
    if (paused) {
      this.video.pause();
    } else if (!this.reducedMotion && this.isVisible) {
      this.video.play().catch(() => {});
    }
  }

  public setVisible(visible: boolean): void {
    this.isVisible = visible;
    if (!visible) {
      this.video.pause();
      return;
    }
    if (!this.reducedMotion && !this.isPaused) {
      this.video.play().catch(() => {});
      if (this.rafId === null && !this.isDisposed) {
        this.lastMs = performance.now();
        this.startLoop();
      }
    }
  }

  private handlePointerMove = (e: PointerEvent): void => {
    if (this.reducedMotion) return;
    this.pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
    this.pointerY = -(e.clientY / window.innerHeight - 0.5) * 2;
  };

  private handleResize(): void {
    if (this.isDisposed) return;
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    const isMobile = width < 768;
    const dpr = Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2);

    this.camera.fov = isMobile ? 48 : 37;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    this.material.uniforms.uPixelRatio.value = dpr;

    if (this.reducedMotion) this.renderOnce();
  }

  private startLoop(): void {
    const tick = (now: number) => {
      if (this.isDisposed) return;
      if (!this.isVisible) {
        this.rafId = null;
        return;
      }

      const dt = Math.min(Math.max((now - this.lastMs) / 1000, 0.001), 0.05);
      this.lastMs = now;
      const elapsed = (now - this.startMs) / 1000;

      const damp = 1 - Math.exp(-5.0 * dt);
      this.smoothPointerX += (this.pointerX - this.smoothPointerX) * damp;
      this.smoothPointerY += (this.pointerY - this.smoothPointerY) * damp;

      this.material.uniforms.uTime.value = this.isPaused ? this.material.uniforms.uTime.value : elapsed;
      this.material.uniforms.uMouse.value.set(this.smoothPointerX, this.smoothPointerY);

      const isMobile = this.container.clientWidth < 768;
      const targetZ = this.cameraMode === 'closeup' ? (isMobile ? 4.6 : 3.7) : isMobile ? 6.1 : 4.9;
      const targetDepth = this.cameraMode === 'closeup' ? 1.18 : 0.78;
      const targetRotY = this.cameraMode === 'closeup' ? 0.08 : 0.0;

      this.camera.position.z += (targetZ - this.camera.position.z) * damp;
      this.camera.position.x += (this.smoothPointerX * 0.28 - this.camera.position.x) * damp;
      this.camera.position.y += (0.04 + this.smoothPointerY * 0.16 - this.camera.position.y) * damp;
      this.camera.lookAt(0, 0, 0);

      this.points.rotation.y += (targetRotY - this.points.rotation.y) * damp;
      this.material.uniforms.uDepthScale.value +=
        (targetDepth - this.material.uniforms.uDepthScale.value) * damp;

      this.renderOnce();
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  private renderOnce(): void {
    this.renderer.render(this.scene, this.camera);
  }

  public dispose(): void {
    this.isDisposed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.resizeObserver.disconnect();
    window.removeEventListener('pointermove', this.handlePointerMove);

    this.video.pause();
    this.video.removeAttribute('src');
    this.video.load();

    this.videoTexture?.dispose();
    this.posterTexture.dispose();
    this.points.geometry.dispose();
    this.material.dispose();
    this.courtLines.geometry.dispose();
    (this.courtLines.material as THREE.Material).dispose();
    this.renderer.dispose();

    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
