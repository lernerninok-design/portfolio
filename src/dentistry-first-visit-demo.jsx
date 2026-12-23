import React, { useEffect, useRef } from 'react';
import { useCaseAnimationReady } from './use-case-animation-ready.js';
import './dentistry-first-visit-demo.css';

const dentistry = `${import.meta.env.BASE_URL}projects/dentistry/`;
const images = `${dentistry}first-visit-demo/`;
const originalDuration = 20;
const duration = 17;
const ease = 'ease';
const confirmationMotionStart = 16.51;
const confirmationMotionDuration = 3;
const confirmationTime = progress => confirmationMotionStart + progress * confirmationMotionDuration;

// Tighten the lead-in while preserving the final three-second calendar animation.
function playbackTime(seconds) {
  const reduction = originalDuration - duration;
  return seconds < confirmationMotionStart
    ? seconds * (confirmationMotionStart - reduction) / confirmationMotionStart
    : seconds - reduction;
}

const scenes = [
  ['intro', 1.65, 5.9],
  ['home', 5.9, 8.6],
  ['appointments', 8.6, 11.25],
  ['checkout', 11.25, 16.15],
  ['confirmation', 16.15, confirmationTime(.92)],
];

const actions = [
  { at: 5.55, x: 253, y: 67, via: [225, 94] },
  { at: 8.25, x: 58, y: 181, via: [149, 106] },
  { at: 10.8, x: 146, y: 246, via: [118, 206] },
  { at: 12.95, x: 245, y: 342, via: [216, 283] },
  { at: 14.15, x: 32, y: 438, via: [157, 367] },
  { at: 15.78, x: 146, y: 551, via: [76, 516] },
  { at: confirmationTime(.45), x: 246, y: 497, via: [205, 515] },
  { at: confirmationTime(.73), x: 146, y: 552, via: [206, 547] },
];

function position(x, y) {
  return `translate(${x / 293 * 100}%, ${y / 604 * 100}%)`;
}

