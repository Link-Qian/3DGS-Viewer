import { Scene, Camera, WebGLRenderer, OrbitControls, PLYLoader, Splat, Vector3 } from "gsplat";

const container = document.getElementById("viewer");

// 创建场景
const scene = new Scene();

// 创建相机
const camera = new Camera();
camera.position = new Vector3(0, 0, 5);

// 创建渲染器
const renderer = new WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.canvas);

// 创建轨道控制器
const controls = new OrbitControls(camera, renderer.canvas);
controls.enableZoom = true;
controls.enableRotate = true;
controls.enablePan = true;

// 加载 PLY 文件
const loader = new PLYLoader();
loader.load("./test.ply", (splatData) => {
  const splat = new Splat(splatData);
  scene.add(splat);
  console.log("Model loaded successfully");
}, undefined, (err) => {
  console.error("Model load failed:", err);
});

// 渲染循环
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

// 响应式
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  renderer.setSize(window.innerWidth, window.innerHeight);
});
