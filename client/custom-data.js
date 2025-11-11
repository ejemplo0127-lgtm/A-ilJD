(function applyCustomDexPatch() {
  const customPokemonData = {
    caterpie: {
        
        baseStats: {hp: 45, atk: 40, def: 35, spa: 45, spd: 20, spe: 20},
    },
    metapod: {
        
        baseStats: {hp: 50, atk: 60, def: 55, spa: 30, spd: 25, spe: 25},
    },
    butterfree: {
        
        baseStats: {hp: 60, atk: 45, def: 50, spa: 90, spd: 100, spe: 100},
    },
    weedle: {
        
        baseStats: {hp: 40, atk: 45, def: 30, spa: 50, spd: 20, spe: 20},
    },
    kakuna: {
        
        baseStats: {hp: 45, atk: 65, def: 50, spa: 35, spd: 25, spe: 25},
    },
    beedrill: {
        
        baseStats: {hp: 65, atk: 100, def: 40, spa: 95, spd: 65, spe: 80},
    },
    pidgey: {
        
        baseStats: {hp: 40, atk: 50, def: 40, spa: 56, spd: 45, spe: 35},
    },
    pidgeotto: {
        
        baseStats: {hp: 63, atk: 83, def: 55, spa: 81, spd: 75, spe: 50},
    },
    pidgeot: {
        
        baseStats: {hp: 83, atk: 95, def: 75, spa: 100, spd: 105, spe: 70},
    },
    raticate: {
        
        baseStats: {hp: 65, atk: 100, def: 60, spa: 110, spd: 50, spe: 70},
    },
    fearow: {
        
        baseStats: {hp: 65, atk: 115, def: 65, spa: 100, spd: 61, spe: 61},
    },
    arbok: {
        
        baseStats: {hp: 70, atk: 95, def: 69, spa: 95, spd: 65, spe: 79},
        types: ["POISON", "DARK"],
    },
    pikachu: {
        
        baseStats: {hp: 35, atk: 55, def: 30, spa: 90, spd: 50, spe: 40},
    },
    raichu: {
        
        baseStats: {hp: 60, atk: 90, def: 55, spa: 100, spd: 90, spe: 80},
    },
    sandslash: {
        
        baseStats: {hp: 75, atk: 110, def: 110, spa: 70, spd: 45, spe: 55},
    },
    nidoqueen: {
        
        baseStats: {hp: 90, atk: 82, def: 87, spa: 76, spd: 75, spe: 85},
    },
    nidoking: {
        
        baseStats: {hp: 81, atk: 92, def: 77, spa: 85, spd: 85, spe: 75},
    },
    vulpix: {
        
        baseStats: {hp: 38, atk: 41, def: 40, spa: 65, spd: 60, spe: 65},
    },
    ninetales: {
        
        baseStats: {hp: 73, atk: 76, def: 75, spa: 100, spd: 100, spe: 100},
    },
    wigglytuff: {
        
        baseStats: {hp: 140, atk: 65, def: 60, spa: 45, spd: 85, spe: 60},
    },
    zubat: {
        
        baseStats: {hp: 40, atk: 55, def: 35, spa: 75, spd: 30, spe: 40},
    },
    golbat: {
        
        baseStats: {hp: 75, atk: 80, def: 70, spa: 100, spd: 65, spe: 75},
    },
    vileplume: {
        
        baseStats: {hp: 75, atk: 80, def: 85, spa: 50, spd: 110, spe: 95},
    },
    paras: {
        
        baseStats: {hp: 65, atk: 70, def: 55, spa: 25, spd: 45, spe: 55},
    },
    parasect: {
        
        baseStats: {hp: 95, atk: 100, def: 80, spa: 30, spd: 60, spe: 90},
    },
    venonat: {
        
        baseStats: {hp: 60, atk: 55, def: 50, spa: 45, spd: 60, spe: 55},
    },
    venomoth: {
        
        baseStats: {hp: 70, atk: 65, def: 60, spa: 90, spd: 100, spe: 90},
    },
    diglett: {
        
        baseStats: {hp: 30, atk: 60, def: 35, spa: 95, spd: 35, spe: 45},
    },
    dugtrio: {
        
        baseStats: {hp: 65, atk: 100, def: 70, spa: 120, spd: 50, spe: 70},
    },
    meowth: {
        
        baseStats: {hp: 40, atk: 65, def: 35, spa: 90, spd: 40, spe: 40},
    },
    persian: {
        
        baseStats: {hp: 75, atk: 105, def: 60, spa: 115, spd: 85, spe: 65},
    },
    psyduck: {
        
        baseStats: {hp: 60, atk: 52, def: 48, spa: 55, spd: 65, spe: 50},
    },
    golduck: {
        
        baseStats: {hp: 80, atk: 92, def: 78, spa: 85, spd: 95, spe: 80},
        types: ["WATER", "PSYCHIC"],
    },
    primeape: {
        
        baseStats: {hp: 65, atk: 115, def: 60, spa: 105, spd: 60, spe: 70},
    },
    poliwag: {
        
        baseStats: {hp: 55, atk: 60, def: 40, spa: 75, spd: 55, spe: 50},
    },
    poliwhirl: {
        
        baseStats: {hp: 65, atk: 80, def: 65, spa: 80, spd: 65, spe: 55},
    },
    victreebel: {
        
        baseStats: {hp: 80, atk: 110, def: 70, spa: 70, spd: 95, spe: 70},
    },
    geodude: {
        
        baseStats: {hp: 50, atk: 80, def: 100, spa: 20, spd: 30, spe: 30},
    },
    graveler: {
        
        baseStats: {hp: 80, atk: 95, def: 115, spa: 35, spd: 45, spe: 45},
    },
golem: {
        
        baseStats: {hp: 110, atk: 120, def: 130, spa: 45, spd: 55, spe: 65},
    },
    rapidash: {
        
        baseStats: {hp: 85, atk: 110, def: 70, spa: 105, spd: 80, spe: 80},
    },
    farfetchd: {
        
        baseStats: {hp: 85, atk: 100, def: 75, spa: 95, spd: 60, spe: 85},
        types: ["FLYING", "NORMAL"],
    },
    dodrio: {
        
        baseStats: {hp: 70, atk: 110, def: 70, spa: 110, spd: 60, spe: 60},
    },
    dewgong: {
        
        baseStats: {hp: 90, atk: 90, def: 80, spa: 70, spd: 90, spe: 95},
    },
    shellder: {
        
        baseStats: {hp: 30, atk: 65, def: 100, spa: 50, spd: 50, spe: 25},
    },
    onix: {
        
        baseStats: {hp: 55, atk: 60, def: 160, spa: 70, spd: 30, spe: 45},
    },
    drowzee: {
        
        baseStats: {hp: 60, atk: 48, def: 45, spa: 42, spd: 63, spe: 90},
    },
    hypno: {
        
        baseStats: {hp: 85, atk: 80, def: 70, spa: 67, spd: 95, spe: 115},
    },
    krabby: {
        
        baseStats: {hp: 30, atk: 105, def: 90, spa: 50, spd: 40, spe: 35},
    },
    kingler: {
        
        baseStats: {hp: 75, atk: 130, def: 115, spa: 75, spd: 50, spe: 50},
    },
    electrode: {
        
        baseStats: {hp: 60, atk: 50, def: 70, spa: 150, spd: 90, spe: 80},
    },
    exeggutor: {
        
        baseStats: {hp: 95, atk: 95, def: 85, spa: 55, spd: 125, spe: 80},
    },
    cubone: {
        
        baseStats: {hp: 50, atk: 70, def: 95, spa: 55, spd: 40, spe: 50},
    },
    marowak: {
        
        baseStats: {hp: 60, atk: 80, def: 110, spa: 65, spd: 50, spe: 80},
    },
    hitmonlee: {
        
        baseStats: {hp: 60, atk: 120, def: 53, spa: 87, spd: 35, spe: 110},
    },
    hitmonchan: {
        
        baseStats: {hp: 60, atk: 105, def: 79, spa: 76, spd: 35, spe: 110},
    },
    weezing: {
        
        baseStats: {hp: 65, atk: 90, def: 120, spa: 60, spd: 95, spe: 70},
    },
    seaking: {
        
        baseStats: {hp: 80, atk: 110, def: 75, spa: 80, spd: 65, spe: 80},
    },
    mrmime: {
        
        baseStats: {hp: 50, atk: 45, def: 65, spa: 90, spd: 100, spe: 120},
    },
    jynx: {
        
        baseStats: {hp: 65, atk: 50, def: 35, spa: 105, spd: 115, spe: 95},
        types: ["PSYCHIC", "ICE"],
    },
    tauros: {
        
        baseStats: {hp: 75, atk: 110, def: 95, spa: 110, spd: 40, spe: 70},
    },
    eevee: {
        
        baseStats: {hp: 55, atk: 65, def: 50, spa: 55, spd: 45, spe: 65},
    },
    mewtwo: {
        
        baseStats: {hp: 110, atk: 110, def: 100, spa: 130, spd: 154, spe: 130},
    },
    meganium: {
        
        baseStats: {hp: 80, atk: 82, def: 100, spa: 80, spd: 90, spe: 100},
        types: ["GRASS", "FAIRY"],
    },
    sentret: {
        
        baseStats: {hp: 35, atk: 66, def: 34, spa: 70, spd: 35, spe: 45},
    },
    furret: {
        
        baseStats: {hp: 85, atk: 90, def: 64, spa: 110, spd: 45, spe: 65},
    },
    hoothoot: {
        
        baseStats: {hp: 60, atk: 30, def: 30, spa: 50, spd: 66, spe: 56},
    },
    noctowl: {
        
        baseStats: {hp: 100, atk: 50, def: 65, spa: 70, spd: 95, spe: 96},
    },
    ledyba: {
        
        baseStats: {hp: 40, atk: 40, def: 30, spa: 55, spd: 60, spe: 80},
    },
    ledian: {
        
        baseStats: {hp: 70, atk: 65, def: 50, spa: 85, spd: 85, spe: 110},
    },
    spinarak: {
        
        baseStats: {hp: 40, atk: 60, def: 40, spa: 70, spd: 40, spe: 50},
    },
    ariados: {
        
        baseStats: {hp: 85, atk: 110, def: 70, spa: 80, spd: 60, spe: 60},
    },
    xatu: {
        
        baseStats: {hp: 65, atk: 75, def: 70, spa: 100, spd: 95, spe: 70},
    },
    azumarill: {
        
        baseStats: {hp: 100, atk: 50, def: 80, spa: 50, spd: 50, spe: 80},
    },
    sudowoodo: {
        
        baseStats: {hp: 80, atk: 100, def: 120, spa: 50, spd: 50, spe: 75},
    },
    hoppip: {
        
        baseStats: {hp: 35, atk: 45, def: 40, spa: 50, spd: 35, spe: 55},
    },
    skiploom: {
        
        baseStats: {hp: 55, atk: 65, def: 50, spa: 80, spd: 45, spe: 65},
    },
    jumpluff: {
        
        baseStats: {hp: 75, atk: 90, def: 70, spa: 110, spd: 55, spe: 95},
    },
    sunkern: {
        
        baseStats: {hp: 30, atk: 50, def: 30, spa: 30, spd: 50, spe: 30},
    },
    sunflora: {
        
        baseStats: {hp: 75, atk: 75, def: 65, spa: 30, spd: 115, spe: 95},
        types: ["GRASS", "FIRE"],
    },
 wooper: {
        
        baseStats: {hp: 55, atk: 55, def: 45, spa: 15, spd: 35, spe: 35},
    },
    quagsire: {
        
        baseStats: {hp: 95, atk: 100, def: 95, spa: 35, spd: 65, spe: 65},
    },
    unown: {
        
        baseStats: {hp: 80, atk: 72, def: 48, spa: 48, spd: 80, spe: 80},
    },
    steelix: {
        
        baseStats: {hp: 75, atk: 100, def: 200, spa: 30, spd: 55, spe: 65},
    },
    ursaring: {
        
        baseStats: {hp: 90, atk: 110, def: 65, spa: 55, spd: 75, spe: 65},
    },
    slugma: {
        
        baseStats: {hp: 60, atk: 40, def: 60, spa: 20, spd: 70, spe: 40},
    },
    magcargo: {
        
        baseStats: {hp: 70, atk: 50, def: 140, spa: 30, spd: 100, spe: 80},
    },
    corsola: {
        
        baseStats: {hp: 85, atk: 85, def: 85, spa: 35, spd: 95, spe: 85},
    },
    delibird: {
        
        baseStats: {hp: 65, atk: 75, def: 65, spa: 90, spd: 100, spe: 65},
    },
    tyrogue: {
        
        baseStats: {hp: 55, atk: 60, def: 60, spa: 65, spd: 35, spe: 45},
    },
    miltank: {
        
        baseStats: {hp: 95, atk: 90, def: 105, spa: 100, spd: 40, spe: 70},
    },
    mightyena: {
        
        baseStats: {hp: 70, atk: 110, def: 70, spa: 90, spd: 60, spe: 60},
    },
    linoone: {
        
        baseStats: {hp: 80, atk: 70, def: 61, spa: 100, spd: 50, spe: 61},
        types: ["NORMAL", "DARK"],
    },
    beautifly: {
        
        baseStats: {hp: 70, atk: 70, def: 60, spa: 85, spd: 110, spe: 75},
    },
    dustox: {
        
        baseStats: {hp: 70, atk: 50, def: 70, spa: 85, spd: 90, spe: 105},
    },
    ludicolo: {
        
        baseStats: {hp: 80, atk: 80, def: 70, spa: 70, spd: 90, spe: 100},
    },
    seedot: {
        
        baseStats: {hp: 50, atk: 55, def: 50, spa: 55, spd: 50, spe: 50},
    },
    nuzleaf: {
        
        baseStats: {hp: 70, atk: 70, def: 50, spa: 90, spd: 60, spe: 50},
    },
    shiftry: {
        
        baseStats: {hp: 90, atk: 110, def: 60, spa: 90, spd: 95, spe: 60},
    },
    taillow: {
        
        baseStats: {hp: 40, atk: 65, def: 30, spa: 85, spd: 30, spe: 30},
    },
    swellow: {
        
        baseStats: {hp: 75, atk: 105, def: 60, spa: 125, spd: 50, spe: 50},
    },
    pelipper: {
        
        baseStats: {hp: 80, atk: 50, def: 100, spa: 65, spd: 95, spe: 70},
    },
    kirlia: {
        
        baseStats: {hp: 55, atk: 35, def: 45, spa: 50, spd: 75, spe: 75},
    },
    surskit: {
        
        baseStats: {hp: 55, atk: 30, def: 32, spa: 65, spd: 60, spe: 60},
    },
    masquerain: {
        
        baseStats: {hp: 70, atk: 60, def: 62, spa: 80, spd: 100, spe: 90},
        types: ["BUG", "WATER"],
    },
    whismur: {
        
        baseStats: {hp: 64, atk: 60, def: 36, spa: 28, spd: 51, spe: 36},
    },
    loudred: {
        
        baseStats: {hp: 84, atk: 80, def: 43, spa: 48, spd: 80, spe: 43},
    },
    exploud: {
        
        baseStats: {hp: 104, atk: 100, def: 63, spa: 68, spd: 100, spe: 63},
    },
    skitty: {
        
        baseStats: {hp: 50, atk: 65, def: 45, spa: 60, spd: 35, spe: 35},
        types: ["NORMAL", "FAIRY"],
    },
    delcatty: {
        
        types: ["Normal", "Fairy"],
        baseStats: {hp: 90, atk: 95, def: 75, spa: 100, spd: 90, spe: 65},
        
    },
    sableye: {
        
        baseStats: {hp: 75, atk: 90, def: 90, spa: 50, spd: 90, spe: 80},
    },
    mawile: {
        
        baseStats: {hp: 65, atk: 85, def: 85, spa: 50, spd: 55, spe: 55},
    },
    plusle: {
        
        baseStats: {hp: 60, atk: 50, def: 40, spa: 95, spd: 105, spe: 75},
    },
    minun: {
        
        baseStats: {hp: 60, atk: 40, def: 50, spa: 95, spd: 75, spe: 105},
    },
    volbeat: {
        
        baseStats: {hp: 65, atk: 53, def: 55, spa: 105, spd: 100, spe: 75},
        types: ["BUG", "ELECTRIC"],
    },
    illumise: {
        
        baseStats: {hp: 65, atk: 53, def: 55, spa: 85, spd: 95, spe: 100},
        types: ["BUG", "FAIRY"],
    },
    roselia: {
        
        baseStats: {hp: 50, atk: 70, def: 45, spa: 65, spd: 100, spe: 80},
    },
    gulpin: {
        
        baseStats: {hp: 70, atk: 43, def: 53, spa: 40, spd: 53, spe: 53},
    },
    swalot: {
        
        baseStats: {hp: 100, atk: 73, def: 83, spa: 55, spd: 80, spe: 83},
    },
    sharpedo: {
        
        baseStats: {hp: 70, atk: 120, def: 50, spa: 100, spd: 90, spe: 50},
    },
    wailord: {
        
        baseStats: {hp: 170, atk: 80, def: 65, spa: 60, spd: 90, spe: 65},
    },
	camerupt: {
        
        baseStats: {hp: 70, atk: 100, def: 80, spa: 40, spd: 105, spe: 85},
    },
    torkoal: {
        
        baseStats: {hp: 70, atk: 85, def: 140, spa: 20, spd: 95, spe: 70},
    },
    grumpig: {
        
        baseStats: {hp: 80, atk: 45, def: 75, spa: 80, spd: 100, spe: 110},
    },
    spinda: {
        
        baseStats: {hp: 70, atk: 100, def: 60, spa: 60, spd: 100, spe: 60},
    },
    flygon: {
        
        baseStats: {hp: 80, atk: 100, def: 80, spa: 110, spd: 100, spe: 80},
    },
    cacturne: {
        
        baseStats: {hp: 85, atk: 115, def: 60, spa: 55, spd: 115, spe: 60},
    },
    swablu: {
        
        baseStats: {hp: 45, atk: 60, def: 60, spa: 50, spd: 60, spe: 75},
    },
    altaria: {
        
        baseStats: {hp: 75, atk: 90, def: 90, spa: 80, spd: 90, spe: 95},
        types: ["FLYING", "DRAGON"],
    },
    zangoose: {
        
        baseStats: {hp: 83, atk: 115, def: 70, spa: 100, spd: 60, spe: 70},
    },
    seviper: {
        
        baseStats: {hp: 83, atk: 110, def: 70, spa: 65, spd: 90, spe: 60},
    },
    lunatone: {
        
        baseStats: {hp: 90, atk: 55, def: 70, spa: 70, spd: 115, spe: 90},
    },
    solrock: {
        
        baseStats: {hp: 90, atk: 115, def: 90, spa: 70, spd: 55, spe: 70},
    },
    barboach: {
        
        baseStats: {hp: 60, atk: 65, def: 43, spa: 60, spd: 65, spe: 41},
    },
    whiscash: {
        
        baseStats: {hp: 110, atk: 95, def: 73, spa: 60, spd: 76, spe: 81},
    },
    baltoy: {
        
        baseStats: {hp: 40, atk: 40, def: 55, spa: 55, spd: 60, spe: 70},
    },
    claydol: {
        
        baseStats: {hp: 70, atk: 60, def: 105, spa: 75, spd: 90, spe: 120},
    },
    feebas: {
        
        baseStats: {hp: 50, atk: 45, def: 35, spa: 70, spd: 60, spe: 55},
    },
    castform: {
        
        baseStats: {hp: 90, atk: 70, def: 90, spa: 70, spd: 100, spe: 90},
    },
    kecleon: {
        
        baseStats: {hp: 60, atk: 100, def: 70, spa: 40, spd: 60, spe: 120},
    },
    duskull: {
        
        baseStats: {hp: 20, atk: 55, def: 90, spa: 25, spd: 30, spe: 90},
    },
    tropius: {
        
        baseStats: {hp: 99, atk: 90, def: 93, spa: 51, spd: 90, spe: 87},
    },
    glalie: {
        
        baseStats: {hp: 90, atk: 90, def: 80, spa: 80, spd: 90, spe: 80},
        types: ["ICE", "DARK"],
    },
    walrein: {
        
        baseStats: {hp: 110, atk: 90, def: 90, spa: 65, spd: 95, spe: 90},
    },
    relicanth: {
        
        baseStats: {hp: 100, atk: 100, def: 130, spa: 55, spd: 45, spe: 65},
    },
    luvdisc: {
        
        baseStats: {hp: 63, atk: 30, def: 55, spa: 100, spd: 110, spe: 65},
        types: ["WATER", "FAIRY"],
    },
	 staraptor: {
        
        baseStats: {hp: 85, atk: 120, def: 70, spa: 100, spd: 50, spe: 50},
    },
    bibarel: {
        
        baseStats: {hp: 90, atk: 85, def: 70, spa: 71, spd: 70, spe: 80},
    },
    kricketot: {
        
        baseStats: {hp: 37, atk: 45, def: 41, spa: 25, spd: 45, spe: 41},
    },
    kricketune: {
        
        baseStats: {hp: 77, atk: 105, def: 61, spa: 65, spd: 55, spe: 86},
    },
    shinx: {
        
        baseStats: {hp: 45, atk: 65, def: 34, spa: 65, spd: 40, spe: 34},
    },
    luxio: {
        
        baseStats: {hp: 60, atk: 85, def: 49, spa: 80, spd: 65, spe: 49},
    },
    luxray: {
        
        baseStats: {hp: 80, atk: 120, def: 75, spa: 100, spd: 75, spe: 75},
    },
    budew: {
        
        baseStats: {hp: 50, atk: 50, def: 35, spa: 55, spd: 55, spe: 60},
    },
    rampardos: {
        
        baseStats: {hp: 97, atk: 165, def: 60, spa: 68, spd: 65, spe: 50},
    },
    bastiodon: {
        
        baseStats: {hp: 70, atk: 52, def: 168, spa: 30, spd: 47, spe: 138},
    },
    wormadam: {
        
        baseStats: {hp: 80, atk: 59, def: 95, spa: 36, spd: 95, spe: 105},
    },
    mothim: {
        
        baseStats: {hp: 70, atk: 84, def: 60, spa: 86, spd: 105, spe: 70},
    },
    pachirisu: {
        
        baseStats: {hp: 60, atk: 45, def: 70, spa: 115, spd: 90, spe: 90},
    },
    floatzel: {
        
        baseStats: {hp: 85, atk: 110, def: 55, spa: 115, spd: 85, spe: 50},
    },
    cherrim: {
        
        baseStats: {hp: 70, atk: 60, def: 70, spa: 100, spd: 100, spe: 88},
    },
    lopunny: {
        
        baseStats: {hp: 65, atk: 106, def: 84, spa: 105, spd: 54, spe: 96},
        types: ["NORMAL", "FIGHTING"],
    },
    purugly: {
        
        baseStats: {hp: 85, atk: 102, def: 64, spa: 112, spd: 64, spe: 59},
    },
    chingling: {
        
        baseStats: {hp: 55, atk: 30, def: 50, spa: 45, spd: 65, spe: 60},
    },
    skuntank: {
        
        baseStats: {hp: 103, atk: 103, def: 67, spa: 84, spd: 71, spe: 61},
    },
    bonsly: {
        
        baseStats: {hp: 50, atk: 80, def: 95, spa: 50, spd: 10, spe: 45},
    },
    mimejr: {
        
        baseStats: {hp: 60, atk: 25, def: 45, spa: 90, spd: 90, spe: 90},
    },
    chatot: {
        
        baseStats: {hp: 76, atk: 90, def: 55, spa: 100, spd: 100, spe: 52},
    },
    spiritomb: {
        
        baseStats: {hp: 60, atk: 92, def: 108, spa: 35, spd: 92, spe: 108},
    },
    toxicroak: {
        
        baseStats: {hp: 83, atk: 106, def: 65, spa: 90, spd: 86, spe: 65},
    },
    carnivine: {
        
        baseStats: {hp: 80, atk: 110, def: 72, spa: 46, spd: 90, spe: 72},
    },
    finneon: {
        
        baseStats: {hp: 49, atk: 49, def: 56, spa: 66, spd: 69, spe: 61},
    },
    lumineon: {
        
        baseStats: {hp: 79, atk: 69, def: 76, spa: 91, spd: 100, spe: 86},
    },
    abomasnow: {
        
        baseStats: {hp: 90, atk: 92, def: 85, spa: 60, spd: 92, spe: 95},
    },
    froslass: {
        
        baseStats: {hp: 70, atk: 80, def: 70, spa: 110, spd: 90, spe: 70},
    },
    cresselia: {
        
        baseStats: {hp: 120, atk: 70, def: 120, spa: 85, spd: 75, spe: 130},
    },
    snivy: {
        
        baseStats: {hp: 45, atk: 50, def: 55, spa: 63, spd: 50, spe: 55},
    },
    servine: {
        
        baseStats: {hp: 60, atk: 70, def: 75, spa: 83, spd: 70, spe: 75},
    },
    serperior: {
        
        baseStats: {hp: 75, atk: 85, def: 95, spa: 113, spd: 85, spe: 95},
        types: ["GRASS", "PSYCHIC"],
    },
    watchog: {
        
        baseStats: {hp: 70, atk: 95, def: 69, spa: 110, spd: 60, spe: 69},
    },
    liepard: {
        
        baseStats: {hp: 70, atk: 110, def: 60, spa: 120, spd: 88, spe: 60},
    },
    pansage: {
        
        baseStats: {hp: 50, atk: 60, def: 48, spa: 64, spd: 53, spe: 48},
    },
    pansear: {
        
        baseStats: {hp: 50, atk: 53, def: 48, spa: 64, spd: 60, spe: 48},
    },
    panpour: {
        
        baseStats: {hp: 50, atk: 53, def: 48, spa: 64, spd: 60, spe: 48},
    },
    zebstrika: {
        
        baseStats: {hp: 85, atk: 110, def: 63, spa: 116, spd: 80, spe: 63},
    },
    boldore: {
        
        baseStats: {hp: 80, atk: 105, def: 105, spa: 20, spd: 50, spe: 60},
    },
    gigalith: {
        
        baseStats: {hp: 95, atk: 135, def: 130, spa: 25, spd: 60, spe: 80},
    },
woobat: {
    
    baseStats: {hp: 55, atk: 45, def: 43, spa: 72, spd: 55, spe: 43},
},
swoobat: {
    
    baseStats: {hp: 67, atk: 67, def: 55, spa: 114, spd: 100, spe: 65},
},
audino: {
    
    baseStats: {hp: 80, atk: 60, def: 86, spa: 50, spd: 90, spe: 86},
},
timburr: {
    
    baseStats: {hp: 75, atk: 80, def: 55, spa: 35, spd: 35, spe: 35},
},
gurdurr: {
    
    baseStats: {hp: 85, atk: 105, def: 85, spa: 40, spd: 50, spe: 50},
},
seismitoad: {
    
    baseStats: {hp: 105, atk: 95, def: 75, spa: 74, spd: 90, spe: 75},
},
leavanny: {
    
    baseStats: {hp: 75, atk: 110, def: 80, spa: 92, spd: 70, spe: 70},
},
whimsicott: {
    
    baseStats: {hp: 60, atk: 67, def: 85, spa: 116, spd: 97, spe: 75},
},
maractus: {
    
    baseStats: {hp: 75, atk: 86, def: 77, spa: 60, spd: 106, spe: 77},
},
crustle: {
    
    baseStats: {hp: 70, atk: 105, def: 135, spa: 45, spd: 65, spe: 75},
},
trubbish: {
    
    baseStats: {hp: 65, atk: 50, def: 62, spa: 65, spd: 50, spe: 62},
},
garbodor: {
    
    baseStats: {hp: 100, atk: 95, def: 82, spa: 55, spd: 85, spe: 82},
    types: ["POISON", "STEEL"],
},
ducklett: {
    
    baseStats: {hp: 62, atk: 44, def: 50, spa: 55, spd: 64, spe: 50},
},
swanna: {
    
    baseStats: {hp: 75, atk: 87, def: 63, spa: 98, spd: 107, spe: 63},
},
sawsbuck: {
    
    baseStats: {hp: 80, atk: 115, def: 70, spa: 105, spd: 60, spe: 70},
},
emolga: {
    
    baseStats: {hp: 55, atk: 95, def: 60, spa: 110, spd: 95, spe: 60},
},
alomomola: {
    
    baseStats: {hp: 165, atk: 75, def: 80, spa: 65, spd: 75, spe: 45},
},
beheeyem: {
    
    baseStats: {hp: 75, atk: 75, def: 85, spa: 40, spd: 125, spe: 95},
},
litwick: {
    
    baseStats: {hp: 50, atk: 50, def: 55, spa: 20, spd: 65, spe: 65},
},
lampent: {
    
    baseStats: {hp: 60, atk: 55, def: 65, spa: 55, spd: 95, spe: 65},
},
heatmor: {
    
    baseStats: {hp: 85, atk: 110, def: 86, spa: 65, spd: 95, spe: 86},
},
larvesta: {
    
    baseStats: {hp: 75, atk: 85, def: 55, spa: 70, spd: 85, spe: 55},
},
quilladin: {
    
    baseStats: {hp: 71, atk: 78, def: 95, spa: 57, spd: 56, spe: 58},
},
chesnaught: {
    
    baseStats: {hp: 100, atk: 117, def: 122, spa: 64, spd: 64, spe: 75},
},
bunnelby: {
    
    baseStats: {hp: 38, atk: 35, def: 38, spa: 57, spd: 32, spe: 36},
},
talonflame: {
    
    baseStats: {hp: 78, atk: 90, def: 71, spa: 126, spd: 74, spe: 69},
},
vivillon: {
    
    baseStats: {hp: 80, atk: 52, def: 50, spa: 89, spd: 105, spe: 90},
},
pyroar: {
    
    baseStats: {hp: 86, atk: 68, def: 72, spa: 106, spd: 115, spe: 66},
},
malamar: {
    
    baseStats: {hp: 86, atk: 100, def: 88, spa: 73, spd: 68, spe: 85},
},
barbaracle: {
    
    baseStats: {hp: 72, atk: 115, def: 115, spa: 54, spd: 86, spe: 68},
},
heliolisk: {
    
    baseStats: {hp: 62, atk: 55, def: 52, spa: 109, spd: 115, spe: 94},
},
dedenne: {
    
    baseStats: {hp: 67, atk: 58, def: 57, spa: 101, spd: 100, spe: 85},
},
trevenant: {
    
    baseStats: {hp: 85, atk: 110, def: 86, spa: 56, spd: 65, spe: 82},
},
noibat: {
    
    baseStats: {hp: 60, atk: 65, def: 55, spa: 80, spd: 65, spe: 50},
},
volcanion: {
    
    baseStats: {hp: 100, atk: 70, def: 120, spa: 80, spd: 130, spe: 130},
},
gumshoos: {
    
    baseStats: {hp: 88, atk: 110, def: 60, spa: 85, spd: 55, spe: 60},
},
ribombee: {
    
    baseStats: {hp: 60, atk: 55, def: 60, spa: 124, spd: 95, spe: 75},
},
wishiwashi: {
    
    baseStats: {hp: 95, atk: 90, def: 80, spa: 40, spd: 85, spe: 85},
},
morelull: {
    
    baseStats: {hp: 55, atk: 35, def: 55, spa: 15, spd: 65, spe: 75},
},
shiinotic: {
    
    baseStats: {hp: 75, atk: 55, def: 80, spa: 30, spd: 90, spe: 100},
},
steenee: {
    
    baseStats: {hp: 52, atk: 60, def: 48, spa: 62, spd: 60, spe: 48},
},
golisopod: {
    
    baseStats: {hp: 75, atk: 125, def: 110, spa: 40, spd: 60, spe: 90},
},
komala: {
    
    baseStats: {hp: 75, atk: 115, def: 65, spa: 65, spd: 75, spe: 95},
},
mimikyu: {
    
    baseStats: {hp: 55, atk: 105, def: 80, spa: 96, spd: 50, spe: 105},
},
bruxish: {
    
    baseStats: {hp: 68, atk: 110, def: 70, spa: 100, spd: 70, spe: 70},
},
drampa: {
    
    baseStats: {hp: 85, atk: 60, def: 85, spa: 36, spd: 135, spe: 91},
},
cosmoem: {
    
    baseStats: {hp: 43, atk: 29, def: 131, spa: 37, spd: 131, spe: 37},
},
nihilego: {
    
    baseStats: {hp: 99, atk: 53, def: 47, spa: 93, spd: 117, spe: 111},
},
buzzwole: {
    
    baseStats: {hp: 97, atk: 129, def: 119, spa: 89, spd: 53, spe: 53},
},
pheromosa: {
    
    baseStats: {hp: 71, atk: 127, def: 37, spa: 131, spd: 117, spe: 37},
},
xurkitree: {
    
    baseStats: {hp: 73, atk: 89, def: 61, spa: 83, spd: 143, spe: 71},
},
celesteela: {
    
    baseStats: {hp: 87, atk: 91, def: 93, spa: 61, spd: 97, spe: 91},
},
kartana: {
    
    baseStats: {hp: 59, atk: 151, def: 111, spa: 109, spd: 59, spe: 31},
},
guzzlord: {
    
    baseStats: {hp: 173, atk: 101, def: 53, spa: 43, spd: 97, spe: 53},
},
naganadel: {
    
    baseStats: {hp: 73, atk: 73, def: 73, spa: 121, spd: 117, spe: 73},
},
stakataka: {
    
    baseStats: {hp: 61, atk: 121, def: 181, spa: 13, spd: 53, spe: 91},
},
blacephalon: {
    
    baseStats: {hp: 53, atk: 97, def: 53, spa: 107, spd: 141, spe: 69},
},
thwackey: {
    
    baseStats: {hp: 70, atk: 95, def: 70, spa: 80, spd: 55, spe: 60},
},
rillaboom: {
    
    baseStats: {hp: 100, atk: 125, def: 90, spa: 86, spd: 60, spe: 70},
},
drizzile: {
    
    baseStats: {hp: 65, atk: 50, def: 55, spa: 90, spd: 95, spe: 50},
    types: ["WATER", "DARK"],
},
nickit: {
    
    baseStats: {hp: 40, atk: 28, def: 28, spa: 50, spd: 48, spe: 52},
},
eldegoss: {
    
    baseStats: {hp: 60, atk: 50, def: 90, spa: 60, spd: 90, spe: 120},
},
tox: {
    
    baseStats: {hp: 40, atk: 38, def: 35, spa: 40, spd: 35, spe: 40},
},
sinistea: {
    
    baseStats: {hp: 40, atk: 45, def: 45, spa: 50, spd: 74, spe: 50},
},
impidimp: {
    
    baseStats: {hp: 45, atk: 45, def: 30, spa: 50, spd: 40, spe: 50},
},
morgrem: {
    
    baseStats: {hp: 65, atk: 60, def: 45, spa: 70, spd: 55, spe: 70},
},
obstagoon: {
    
    baseStats: {hp: 93, atk: 95, def: 101, spa: 95, spd: 60, spe: 81},
},
dracozolt: {
    
    baseStats: {hp: 90, atk: 115, def: 90, spa: 75, spd: 80, spe: 70},
},
arctozolt: {
    
    baseStats: {hp: 90, atk: 115, def: 90, spa: 55, spd: 90, spe: 80},
},
dracovish: {
    
    baseStats: {hp: 90, atk: 110, def: 100, spa: 75, spd: 70, spe: 80},
},
arctovish: {
    
    baseStats: {hp: 90, atk: 115, def: 90, spa: 55, spd: 90, spe: 80},
},
zacian: {
    
    baseStats: {hp: 92, atk: 130, def: 115, spa: 138, spd: 80, spe: 115},
    types: ["FAIRY", "STEEL"],
},
zamazenta: {
    
    baseStats: {hp: 92, atk: 130, def: 115, spa: 138, spd: 80, spe: 115},
    types: ["FIGHTING", "STEEL"],
},
spidops: {
    
    baseStats: {hp: 70, atk: 100, def: 92, spa: 35, spd: 52, spe: 86},
},
lokix: {
    
    baseStats: {hp: 71, atk: 112, def: 78, spa: 92, spd: 52, spe: 55},
},
maushold: {
    
    baseStats: {hp: 74, atk: 85, def: 70, spa: 111, spd: 65, spe: 75},
},
squawkabilly: {
    
    baseStats: {hp: 82, atk: 106, def: 51, spa: 102, spd: 45, spe: 61},
},
grafaiai: {
    
    baseStats: {hp: 63, atk: 105, def: 65, spa: 110, spd: 80, spe: 72},
},
brambleghast: {
    
    baseStats: {hp: 55, atk: 115, def: 80, spa: 100, spd: 80, spe: 70},
},
klawf: {
    
    baseStats: {hp: 80, atk: 100, def: 115, spa: 75, spd: 35, spe: 55},
},
scovillain: {
    
    baseStats: {hp: 65, atk: 108, def: 65, spa: 95, spd: 108, spe: 65},
},
rellor: {
    
    baseStats: {hp: 51, atk: 50, def: 60, spa: 40, spd: 31, spe: 58},
},
espathra: {
    
    baseStats: {hp: 95, atk: 60, def: 60, spa: 105, spd: 101, spe: 70},
},
tinkaton: {
    
    baseStats: {hp: 85, atk: 90, def: 77, spa: 94, spd: 70, spe: 105},
},
bombirdier: {
    
    baseStats: {hp: 70, atk: 113, def: 95, spa: 82, spd: 60, spe: 85},
},
revavroom: {
    
    baseStats: {hp: 80, atk: 119, def: 90, spa: 100, spd: 54, spe: 67},
},
houndstone: {
    
    baseStats: {hp: 72, atk: 111, def: 100, spa: 68, spd: 50, spe: 97},
    types: ["GHOST", "GROUND"],
},
flamigo: {
    
    baseStats: {hp: 82, atk: 115, def: 74, spa: 90, spd: 75, spe: 74},
},
veluza: {
    
    baseStats: {hp: 90, atk: 112, def: 73, spa: 100, spd: 78, spe: 65},
},
dondozo: {
    
    baseStats: {hp: 100, atk: 100, def: 115, spa: 35, spd: 65, spe: 65},
},
tatsugiri: {
    
    baseStats: {hp: 68, atk: 50, def: 60, spa: 92, spd: 120, spe: 95},
},
okidogi: {
    
    baseStats: {hp: 88, atk: 128, def: 115, spa: 80, spd: 58, spe: 80},
},
hydrapple: {
    
    baseStats: {hp: 106, atk: 80, def: 110, spa: 44, spd: 130, spe: 80},
},
chikorita: {
    
    types: ["GRASS", "FAIRY"],
},
bayleef: {
    
    types: ["GRASS", "FAIRY"],
},
cyndaquil: {
    
    types: ["FIRE", "NORMAL"],
},
quilava: {
    
    types: ["FIRE", "NORMAL"],
},
typhlosion: {
    
    types: ["FIRE", "NORMAL"],
},
feraligatr: {
    
    types: ["WATER", "DARK"],
},
misdreavus: {
    
    types: ["GHOST", "FAIRY"],
},
granbull: {
    
    types: ["FAIRY", "FIGHTING"],
},
stantler: {
    
    types: ["NORMAL", "PSYCHIC"],
},
smoochum: {
    
    types: ["PSYCHIC", "ICE"],
},
sceptile: {
    
    types: ["GRASS", "DRAGON"],
},
zigzagoon: {
    
    types: ["NORMAL", "DARK"],
},
mismagius: {
    
    types: ["GHOST", "FAIRY"],
},
shaymin: {
    
    types: ["GRASS", "FLYING"],
},
pignite: {
    
    types: ["FIRE", "DARK"],
},
emboar: {
    
    types: ["FIRE", "DARK"],
},
dewott: {
    
    types: ["WATER", "FIGHTING"],
},
samurott: {
    
    types: ["WATER", "FIGHTING"],
},
vanillite: {
    
    types: ["ICE", "FAIRY"],
},
vanillish: {
    
    types: ["ICE", "FAIRY"],
},
vanilluxe: {
    
    types: ["ICE", "FAIRY"],
},
inteleon: {
    
    types: ["WATER", "DARK"],
},
runerigus: {
    
    types: ["GHOST", "GROUND"],
},
ursaluna: {
    
    types: ["NORMAL", "GROUND"],
},
sinistcha: {
    
    types: ["GHOST", "GRASS"],
},
  };

  function apply() {
    try {
      if (typeof Dex === 'undefined' || !Dex.species || !Dex.moves) {
        setTimeout(apply, 200);
        return;
      }

      // Aplicar cambios a Pokémon
      for (const [name, data] of Object.entries(customPokemonData)) {
        const s = Dex.species.get(name);
        if (!s) {
          console.log(`[custom-data] ${name} no encontrada, reintentando...`);
          setTimeout(apply, 200);
          return;
        }
        if (data.types) s.types = data.types;
        if (data.baseStats) s.baseStats = data.baseStats;
        console.log(`[custom-data] ${name} actualizado`);
      }

      // Aplicar movimientos personalizados
      if (window.customMovesData) {
        for (const [moveId, moveData] of Object.entries(window.customMovesData)) {
          if (!Dex.moves.get(moveId)) {
            // Si no existe, creamos el movimiento
            Dex.moves.set(moveId, moveData);
            console.log(`[custom-data] ${moveId} añadido al Dex`);
          } else {
            // Si existe, actualizamos sus propiedades
            const m = Dex.moves.get(moveId);
            Object.assign(m, moveData);
            console.log(`[custom-data] ${moveId} modificado`);
          }
        }
      } else {
        console.warn('[custom-data] No se encontraron movimientos personalizados');
      }

    } catch (e) {
      console.error('[custom-data] error', e);
    }
  }

  apply();
})();
