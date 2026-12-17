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
  const markerGroups = [];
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
  club.position.set(8, 0, -4.4);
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
    for (const group of markerGroups) scene.remove(group);
    for (let i = interactives.length - 1; i >= 0; i--) if (interactives[i].userData.kind === 'mission') interactives.splice(i, 1);
    markerGroups.length = 0;
    for (const building of buildings) {
      const loc = building.userData.location;
      const relevant = (data.posts || []).filter(post => post.audience === 'all' || (post.departments || []).includes(loc.name)).slice(0, 3);
      relevant.forEach((post, index) => {
        const color = post.urgency === 'urgent' ? '#b84d78' : post.participation === 'co-create' ? '#e8f36b' : '#fffef5';
        const pin = new THREE.Group();
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.8, 6), mat('#171812'));
        stem.position.y = 3.45; pin.add(stem);
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 0), mat(color));
        gem.position.y = 4; gem.castShadow = true; gem.userData = { kind: 'mission', postId: post.id, department: loc.name };
        pin.add(gem); interactives.push(gem);
        const tag = makeLabel(index === 0 ? '✳' : '↗', THREE, '#11120d', color);
        tag.position.y = 4.9; tag.scale.set(0.72, 0.62, 1); tag.userData = { kind: 'mission', postId: post.id, department: loc.name };
        pin.add(tag); interactives.push(tag);
        pin.position.set(loc.x + 1.4 + (index * 0.55), 0, loc.z - 1.1);
        pin.userData.floatOffset = Math.random() * Math.PI * 2;
        scene.add(pin); markerGroups.push(pin);
      });
      building.userData.label.material.map?.dispose?.();
      building.userData.label.material.map = createLabelTexture(building.userData.location.short, data.selectedDepartment === building.userData.department ? '#11120d' : '#fffef5', data.selectedDepartment === building.userData.department ? '#e8f36b' : '#171812');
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

  function startMove(kind) { held.add(kind); canvas.focus({ preventScroll: true }); }
  function stopMove(kind) { held.delete(kind); }
  document.querySelectorAll('[data-move]').forEach(button => {
    const kind = button.dataset.move;
    button.addEventListener('pointerdown', event => { event.preventDefault(); startMove(kind); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(name => button.addEventListener(name, () => stopMove(kind)));
  });
  window.addEventListener('keydown', event => {
    const keys = { w: 'forward', ArrowUp: 'forward', s: 'back', ArrowDown: 'back', a: 'left', ArrowLeft: 'turnLeft', d: 'right', ArrowRight: 'turnRight' };
    const key = keys[event.key] || keys[event.key.toLowerCase?.()];
    const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
    if (key && !typing) { held.add(key); event.preventDefault(); }
    if (!typing && event.key.toLowerCase() === 'e' && activeGoal === null) interactNearPlayer();
  });
  window.addEventListener('keyup', event => {
    const keys = { w: 'forward', ArrowUp: 'forward', s: 'back', ArrowDown: 'back', a: 'left', ArrowLeft: 'turnLeft', d: 'right', ArrowRight: 'turnRight' };
    const key = keys[event.key] || keys[event.key.toLowerCase?.()]; if (key) held.delete(key);
  });

  canvas.addEventListener('pointerdown', event => {
    dragging = true; moved = false; dragStart = { x: event.clientX, y: event.clientY };
    canvas.setPointerCapture?.(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (!dragging || !dragStart) return;
    const dx = event.clientX - dragStart.x;
    const dy = event.clientY - dragStart.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
    heading -= dx * 0.004;
    dragStart = { x: event.clientX, y: event.clientY };
  });
  canvas.addEventListener('pointerup', event => {
    dragging = false;
    if (!moved) pick(event);
    dragStart = null;
  });
  canvas.addEventListener('pointercancel', () => { dragging = false; dragStart = null; });
  document.querySelector('#map-clubhouse').addEventListener('click', () => moveTo({ x: 8, z: -1.5 }, { kind: 'clubhouse' }));
  window.addEventListener('village:navigate-house', event => {
    const loc = locations.find(item => item.name === event.detail);
    if (loc) moveTo({ x: loc.x, z: loc.z + 3.2 }, { kind: 'house', department: loc.name });
  });

  function pick(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const target = raycaster.intersectObjects(interactives, false).find(hit => hit.object.userData.kind);
    if (!target) return;
    const { kind, department, postId } = target.object.userData;
    const worldPosition = target.object.getWorldPosition(new THREE.Vector3());
    if (kind === 'mission') {
      const building = buildings.find(item => item.userData.department === department) || buildings.find(item => item.userData.location.name === worldData.selectedDepartment);
      const loc = building?.userData.location;
      moveTo(loc ? { x: loc.x, z: loc.z + 3 } : { x: worldPosition.x, z: worldPosition.z + 2 }, { kind, postId, department: loc?.name });
    } else if (kind === 'house') {
      const loc = locations.find(item => item.name === department);
      moveTo({ x: loc.x, z: loc.z + 3.2 }, { kind, department });
    } else if (kind === 'clubhouse') {
      moveTo({ x: 8, z: -1.4 }, { kind });
    } else if (kind === 'bridge') {
      moveTo({ x: 0, z: -10 }, { kind });
    }
  }

  function moveTo(point, interaction) {
    const destination = new THREE.Vector3(point.x, 0, point.z);
    const crossesRiver = player.z > 0 && destination.z < 0 || player.z < -7 && destination.z > -7;
    const points = crossesRiver
      ? [new THREE.Vector3(0, 0, 1.1), new THREE.Vector3(0, 0, -8.1), destination]
      : [destination];
    activeGoal = { points, index: 0, interaction };
  }
  function interactNearPlayer() {
    const closeHouse = buildings.find(item => {
      const p = item.position; return Math.hypot(p.x - player.x, p.z - player.z) < 4.2;
    });
    if (closeHouse) { const dept = closeHouse.userData.department; window.dispatchEvent(new CustomEvent('village:house', { detail: dept })); return; }
    if (Math.hypot(8 - player.x, -4.4 - player.z) < 5) { window.dispatchEvent(new Event('village:clubhouse')); return; }
    if (Math.abs(player.z + 3.2) < 5 && Math.abs(player.x) < 3.4) window.dispatchEvent(new Event('village:bridge'));
  }

  function completeInteraction(interaction) {
    activeGoal = null;
    if (!interaction) return;
    if (interaction.kind === 'house') {
      placeLabel.textContent = interaction.department.toLocaleUpperCase();
      window.dispatchEvent(new CustomEvent('village:house', { detail: interaction.department }));
    } else if (interaction.kind === 'mission') {
      if (interaction.department) window.dispatchEvent(new CustomEvent('village:house', { detail: interaction.department }));
      window.dispatchEvent(new CustomEvent('village:mission', { detail: interaction.postId }));
    } else if (interaction.kind === 'clubhouse') {
      placeLabel.textContent = 'VEREINSHAUS';
      window.dispatchEvent(new Event('village:clubhouse'));
    } else if (interaction.kind === 'bridge') {
      placeLabel.textContent = 'DIE NEUE ARBEITSWELT';
      window.dispatchEvent(new Event('village:bridge'));
    }
  }

  function animate() {
    requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.05);
    const forward = new THREE.Vector3(Math.sin(heading), 0, -Math.cos(heading));
    const side = new THREE.Vector3(Math.cos(heading), 0, Math.sin(heading));
    if (held.has('turnLeft')) heading += delta * 1.8;
    if (held.has('turnRight')) heading -= delta * 1.8;
    let move = new THREE.Vector3();
    if (held.has('forward')) move.add(forward);
    if (held.has('back')) move.sub(forward);
    if (held.has('left')) move.sub(side);
    if (held.has('right')) move.add(side);
    if (activeGoal) {
      const difference = activeGoal.points[activeGoal.index].clone().sub(player); difference.y = 0;
      if (difference.length() < 0.45) {
        activeGoal.index += 1;
        if (activeGoal.index >= activeGoal.points.length) completeInteraction(activeGoal.interaction);
      }
      else { difference.normalize(); move.add(difference.multiplyScalar(1.6)); heading = Math.atan2(move.x, -move.z); }
    }
    if (move.lengthSq()) {
      move.normalize().multiplyScalar(delta * 6.4);
      const next = player.clone().add(move);
      next.x = THREE.MathUtils.clamp(next.x, -27, 27); next.z = THREE.MathUtils.clamp(next.z, -28, 27);
      const enteringWater = (player.z > 0 && next.z <= 0 || player.z < -7 && next.z >= -7);
      if (enteringWater && Math.abs(next.x) > 3.05) next.z = player.z;
      player.copy(next);
    }
    markerGroups.forEach(group => { group.position.y = Math.sin(clock.elapsedTime * 2.4 + group.userData.floatOffset) * 0.16; group.rotation.y += delta * 0.55; });
    avatar.position.set(player.x, 0, player.z);
    avatar.rotation.y = heading;
    const positionTick = Math.floor(performance.now() / 150);
    if (positionTick !== lastPositionTick) {
      lastPositionTick = positionTick;
      window.dispatchEvent(new CustomEvent('village:position', { detail: { x: player.x, z: player.z } }));
    }
    const offset = new THREE.Vector3(-Math.sin(heading) * 8.2, 5.2, Math.cos(heading) * 8.2);
    const desired = player.clone().add(offset);
    camera.position.lerp(desired, 1 - Math.pow(0.001, delta));
    const look = player.clone().add(new THREE.Vector3(Math.sin(heading) * 1.1, 1.4, -Math.cos(heading) * 1.1));
    camera.lookAt(look);
    renderer.render(scene, camera);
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
    for (const x of [-1.25, 1.25]) {
      const windowMesh = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.76, 0.12), mat('#a8d1c7'));
      windowMesh.position.set(x, 1.65, 1.86); windowMesh.userData.interactive = true; group.add(windowMesh);
    }
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.17, 0.7), mat('#f4e9c6'));
    step.position.set(0, 0.15, 2.15); group.add(step);
    return group;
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
