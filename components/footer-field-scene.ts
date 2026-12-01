import {
  BufferAttribute,
  BufferGeometry,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three";

const vertexShader = /* glsl */ `
  uniform vec2 pointer;
  uniform vec2 impulse;
  uniform float aspect;
  uniform float density;
  uniform float hover;
  uniform float pulseAge;
  varying float light;

  void main() {
    vec2 metric = vec2(min(aspect, 2.4), 1.0);
    float distanceToPointer = length((position.xy - pointer) * metric);
    float distanceToPulse = length((position.xy - impulse) * metric);
    float glow = exp(-4.6 * distanceToPointer * distanceToPointer) * hover;
    float ring = (distanceToPulse - pulseAge * 2.45) * 7.0;
    float wave = exp(-ring * ring - pulseAge * 2.8);
    float fold = sin(position.x * 4.7 + position.y * 2.9) * cos(position.y * 3.4);
    float fade = 1.0 - smoothstep(0.20, 1.28, length(position.xy * vec2(0.74, 0.93)));

    vec3 point = vec3(position.x * aspect * 0.99, position.y * 0.79, 0.0);
    point.z = 0.23 * fold + 0.36 * glow + 0.19 * wave;
    point.y += 0.043 * fold + 0.085 * glow + 0.059 * wave;
    light = fade * (0.45 + 0.15 * fold) + glow * 0.42 + wave * 0.44;
    gl_PointSize = density * (1.85 + glow * 0.85 + wave * 0.75);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying float light;

  void main() {
    float radius = length(gl_PointCoord - 0.5);
    float edge = 1.0 - smoothstep(0.2, 0.5, radius);
    gl_FragColor = vec4(vec3(0.91, 0.92, 0.95), edge * light);
  }
`;

export function mountFooterField(
  element: HTMLDivElement,
  canvas: HTMLCanvasElement,
) {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
    stencil: false,
  });
  if (!context) return;

  const renderer = new WebGLRenderer({ alpha: true, canvas, context });
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(29, 1, 0.1, 8);
  camera.position.z = 4;

  const columns = 69;
  const rows = 19;
  const vertices = new Float32Array(columns * rows * 3);
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const index = (row * columns + column) * 3;
      vertices[index] = (2 * column) / (columns - 1) - 1;
      vertices[index + 1] = (2 * row) / (rows - 1) - 1;
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(vertices, 3));
  const uniforms = {
    pointer: { value: new Vector2() },
    impulse: { value: new Vector2() },
    aspect: { value: 1 },
    density: { value: 1 },
    hover: { value: 0 },
    pulseAge: { value: 10 },
  };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  const target = new Vector2();
  let frame = 0;
  let pointing = false;
  let pulseStart = -Infinity;

  function queueDraw() {
    if (!frame && !context?.isContextLost()) {
      frame = requestAnimationFrame(draw);
    }
  }

  function draw(now: number) {
    frame = 0;
    const desired = pointing ? 1 : 0;
    const pointer = uniforms.pointer.value;
    const hover = uniforms.hover;
    const pulseAge = (now - pulseStart) / 1000;
    uniforms.pulseAge.value = Math.min(10, pulseAge);
    pointer.lerp(target, 0.2);
    hover.value += (desired - hover.value) * 0.15;

    renderer.render(scene, camera);
    if (element.dataset.rendered === undefined) element.dataset.rendered = "";
    if (
      pulseAge < 1.35 ||
      Math.abs(desired - hover.value) > 0.008 ||
      (pointing && pointer.distanceToSquared(target) > 0.000025)
    ) {
      queueDraw();
    }
  }

  function resize() {
    const { clientHeight, clientWidth } = element;
    if (!clientHeight || !clientWidth) return;

    const density = Math.min(window.devicePixelRatio, 1.5);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(density);
    renderer.setSize(clientWidth, clientHeight, false);
    uniforms.aspect.value = camera.aspect;
    uniforms.density.value = density;
    queueDraw();
  }

  function readPointer(event: PointerEvent, position: Vector2) {
    const bounds = element.getBoundingClientRect();
    position.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      1 - ((event.clientY - bounds.top) / bounds.height) * 2,
    );
  }

  function move(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    readPointer(event, target);
    if (!pointing && uniforms.hover.value < 0.06) {
      uniforms.pointer.value.copy(target);
    }
    pointing = true;
    queueDraw();
  }

  function leave() {
    pointing = false;
    queueDraw();
  }

  function pulse(event: PointerEvent) {
    if (event.button !== 0) return;
    readPointer(event, uniforms.impulse.value);
    pulseStart = performance.now();
    queueDraw();
  }

  function handleContextLoss(event: Event) {
    event.preventDefault();
    cancelAnimationFrame(frame);
    frame = 0;
    delete element.dataset.rendered;
  }

  const sizes = new ResizeObserver(resize);
  sizes.observe(element);
  element.addEventListener("pointerenter", move, { passive: true });
  element.addEventListener("pointermove", move, { passive: true });
  element.addEventListener("pointerleave", leave);
  element.addEventListener("pointerdown", pulse, { passive: true });
  canvas.addEventListener("webglcontextlost", handleContextLoss);
  canvas.addEventListener("webglcontextrestored", resize);
  resize();

  return () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    element.removeEventListener("pointerenter", move);
    element.removeEventListener("pointermove", move);
    element.removeEventListener("pointerleave", leave);
    element.removeEventListener("pointerdown", pulse);
    canvas.removeEventListener("webglcontextlost", handleContextLoss);
    canvas.removeEventListener("webglcontextrestored", resize);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    delete element.dataset.rendered;
  };
}
