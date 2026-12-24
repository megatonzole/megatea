"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { buildScene } from "./scenes";
import type { EngineeringSystem } from "./systems";

type Api = { setActive: (id: string | null) => void; rotate: (direction: 1 | -1) => void };

/**
 * The 3D view. This file (and three.js) is only downloaded when a model is
 * about to be shown. It draws only while it is on screen.
 */
export default function ModelCanvas({
  system,
  active,
  onSelect,
  onFailure,
  apiRef,
}: {
  system: EngineeringSystem;
  active: string | null;
  onSelect: (id: string) => void;
  onFailure: () => void;
  apiRef: React.RefObject<Api | null>;
}) {
  const holder = useRef<HTMLDivElement>(null);
  const markers = useRef<HTMLDivElement>(null);
  const select = useRef(onSelect);
  const fail = useRef(onFailure);
  useEffect(() => {
    select.current = onSelect;
    fail.current = onFailure;
  });

  useEffect(() => {
    const el = holder.current;
    const markerLayer = markers.current;
    if (!el || !markerLayer) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      fail.current();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, touch ? 1.5 : 2));
    const canvas = renderer.domElement;
    canvas.className = "block size-full";
    canvas.setAttribute("aria-hidden", "true");
    el.prepend(canvas);

    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8fb4c4, 1.5));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(4, 7, 6);
    scene.add(sun);

    const root = buildScene(system.id);
    scene.add(root);

    const bounds = new THREE.Box3().setFromObject(root);
    const centre = bounds.getCenter(new THREE.Vector3());
    const radius = bounds.getBoundingSphere(new THREE.Sphere()).radius;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    const controls = new OrbitControls(camera, canvas);
    controls.enableZoom = false; // The mouse wheel must keep scrolling the page.
    controls.enablePan = false;
    controls.enableDamping = !reducedMotion;
    controls.minPolarAngle = 0.5;
    controls.maxPolarAngle = 1.75;
    if (touch) {
      // On phones a finger on the model must scroll the page, so turning is done with the buttons.
      controls.enabled = false;
      canvas.style.touchAction = "pan-y";
    }

    const homeDirection = new THREE.Vector3(0.55, 0.32, 1).normalize();
    let distance = 10;
    const fit = () => {
      const width = el.clientWidth || 1;
      const height = el.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const vertical = THREE.MathUtils.degToRad(camera.fov / 2);
      const horizontal = Math.atan(Math.tan(vertical) * camera.aspect);
      distance = (radius / Math.sin(Math.min(vertical, horizontal))) * 0.9;
      camera.updateProjectionMatrix();
    };
    fit();
    controls.target.copy(centre);
    camera.position.copy(centre).addScaledVector(homeDirection, distance);

    // Parts
    const parts = new Map<string, THREE.Object3D>();
    root.traverse((object) => {
      if (object.userData.partId) parts.set(object.userData.partId, object);
    });
    const materials: { part: string | null; material: THREE.MeshStandardMaterial }[] = [];
    root.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      let owner: THREE.Object3D | null = object;
      while (owner && !owner.userData.partId) owner = owner.parent;
      materials.push({ part: owner?.userData.partId ?? null, material: object.material as THREE.MeshStandardMaterial });
    });

    // Numbered markers are ordinary buttons laid over the canvas.
    const markerEls = new Map<string, HTMLButtonElement>();
    system.parts.forEach((part, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.tabIndex = -1; // The list beside the model is the keyboard route.
      button.setAttribute("aria-hidden", "true");
      button.textContent = String(index + 1);
      button.className =
        "absolute left-0 top-0 flex size-7 items-center justify-center rounded-full border-2 border-white bg-navy font-heading text-sm font-bold text-white shadow-md";
      button.addEventListener("click", () => select.current(part.id));
      markerLayer.append(button);
      markerEls.set(part.id, button);
    });

    let activeId: string | null = null;
    let interacted = false;
    const goal = { target: centre.clone(), distance, moving: false };

    const setActive = (id: string | null) => {
      activeId = id;
      for (const { part, material } of materials) {
        const base = material.userData.baseOpacity as number;
        const dim = id !== null && part !== id;
        material.transparent = dim || base < 1;
        material.opacity = dim ? Math.min(base, 0.22) : base;
        material.emissive.setHex(id !== null && part === id ? 0x2f5d10 : 0x000000);
        material.needsUpdate = true;
      }
      for (const [partId, button] of markerEls) {
        const on = partId === id;
        button.style.backgroundColor = on ? "#84cb3e" : "";
        button.style.color = on ? "#0b263b" : "";
        button.style.zIndex = on ? "2" : "1";
      }
      const object = id ? parts.get(id) : null;
      if (object) {
        interacted = true;
        goal.target.copy(object.userData.anchor as THREE.Vector3);
        goal.distance = distance * 0.72;
      } else {
        goal.target.copy(centre);
        goal.distance = distance;
      }
      goal.moving = true;
    };

    const rotate = (direction: 1 | -1) => {
      interacted = true;
      const offset = camera.position.clone().sub(controls.target);
      offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), direction * 0.5);
      camera.position.copy(controls.target).add(offset);
    };
    apiRef.current = { setActive, rotate };

    // Click a part to select it (a drag does not count as a click).
    const raycaster = new THREE.Raycaster();
    let downAt: [number, number] | null = null;
    const onDown = (event: PointerEvent) => {
      downAt = [event.clientX, event.clientY];
      interacted = true;
    };
    const onUp = (event: PointerEvent) => {
      if (!downAt || Math.hypot(event.clientX - downAt[0], event.clientY - downAt[1]) > 6) return;
      const box = canvas.getBoundingClientRect();
      const point = new THREE.Vector2(((event.clientX - box.left) / box.width) * 2 - 1, -((event.clientY - box.top) / box.height) * 2 + 1);
      raycaster.setFromCamera(point, camera);
      for (const hit of raycaster.intersectObject(root, true)) {
        let owner: THREE.Object3D | null = hit.object;
        while (owner && !owner.userData.partId) owner = owner.parent;
        if (owner) {
          select.current(owner.userData.partId);
          return;
        }
      }
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);

    const projected = new THREE.Vector3();
    const offset = new THREE.Vector3();
    const draw = () => {
      if (goal.moving) {
        const ease = reducedMotion ? 1 : 0.09;
        controls.target.lerp(goal.target, ease);
        offset.copy(camera.position).sub(controls.target);
        offset.setLength(THREE.MathUtils.lerp(offset.length(), goal.distance, ease));
        camera.position.copy(controls.target).add(offset);
        if (controls.target.distanceTo(goal.target) < 0.01 && Math.abs(offset.length() - goal.distance) < 0.01) goal.moving = false;
      } else if (!interacted && !reducedMotion) {
        offset.copy(camera.position).sub(controls.target).applyAxisAngle(THREE.Object3D.DEFAULT_UP, 0.0016);
        camera.position.copy(controls.target).add(offset);
      }
      controls.update();
      renderer.render(scene, camera);

      const width = el.clientWidth;
      const height = el.clientHeight;
      for (const [partId, button] of markerEls) {
        projected.copy(parts.get(partId)!.userData.anchor as THREE.Vector3).project(camera);
        const x = (projected.x * 0.5 + 0.5) * width - 14;
        const y = (-projected.y * 0.5 + 0.5) * height - 14;
        button.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }
    };

    let frame = 0;
    let onScreen = false;
    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!frame && onScreen && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    visibility.observe(el);
    const onHidden = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onHidden);
    const resize = new ResizeObserver(() => {
      fit();
      goal.distance = activeId ? distance * 0.72 : distance;
      goal.moving = true;
      if (!frame) draw();
    });
    resize.observe(el);
    const onLost = (event: Event) => {
      event.preventDefault();
      fail.current();
    };
    canvas.addEventListener("webglcontextlost", onLost);

    draw();

    return () => {
      stop();
      visibility.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", onHidden);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("webglcontextlost", onLost);
      controls.dispose();
      root.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          (object.material as THREE.Material).dispose();
        }
      });
      renderer.dispose();
      canvas.remove();
      markerLayer.replaceChildren();
      apiRef.current = null;
    };
  }, [system, apiRef]);

  useEffect(() => {
    apiRef.current?.setActive(active);
  }, [active, apiRef, system]);

  return (
    <div ref={holder} className="absolute inset-0 cursor-grab active:cursor-grabbing">
      <div ref={markers} className="pointer-events-none absolute inset-0 overflow-hidden *:pointer-events-auto" />
    </div>
  );
}
