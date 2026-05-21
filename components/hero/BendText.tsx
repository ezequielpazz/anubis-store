"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function BendText() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const sceneRef = useRef<{
    cleanup?: () => void;
    animationId?: number;
  }>({});

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!containerRef.current || !mounted) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 1000);
    camera.position.set(5, 5, 5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    containerRef.current.appendChild(renderer.domElement);

    const createTexture = (blur = false) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 256;
      const ctx = canvas.getContext("2d")!;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (blur) {
        ctx.filter = "blur(12px)";
        ctx.fillStyle = "rgba(201, 168, 76, 0.4)";
      } else {
        const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
        grad.addColorStop(0, "#e8d48b");
        grad.addColorStop(0.5, "#c9a84c");
        grad.addColorStop(1, "#9b7a2a");
        ctx.fillStyle = grad;
      }

      ctx.font = "bold 180px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.letterSpacing = "0.3em";
      ctx.fillText("ANUBIS", canvas.width / 2, canvas.height / 2);

      const tex = new THREE.CanvasTexture(canvas);
      tex.generateMipmaps = false;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      return tex;
    };

    const textTex = createTexture();
    const shadowTex = createTexture(true);

    const shaderMat = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: textTex },
        uDisplacement: { value: new THREE.Vector3(999, 999, 999) },
      },
      vertexShader: `
        varying vec2 vUv;
        uniform vec3 uDisplacement;
        float easeInOutCubic(float x) {
          return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) / 2.0;
        }
        float map(float v, float a, float b, float c, float d) {
          return c + (v - a) * (d - c) / (b - a);
        }
        void main() {
          vUv = uv;
          vec3 pos = position;
          vec4 world = modelMatrix * vec4(position, 1.0);
          float dist = length(uDisplacement - world.xyz);
          float minDist = 3.0;
          if (dist < minDist) {
            float t = map(dist, 0.0, minDist, 1.0, 0.0);
            pos.z += easeInOutCubic(t) * 2.0;
          }
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform sampler2D uTexture;
        void main() {
          gl_FragColor = texture2D(uTexture, vUv);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const shadowMat = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: shadowTex },
        uDisplacement: { value: new THREE.Vector3(999, 999, 999) },
      },
      vertexShader: `
        varying vec2 vUv;
        varying float vDist;
        uniform vec3 uDisplacement;
        void main() {
          vUv = uv;
          vec4 world = modelMatrix * vec4(position, 1.0);
          vDist = length(uDisplacement - world.xyz);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying float vDist;
        uniform sampler2D uTexture;
        float easeOut(float x) { return 1.0 - (1.0 - x) * (1.0 - x); }
        float map(float v, float a, float b, float c, float d) {
          return c + (v - a) * (d - c) / (b - a);
        }
        void main() {
          vec4 c = texture2D(uTexture, vUv);
          float minDist = 3.0;
          if (vDist < minDist) {
            float t = easeOut(map(vDist, 0.0, minDist, 1.0, 0.0));
            c.a = t * c.a * 0.6;
          } else {
            c.a = 0.0;
          }
          gl_FragColor = c;
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const geo = new THREE.PlaneGeometry(18, 4.5, 120, 30);
    const textMesh = new THREE.Mesh(geo, shaderMat);
    const shadowMesh = new THREE.Mesh(geo, shadowMat);
    shadowMesh.position.z = -0.06;
    scene.add(textMesh, shadowMesh);

    const hitGeo = new THREE.PlaneGeometry(20, 20);
    const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 });
    const hitPlane = new THREE.Mesh(hitGeo, hitMat);
    scene.add(hitPlane);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(hitPlane);
      if (hits.length) {
        shaderMat.uniforms.uDisplacement.value.copy(hits[0].point);
        shadowMat.uniforms.uDisplacement.value.copy(hits[0].point);
      }
    };
    const onLeave = () => {
      const far = new THREE.Vector3(999, 999, 999);
      shaderMat.uniforms.uDisplacement.value.copy(far);
      shadowMat.uniforms.uDisplacement.value.copy(far);
    };
    const onResize = () => {
      const a = window.innerWidth / window.innerHeight;
      camera.left = -10 * a;
      camera.right = 10 * a;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const container = containerRef.current;
    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);

    const animate = () => {
      sceneRef.current.animationId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    sceneRef.current.cleanup = () => {
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      if (sceneRef.current.animationId) cancelAnimationFrame(sceneRef.current.animationId);
      renderer.dispose();
      [textTex, shadowTex, geo, hitGeo, shaderMat, shadowMat, hitMat].forEach((r) => r.dispose());
    };

    return () => sceneRef.current.cleanup?.();
  }, [mounted]);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="font-display text-7xl md:text-9xl tracking-[0.3em] gold-gradient font-semibold">
          ANUBIS
        </p>
      </div>
    );
  }

  return <div ref={containerRef} className="w-full h-full cursor-crosshair" />;
}
