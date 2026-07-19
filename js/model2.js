// demo2 模型配置
const MODEL_CONFIG = {
  name: 'demo2',
  location: '上海',
  icon: '🎨',
  size: '147',
  modelPath: './diaoxiang/3DGS.ply',
  cameraPosition: [0, 0, 2],
  nextModelUrl: './model1.html',
  themeColor: '#FF9500'
};

// 初始化查看器
document.addEventListener('DOMContentLoaded', async function() {
  try {
    const GaussianSplats3D = await import('./gaussian-splats-3d.module.js');
    const THREE = await import('./three.module.js');
    
    const viewer = new GaussianSplats3D.Viewer({
      cameraUp: [0, -1, 0],
      initialCameraPosition: MODEL_CONFIG.cameraPosition,
      initialCameraLookAt: [0, 0, 0],
      rootElement: document.getElementById('viewer'),
      useWorkers: true,
      workerConfig: { numWorkers: 4 },
      splatRenderQuality: 1.0,
      dynamicResolution: false,
      targetFPS: 60
    });
    
    await viewer.addSplatScene(MODEL_CONFIG.modelPath, { 
      showLoadingSpinner: false,
      splatAlphaRemovalThreshold: 10
    });
    
    console.log('Model loaded successfully');
    viewer.start();
    
    // 隐藏加载动画，显示信息卡片
    document.getElementById('loading').classList.add('hidden');
    setTimeout(() => {
      document.getElementById('modelInfoCard').classList.add('visible');
    }, 500);
    
    // 绑定控制按钮
    bindControls(viewer, THREE);
    
    // 绑定 UI 自动隐藏
    bindUIAutoHide(viewer);
    
  } catch (err) {
    console.error('Model load failed:', err);
    document.querySelector('.loading-text').textContent = '加载失败，请刷新重试';
  }
});

function bindControls(viewer, THREE) {
  let autoRotate = false;
  const camera = viewer.camera;
  const controls = viewer.controls;
  
  document.getElementById('zoom-in').addEventListener('click', () => {
    const dir = new THREE.Vector3().subVectors(camera.position, controls.target).normalize();
    camera.position.add(dir.multiplyScalar(-0.3));
    controls.update();
  });
  
  document.getElementById('zoom-out').addEventListener('click', () => {
    const dir = new THREE.Vector3().subVectors(camera.position, controls.target).normalize();
    camera.position.add(dir.multiplyScalar(0.3));
    controls.update();
  });
  
  document.getElementById('reset').addEventListener('click', () => {
    camera.position.set(...MODEL_CONFIG.cameraPosition);
    controls.target.set(0, 0, 0);
    controls.update();
  });
  
  document.getElementById('toggle-rotate').addEventListener('click', (e) => {
    autoRotate = !autoRotate;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 2.0;
    e.target.classList.toggle('active', autoRotate);
  });
  
  document.getElementById('switch-model').addEventListener('click', () => {
    window.location.href = MODEL_CONFIG.nextModelUrl;
  });
}

// UI 自动隐藏逻辑
function bindUIAutoHide(viewer) {
  const dock = document.getElementById('dock');
  const controls = document.getElementById('controls');
  const info = document.getElementById('info');
  const modelInfoCard = document.getElementById('modelInfoCard');
  
  let hideTimeout;
  let isDragging = false;
  
  // 隐藏 UI
  function hideUI() {
    dock.classList.add('hidden');
    controls.classList.add('hidden');
    info.classList.add('hidden');
    if (modelInfoCard.classList.contains('visible')) {
      modelInfoCard.classList.add('hidden');
    }
  }
  
  // 显示 UI
  function showUI() {
    dock.classList.remove('hidden');
    controls.classList.remove('hidden');
    info.classList.remove('hidden');
    modelInfoCard.classList.remove('hidden');
  }
  
  // 重置隐藏计时器
  function resetHideTimer() {
    showUI();
    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(hideUI, 2000); // 2秒后隐藏
  }
  
  // 监听 viewer 的鼠标事件
  const viewerElement = document.getElementById('viewer');
  
  // 鼠标按下 - 开始拖动
  viewerElement.addEventListener('mousedown', () => {
    isDragging = true;
    hideUI();
  });
  
  // 鼠标释放 - 停止拖动，开始计时
  viewerElement.addEventListener('mouseup', () => {
    isDragging = false;
    resetHideTimer();
  });
  
  // 鼠标移动 - 如果正在拖动，保持隐藏；否则重置计时器
  viewerElement.addEventListener('mousemove', () => {
    if (!isDragging) {
      resetHideTimer();
    }
  });
  
  // 鼠标离开 viewer - 显示 UI
  viewerElement.addEventListener('mouseleave', () => {
    isDragging = false;
    showUI();
    clearTimeout(hideTimeout);
  });
  
  // 鼠标进入 viewer - 开始计时
  viewerElement.addEventListener('mouseenter', () => {
    resetHideTimer();
  });
  
  // 滚轮缩放 - 隐藏 UI
  viewerElement.addEventListener('wheel', () => {
    hideUI();
    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(showUI, 1000);
  }, { passive: true });
  
  // 初始启动计时器
  resetHideTimer();
}
