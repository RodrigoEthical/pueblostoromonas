(function() {
  // Todas las hojas
  const leftLeaves = [
    document.getElementById('leaf-l1'),
    document.getElementById('leaf-l2'),
    document.getElementById('leaf-l3'),
    document.getElementById('leaf-l4'),
    document.getElementById('leaf-l5'),
    document.getElementById('leaf-l6'),
    document.getElementById('leaf-bl')
  ];

  const rightLeaves = [
    document.getElementById('leaf-r1'),
    document.getElementById('leaf-r2'),
    document.getElementById('leaf-r3'),
    document.getElementById('leaf-r4'),
    document.getElementById('leaf-r5'),
    document.getElementById('leaf-r6'),
    document.getElementById('leaf-br')
  ];

  const bgLayer = document.getElementById('bg-layer');

  let scrollY = 0;

  // Estado animado para cada hoja
  const leafState = {};
  [...leftLeaves, ...rightLeaves].forEach((leaf) => {
    if (leaf) {
      leafState[leaf.id] = { x: 0, rot: 0, op: 1 };
    }
  });

  function lerp(a, b, t) { 
    return a + (b - a) * t; 
  }

  function clamp(v, min, max) { 
    return Math.max(min, Math.min(max, v)); 
  }

  function animate() {
    const maxEffectScroll = 1200; // px donde termina el efecto de apertura
    const progress = clamp(scrollY / maxEffectScroll, 0, 1);

    // ===== HOJAS IZQUIERDA: se mueven a la izquierda =====
    leftLeaves.forEach((leaf, i) => {
      if (!leaf) return;
      const state = leafState[leaf.id];
      const moveFactor = 0.8 + (i * 0.15);
      const rotFactor = 0.06 + (i * 0.02);

      const targetX = -scrollY * moveFactor;
      const targetRot = -scrollY * rotFactor;
      const targetOp = 1 - progress;

      state.x = lerp(state.x, targetX, 0.08);
      state.rot = lerp(state.rot, targetRot, 0.08);
      state.op = lerp(state.op, targetOp, 0.06);

      leaf.style.transform = `translateX(${state.x}px) rotate(${state.rot}deg)`;
      leaf.style.opacity = clamp(state.op, 0, 1);
    });

    // ===== HOJAS DERECHA: se mueven a la derecha =====
    rightLeaves.forEach((leaf, i) => {
      if (!leaf) return;
      const state = leafState[leaf.id];
      const moveFactor = 0.8 + (i * 0.15);
      const rotFactor = 0.06 + (i * 0.02);

      const targetX = scrollY * moveFactor;
      const targetRot = scrollY * rotFactor;
      const targetOp = 1 - progress;

      state.x = lerp(state.x, targetX, 0.08);
      state.rot = lerp(state.rot, targetRot, 0.08);
      state.op = lerp(state.op, targetOp, 0.06);

      leaf.style.transform = `translateX(${state.x}px) rotate(${state.rot}deg)`;
      leaf.style.opacity = clamp(state.op, 0, 1);
    });

    // ===== FONDO QUE CAMBIA DE COLOR =====
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const bgProgress = Math.min(scrollY / docHeight, 1);
    bgLayer.style.opacity = bgProgress;

    requestAnimationFrame(animate);
  }

  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  }, { passive: true });

  const openMembersModalButton = document.getElementById('openMembersModal');
  const membersOverlay = document.getElementById('membersOverlay');
  const closeMembersModalButton = document.getElementById('closeMembersModal');

  function openMembersModal() {
    if (membersOverlay) {
      membersOverlay.hidden = false;
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMembersModal() {
    if (membersOverlay) {
      membersOverlay.hidden = true;
      document.body.style.overflow = '';
    }
  }

  if (openMembersModalButton) {
    openMembersModalButton.addEventListener('click', openMembersModal);
  }

  if (closeMembersModalButton) {
    closeMembersModalButton.addEventListener('click', closeMembersModal);
  }

  if (membersOverlay) {
    membersOverlay.addEventListener('click', (event) => {
      if (event.target === membersOverlay) {
        closeMembersModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && membersOverlay && !membersOverlay.hidden) {
      closeMembersModal();
    }
  });

  requestAnimationFrame(animate);
})();
