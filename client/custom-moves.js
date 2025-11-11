// Movimientos personalizados
window.customMovesData = {
  escalofrio: {
    num: 1100,
    accuracy: 85,
    basePower: 0,
    category: "Status",
    name: "Escalofrio",
    pp: 15,
    priority: 0,
    flags: { protect: 1, reflectable: 1, mirror: 1, metronome: 1 },
    status: 'frz',
    secondary: null,
    target: "normal",
    type: "Ice",
    zMove: { boost: { atk: 1 } },
    contestType: "Beautiful",
  },
  deslizamiento: {
    num: 1101,
    accuracy: 100,
    basePower: 70,
    category: "Physical",
    name: "Deslizamiento",
    pp: 10,
    priority: 0,
    flags: { contact: 1, protect: 1, mirror: 1, dance: 1, metronome: 1 },
    secondary: {
      chance: 100,
      self: { boosts: { spe: 1 } },
    },
    target: "normal",
    type: "Ice",
    contestType: "Cool",
  },
  // Agrega aquí el tercer movimiento
};

