const MOTORSPORT_SERIES_SEEDS = {
  f1: {
    name: "Campeonato Mundial de Fórmula 1",
    shortName: "FÓRMULA 1",
    seatsPerTeam: 2,
    maxDriverAge: 40,
    teams: [
      ["mercedes", "Mercedes", 92], ["ferrari", "Ferrari", 91], ["mclaren", "McLaren", 94],
      ["redbull", "Red Bull Racing", 90], ["racingbulls", "Racing Bulls", 78], ["alpine", "Alpine", 75],
      ["haas", "Haas F1 Team", 76], ["audi", "Audi", 79], ["williams", "Williams", 82],
      ["astonmartin", "Aston Martin", 80], ["cadillac", "Cadillac", 72]
    ],
    drivers: [
      ["George Russell", 28, 91, "mercedes"], ["Kimi Antonelli", 19, 88, "mercedes"],
      ["Charles Leclerc", 28, 92, "ferrari"], ["Lewis Hamilton", 41, 90, "ferrari"],
      ["Lando Norris", 26, 93, "mclaren"], ["Oscar Piastri", 25, 92, "mclaren"],
      ["Max Verstappen", 28, 95, "redbull"], ["Isack Hadjar", 21, 84, "redbull"],
      ["Liam Lawson", 24, 82, "racingbulls"], ["Arvid Lindblad", 18, 81, "racingbulls"],
      ["Pierre Gasly", 30, 84, "alpine"], ["Franco Colapinto", 23, 81, "alpine"],
      ["Esteban Ocon", 29, 83, "haas"], ["Oliver Bearman", 21, 82, "haas"],
      ["Nico Hülkenberg", 38, 82, "audi"], ["Gabriel Bortoleto", 21, 83, "audi"],
      ["Carlos Sainz", 31, 88, "williams"], ["Alexander Albon", 30, 85, "williams"],
      ["Fernando Alonso", 45, 89, "astonmartin"], ["Lance Stroll", 27, 80, "astonmartin"],
      ["Sergio Pérez", 36, 84, "cadillac"], ["Valtteri Bottas", 36, 83, "cadillac"]
    ]
  },
  f2: {
    name: "Campeonato FIA de Fórmula 2",
    shortName: "FÓRMULA 2",
    seatsPerTeam: 2,
    maxDriverAge: 27,
    teams: [
      ["invicta", "Invicta Racing", 91], ["hitech-f2", "Hitech TGR", 87], ["campos-f2", "Campos Racing", 90],
      ["dams-f2", "DAMS Lucas Oil", 84], ["mp-f2", "MP Motorsport", 88], ["prema-f2", "PREMA Racing", 86],
      ["rodin-f2", "Rodin Motorsport", 82], ["art-f2", "ART Grand Prix", 85], ["aix-f2", "AIX Racing", 77],
      ["var-f2", "Van Amersfoort Racing", 79], ["trident-f2", "Trident", 80]
    ],
    drivers: [
      ["Rafael Câmara", 21, 86, "invicta"], ["Joshua Dürksen", 22, 83, "invicta"],
      ["Ritomo Miyata", 26, 82, "hitech-f2"], ["Colton Herta", 26, 86, "hitech-f2"],
      ["Noel León", 21, 82, "campos-f2"], ["Nikola Tsolov", 19, 85, "campos-f2"],
      ["Dino Beganovic", 22, 84, "dams-f2"], ["Roman Bilinski", 22, 80, "dams-f2"],
      ["Gabriele Minì", 21, 84, "mp-f2"], ["Oliver Goethe", 22, 82, "mp-f2"],
      ["Sebastián Montoya", 21, 82, "prema-f2"], ["Mari Boya", 22, 83, "prema-f2"],
      ["Martinius Stenshorne", 20, 82, "rodin-f2"], ["Alexander Dunne", 20, 85, "rodin-f2"],
      ["Kush Maini", 25, 81, "art-f2"], ["Tasanapol Inthraphuvasak", 20, 80, "art-f2"],
      ["Emerson Fittipaldi Jr.", 19, 79, "aix-f2"], ["Cian Shields", 21, 77, "aix-f2"],
      ["Nicolás Varrone", 25, 81, "var-f2"], ["Rafael Villagómez", 24, 79, "var-f2"],
      ["Laurens van Hoepen", 20, 80, "trident-f2"], ["John Bennett", 22, 78, "trident-f2"]
    ]
  },
  f3: {
    name: "Campeonato FIA de Fórmula 3",
    shortName: "FÓRMULA 3",
    seatsPerTeam: 3,
    maxDriverAge: 23,
    teams: [
      ["campos-f3", "Campos Racing", 92], ["trident-f3", "Trident", 90], ["mp-f3", "MP Motorsport", 86],
      ["art-f3", "ART Grand Prix", 84], ["var-f3", "Van Amersfoort Racing", 83], ["rodin-f3", "Rodin Motorsport", 82],
      ["prema-f3", "PREMA Racing", 85], ["hitech-f3", "Hitech", 80], ["aix-f3", "AIX Racing", 76],
      ["dams-f3", "DAMS Lucas Oil", 78]
    ],
    drivers: [
      ["Théophile Naël", 18, 80, "campos-f3"], ["Ugo Ugochukwu", 19, 82, "campos-f3"], ["Ernesto Rivera", 17, 78, "campos-f3"],
      ["Noah Strømsted", 18, 81, "trident-f3"], ["Freddie Slater", 17, 83, "trident-f3"], ["Matteo De Palo", 18, 80, "trident-f3"],
      ["Matteo Colnaghi", 18, 79, "mp-f3"], ["Tuukka Taponen", 19, 81, "mp-f3"], ["Alessandro Giusti", 19, 79, "mp-f3"],
      ["Taito Kato", 18, 77, "art-f3"], ["Maciej Gładysz", 18, 80, "art-f3"], ["Kian Le", 18, 76, "art-f3"],
      ["Hiyu Yamakoshi", 19, 78, "var-f3"], ["Enzo Deligny", 18, 79, "var-f3"], ["Bruno Del Pino", 20, 80, "var-f3"],
      ["Pedro Clerot", 19, 78, "rodin-f3"], ["Brando Badoer", 19, 80, "rodin-f3"], ["Cameron Ho", 18, 76, "rodin-f3"],
      ["Louis Sharp", 18, 78, "prema-f3"], ["James Wharton", 19, 80, "prema-f3"], ["Jesse Carrasquedo", 18, 77, "prema-f3"],
      ["Wiktor Shin", 18, 76, "hitech-f3"], ["Fionn McLaughlin", 18, 77, "hitech-f3"], ["Jin Nakamura", 19, 79, "hitech-f3"],
      ["Salim Hanna", 18, 75, "aix-f3"], ["Yevan David", 18, 76, "aix-f3"], ["Fernando Barrichello", 18, 77, "aix-f3"],
      ["Nicola Lacorte", 18, 76, "dams-f3"], ["Nandhavud Bhirombhakdi", 19, 75, "dams-f3"], ["Gerrard Xie", 19, 78, "dams-f3"]
    ]
  }
};
