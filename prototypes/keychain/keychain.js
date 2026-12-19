import { keychainConfig as config } from './config.js';

export const keychainFallbacks = {
  light: new URL('./images/fallback-moon.png', import.meta.url).href,
  dark: new URL('./images/reference.png', import.meta.url).href,
};

export function mountKeychain(stage, { dark = false, paused = false } = {}) {
  const { width, height, collision } = config;
  const layers = config.layers.map(layer => ({ ...layer }));
  const canvas = stage.querySelector('canvas');
  const fallback = stage.querySelector('img');
  const listeners = new AbortController();
  const { signal } = listeners;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const bodies = layers.filter(layer => layer.mass);
  const byId = new Map(layers.map(layer => [layer.id, layer]));
  const buttons = layers.filter(layer => layer.button);
  const context = canvas.getContext('2d');
  const images = new Map();
  const contacts = [];
  let ready = false;
  let visible = false;
  let frame = 0;
  let previousTime = 0;
  let accumulator = 0;
  let time = 0;
  let pointer = null;
  let canvasUnitsPerCssPixel = 1;

  for (const body of bodies) {
    body.parentBody = byId.get(body.parent);
    const dx = body.center[0] - body.pivot[0];
    const dy = body.center[1] - body.pivot[1];
    body.inertia = body.mass * (dx * dx + dy * dy) * (body.id === 'language' ? 1.55 : 1.18);
    body.restTorque = config.gravity * body.mass * dx;
    body.angle = 0;
    body.speed = 0;
    body.acceleration = 0;
    body.points = body.colliders.map(([x, y, radius]) => ({ rest: [x, y], radius }));
    body.hoverPoints = body.hover
      ? [{ rest: body.center, radius: body.hover.radius }]
      : body.points;
  }

  // Cels overlap in the reference. Contacts only resist added compression.
  for (const [index, a] of bodies.entries()) {
    for (const b of bodies.slice(index + 1)) {
      if (a.parentBody === b || b.parentBody === a) continue;
      for (const pa of a.points) {
        for (const pb of b.points) {
          const restDistance = Math.hypot(pa.rest[0] - pb.rest[0], pa.rest[1] - pb.rest[1]);
          const distance = Math.min(restDistance, pa.radius + pb.radius) - collision.overlapSlack;
          contacts.push({ a, b, pa, pb, distance });
        }
      }
    }
  }

  function rotate([x, y], [px, py], angle) {
    const sin = Math.sin(angle);
    const cos = Math.cos(angle);
    return [px + (x - px) * cos - (y - py) * sin, py + (x - px) * sin + (y - py) * cos];
  }

  function world(body, point) {
    const local = rotate(point, body.pivot, body.angle);
    return body.parentBody ? rotate(local, body.parentBody.pivot, body.parentBody.angle) : local;
  }

  function torque(body, [x, y], fx, fy) {
    return (x - body.joint[0]) * fy - (y - body.joint[1]) * fx;
  }

  function applyForce(body, point, fx, fy) {
    for (let joint = body; joint; joint = joint.parentBody) {
      joint.acceleration += torque(joint, point, fx, fy) / joint.inertia;
    }
  }

  function pointVelocity(body, [x, y]) {
    let vx = 0;
    let vy = 0;
    for (let joint = body; joint; joint = joint.parentBody) {
      vx -= (y - joint.joint[1]) * joint.speed;
      vy += (x - joint.joint[0]) * joint.speed;
    }
    return [vx, vy];
  }

  function pose() {
    for (const body of bodies) {
      body.joint = world(body, body.pivot);
      for (const point of body.points) point.position = world(body, point.rest);
    }
  }

  function simulate(dt) {
    time += dt;
    pose();
    for (const body of bodies) {
      const [amplitude, frequency, phase] = body.idle;
      const idle = amplitude * Math.sin(time * frequency + phase) * Math.min(time, 1);
      // The preload counters gravity at the artwork's rest angle.
      const gravity = torque(body, world(body, body.center), 0, config.gravity * body.mass);
      const preload = body.restTorque;
      body.acceleration = (gravity - preload) / body.inertia
        + body.stiffness * (idle - body.angle) - body.damping * body.speed;
      if (body.parentBody) body.acceleration -= body.parentBody.speed * 1.6;
    }

    if (pointer) {
      for (const body of bodies) {
        const buttonScale = pointer.control === body.id ? body.hover?.buttonRetention : undefined;
        const strength = (pointer.control ? buttonScale ?? 0.07 : 1) * (body.hover?.forceMultiplier ?? 1);
        for (const { rest, radius } of body.hoverPoints) {
          const point = world(body, rest);
          const dx = point[0] - pointer.x;
          const dy = point[1] - pointer.y;
          const distance = Math.hypot(dx, dy);
          const reach = config.pointerRadius + radius * 0.35;
          if (distance < 0.1 || distance > reach) continue;
          const force = config.pointerForce * strength * (1 - distance / reach) ** 2 / body.hoverPoints.length;
          applyForce(body, point, dx * force / distance, dy * force / distance);
        }
      }
    }

    for (const { a, b, pa, pb, distance } of contacts) {
      const dx = pb.position[0] - pa.position[0];
      const dy = pb.position[1] - pa.position[1];
      const separation = Math.hypot(dx, dy);
      if (separation >= distance || separation < 0.1) continue;
      const nx = dx / separation;
      const ny = dy / separation;
      const [ax, ay] = pointVelocity(a, pa.position);
      const [bx, by] = pointVelocity(b, pb.position);
      const closingSpeed = (bx - ax) * nx + (by - ay) * ny;
      const normal = Math.max(0, (distance - separation) * collision.stiffness - closingSpeed * collision.damping);
      const tangentSpeed = (by - ay) * nx - (bx - ax) * ny;
      const friction = Math.min(normal, Math.max(-normal, tangentSpeed * collision.damping))
        * collision.friction;
      const fx = nx * normal + ny * friction;
      const fy = ny * normal - nx * friction;
      applyForce(a, pa.position, -fx, -fy);
      applyForce(b, pb.position, fx, fy);
    }

    for (const body of bodies) {
      body.speed += body.acceleration * dt;
      body.angle += body.speed * dt;
      if (Math.abs(body.angle) > body.limit) {
        body.angle = Math.sign(body.angle) * body.limit;
        body.speed *= -0.18;
      }
    }
  }

  function drawPressHints() {
    const { interval, duration, radius, rippleGap, rippleTravel } = config.pressHint;
    const phase = (time % interval) / duration;
    if (time < interval || phase >= 1) return;
    const opacity = Math.sin(phase * Math.PI) ** 2;
    const ripplePhase = Math.max(0, (phase - 0.1) / 0.9);
    const rippleOpacity = Math.sin(ripplePhase * Math.PI) * (1 - ripplePhase);
    const dotStroke = 1.25;
    const rippleStroke = canvasUnitsPerCssPixel;
    const expansion = rippleTravel * (1 - (1 - ripplePhase) ** 2);
    const rippleRadius = radius + (dotStroke + rippleStroke) / 2
      + (rippleGap + expansion) * canvasUnitsPerCssPixel;
    context.save();
    context.fillStyle = 'rgba(255, 255, 255, 0.58)';
    context.strokeStyle = '#fff';
    for (const layer of buttons) {
      const { hint, hintOffsetCssX = 0 } = layer.button;
      const [hintX, y] = world(layer, hint);
      const x = hintX + hintOffsetCssX * canvasUnitsPerCssPixel;
      context.globalAlpha = opacity;
      context.lineWidth = dotStroke;
      context.beginPath();
      context.arc(x, y, radius, 0, 2 * Math.PI);
      context.fill();
      context.stroke();

      context.globalAlpha = rippleOpacity;
      context.lineWidth = rippleStroke;
      context.beginPath();
      context.arc(x, y, rippleRadius, 0, 2 * Math.PI);
      context.stroke();
    }
    context.restore();
  }

  function render() {
    if (ready) {
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      context.clearRect(0, 0, width, height);
      for (const layer of layers) {
        const image = images.get(dark && layer.alternate ? layer.alternate : layer.image);
        const scale = layer.scale ?? 1;
        context.save();
        if (layer.mass) {
          const [x, y] = world(layer, layer.pivot);
          context.translate(x, y);
          context.rotate(layer.angle + (layer.parentBody?.angle ?? 0));
          context.translate(-layer.pivot[0], -layer.pivot[1]);
        }
        context.drawImage(image, ...layer.origin, image.width * scale, image.height * scale);
        context.restore();
      }
      drawPressHints();
    }

    for (const layer of buttons) {
      const { button, element } = layer;
      const [x, y] = world(layer, button.center);
      element.style.left = `${100 * x / width}%`;
      element.style.top = `${100 * y / height}%`;
      element.style.setProperty('--angle', `${button.angle + layer.angle * 180 / Math.PI}deg`);
    }
  }

  function resize() {
    const { clientWidth, clientHeight } = stage;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvasUnitsPerCssPixel = width / Math.max(1, clientWidth);
    canvas.width = Math.max(1, Math.round(clientWidth * dpr));
    canvas.height = Math.max(1, Math.round(clientHeight * dpr));
    render();
  }

  function canAnimate() {
    return ready && visible && !paused && !reduced.matches && !document.hidden;
  }

  function tick(now) {
    frame = 0;
    if (!canAnimate()) return;
    if (previousTime) accumulator += Math.min((now - previousTime) / 1000, 0.05);
    previousTime = now;
    while (accumulator >= config.step) {
      simulate(config.step);
      accumulator -= config.step;
    }
    render();
    frame = requestAnimationFrame(tick);
  }

  function syncMotion() {
    if (!canAnimate()) {
      cancelAnimationFrame(frame);
      frame = previousTime = accumulator = 0;
      pointer = null;
      if (paused || reduced.matches) {
        time = 0;
        for (const body of bodies) body.angle = body.speed = 0;
        render();
      }
    } else if (!frame) {
      frame = requestAnimationFrame(tick);
    }
  }

  function setTheme(nextDark) {
    dark = nextDark;
    fallback.src = dark ? keychainFallbacks.dark : keychainFallbacks.light;
    render();
  }

  for (const layer of buttons) {
    const { id, button } = layer;
    const element = stage.querySelector(`[data-keychain-control="${id}"]`);
    layer.element = element;
    element.style.width = `${100 * button.width / width}%`;
    element.style.height = `${100 * button.height / height}%`;
  }

  function stagePoint(event) {
    const rect = stage.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * width / rect.width,
      y: (event.clientY - rect.top) * height / rect.height,
      control: event.target.closest('[data-keychain-control]')?.dataset.keychainControl,
    };
  }

  stage.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' && canAnimate()) pointer = stagePoint(event);
  }, { signal });
  stage.addEventListener('pointerleave', () => { pointer = null; }, { signal });
  stage.addEventListener('pointercancel', () => { pointer = null; }, { signal });
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' || !event.isPrimary || !canAnimate()) return;
    const { x, y, control } = stagePoint(event);
    pose();
    for (const body of bodies) {
      const [cx, cy] = world(body, body.center);
      const distance = Math.min(...body.points.map(({ position, radius }) =>
        Math.max(0, Math.hypot(position[0] - x, position[1] - y) - radius)));
      const falloff = Math.max(0, 1 - distance / config.pointerRadius);
      body.speed += Math.sign(x - cx) * config.touchImpulse * falloff * (control ? 0.2 : 1);
    }
  }, { passive: true, signal });

  reduced.addEventListener('change', syncMotion, { signal });
  document.addEventListener('visibilitychange', syncMotion, { signal });
  window.addEventListener('resize', resize, { signal });
  const resizeObserver = new ResizeObserver(resize);
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  });
  resizeObserver.observe(stage);
  intersectionObserver.observe(stage);

  setTheme(dark);
  if (context) {
    Promise.all(layers.flatMap(layer => [layer.image, layer.alternate]).filter(Boolean).map(async filename => {
      const image = new Image();
      image.src = new URL(`./images/${filename}`, import.meta.url).href;
      await image.decode();
      images.set(filename, image);
    })).then(() => {
      if (signal.aborted) return;
      ready = true;
      resize();
      canvas.hidden = false;
      fallback.hidden = true;
      syncMotion();
    }).catch(() => {
      // The static image and both controls remain available on asset failure.
    });
  }

  return {
    setTheme,
    setPaused(nextPaused) {
      paused = nextPaused;
      syncMotion();
    },
    destroy() {
      listeners.abort();
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    },
  };
}
