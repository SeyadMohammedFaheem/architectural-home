import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  uniform vec2 uPlaneSize;
  uniform float uFlatHalfW;
  uniform float uCurveSpan;
  uniform float uCurveDepth;
  uniform float uDragSkew;

  varying vec2 vUv;
  varying float vEdgeFactor;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    float worldX = worldPos.x;

    // Flat & straight in the center; smoothly curves forward on both left & right sides
    float excess = max(0.0, abs(worldX) - uFlatHalfW);
    float t = clamp(excess / max(uCurveSpan, 1.0), 0.0, 1.35);
    float curveZ = pow(t, 2.15) * uCurveDepth;

    worldPos.z += curveZ;
    // Subtle dynamic drag tilt around Y when actively dragging
    worldPos.z += (position.x * uPlaneSize.x * uDragSkew) * 0.14;

    vEdgeFactor = clamp(excess / max(uCurveSpan, 1.0), 0.0, 1.0);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec2 uPlaneSize;
  uniform float uImageAspect;
  uniform float uCornerRadius;
  uniform float uEdgeBlur;

  varying vec2 vUv;
  varying float vEdgeFactor;

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  vec2 coverUv(vec2 uv, float planeAspect, float imgAspect) {
    vec2 scale = vec2(1.0);
    if (imgAspect > planeAspect) {
      scale.x = planeAspect / imgAspect;
    } else {
      scale.y = imgAspect / planeAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  vec3 sampleOpticalWing(sampler2D tex, vec2 uv, float blurAmount, float chromaShift) {
    if (blurAmount <= 0.0005 && chromaShift <= 0.0002) {
      return texture2D(tex, uv).rgb;
    }
    vec3 col = vec3(0.0);
    float weights[5];
    weights[0] = 0.12;
    weights[1] = 0.22;
    weights[2] = 0.32;
    weights[3] = 0.22;
    weights[4] = 0.12;

    for (int i = 0; i < 5; i++) {
      float offset = (float(i) - 2.0) * 0.5 * blurAmount;
      float r = texture2D(tex, clamp(uv + vec2(offset + chromaShift, 0.0), 0.001, 0.999)).r;
      float g = texture2D(tex, clamp(uv + vec2(offset, 0.0), 0.001, 0.999)).g;
      float b = texture2D(tex, clamp(uv + vec2(offset - chromaShift, 0.0), 0.001, 0.999)).b;
      col += vec3(r, g, b) * weights[i];
    }
    return col;
  }

  void main() {
    float planeAspect = uPlaneSize.x / uPlaneSize.y;
    vec2 uv = coverUv(vUv, planeAspect, max(uImageAspect, 0.1));

    // Horizontal directional blur + subtle optical chromatic aberration on curved wings
    float edgePow = pow(vEdgeFactor, 1.45);
    float blurRadius = edgePow * uEdgeBlur;
    float chromaShift = pow(vEdgeFactor, 1.65) * 0.0085;
    vec3 texColor = sampleOpticalWing(uTexture, uv, blurRadius, chromaShift);

    // Anti-aliased rounded card mask in pixel coordinates
    vec2 halfSize = uPlaneSize * 0.5;
    vec2 p = (vUv - 0.5) * uPlaneSize;
    float dist = sdRoundedBox(p, halfSize - vec2(1.0), uCornerRadius);
    float alpha = 1.0 - smoothstep(-1.0, 1.0, dist);

    // Subtle hairline border matching var(--border-subtle)
    float borderMask = smoothstep(-2.2, -1.0, dist) * (1.0 - smoothstep(-1.0, 0.2, dist));
    vec3 finalColor = mix(texColor, vec3(0.96, 0.95, 0.93), borderMask * 0.12);

    // Gentle edge fade on extreme sides into #0b0a09
    float sideFade = 1.0 - smoothstep(0.55, 1.0, vEdgeFactor) * 0.72;
    alpha *= sideFade;

    if (alpha < 0.005) discard;
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export default function Carousel({ items }) {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);

  const stateRef = useRef({
    offset: 0,
    isPointerDown: false,
    isDragging: false,
    lastX: 0,
    velocity: 0,
    skew: 0,
  });

  const [isDraggingUI, setIsDraggingUI] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const fov = 42;
    const camera = new THREE.PerspectiveCamera(fov, 1, 10, 4000);

    // 3x repeats -> 12 cards for seamless infinite wrapping across ultrawide screens
    const repeatedItems = [...items, ...items, ...items];
    const loader = new THREE.TextureLoader();

    const uniqueTextures = items.map((item) => {
      const entry = { texture: null, aspect: 1.0 };
      const tex = loader.load(item.image, (loaded) => {
        if (loaded.image && loaded.image.width && loaded.image.height) {
          entry.aspect = loaded.image.width / loaded.image.height;
          meshes.forEach((m) => {
            if (m.userData.itemIdx !== undefined && items[m.userData.itemIdx] === item) {
              m.material.uniforms.uImageAspect.value = entry.aspect;
            }
          });
        }
      });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      entry.texture = tex;
      return entry;
    });

    const baseGeo = new THREE.PlaneGeometry(1, 1, 28, 6);
    const meshes = repeatedItems.map((item, idx) => {
      const itemIdx = idx % items.length;
      const texEntry = uniqueTextures[itemIdx];

      const mat = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        uniforms: {
          uTexture: { value: texEntry.texture },
          uPlaneSize: { value: new THREE.Vector2(340, 360) },
          uImageAspect: { value: texEntry.aspect },
          uCornerRadius: { value: 22 },
          uEdgeBlur: { value: 0.022 },
          uFlatHalfW: { value: 260 },
          uCurveSpan: { value: 420 },
          uCurveDepth: { value: 155 },
          uDragSkew: { value: 0 },
        },
      });

      const mesh = new THREE.Mesh(baseGeo, mat);
      mesh.userData.itemIdx = itemIdx;
      scene.add(mesh);
      return mesh;
    });

    let layout = {
      width: 1200,
      height: 500,
      cardW: 340,
      cardH: 360,
      gap: 14,
      stride: 354,
      totalWidth: 354 * repeatedItems.length,
    };

    const handleResize = () => {
      const w = wrapper.clientWidth || window.innerWidth;
      const h = wrapper.clientHeight || 500;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);

      camera.aspect = w / h;
      const fovRad = (fov * Math.PI) / 180;
      camera.position.z = h / 2 / Math.tan(fovRad / 2);
      camera.updateProjectionMatrix();

      const isDesktop = w >= 1024;
      const cardW = isDesktop
        ? Math.min(370, Math.round(w * 0.218))
        : w >= 768
          ? 270
          : 230;
      const cardH = Math.round(cardW * 1.08);
      const gap = w >= 768 ? 14 : 10;
      const stride = cardW + gap;

      // Keep center 3 cards (2, 3, 4) completely flat on desktop; distort only outer wings (1 & 5)
      const flatHalfW = isDesktop
        ? stride * 1.5 - gap * 0.5
        : w >= 768
          ? stride * 0.95
          : cardW * 0.54;
      const curveSpan = Math.max(120, w * 0.5 - flatHalfW);
      const curveDepth = isDesktop ? 215 : w >= 768 ? 165 : 120;

      layout = {
        width: w,
        height: h,
        cardW,
        cardH,
        gap,
        stride,
        totalWidth: stride * repeatedItems.length,
      };

      meshes.forEach((mesh) => {
        mesh.scale.set(cardW, cardH, 1);
        const u = mesh.material.uniforms;
        u.uPlaneSize.value.set(cardW, cardH);
        u.uFlatHalfW.value = flatHalfW;
        u.uCurveSpan.value = curveSpan;
        u.uCurveDepth.value = curveDepth;
        u.uCornerRadius.value = w >= 768 ? 22 : 18;
      });
    };

    handleResize();
    const ro = new ResizeObserver(handleResize);
    ro.observe(wrapper);

    let rafId;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 16.667, 3);
      lastTime = now;

      const s = stateRef.current;

      if (!s.isDragging) {
        if (Math.abs(s.velocity) > 0.12) {
          s.offset += s.velocity * dt;
          s.velocity *= Math.pow(0.935, dt);
        } else {
          s.offset -= 0.72 * dt;
        }
      }

      const targetSkew = s.isDragging
        ? Math.max(-0.4, Math.min(0.4, s.velocity * 0.015))
        : Math.max(-0.25, Math.min(0.25, s.velocity * 0.01));
      s.skew += (targetSkew - s.skew) * Math.min(1, 0.14 * dt);

      const { stride, totalWidth } = layout;
      const halfTotal = totalWidth * 0.5;

      if (s.offset <= -totalWidth) s.offset += totalWidth;
      if (s.offset >= totalWidth) s.offset -= totalWidth;

      meshes.forEach((mesh, idx) => {
        const raw = s.offset + idx * stride;
        const wrappedX = (((raw % totalWidth) + totalWidth + halfTotal) % totalWidth) - halfTotal;
        mesh.position.x = wrappedX;
        mesh.material.uniforms.uDragSkew.value = s.skew;
      });

      renderer.render(scene, camera);
      if (inView) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    let inView = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !rafId) {
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(wrapper);

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      baseGeo.dispose();
      meshes.forEach((m) => m.material.dispose());
      uniqueTextures.forEach((t) => t.texture?.dispose());
      renderer.dispose();
    };
  }, [items]);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const s = stateRef.current;
    s.isPointerDown = true;
    s.isDragging = true;
    s.lastX = e.clientX;
    s.velocity = 0;
    setIsDraggingUI(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const s = stateRef.current;
    if (!s.isPointerDown) return;
    const dx = e.clientX - s.lastX;
    s.offset += dx;
    s.velocity = dx * 0.92;
    s.lastX = e.clientX;
  };

  const handlePointerEnd = (e) => {
    const s = stateRef.current;
    if (!s.isPointerDown) return;
    s.isPointerDown = false;
    s.isDragging = false;
    setIsDraggingUI(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      ref={wrapperRef}
      className={`strip-wrapper ${isDraggingUI ? 'dragging' : ''}`}
      aria-label="Featured architectural gallery"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    >
      <canvas ref={canvasRef} className="strip-canvas" />
    </section>
  );
}
