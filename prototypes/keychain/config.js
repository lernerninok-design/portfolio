// Coordinates are in the 800 × 880 reference grid. Angles are in radians.
// Array order is the canvas draw order, from back to front.
export const keychainConfig = {
  width: 800,
  height: 880,
  gravity: 720,
  step: 1 / 120,
  pointerRadius: 106,
  pointerForce: 850,
  touchImpulse: 0.25,
  pressHint: { interval: 2, duration: 0.85, radius: 9.375, rippleGap: 3, rippleTravel: 7 },
  collision: { stiffness: 95, damping: 7, friction: 0.24, overlapSlack: 2 },
  layers: [
    {
      id: 'lace', image: 'lace.png', origin: [2, 0], pivot: [427, 214],
      mass: 0.82, center: [603, 480], limit: 0.065, stiffness: 11, damping: 2.5,
      idle: [0.011, 1.8, 0.9], colliders: [[569, 375, 22], [607, 437, 23], [622, 478, 23], [650, 604, 33], [634, 744, 25]],
    },
    {
      id: 'flower', image: 'flower.png', origin: [2, 0], pivot: [206, 599], parent: 'language',
      mass: 0.52, center: [152, 681], limit: 0.23, stiffness: 16, damping: 3.6,
      idle: [0.033, 3.4, 3.1], colliders: [[146, 674, 59]],
    },
    {
      id: 'language', image: 'eng_ru.png', origin: [2, 0], pivot: [359, 323],
      mass: 1.2, center: [244, 480], limit: 0.115, stiffness: 13, damping: 2.9,
      idle: [0.014, 2.2, 1.3], colliders: [[168, 546, 45], [236, 482, 42], [306, 412, 48]],
      button: { center: [244, 481], width: 288, height: 109, angle: -46, hint: [174, 550] },
    },
    {
      id: 'theme', image: 'pink_moon.png', alternate: 'pink_sun.png', origin: [10.21, 25.82], scale: 0.982,
      pivot: [403, 305], mass: 1.1, center: [491, 439], limit: 0.19, stiffness: 18, damping: 3.6,
      idle: [0.016, 2.4, 2.6], colliders: [[474, 404, 40], [510, 461, 53], [548, 465, 35]],
      hover: { radius: 59, forceMultiplier: 3.4, buttonRetention: 0.72 },
      button: { center: [492, 439], width: 160, height: 162, angle: -22, hint: [532, 382], hintOffsetCssX: -8 },
    },
    {
      id: 'human', image: 'human.png', origin: [0, 0], pivot: [388, 322],
      mass: 1.65, center: [398, 641], limit: 0.125, stiffness: 11, damping: 2.45,
      idle: [0.014, 1.95, 4.8], colliders: [[259, 702, 44], [276, 577, 48], [288, 633, 58], [390, 504, 42], [407, 680, 75], [533, 603, 69], [411, 781, 54]],
    },
    { id: 'ring', image: 'ring.png', origin: [2, 0], pivot: [416, 30] },
  ],
};