function animateSequence(stage) {
  const animations = [];
  function animate(name, frames, easing = ease) {
    const keyframes = frames.map(([seconds, styles]) => ({
      offset: playbackTime(seconds) / duration,
      easing,
      ...styles,
    }));
    animations.push(stage.querySelector(`[data-motion="${name}"]`).animate(keyframes, {
      duration: duration * 1000,
      iterations: Infinity,
      fill: 'both',
    }));
  }

  for (const [name, start, end] of scenes) {
    const exit = name === 'confirmation' ? end : end + .35;
    animate(name, [
      [0, { opacity: 0 }], [start, { opacity: 0 }],
      [start + .36, { opacity: 1 }], [exit, { opacity: 1 }],
      [end + .36, { opacity: 0 }], [originalDuration, { opacity: 0 }],
    ]);
    if (name !== 'intro') {
      animate(`${name}-image`, [
        [0, { transform: 'none' }], [start, { transform: 'translateX(3%)' }],
        [start + .36, { transform: 'none' }], [originalDuration, { transform: 'none' }],
      ]);
    }
  }

  function reveal(name, start, end, hiddenTransform = 'none', bounce = false) {
    animate(name, [
      [0, { opacity: 0, transform: hiddenTransform }],
      [start, { opacity: 0, transform: hiddenTransform }],
      [start + .3, { opacity: 1, transform: bounce ? 'scale(1.018)' : 'none' }],
      [start + .5, { opacity: 1, transform: 'none' }],
      [end, { opacity: 1, transform: 'none' }],
      [end + .22, { opacity: 0, transform: 'none' }],
      [originalDuration, { opacity: 0, transform: hiddenTransform }],
    ]);
  }

  animate('appointment-card', [
    [0, { opacity: 1, transform: 'scale(1)' }],
    [2.55, { opacity: 1, transform: 'scale(1)' }],
    [2.97, { opacity: 1, transform: 'scale(1.53)' }],
    [3.17, { opacity: 1, transform: 'scale(1.43)' }],
    [3.36, { opacity: 1, transform: 'scale(1.47)' }],
    [originalDuration, { opacity: 1, transform: 'scale(1.47)' }],
  ]);
  reveal('reminder-card', 3.48, 6.08, 'translateY(3%) scale(.96)', true);
  animate('repeat-button', [
    [0, { opacity: 0 }], [10.77, { opacity: 0 }],
    [10.95, { opacity: 1 }], [11.08, { opacity: 1 }],
    [11.25, { opacity: 0 }], [originalDuration, { opacity: 0 }],
  ]);
  reveal('insurance', 12.95, 16.5);
  reveal('payment', 14.15, 16.5);
  // Match the three-second calendar and switch motion in the fifth illustration.
  const calendarHidden = { opacity: 0, transform: 'scale(.2) rotate(0deg)' };
  animate('calendar', [
    [0, calendarHidden],
    [confirmationTime(0), calendarHidden],
    [confirmationTime(.23), { opacity: 1, transform: 'scale(1.02) rotate(-5deg)' }],
    [confirmationTime(.40), { transform: 'scale(1) rotate(5deg)' }],
    [confirmationTime(.59), { transform: 'rotate(-4deg)' }],
    [confirmationTime(.77), { transform: 'rotate(3deg)' }],
    [confirmationTime(.92), { opacity: 1, transform: 'rotate(0deg)' }],
    [confirmationTime(1), { opacity: 0, transform: 'rotate(0deg)' }],
    [originalDuration, calendarHidden],
  ], 'ease-in-out');
  animate('reminder', [
    [0, { opacity: 0 }],
    [confirmationTime(.44), { opacity: 0, easing: 'linear' }],
    [confirmationTime(.46), { opacity: 1 }],
    [confirmationTime(.95), { opacity: 1, easing: 'linear' }],
    [confirmationTime(1), { opacity: 0 }],
    [originalDuration, { opacity: 0 }],
  ]);

  for (const [name, at] of [['quick', 8.25], ['book', 15.78], ['done', confirmationTime(.73)]]) {
    animate(name, [
      [0, { opacity: 0, transform: 'scale(1)' }],
      [at - .12, { opacity: 0, transform: 'scale(1)' }],
      [at - .035, { opacity: 1, transform: 'scale(1)' }],
      [at + .055, { opacity: 1, transform: 'scale(.975)' }],
      [at + .17, { opacity: 1, transform: 'scale(1)' }],
      [at + .27, { opacity: 0, transform: 'scale(1)' }],
      [originalDuration, { opacity: 0, transform: 'scale(1)' }],
    ]);
  }

  let previous = [206, 119];
  let releasedAt = 4.55;
  const initial = position(...previous);
  const course = [
    [0, { opacity: 0, transform: initial }],
    [4.28, { opacity: 0, transform: initial }],
    [4.55, { opacity: 1, transform: initial }],
  ];
  const pulses = [[0, { opacity: 0, transform: 'scale(.4)' }]];

  for (const { at, x, y, via } of actions) {
    const target = position(x, y);
    const start = Math.max(releasedAt, at - 1.4);
    const arrival = at - .06;

    // Sample a single curve per move so the cursor does not brake at its midpoint.
    const samples = 24;
    for (let sample = 0; sample <= samples; sample += 1) {
      const fraction = sample / samples;
      const progress = fraction ** 3 * (10 + fraction * (-15 + 6 * fraction));
      const remaining = 1 - progress;
      const cursorX = remaining ** 2 * previous[0] + 2 * remaining * progress * via[0] + progress ** 2 * x;
      const cursorY = remaining ** 2 * previous[1] + 2 * remaining * progress * via[1] + progress ** 2 * y;
      course.push([start + (arrival - start) * fraction, {
        opacity: 1, transform: position(cursorX, cursorY), easing: 'linear',
      }]);
    }

    previous = [x, y];
    releasedAt = at + .23;
    course.push([releasedAt, { opacity: 1, transform: target }]);
    pulses.push(
      [at - .04, { opacity: 0, transform: 'scale(.4)' }],
      [at + .06, { opacity: .5, transform: 'scale(.6)' }],
      [at + .33, { opacity: 0, transform: 'scale(1.2)' }],
    );
  }

  const last = position(...previous);
  course.push([confirmationTime(.88), { opacity: 0, transform: last }], [originalDuration, { opacity: 0, transform: last }]);
  pulses.push([originalDuration, { opacity: 0, transform: 'scale(1.28)' }]);
  animate('pointer', course);
  animate('pulse', pulses);

  const startTime = document.timeline.currentTime;
  for (const animation of animations) animation.startTime = startTime;
  return () => animations.forEach(animation => animation.cancel());
}

