const MOTORSPORT_SERIES_SEEDS = {
  f1: {
    name: "Campeonato Mundial de Fórmula 1",
    shortName: "FÓRMULA 1",
    seatsPerTeam: 2,
    maxDriverAge: 40,
    teams: [
      ["mercedes", "Mercedes", 92, "#00A19C"], ["ferrari", "Ferrari", 91, "#E8002D"], ["mclaren", "McLaren", 94, "#FF8000"],
      ["redbull", "Red Bull Racing", 90, "#3671C6"], ["racingbulls", "Racing Bulls", 78, "#6692FF"], ["alpine", "Alpine", 75, "#FF87BC"],
      ["haas", "Haas F1 Team", 76, "#B6BABD"], ["audi", "Audi", 79, "#F50537"], ["williams", "Williams", 82, "#1868DB"],
      ["astonmartin", "Aston Martin", 80, "#229971"], ["cadillac", "Cadillac", 72, "#C5A46D"]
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
      ["invicta", "Invicta Racing", 91, "#13B8A6"], ["hitech-f2", "Hitech TGR", 87, "#E8E8E8"], ["campos-f2", "Campos Racing", 90, "#E31937"],
      ["dams-f2", "DAMS Lucas Oil", 84, "#0057B8"], ["mp-f2", "MP Motorsport", 88, "#F26A21"], ["prema-f2", "PREMA Racing", 86, "#E10600"],
      ["rodin-f2", "Rodin Motorsport", 82, "#111111"], ["art-f2", "ART Grand Prix", 85, "#E8C547"], ["aix-f2", "AIX Racing", 77, "#7C3AED"],
      ["var-f2", "Van Amersfoort Racing", 79, "#F58220"], ["trident-f2", "Trident", 80, "#1C3F94"]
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
      ["campos-f3", "Campos Racing", 92, "#E31937"], ["trident-f3", "Trident", 90, "#1C3F94"], ["mp-f3", "MP Motorsport", 86, "#F26A21"],
      ["art-f3", "ART Grand Prix", 84, "#E8C547"], ["var-f3", "Van Amersfoort Racing", 83, "#F58220"], ["rodin-f3", "Rodin Motorsport", 82, "#111111"],
      ["prema-f3", "PREMA Racing", 85, "#E10600"], ["hitech-f3", "Hitech", 80, "#E8E8E8"], ["aix-f3", "AIX Racing", 76, "#7C3AED"],
      ["dams-f3", "DAMS Lucas Oil", 78, "#0057B8"]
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
  },
  wec: {
    name: "FIA World Endurance Championship · Hypercar", shortName: "WEC", seatsPerTeam: 3, maxDriverAge: 52,
    teams: [
      ["wec-ferrari", "Ferrari AF Corse", 94, "#E8002D"], ["wec-toyota", "Toyota Racing", 92, "#E50000"],
      ["wec-cadillac", "Cadillac Hertz Team JOTA", 89, "#C5A46D"], ["wec-bmw", "BMW M Team WRT", 88, "#0066B1"],
      ["wec-alpine", "Alpine Endurance Team", 85, "#1768E5"], ["wec-peugeot", "Peugeot TotalEnergies", 84, "#00A3E0"],
      ["wec-aston", "Aston Martin THOR Team", 83, "#229971"], ["wec-genesis", "Genesis Magma Racing", 82, "#FF4D00"]
    ],
    drivers: [
      ["Antonio Fuoco", 30, 92, "wec-ferrari"], ["Miguel Molina", 37, 88, "wec-ferrari"], ["Nicklas Nielsen", 29, 89, "wec-ferrari"],
      ["Kamui Kobayashi", 39, 91, "wec-toyota"], ["Nyck de Vries", 31, 89, "wec-toyota"], ["Mike Conway", 42, 87, "wec-toyota"],
      ["Will Stevens", 35, 87, "wec-cadillac"], ["Louis Delétraz", 29, 88, "wec-cadillac"], ["Norman Nato", 34, 86, "wec-cadillac"],
      ["Kevin Magnussen", 33, 88, "wec-bmw"], ["Raffaele Marciello", 31, 89, "wec-bmw"], ["Dries Vanthoor", 28, 88, "wec-bmw"],
      ["António Félix da Costa", 34, 88, "wec-alpine"], ["Charles Milesi", 25, 85, "wec-alpine"], ["Victor Martins", 25, 86, "wec-alpine"],
      ["Paul di Resta", 40, 85, "wec-peugeot"], ["Stoffel Vandoorne", 34, 86, "wec-peugeot"], ["Nick Cassidy", 32, 88, "wec-peugeot"],
      ["Harry Tincknell", 34, 85, "wec-aston"], ["Tom Gamble", 24, 83, "wec-aston"], ["Ross Gunn", 29, 84, "wec-aston"],
      ["André Lotterer", 44, 87, "wec-genesis"], ["Pipo Derani", 32, 86, "wec-genesis"], ["Mathys Jaubert", 21, 82, "wec-genesis"]
    ]
  },
  indycar: {
    name: "NTT IndyCar Series", shortName: "INDYCAR", seatsPerTeam: 2, maxDriverAge: 48,
    teams: [
      ["indy-penske", "Team Penske", 94, "#E10600"], ["indy-ganassi", "Chip Ganassi Racing", 93, "#1B5FAA"],
      ["indy-andretti", "Andretti Global", 89, "#E8C547"], ["indy-mclaren", "Arrow McLaren", 90, "#FF8000"],
      ["indy-msr", "Meyer Shank Racing", 85, "#EC008C"], ["indy-rahal", "Rahal Letterman Lanigan", 83, "#1A3C78"],
      ["indy-foyt", "A.J. Foyt Enterprises", 82, "#C8A45B"], ["indy-juncos", "Juncos Hollinger Racing", 79, "#66B032"]
    ],
    drivers: [
      ["Alex Palou", 29, 95, "indy-ganassi"], ["Scott Dixon", 46, 91, "indy-ganassi"], ["Josef Newgarden", 35, 92, "indy-penske"], ["Scott McLaughlin", 33, 91, "indy-penske"],
      ["Kyle Kirkwood", 27, 88, "indy-andretti"], ["Colton Herta", 26, 89, "indy-andretti"], ["Pato O'Ward", 27, 92, "indy-mclaren"], ["Christian Lundgaard", 27, 87, "indy-mclaren"],
      ["Felix Rosenqvist", 34, 86, "indy-msr"], ["Marcus Armstrong", 26, 84, "indy-msr"], ["Graham Rahal", 37, 84, "indy-rahal"], ["Louis Foster", 23, 83, "indy-rahal"],
      ["Santino Ferrucci", 28, 84, "indy-foyt"], ["David Malukas", 24, 85, "indy-foyt"], ["Conor Daly", 34, 81, "indy-juncos"], ["Sting Ray Robb", 25, 79, "indy-juncos"]
    ]
  },
  wrc: {
    name: "FIA World Rally Championship", shortName: "WRC", seatsPerTeam: 2, maxDriverAge: 48,
    teams: [
      ["wrc-toyota", "Toyota Gazoo Racing WRT", 94, "#E50000"], ["wrc-hyundai", "Hyundai Shell Mobis WRT", 91, "#00A7E1"],
      ["wrc-msport", "M-Sport Ford WRT", 84, "#5BC2E7"], ["wrc-toyota2", "Toyota Gazoo Racing WRT2", 82, "#7A7A7A"]
    ],
    drivers: [
      ["Elfyn Evans", 37, 92, "wrc-toyota"], ["Oliver Solberg", 24, 90, "wrc-toyota"],
      ["Thierry Neuville", 38, 92, "wrc-hyundai"], ["Adrien Fourmaux", 31, 87, "wrc-hyundai"],
      ["Josh McErlean", 27, 82, "wrc-msport"], ["Jon Armstrong", 31, 83, "wrc-msport"],
      ["Sami Pajari", 24, 84, "wrc-toyota2"], ["Takamoto Katsuta", 33, 86, "wrc-toyota2"]
    ]
  },
  formulae: {
    name: "ABB FIA Formula E World Championship", shortName: "FÓRMULA E", seatsPerTeam: 2, maxDriverAge: 45,
    teams: [
      ["fe-porsche", "Porsche Formula E Team", 93, "#D5001C"], ["fe-jaguar", "Jaguar TCS Racing", 91, "#00A19C"],
      ["fe-nissan", "Nissan Formula E Team", 90, "#E4002B"], ["fe-citroen", "Citroën Racing", 88, "#9B1B30"],
      ["fe-andretti", "Andretti Formula E", 87, "#D71920"], ["fe-dspenske", "DS Penske", 86, "#C9A227"],
      ["fe-mahindra", "Mahindra Racing", 82, "#DD1E35"], ["fe-envision", "Envision Racing", 84, "#45A834"],
      ["fe-cupra", "Cupra Kiro", 80, "#B36BFF"], ["fe-lola", "Lola Yamaha ABT", 79, "#2450A4"]
    ],
    drivers: [
      ["Pascal Wehrlein", 31, 92, "fe-porsche"], ["Nico Müller", 34, 86, "fe-porsche"], ["Mitch Evans", 32, 91, "fe-jaguar"], ["António Félix da Costa", 34, 90, "fe-jaguar"],
      ["Oliver Rowland", 34, 93, "fe-nissan"], ["Norman Nato", 34, 84, "fe-nissan"], ["Jean-Éric Vergne", 36, 89, "fe-citroen"], ["Nick Cassidy", 32, 91, "fe-citroen"],
      ["Jake Dennis", 31, 89, "fe-andretti"], ["Felipe Drugovich", 26, 86, "fe-andretti"], ["Maximilian Günther", 29, 87, "fe-dspenske"], ["Taylor Barnard", 22, 88, "fe-dspenske"],
      ["Edoardo Mortara", 39, 85, "fe-mahindra"], ["Nyck de Vries", 31, 87, "fe-mahindra"], ["Sébastien Buemi", 37, 87, "fe-envision"], ["Joel Eriksson", 28, 82, "fe-envision"],
      ["Josep Maria Martí", 21, 83, "fe-cupra"], ["Dan Ticktum", 27, 86, "fe-cupra"], ["Lucas di Grassi", 42, 85, "fe-lola"], ["Zane Maloney", 22, 84, "fe-lola"]
    ]
  }
};
