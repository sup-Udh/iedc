"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const CHIP_COLORS = [0x6c2933, 0xeeeaea, 0x3b1b23, 0xd4af37, 0x161219];
const MOVES = [
  "The House is Lying",
  "Co-Founder Hunt",
  "Sales Showdown",
  "The Risk Reward",
];

function plaqueTexture(title: string, index: number) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 320;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 512, 320);
  grad.addColorStop(0, "#2a121a");
  grad.addColorStop(1, "#161219");
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 320);
  g.strokeStyle = "#E5C386";
  g.lineWidth = 3;
  g.strokeRect(14, 14, 484, 292);
  g.strokeStyle = "rgba(229,195,134,0.4)";
  g.lineWidth = 1;
  g.strokeRect(24, 24, 464, 272);
  g.fillStyle = "#C7B29C";
  g.font = "600 22px sans-serif";
  g.textAlign = "center";
  g.fillText(`MOVE 0${index + 1}`, 256, 82);
  g.fillStyle = "#EEEAEE";
  g.font = "italic 600 44px 'Bodoni Moda', Georgia, serif";
  const words = title.split(" ");
  const mid = Math.ceil(words.length / 2);
  g.fillText(words.slice(0, mid).join(" "), 256, 160);
  g.fillText(words.slice(mid).join(" "), 256, 215);
  g.fillStyle = "#D4AF37";
  g.font = "28px serif";
  g.fillText("♦", 256, 272);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function insigniaTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#240F16";
  g.fillRect(0, 0, 512, 512);
  g.translate(256, 256);
  g.strokeStyle = "rgba(229,195,134,0.55)";
  g.lineWidth = 2;
  for (const r of [230, 215, 150]) {
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.stroke();
  }
  g.fillStyle = "#E5C386";
  g.beginPath();
  g.moveTo(0, -70);
  g.lineTo(52, 0);
  g.lineTo(0, 70);
  g.lineTo(-52, 0);
  g.closePath();
  g.fill();
  g.fillStyle = "#240F16";
  g.font = "700 30px serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("E", 0, 2);
  g.fillStyle = "#C7B29C";
  g.font = "600 22px sans-serif";
  g.fillText("E-SUMMIT '26", 0, 120);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export default function InvestorTable() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- renderer / camera ----------
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1.8, 4.2);
    camera.lookAt(0, 0, 0);

    // ---------- table ----------
    const tableGroup = new THREE.Group();
    tableGroup.rotation.x = 0.38;
    scene.add(tableGroup);

    const felt = new THREE.MeshStandardMaterial({ color: 0x3d1720, roughness: 0.85, metalness: 0 });
    const mahogany = new THREE.MeshStandardMaterial({ color: 0x2b100c, roughness: 0.35, metalness: 0.2 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xe5c386, roughness: 0.28, metalness: 0.85 });

    // double-bevel felt top: wide base + slightly smaller upper bevel
    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.3, 0.1, 96), felt);
    base.castShadow = base.receiveShadow = true;
    const bevel = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.4, 0.04, 96), felt);
    bevel.position.y = 0.07;
    bevel.receiveShadow = true;
    tableGroup.add(base, bevel);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.11, 24, 128), mahogany);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.03;
    rim.castShadow = rim.receiveShadow = true;
    tableGroup.add(rim);

    const goldRing = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.018, 12, 128), gold);
    goldRing.rotation.x = Math.PI / 2;
    goldRing.position.y = 0.095;
    tableGroup.add(goldRing);

    const insigniaTex = insigniaTexture();
    const bed = new THREE.Mesh(
      new THREE.CircleGeometry(1.35, 64),
      new THREE.MeshStandardMaterial({ map: insigniaTex, roughness: 0.9 })
    );
    bed.rotation.x = -Math.PI / 2;
    bed.position.y = 0.093;
    bed.receiveShadow = true;
    tableGroup.add(bed);

    // ---------- chips ----------
    type Chip = { mesh: THREE.Mesh; baseY: number; speed: number; amp: number; phase: number; spin: number };
    const chips: Chip[] = [];
    const chipGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.045, 32);
    for (let i = 0; i < 22; i++) {
      const color = CHIP_COLORS[i % CHIP_COLORS.length];
      const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: color === 0xd4af37 ? 0.8 : 0.15 });
      const mesh = new THREE.Mesh(chipGeo, mat);
      const edge = new THREE.Mesh(
        new THREE.TorusGeometry(0.12, 0.008, 8, 32),
        new THREE.MeshStandardMaterial({ color: color === 0xeeeaea ? 0x6c2933 : 0xeeeaea, roughness: 0.5 })
      );
      edge.rotation.x = Math.PI / 2;
      edge.position.y = 0.024;
      mesh.add(edge);
      const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
      const r = 0.9 + Math.random() * 1.1;
      const baseY = 0.35 + Math.random() * 0.9;
      mesh.position.set(Math.cos(a) * r, baseY, Math.sin(a) * r);
      mesh.rotation.set(Math.random() * 2, 0, Math.random() * 2);
      mesh.castShadow = true;
      tableGroup.add(mesh);
      chips.push({
        mesh,
        baseY,
        speed: 0.25 + Math.random() * 0.4,
        amp: 0.03 + Math.random() * 0.06,
        phase: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 1.2,
      });
    }

    // ---------- plaques ----------
    const plaques: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];
    MOVES.forEach((title, i) => {
      const a = (i / 4) * Math.PI * 2;
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 0.56, 0.03),
        [
          new THREE.MeshStandardMaterial({ color: 0xe5c386, metalness: 0.8, roughness: 0.3 }),
          new THREE.MeshStandardMaterial({ color: 0xe5c386, metalness: 0.8, roughness: 0.3 }),
          new THREE.MeshStandardMaterial({ color: 0xe5c386, metalness: 0.8, roughness: 0.3 }),
          new THREE.MeshStandardMaterial({ color: 0xe5c386, metalness: 0.8, roughness: 0.3 }),
          new THREE.MeshStandardMaterial({ map: plaqueTexture(title, i), roughness: 0.55 }),
          new THREE.MeshStandardMaterial({ color: 0x161219, roughness: 0.8 }),
        ]
      );
      mesh.position.set(Math.sin(a) * 1.85, 0.75, -Math.cos(a) * 1.85);
      mesh.rotation.y = -a; // face outward along cardinal direction
      mesh.rotation.y = Math.PI - a;
      mesh.castShadow = true;
      tableGroup.add(mesh);
      plaques.push({ mesh, baseY: 0.75, phase: i * 1.3 });
    });

    // ---------- lights ----------
    const key = new THREE.SpotLight(0xffecd2, 4.5, 20, Math.PI / 5, 0.6, 1.2);
    key.position.set(0, 6, 1);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.bias = -0.0004;
    key.shadow.radius = 4;
    key.target.position.set(0, 0, 0);
    scene.add(key, key.target);

    const rimLight = new THREE.PointLight(0x9b2c3c, 28, 12, 1.6);
    rimLight.position.set(-1.5, -0.8, -3);
    scene.add(rimLight);
    const rimLight2 = new THREE.PointLight(0x9b2c3c, 18, 12, 1.6);
    rimLight2.position.set(3, -0.5, -1.5);
    scene.add(rimLight2);

    const fill = new THREE.DirectionalLight(0xe8c89b, 0.6);
    fill.position.set(3, 3, 4);
    scene.add(fill);
    scene.add(new THREE.AmbientLight(0x3b1b23, 0.8));

    // ---------- dust ----------
    const COUNT = 80;
    const pos = new Float32Array(COUNT * 3);
    const seeds = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 7;
      pos[i * 3 + 1] = Math.random() * 3.5 - 0.3;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
      seeds[i] = Math.random() * 10;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: 0xe5c386,
        size: 0.035,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })
    );
    scene.add(dust);

    // ---------- interaction ----------
    let targetRotX = 0.38, targetRotY = 0;
    let curRotX = 0.38, curRotY = 0;
    let autoY = 0;
    let lastInput = -Infinity;
    const clock = new THREE.Clock();

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetRotY = nx * 0.5;
      targetRotX = 0.38 + ny * 0.18;
      lastInput = clock.elapsedTime;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = () => {
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      // keep the table framed on narrow screens
      camera.position.z = w / h < 1 ? 4.2 + (1 - w / h) * 3.5 : 4.2;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    // ---------- loop ----------
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(mount);

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const dt = clock.getDelta();
      const t = clock.elapsedTime;

      // auto-rotation fades out while the user is moving the cursor, then returns
      const idle = Math.min(Math.max((t - lastInput - 1.5) / 2, 0), 1);
      if (!reduce) autoY += dt * 0.05 * idle;

      curRotY += (targetRotY - curRotY) * 0.05;
      curRotX += (targetRotX - curRotX) * 0.05;
      tableGroup.rotation.y = curRotY + autoY;
      tableGroup.rotation.x = curRotX;

      if (!reduce) {
        for (const c of chips) {
          c.mesh.position.y = c.baseY + Math.sin(t * c.speed + c.phase) * c.amp;
          c.mesh.rotation.x += dt * c.spin * 0.2;
          c.mesh.rotation.z += dt * c.spin * 0.12;
        }
        for (const p of plaques) p.mesh.position.y = p.baseY + Math.sin(t * 0.8 + p.phase) * 0.05;
        const arr = dustGeo.attributes.position.array as Float32Array;
        for (let i = 0; i < COUNT; i++) {
          arr[i * 3 + 1] += dt * 0.08;
          arr[i * 3] += Math.sin(t * 0.4 + seeds[i]) * dt * 0.03;
          if (arr[i * 3 + 1] > 3.3) arr[i * 3 + 1] = -0.3;
        }
        dustGeo.attributes.position.needsUpdate = true;
      }
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      insigniaTex.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="table-canvas" aria-hidden />;
}