function ScreenArt({ file, motion, x, y, width, height, directory = images }) {
  return <img className="first-visit__art" src={`${directory}${file}.png`} alt="" data-motion={motion}
    style={{ '--x': x, '--y': y, '--w': width, '--h': height }} />;
}

function Press({ motion, screen, x, y, width, height, radius }) {
  const source = `${images}${screen}.png`;
  return <span className="first-visit__press" data-motion={motion} style={{
    '--source': `url("${source}")`,
    '--x': x, '--y': y, '--w': width, '--h': height, '--radius': radius,
  }} />;
}

export function DentistryFirstVisitDemo({ alt, dark }) {
  const [illustrationRef, ready] = useCaseAnimationReady();
  const stageRef = useRef(null);

  useEffect(() => {
    if (!ready || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    return animateSequence(stageRef.current);
  }, [ready]);

  return <div className="first-visit" ref={illustrationRef}>
    <img className="case-image" src={`${images}${dark ? 'cover-dark' : 'cover'}.png`} alt={alt} width={dark ? 1292 : 1938} height={dark ? 698 : 1047} />
    <div className="first-visit__phone" ref={stageRef} aria-hidden="true">
      <div className="first-visit__viewport">
        {scenes.map(([name]) => <div key={name} className="first-visit__screen" data-motion={name}>
          <img className="first-visit__screen-image" src={`${images}${name}.png`} alt="" data-motion={`${name}-image`} />
          {name === 'intro' && <>
            <ScreenArt file="appointment-card" motion="appointment-card" x={60} y={272} width={176} height={76} />
            <ScreenArt file="reminder-card" motion="reminder-card" x={87} y={91} width={190} height={67.5} />
          </>}
          {name === 'appointments' && <ScreenArt file="repeat-button" motion="repeat-button" x={34} y={228} width={224} height={35} />}
          {name === 'confirmation' && <span className="first-visit__calendar-cover" />}
        </div>)}
      </div>

      <Press motion="quick" screen="home" x={22} y={143} width={70} height={78} radius={11} />
      <ScreenArt file="switch-on" motion="insurance" x={223} y={331} width={35} height={22} />
      <ScreenArt file="payment-selected" motion="payment" x={23} y={430} width={17} height={17} />
      <Press motion="book" screen="checkout" x={23} y={532} width={246} height={36} radius={12} />
      <ScreenArt directory={`${dentistry}visit-demo/`} file="calendar" motion="calendar" x={31} y={118} width={231} height={231} />
      <ScreenArt directory={`${dentistry}visit-demo/`} file="switch-on" motion="reminder" x={223} y={486} width={36} height={22} />
      <Press motion="done" screen="confirmation" x={23} y={535} width={246} height={36} radius={12} />

      <span className="first-visit__pointer" data-motion="pointer">
        <span className="first-visit__pulse" data-motion="pulse" />
        <img src={`${dentistry}visit-demo/cursor.png`} alt="" />
      </span>
    </div>
  </div>;
}
