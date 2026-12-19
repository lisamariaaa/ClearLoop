const THREE_VERSION = '0.187.0';
const loading = document.querySelector('#world-loading');

try {
  const THREE = await import(`https://cdn.jsdelivr.net/npm/three@${THREE_VERSION}/build/three.module.js`);
  startWorld(THREE);
} catch (error) {
  console.error('Could not load the 3D village.', error);
  loading.textContent = 'Das 3D-Dorf konnte nicht geladen werden. Die Auftragsliste rechts bleibt verfügbar.';
  window.villageWorldError = loading.textContent;
  window.dispatchEvent(new CustomEvent('village:world-error', { detail: loading.textContent }));
}

function startWorld(THREE) {
  const canvas = document.querySelector('#world-canvas');
  const stage = document.querySelector('#village-map');
  const placeLabel = document.querySelector('#world-current-place');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#dce9b4');
  scene.fog = new THREE.Fog('#dce9b4', 36, 82);

  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 120);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  scene.add(new THREE.HemisphereLight('#fffbe5', '#789b77', 2.1));
  const sun = new THREE.DirectionalLight('#fff2cf', 3.1);
  sun.position.set(-12, 24, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -34; sun.shadow.camera.right = 34;
  sun.shadow.camera.top = 30; sun.shadow.camera.bottom = -30;
  scene.add(sun);

  const mat = (color, roughness = 0.88) => new THREE.MeshStandardMaterial({ color, roughness, flatShading: true });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), mat('#dce9b4'));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.28; ground.receiveShadow = true; scene.add(ground);
  const roadMat = mat('#f4e9c6');
  const mainRoad = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 60), roadMat);
  mainRoad.rotation.x = -Math.PI / 2; mainRoad.position.set(0, -0.24, 2); mainRoad.receiveShadow = true; scene.add(mainRoad);
  for (const x of [-15, 15]) {
    const sideRoad = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 40), roadMat);
    sideRoad.rotation.x = -Math.PI / 2; sideRoad.position.set(x, -0.23, -1); sideRoad.receiveShadow = true; scene.add(sideRoad);
  }
  const river = new THREE.Mesh(new THREE.PlaneGeometry(78, 7.5), mat('#72b8b2', 0.5));
  river.rotation.x = -Math.PI / 2; river.position.set(0, -0.12, -3.2); scene.add(river);
  for (const x of [-22, 23]) {
    const bank = new THREE.Mesh(new THREE.BoxGeometry(15, 0.16, 0.5), mat('#a9c788'));
    bank.position.set(x, -0.12, -3.2); scene.add(bank);
  }

  const bridge = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.38, 9.3), mat('#b84d78'));
  deck.position.y = 0.12; deck.castShadow = true; deck.receiveShadow = true; bridge.add(deck);
  const top = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.18, 8.7), mat('#e8f36b'));
  top.position.y = 0.36; top.receiveShadow = true; bridge.add(top);
  for (let z = -7; z <= 1; z += 1.1) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.045, 0.09), mat('#7a7840'));
    plank.position.set(0, 0.47, z); bridge.add(plank);
  }
  for (const x of [-2.4, 2.4]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.95, 9.3), mat('#181a13'));
    rail.position.set(x, 0.63, -3.2); rail.castShadow = true; bridge.add(rail);
    for (let z = -7.3; z <= 0.9; z += 2.6) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.25, 0.22), mat('#181a13'));
      post.position.set(x, 0.63, z); bridge.add(post);
    }
  }
  for (const mesh of bridge.children) if (mesh.isMesh) mesh.userData.kind = 'bridge';
  bridge.position.set(0, 0, 0); scene.add(bridge);
  const bridgeLabel = makeLabel('BRÜCKE ZUM MORGEN', THREE, '#11120d', '#e8f36b');
  bridgeLabel.position.set(0, 2.1, -3.2); bridgeLabel.scale.set(4.4, 0.68, 1); scene.add(bridgeLabel);
  bridge.traverse(object => { if (object.isMesh) object.userData = { kind: 'bridge' }; });

  const buildings = [];
  const interactives = [];
  bridge.traverse(object => { if (object.isMesh) interactives.push(object); });
  const locations = [
    { name: 'Design & Produkt', x: -13, z: 8, color: '#b84d78', roof: '#e8f36b', short: 'DESIGN' },
    { name: 'Einkauf & Produktion', x: -5, z: 15, color: '#e9e3ce', roof: '#171812', short: 'PRODUKTION' },
    { name: 'E-Commerce & Marketing', x: 9, z: 11, color: '#f5dce7', roof: '#b84d78', short: 'E-COMMERCE' },
    { name: 'Retail', x: 15, z: 3, color: '#e8f36b', roof: '#171812', short: 'RETAIL' },
    { name: 'People & Culture', x: -14, z: -13, color: '#f5dce7', roof: '#b84d78', short: 'PEOPLE' },
    { name: 'Operations & Finanzen', x: 1, z: -16, color: '#eee8d7', roof: '#171812', short: 'OPERATIONS' },
    { name: 'Geschäftsführung', x: 15, z: -11, color: '#e8f36b', roof: '#b84d78', short: 'LEADERSHIP' }
  ];
  for (const location of locations) {
    const group = buildHouse(location, THREE, mat, makeLabel);
    group.position.set(location.x, 0, location.z);
    group.userData = { kind: 'house', department: location.name, location };
    group.traverse(object => {
      if (object.isMesh && object.userData.interactive) {
        object.userData.kind = 'house'; object.userData.department = location.name;
        interactives.push(object);
      }
    });
    group.userData.label = makeLabel(location.short, THREE, '#171812', '#fffef5');
    group.userData.label.position.set(0, 5.2, 0);
    group.userData.label.scale.set(3.1, 0.56, 1);
    group.add(group.userData.label);
    scene.add(group); buildings.push(group);
  }

  const club = buildHouse({ name: 'Vereinshaus', color: '#b84d78', roof: '#e8f36b', short: 'VEREINSHAUS' }, THREE, mat, makeLabel);
  club.position.set(8, 0, -11);
  club.scale.set(1.05, 1.08, 1.05);
  club.userData = { kind: 'clubhouse' };
  club.traverse(object => { if (object.isMesh && object.userData.interactive) { object.userData.kind = 'clubhouse'; interactives.push(object); } });
  const clubLabel = makeLabel('VEREINSHAUS', THREE, '#11120d', '#f5dce7');
  clubLabel.position.set(0, 5.3, 0); clubLabel.scale.set(3.3, 0.62, 1); club.add(clubLabel);
  scene.add(club);

  const portal = new THREE.Group();
  const arch = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.16, 8, 28, Math.PI), mat('#b84d78'));
  arch.rotation.z = Math.PI; arch.position.y = 2.5; portal.add(arch);
  const portalBase = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.25, 0.35), mat('#11120d'));
  portalBase.position.y = 0.15; portal.add(portalBase);
  portal.position.set(0, 0, -22); scene.add(portal);
  const futureLabel = makeLabel('DIE NEUE ARBEITSWELT', THREE, '#11120d', '#e8f36b');
  futureLabel.position.set(0, 4.2, -22); futureLabel.scale.set(5.6, 0.8, 1); scene.add(futureLabel);
  portal.traverse(object => { if (object.isMesh) { object.userData.kind = 'bridge'; interactives.push(object); } });

  scatterTrees(THREE, mat, scene);
  const avatar = addWalkingAvatar(THREE, mat, scene);
  window.addEventListener('village:avatar-style', event => {
    const style = event.detail || {};
    avatar.userData.body.material.color.set(style.clothes || '#b84d78');
    avatar.userData.hair.material.color.set(style.hairColor || '#392621');
    avatar.userData.hair.scale.set(style.hair === 'long' ? 1.08 : style.hair === 'curl' ? 1.15 : style.hair === 'short' ? 0.8 : 1, style.hair === 'long' ? 1.25 : style.hair === 'short' ? 0.72 : 1, 1);
    avatar.userData.shoes.forEach(shoe => shoe.material.color.set(style.shoes || '#171812'));
    avatar.userData.makeup.material.color.set(style.makeup || '#b84d78');
  });
  const player = new THREE.Vector3(0, 0, 20);
  const goal = null;
  let activeGoal = null;
  let heading = 0;
  let dragging = false;
  let dragStart = null;
  let moved = false;
  let worldData = window.villageData || { departments: [], posts: [], selectedDepartment: '' };
  const held = new Set();
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const clock = new THREE.Clock();
  let lastPositionTick = -1;

  function updateMarkers(data) {
    worldData = data;
    for (const building of buildings) {
      const loc = building.userData.location;
      const relevant = (data.posts || []).filter(post => post.audience === 'all' || (post.departments || []).includes(loc.name));
      const lead = relevant.find(post => post.urgency === 'urgent') || relevant[0];
      const language = data.language || 'de';
      const board = building.getObjectByName('notice-board');
      if (board) {
        board.material.map?.dispose();
        board.material.map = boardTexture(lead ? (lead.title?.[language] || lead.title?.de || lead.title?.en || '') : (language === 'de' ? 'Keine neuen Änderungen' : 'No new changes'), relevant.length, language, lead?.summary?.[language] || lead?.summary?.de || lead?.summary?.en || '');
        board.material.needsUpdate = true;
      }
      building.userData.label.material.map?.dispose();
      building.userData.label.material.map = createLabelTexture(loc.short, data.selectedDepartment === loc.name ? '#171812' : '#fffef5', data.selectedDepartment === loc.name ? '#e8f36b' : '#171812');
      building.userData.label.material.color.set('#ffffff');
      building.userData.label.material.needsUpdate = true;
    }
  }
  window.addEventListener('village:data', event => updateMarkers(event.detail));
  if (worldData?.posts) updateMarkers(worldData);

  function resize() {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
  }
  const observer = new ResizeObserver(resize); observer.observe(stage); resize();
  window.addEventListener('resize', resize);

  // The exterior and interior share the same canvas and movement controls.
  let inside = null;
  let nearby = null;
  let walking = 0;
  let velocity = new THREE.Vector3();
  const obstacles = locations.map(loc => ({ name: loc.name, x: loc.x, z: loc.z, hx: 2.25, hz: 2.05 }));
  obstacles.push({ name: 'Vereinshaus', x: 8, z: -11, hx: 2.4, hz: 2.2 });
  const room = new THREE.Scene();
  room.background = new THREE.Color('#f5dce7');
  room.add(new THREE.HemisphereLight('#fff8e9', '#b5a287', 2.3));
  const roomLight = new THREE.DirectionalLight('#fff2d6', 2.4);
  roomLight.position.set(1, 5, 2); room.add(roomLight);
  function roomBox(w, h, d, x, y, z, color) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
    mesh.position.set(x, y, z); mesh.receiveShadow = true; room.add(mesh); return mesh;
  }
  roomBox(5.2, 0.15, 6.4, 0, -0.1, 0, '#d3b48e');
  roomBox(5.2, 0.06, 3.8, 0, 0, -0.3, '#e8e4b7');
  for (let z = -3; z < 3.2; z += 0.55) roomBox(5.0, 0.012, 0.022, 0, -0.015, z, '#b69b80');
  roomBox(0.15, 3.4, 6.4, -2.55, 1.65, 0, '#f2d5e0');
  roomBox(0.15, 3.4, 6.4, 2.55, 1.65, 0, '#e5e9ba');
  roomBox(5.2, 3.4, 0.15, 0, 1.65, -3.2, '#f2d5e0');
  roomBox(1.65, 3.4, 0.15, -1.78, 1.65, 3.2, '#f2d5e0');
  roomBox(1.65, 3.4, 0.15, 1.78, 1.65, 3.2, '#f2d5e0');
  roomBox(5.2, 0.15, 6.4, 0, 3.4, 0, '#fff3de');
  roomBox(0.13, 0.18, 6.2, -2.43, 0.1, 0, '#b84d78');
  roomBox(0.13, 0.18, 6.2, 2.43, 0.1, 0, '#b84d78');
  roomBox(5.0, 0.18, 0.13, 0, 0.1, -3.08, '#b84d78');
  for (const z of [-2, 0, 2]) roomBox(4.5, 0.06, 0.19, 0, 3.29, z, '#f4dfb4');
  roomBox(2.9, 0.9, 0.65, 0, 0.45, -2.65, '#b84d78');
  roomBox(3.2, 0.12, 0.8, 0, 0.95, -2.65, '#171812');
  const roomBoard = roomBox(3.3, 1.55, 0.12, 0, 2.12, -3.08, '#171812');
  const boardFace = new THREE.Mesh(new THREE.PlaneGeometry(3.06, 1.31), new THREE.MeshBasicMaterial({ map: boardTexture('Village of Clarity', 0, 'de') }));
  boardFace.position.set(0, 2.12, -2.999); room.add(boardFace);
  for (const z of [-1.7, 0.5]) {
    roomBox(0.1, 1.25, 1.35, -2.43, 2.1, z, '#fff5e3');
    roomBox(0.11, 1.03, 1.12, -2.36, 2.1, z, '#83bab4');
  }
  roomBox(0.55, 0.65, 1.4, 2.04, 0.33, -0.5, '#b84d78');
  roomBox(0.7, 0.1, 1.55, 2.04, 0.7, -0.5, '#171812');
  roomBox(0.45, 0.55, 0.5, 2.14, 1.02, -0.95, '#87a67c');
  roomBox(0.4, 0.12, 0.6, 2.04, 0.82, -0.15, '#e8f36b');

  function startMove(kind) { held.add(kind); canvas.focus({ preventScroll: true }); }
  function stopMove(kind) { held.delete(kind); }
  document.querySelectorAll('[data-move]').forEach(button => {
    const kind = button.dataset.move;
    button.addEventListener('pointerdown', event => { event.preventDefault(); button.setPointerCapture?.(event.pointerId); startMove(kind); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(name => button.addEventListener(name, () => stopMove(kind)));
  });
  const keys = { w: 'forward', ArrowUp: 'forward', s: 'back', ArrowDown: 'back', a: 'left', d: 'right', ArrowLeft: 'turnLeft', ArrowRight: 'turnRight' };
  function worldActive() {
    return stage.getBoundingClientRect().width > 0 && document.querySelector('#modal-backdrop').classList.contains('hidden') && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName);
  }
  window.addEventListener('keydown', event => {
    if (!worldActive()) return;
    const key = keys[event.key] || keys[event.key.toLowerCase()];
    if (key) { held.add(key); event.preventDefault(); }
    if (event.key.toLowerCase() === 'e' && !event.repeat) interactNearPlayer();
    if (event.key === 'Escape' && inside) exitHouse();
  });
  window.addEventListener('keyup', event => { const key = keys[event.key] || keys[event.key.toLowerCase()]; if (key) held.delete(key); });
  window.addEventListener('blur', () => { held.clear(); velocity.set(0,0,0); });
  canvas.addEventListener('pointerdown', event => {
    dragging = true; moved = false; dragStart = { x: event.clientX, y: event.clientY };
    canvas.focus({ preventScroll: true }); canvas.setPointerCapture?.(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (!dragging || !dragStart) return;
    const dx = event.clientX - dragStart.x, dy = event.clientY - dragStart.y;
    if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
    heading += dx * 0.004;
    dragStart = { x: event.clientX, y: event.clientY };
  });
  canvas.addEventListener('pointerup', event => { dragging = false; if (!moved) pick(event); dragStart = null; });
  canvas.addEventListener('pointercancel', () => { dragging = false; dragStart = null; });
  document.querySelector('#map-clubhouse').addEventListener('click', () => { if (inside) exitHouse(); moveTo({ x: 8, z: -7.8 }, { kind: 'clubhouse' }); });
  window.addEventListener('village:navigate-house', event => {
    if (inside) exitHouse();
    const loc = locations.find(item => item.name === event.detail);
    if (loc) moveTo({ x: loc.x, z: loc.z + 3.2 }, { kind: 'house', department: loc.name });
  });
  window.addEventListener('village:enter-house', event => enterHouse(event.detail));
  window.addEventListener('village:exit-house', exitHouse);

  function pick(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    if (inside) {
      if (raycaster.intersectObject(boardFace).length) window.dispatchEvent(new Event('village:house-board'));
      return;
    }
    const target = raycaster.intersectObjects(interactives, false).find(hit => hit.object.userData.kind);
    if (!target) return;
    const { kind, department } = target.object.userData;
    if (kind === 'house') {
      const loc = locations.find(item => item.name === department);
      if (loc) moveTo({ x: loc.x, z: loc.z + 3.2 }, { kind, department });
    } else if (kind === 'clubhouse') moveTo({ x: 8, z: -7.8 }, { kind });
    else if (kind === 'bridge') moveTo({ x: 0, z: -9 }, { kind });
  }

  function walkable(x, z) {
    if (x < -26 || x > 26 || z < -27 || z > 26) return false;
    if (z > -7.25 && z < 0.8 && Math.abs(x) > 1.95) return false;
    return !obstacles.some(box => Math.abs(x - box.x) < box.hx && Math.abs(z - box.z) < box.hz);
  }
  function clearLine(a, b) {
    const steps = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.25);
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      if (!walkable(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t)) return false;
    }
    return true;
  }
  function routeTo(destination) {
    if (clearLine(player, destination)) return [destination];
    // Search a half-unit grid, then remove unnecessary corners.
    const unit = 0.5;
    const gridKey = (x,z) => x + ',' + z;
    const sx = Math.round(player.x / unit), sz = Math.round(player.z / unit);
    const start = { x: sx, z: sz, cost: 0, parent: null };
    const open = [start], visited = new Map([[gridKey(sx,sz), start]]);
    let end = null;
    while (open.length && visited.size < 18000) {
      open.sort((a,b) => a.cost + Math.hypot(a.x * unit - destination.x, a.z * unit - destination.z) - b.cost - Math.hypot(b.x * unit - destination.x, b.z * unit - destination.z));
      const node = open.shift();
      const pos = { x: node.x * unit, z: node.z * unit };
      if (clearLine(pos, destination)) { end = node; break; }
      for (const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]) {
        const x = node.x + dx, z = node.z + dz, key = gridKey(x,z);
        const next = { x: x * unit, z: z * unit };
        if (visited.has(key) || !clearLine(pos, next)) continue;
        const child = { x, z, cost: node.cost + Math.hypot(dx,dz) * unit, parent: node };
        visited.set(key, child); open.push(child);
      }
    }
    if (!end) return [];
    const points = [destination];
    for (let node = end; node; node = node.parent) points.unshift({ x: node.x * unit, z: node.z * unit });
    const smooth = [];
    let from = player, i = 0;
    while (i < points.length) {
      let furthest = i;
      for (let j = i + 1; j < points.length && clearLine(from, points[j]); j++) furthest = j;
      smooth.push(points[furthest]); from = points[furthest]; i = furthest + 1;
    }
    return smooth;
  }
  function moveTo(point, interaction) {
    held.clear(); velocity.set(0,0,0);
    const points = routeTo(point);
    activeGoal = points.length ? { points, index: 0, interaction } : null;
  }
  function enterHouse(name) {
    if (!locations.some(loc => loc.name === name)) return;
    const loc = locations.find(item => item.name === name);
    if (!inside && Math.hypot(player.x - loc.x, player.z - (loc.z + 2.8)) > 2) return;
    activeGoal = null; held.clear(); velocity.set(0,0,0);
    inside = { name, position: new THREE.Vector3(0,0,2.4) };
    heading = 0;
    const language = worldData.language || 'de';
    const posts = (worldData.posts || []).filter(p => p.audience === 'all' || (p.departments || []).includes(name));
    const lead = posts.find(p => p.urgency === 'urgent') || posts[0];
    boardFace.material.map?.dispose();
    boardFace.material.map = boardTexture(lead?.title?.[language] || lead?.title?.de || lead?.title?.en || name, posts.length, language, lead?.summary?.[language] || lead?.summary?.de || lead?.summary?.en || '');
    boardFace.material.needsUpdate = true;
    window.dispatchEvent(new CustomEvent('village:house-entered', { detail: name }));
  }
  function exitHouse() {
    if (!inside) return;
    const name = inside.name;
    inside = null; held.clear(); velocity.set(0,0,0); activeGoal = null;
    heading = 0; nearby = name;
    window.dispatchEvent(new Event('village:house-exited'));
  }
  function interactNearPlayer() {
    if (inside) { window.dispatchEvent(new Event('village:house-board')); return; }
    const loc = locations.find(item => Math.hypot(item.x - player.x, item.z + 2.9 - player.z) < 1.8);
    if (loc) { enterHouse(loc.name); return; }
    if (Math.hypot(8 - player.x, -8.1 - player.z) < 2) window.dispatchEvent(new Event('village:clubhouse'));
  }
  function completeInteraction(interaction) {
    activeGoal = null;
    if (!interaction) return;
    if (interaction.kind === 'house') {
      nearby = interaction.department;
      placeLabel.textContent = interaction.department.toLocaleUpperCase();
      window.dispatchEvent(new CustomEvent('village:house', { detail: interaction.department }));
    } else if (interaction.kind === 'clubhouse') window.dispatchEvent(new Event('village:clubhouse'));
  }
  function animate() {
    requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.05);
    if (!stage.getBoundingClientRect().width) { held.clear(); velocity.set(0,0,0); return; }
    if (held.has('turnLeft')) heading -= delta * 1.7;
    if (held.has('turnRight')) heading += delta * 1.7;
    const forward = new THREE.Vector3(Math.sin(heading), 0, -Math.cos(heading));
    const side = new THREE.Vector3(Math.cos(heading), 0, Math.sin(heading));
    const input = new THREE.Vector3();
    if (held.has('forward')) input.add(forward);
    if (held.has('back')) input.sub(forward);
    if (held.has('left')) input.sub(side);
    if (held.has('right')) input.add(side);
    if (input.lengthSq() && activeGoal) activeGoal = null;
    if (activeGoal && !inside) {
      const target = activeGoal.points[activeGoal.index];
      const difference = new THREE.Vector3(target.x - player.x, 0, target.z - player.z);
      if (difference.length() < 0.32) {
        activeGoal.index++;
        if (activeGoal.index >= activeGoal.points.length) completeInteraction(activeGoal.interaction);
      } else {
        input.copy(difference.normalize());
        heading = Math.atan2(input.x, -input.z);
      }
    }
    if (input.lengthSq()) input.normalize().multiplyScalar(4.5);
    velocity.lerp(input, 1 - Math.exp(-delta * 12));
    if (velocity.lengthSq() < 0.002) velocity.set(0,0,0);
    const pos = inside ? inside.position : player;
    const nextX = pos.x + velocity.x * delta, nextZ = pos.z + velocity.z * delta;
    if (inside) {
      let x = THREE.MathUtils.clamp(nextX, -2.15, 2.15);
      let z = THREE.MathUtils.clamp(nextZ, -2.75, 2.9);
      if (Math.abs(x) < 1.65 && z < -2.13) z = Math.max(pos.z, -2.13);
      if (x > 1.5 && z > -1.35 && z < 0.35) x = Math.min(pos.x, 1.5);
      if (Math.abs(x) > 0.8 && z > 2.7) z = 2.7;
      pos.x = x; pos.z = z;
      if (pos.z > 2.78 && Math.abs(pos.x) < 0.8) exitHouse();
    } else {
      const door = locations.find(loc => Math.abs(nextX - loc.x) < 0.65 && nextZ < loc.z + 2.18 && nextZ > loc.z + 1.7 && pos.z >= loc.z + 2.18);
      if (door && !activeGoal) { enterHouse(door.name); }
      else {
        if (walkable(nextX, pos.z)) pos.x = nextX;
        if (walkable(pos.x, nextZ)) pos.z = nextZ;
        const close = locations.find(loc => Math.abs(pos.x - loc.x) < 2.3 && Math.abs(pos.z - (loc.z + 3)) < 1.15)?.name || null;
        if (close !== nearby) {
          nearby = close;
          if (close && !activeGoal) window.dispatchEvent(new CustomEvent('village:house', { detail: close }));
          else if (!close) window.dispatchEvent(new Event('village:leave-entrance'));
        }
      }
    }
    if (inside) {
      camera.position.set(inside.position.x, 1.58, inside.position.z);
      camera.lookAt(camera.position.x + Math.sin(heading), 1.58, camera.position.z - Math.cos(heading));
      renderer.render(room, camera);
    } else {
      avatar.position.set(player.x, 0, player.z);
      avatar.rotation.y = -heading;
      walking += velocity.length() * delta * 3;
      avatar.position.y = velocity.lengthSq() > 0.05 ? Math.abs(Math.sin(walking * 2)) * 0.035 : 0;
      const desired = player.clone().add(new THREE.Vector3(-Math.sin(heading) * 6.1, 4.1, Math.cos(heading) * 6.1));
      const focus = player.clone().add(new THREE.Vector3(0, 1.3, 0));
      // Pull the camera forward when a building blocks the view.
      const ray = new THREE.Ray(focus, desired.clone().sub(focus).normalize());
      let distance = focus.distanceTo(desired);
      for (const box of obstacles) {
        const bounds = new THREE.Box3(new THREE.Vector3(box.x-box.hx,0,box.z-box.hz), new THREE.Vector3(box.x+box.hx,4.7,box.z+box.hz));
        const hit = ray.intersectBox(bounds, new THREE.Vector3());
        if (hit) distance = Math.min(distance, Math.max(0.8, focus.distanceTo(hit) - 0.3));
      }
      desired.copy(focus).addScaledVector(ray.direction, distance);
      camera.position.lerp(desired, 1 - Math.exp(-delta * 9));
      camera.lookAt(focus);
      renderer.render(scene, camera);
    }
    const positionTick = Math.floor(performance.now() / 150);
    if (positionTick !== lastPositionTick) {
      lastPositionTick = positionTick;
      window.dispatchEvent(new CustomEvent('village:position', { detail: { x: player.x, z: player.z } }));
    }
  }
  animate();
  window.dispatchEvent(new Event('village:world-ready'));
  window.villageWorldReady = true;

  function buildHouse(item, THREE, mat, labelFactory) {
    const group = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(4, 2.7, 3.6), mat(item.color));
    body.position.y = 1.5; body.castShadow = true; body.receiveShadow = true; body.userData.interactive = true; group.add(body);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3, 1.9, 4), mat(item.roof));
    roof.rotation.y = Math.PI / 4; roof.position.y = 3.65; roof.castShadow = true; roof.userData.interactive = true; group.add(roof);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.55, 0.12), mat('#352920'));
    door.position.set(0, 0.84, 1.86); door.userData.interactive = true; group.add(door);
    for (const x of [-1.25]) {
      const windowMesh = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.76, 0.12), mat('#a8d1c7'));
      windowMesh.position.set(x, 1.65, 1.86); windowMesh.userData.interactive = true; group.add(windowMesh);
    }
    const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.18, 0.14), mat('#171812'));
    boardFrame.position.set(1.32, 1.65, 1.88); boardFrame.castShadow = true; group.add(boardFrame);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.04), new THREE.MeshBasicMaterial({ map: boardTexture(item.name, 0, 'de') }));
    board.name = 'notice-board'; board.position.set(1.32, 1.65, 1.96);
    board.userData.interactive = true; group.add(board);
    const mailbox = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.4, 0.4), mat('#b84d78'));
    mailbox.position.set(-1.3, 0.95, 2.03); mailbox.castShadow = true; group.add(mailbox);
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.17, 0.7), mat('#f4e9c6'));
    step.position.set(0, 0.15, 2.15); group.add(step);
    return group;
  }

  function boardTexture(title, count, language, summary = '') {
    const surface = document.createElement('canvas'); surface.width = 512; surface.height = 384;
    const ctx = surface.getContext('2d');
    ctx.fillStyle = '#fff8e4'; ctx.fillRect(0,0,512,384);
    ctx.fillStyle = '#b84d78'; ctx.fillRect(0,0,512,56);
    ctx.fillStyle = '#171812'; ctx.font = 'bold 25px Arial'; ctx.fillText(language === 'de' ? 'SCHWARZES BRETT' : 'NOTICE BOARD', 22, 38);
    ctx.font = 'bold 36px Arial';
    const words = String(title || '').split(' '); let line = '', y = 110;
    for (const word of words) {
      const next = line ? line + ' ' + word : word;
      if (ctx.measureText(next).width > 460 && line) { ctx.fillText(line, 22, y); y += 43; line = word; }
      else line = next;
      if (y > 245) break;
    }
    if (y <= 245) ctx.fillText(line, 22, y);
    ctx.font = '22px Arial'; ctx.fillStyle = '#403c32';
    const short = String(summary).slice(0, 100);
    if (short && y < 200) {
      let row = '', rowY = y + 36;
      for (const word of short.split(' ')) {
        const next = row ? row + ' ' + word : word;
        if (ctx.measureText(next).width > 460 && row) { ctx.fillText(row, 22, rowY); row = word; rowY += 27; }
        else row = next;
        if (rowY > 305) break;
      }
      if (rowY <= 305) ctx.fillText(row, 22, rowY);
    }
    ctx.fillStyle = '#575348'; ctx.font = 'bold 23px Arial';
    ctx.fillText(count + (language === 'de' ? ' Änderungen' : ' updates'), 22, 350);
    const texture = new THREE.CanvasTexture(surface); texture.colorSpace = THREE.SRGBColorSpace; return texture;
  }

  function makeLabel(text, THREE, background, foreground) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: createLabelTexture(text, background, foreground), transparent: true, depthTest: false }));
    sprite.renderOrder = 20;
    return sprite;
  }
  function createLabelTexture(text, background, foreground) {
    const textureCanvas = document.createElement('canvas'); textureCanvas.width = 512; textureCanvas.height = 96;
    const ctx = textureCanvas.getContext('2d');
    ctx.fillStyle = background; ctx.fillRect(2, 2, 508, 92);
    ctx.strokeStyle = '#11120d'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, 506, 90);
    ctx.fillStyle = foreground; ctx.font = '900 35px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let label = String(text).toLocaleUpperCase();
    if (label.length > 21) label = label.slice(0, 19) + '…';
    ctx.fillText(label, 256, 49, 472);
    const texture = new THREE.CanvasTexture(textureCanvas); texture.colorSpace = THREE.SRGBColorSpace; return texture;
  }
  function scatterTrees(THREE, mat, scene) {
    const treePositions = [[-20,12],[-20,4],[-8,20],[2,17],[20,11],[21,0],[-20,-9],[-8,-19],[9,-17],[22,-18],[-18,-20]];
    treePositions.forEach(([x,z], index) => {
      const group = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.28,1.5,5),mat('#78563f')); trunk.position.y=0.7; group.add(trunk);
      const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15 + (index%3)*0.12,0),mat(index%2?'#8eb67f':'#a6c76f'));
      crown.position.y=1.85; crown.castShadow=true; group.add(crown);
      group.position.set(x,0,z); scene.add(group);
    });
  }
  function addWalkingAvatar(THREE, mat, scene) {
    const avatar = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32,0.6,4,8),mat('#b84d78'));
    body.position.y=0.85; body.castShadow=true; avatar.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.27,10,8),mat('#f2cdb9'));
    head.position.y=1.42; head.castShadow=true; avatar.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.285,10,8),mat('#392621'));
    hair.scale.set(1,0.58,1); hair.position.y=1.55; hair.castShadow=true; avatar.add(hair);
    const makeup = new THREE.Mesh(new THREE.SphereGeometry(0.052,8,6),mat('#b84d78'));
    makeup.position.set(0.21,1.42,0.18); avatar.add(makeup);
    const shoes = [-0.16,0.16].map(x => { const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.24,0.14,0.34),mat('#171812')); shoe.position.set(x,0.13,0.08); avatar.add(shoe); return shoe; });
    avatar.position.set(0,0,20); scene.add(avatar);
    avatar.userData = { body, hair, shoes, makeup };
    return avatar;
  }
}
