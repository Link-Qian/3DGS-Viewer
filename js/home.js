// 模型数据
const models = {
  demo1: {
    name: 'demo1',
    location: '北京',
    coords: [39.925, 116.384],
    size: '167',
    icon: '📦',
    desc: '高精度 3D Gaussian Splatting 模型，展示精细的几何结构与纹理细节。',
    url: 'model1.html'
  },
  demo2: {
    name: 'demo2',
    location: '上海',
    coords: [31.2304, 121.4737],
    size: '147',
    icon: '🎨',
    desc: '高质量艺术风格 3D Gaussian Splatting 模型，适合场景渲染。',
    url: 'model2.html'
  }
};

let map;
let markers = {};

document.addEventListener('DOMContentLoaded', function() {
  const loading = document.getElementById('loading');
  
  try {
    // 创建地图
    map = L.map('map', {
      center: [35.0, 118.0],
      zoom: 5,
      zoomControl: false,
      attributionControl: false
    });
    
    // 缩放控件
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    
    // 高德地图瓦片
    const tileLayer = L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
      maxZoom: 18,
      subdomains: '1234'
    });
    
    tileLayer.addTo(map);
    
    // 加载完成
    tileLayer.on('load', () => loading.classList.add('hidden'));
    setTimeout(() => loading.classList.add('hidden'), 3000);
    
    // 创建标记
    Object.keys(models).forEach((key, index) => {
      const model = models[key];
      const marker = L.marker(model.coords, {
        icon: L.divIcon({
          className: 'custom-marker',
          html: (index + 1).toString(),
          iconSize: [44, 44],
          iconAnchor: [22, 22]
        })
      }).addTo(map);
      
      markers[key] = marker;
      
      // 点击标记 - 选中模型
      marker.on('click', (e) => {
        L.DomEvent.stopPropagation(e);
        selectModel(key);
      });
    });
    
    // 点击地图空白处 - 不再自动取消选中，改为显示重置按钮
    map.on('click', () => {
      updateResetButton();
    });
    
    // 地图拖拽时隐藏UI
    let isDragging = false;
    map.on('dragstart', () => {
      isDragging = true;
      hideUI();
    });
    
    map.on('dragend', () => {
      isDragging = false;
      setTimeout(showUI, 1000);
    });
    
    // 缩放时隐藏UI
    map.on('zoomstart', hideUI);
    map.on('zoomend', () => {
      setTimeout(showUI, 800);
      updateResetButton();
    });
    
    // 监听地图移动，更新重置按钮状态
    map.on('moveend', updateResetButton);
    
  } catch (error) {
    console.error('地图加载失败:', error);
    loading.innerHTML = '<p style="color: #ff4444;">加载失败</p>';
  }
});

// 选中模型
function selectModel(key) {
  const model = models[key];
  
  // 更新标记样式
  Object.keys(markers).forEach(k => {
    const el = markers[k].getElement();
    if (el) el.classList.remove('active');
  });
  const activeEl = markers[key].getElement();
  if (activeEl) activeEl.classList.add('active');
  
  // 平滑飞行动画
  map.flyTo(model.coords, 9, {
    duration: 1.2,
    easeLinearity: 0.25
  });
  
  // 更新选中卡片
  document.getElementById('selectedIcon').textContent = model.icon;
  document.getElementById('selectedTitle').textContent = model.name;
  document.getElementById('selectedLocation').textContent = '📍 ' + model.location;
  document.getElementById('selectedSize').textContent = model.size;
  document.getElementById('selectedDesc').textContent = model.desc;
  document.getElementById('selectedLink').href = model.url;
  
  // 显示选中卡片，隐藏其他UI
  document.getElementById('selectedCard').classList.add('active');
  document.getElementById('heroSection').classList.add('hidden');
  document.getElementById('modelsSection').classList.add('hidden');
  document.getElementById('vignette').classList.add('hidden');
}

// 取消选中
function deselectModel() {
  // 恢复标记样式
  Object.keys(markers).forEach(k => {
    const el = markers[k].getElement();
    if (el) el.classList.remove('active');
  });
  
  // 飞回全局视角
  map.flyTo([35.0, 118.0], 5, {
    duration: 1,
    easeLinearity: 0.25
  });
  
  // 隐藏选中卡片，显示其他UI
  document.getElementById('selectedCard').classList.remove('active');
  document.getElementById('heroSection').classList.remove('hidden');
  document.getElementById('modelsSection').classList.remove('hidden');
  document.getElementById('vignette').classList.remove('hidden');
  
  // 隐藏重置按钮
  document.getElementById('resetViewBtn').classList.remove('visible');
}

// 重置视图（回归默认位置和缩放，同时关闭详情卡片）
function resetView() {
  // 关闭详情卡片
  deselectModel();
  
  // 飞回全局视角
  map.flyTo([35.0, 118.0], 5, {
    duration: 1,
    easeLinearity: 0.25
  });
}

// 更新重置按钮显示状态
function updateResetButton() {
  const center = map.getCenter();
  const zoom = map.getZoom();
  const defaultCenter = L.latLng(35.0, 118.0);
  const defaultZoom = 5;
  
  // 检查是否偏离默认视图
  const isDeviated = zoom !== defaultZoom || 
                     Math.abs(center.lat - defaultCenter.lat) > 0.1 || 
                     Math.abs(center.lng - defaultCenter.lng) > 0.1;
  
  const resetBtn = document.getElementById('resetViewBtn');
  if (isDeviated) {
    resetBtn.classList.add('visible');
  } else {
    resetBtn.classList.remove('visible');
  }
}

// 隐藏UI
function hideUI() {
  document.getElementById('dock').classList.add('hidden');
  document.getElementById('heroSection').classList.add('hidden');
  document.getElementById('modelsSection').classList.add('hidden');
  document.getElementById('vignette').classList.add('hidden');
}

// 显示UI
function showUI() {
  // 如果选中卡片是激活状态，不显示主UI
  if (document.getElementById('selectedCard').classList.contains('active')) return;
  
  document.getElementById('dock').classList.remove('hidden');
  document.getElementById('heroSection').classList.remove('hidden');
  document.getElementById('modelsSection').classList.remove('hidden');
  document.getElementById('vignette').classList.remove('hidden');
}

// 键盘快捷键
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') deselectModel();
});
