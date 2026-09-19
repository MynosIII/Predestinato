const CRUCIAL_GAME_DEFINITIONS = {
  "crucial-enduro": { source: "Enduro Game", title: "La carrera de tu vida", lead: "Adelantá 12 autos en 30 segundos. Cambiá de carril con los botones o las flechas ← →; el tercer contacto termina la carrera. Para ganar un evento de prestigio, terminá con menos de 2 contactos." },
  "crucial-aim": { source: "Aim Trainer", title: "Puntos de frenada", lead: "Tocá o hacé clic en 12 blancos antes de que desaparezcan. Se achican y duran cada vez menos: de 1,18 a 0,76 segundos. Fallar un clic o dejar pasar un blanco suma un error; el tercero termina la prueba." },
  "crucial-dodge": { source: "Side-Stepping Dodge Game", title: "Sobrevivir al tráfico", lead: "Superá 14 sectores evitando el carril que dice INCIDENTE. Usá los botones o las teclas 1, 2 y 3 para elegir izquierda, centro o derecha. Cada sector dura menos de un segundo; el tercer error termina la prueba." },
  "crucial-falling": { source: "Falling Objects", title: "Ventana de energía", lead: "Resolvé 14 señales: elegí el carril de RECUPERAR y evitá el de ALERTA. Usá los botones o las teclas 1, 2 y 3. Tenés menos de un segundo por señal; el tercer error termina la prueba." },
  "crucial-fourline": { source: "Four In Line", title: "Duelo en el muro", lead: "Sos rojo y jugás primero contra la IA blanca. Elegí una columna: tu ficha cae al espacio libre más bajo. Ganás al conectar 4 fichas en horizontal, vertical o diagonal. No hay reloj; un tablero lleno sin ganador es empate." },
  "crucial-grid": { source: "Grid Clicker", title: "Tablero de emergencia", lead: "Tocá o hacé clic en la casilla con ● hasta completar 12 comandos. Cada señal dura entre 0,95 y 0,57 segundos. Una casilla equivocada o una señal vencida suma un fallo; el tercero termina la prueba." },
  "crucial-stroop": { source: "Stroop Effect Test", title: "Código de banderas", lead: "Elegí el color de la tinta, no la palabra escrita. Por ejemplo, ROJO escrito en azul se responde AZUL. Acertá 10 señales: el tiempo baja de 1,7 a 0,8 segundos por señal. Una respuesta incorrecta o fuera de tiempo termina la prueba." }
};

const CRUCIAL_MONACO_PATH = "M118.34 246.687c-5.14.774-6.994 2.392-9.853 7.317-4.586 7.898-9.192 18.211-11.413 27.357-2.486 10.243-2.829 25.557-1.95 39.458.445 7.034 2.23 10.04 8.243 12.045 7.17 2.387 8.339 2.488 9.949 9.801 1.61 7.319 6.389 33.36 8.047 42.434 1.188 6.495 2.042 8.91-3.805 11.704-6.436 3.07-7.9 3.95-6.729 9.07 1.17 5.12 6.805 23.714 11.023 30.435 11.51 18.336 19.262 23.945 27.311 26.726 5.165 1.784 11.935 2.284 13.315 7.946 1.317 5.416 1.181 7.937-2.341 9.074-13.167 4.244-26.043 5.56-38.334 5.268-4.24-.102-4.829-.294-4.245-5.56.442-3.967.44-9.514-3.803-14.047-3.322-3.553-10.24-13.756-16.093-28.531-9.486-23.955-16.97-48.602-19.168-60.132-2.924-15.363-5.422-36.152-6.435-49.746-1.903-25.458-.928-45.988 3.217-55.89 5.267-12.585 6.437-17.12 5.999-21.07-.878-7.9-.355-10.97 4.242-12.437 14.192-4.535 27.36-4.242 37.456-5.852 10.094-1.609 27.134-4.495 33.651-6.439 8.34-2.486 23.423-7.227 36.577-9.363 11.704-1.903 21.801-3.073 32.774-8.34 6.195-2.974 21.8-11.119 28.384-13.169 6.585-2.046 18.713-4.606 25.75-6.143 8.048-1.759 17.221-3.118 23.994-4.534 9.32-1.953 25.118-13.113 27.46-27.898 2.535-15.996-2.563-24.582-12.876-33.749-7.022-6.243-11.658-11.657-12.68-15.461-1.987-7.38.472-12.368 3.803-16.97 4.974-6.877 50.625-68.034 53.99-72.277 3.366-4.244 6.436-3.658 9.95-.88 3.509 2.783 7.415 5.432 7.023 10.39-.438 5.56-.515 9.95 1.757 13.607 2.632 4.244 3.365 5.121 6.585 9.51 2.136 2.914 3.949 5.707 5.121 9.51 1.097 3.565 6.103 5.143 8.922 2.633 2.632-2.341 3.073-6.585-.876-9.51-1.636-1.211-3.58-2.506-5.269-5.12-2.926-4.537-5.415-7.9-7.168-10.681-1.389-2.204-3.13-11.026 2.778-12.73 8.632-2.487 19.607-5.853 25.31-7.608 2.719-.835 11.123-.146 11.123 8.34 0 8.485-.294 17.848-1.17 25.896-.394 3.597-3.482 47.7-22.192 77.593-23.132 36.952-62.28 63.471-70.912 68.28-19.604 10.923-39.682 17.952-46.525 19.703-12.584 3.218-28.287 4.485-42.725 6.437-3.529.476-5.299 3.87-5.074 5.463.586 4.098-.946 5.21-4.484 5.852-8.585 1.563-10.73 2.731-12.486-.388-1.8-3.2-3.085-2.424-7.805-1.759-15.215 2.147-86.663 12.827-97.344 14.435z";
const CRUCIAL_INDY_PATH = "M134.043 103.495c-.5-55.97 38.307-86.52 75.633-87.39C244.26 15.298 258.888 15 284.058 15c32.812 0 76.01 28.08 76.887 83.586.688 43.635 4.257 245.788 5.008 300.47.637 46.392-34.937 81.376-67.62 83.463-28.792 1.839-62.36 2.641-84.4 2.454-28.801-.244-75.384-24.793-75.884-82.972-.337-39.29-3.645-258.249-4.006-298.506z";

const CRUCIAL_FOURLINE_COLUMNS = 7;
const CRUCIAL_FOURLINE_ROWS = 6;
const CRUCIAL_FOURLINE_ORDER = [3, 2, 4, 1, 5, 0, 6];

function crucialFourLineAvailableRow(board, column) {
  return board[column]?.findIndex((cell) => cell === 0) ?? -1;
}

function crucialFourLineWinner(board, player) {
  const directions = [[1, 0], [0, 1], [1, 1], [1, -1]];
  for (let column = 0; column < CRUCIAL_FOURLINE_COLUMNS; column += 1) {
    for (let row = 0; row < CRUCIAL_FOURLINE_ROWS; row += 1) {
      if (board[column][row] !== player) continue;
      for (const [dc, dr] of directions) {
        let connected = 1;
        for (let step = 1; step < 4; step += 1) {
          const nextColumn = column + dc * step;
          const nextRow = row + dr * step;
          if (nextColumn < 0 || nextColumn >= CRUCIAL_FOURLINE_COLUMNS || nextRow < 0 || nextRow >= CRUCIAL_FOURLINE_ROWS || board[nextColumn][nextRow] !== player) break;
          connected += 1;
        }
        if (connected >= 4) return true;
      }
    }
  }
  return false;
}

function crucialFourLineValidMoves(board) {
  return CRUCIAL_FOURLINE_ORDER.filter((column) => crucialFourLineAvailableRow(board, column) >= 0);
}

function crucialFourLineWindowScore(cells, aiPlayer, humanPlayer) {
  const aiCount = cells.filter((cell) => cell === aiPlayer).length;
  const humanCount = cells.filter((cell) => cell === humanPlayer).length;
  const emptyCount = 4 - aiCount - humanCount;
  if (aiCount && humanCount) return 0;
  if (aiCount === 3 && emptyCount === 1) return 90;
  if (aiCount === 2 && emptyCount === 2) return 16;
  if (aiCount === 1 && emptyCount === 3) return 2;
  if (humanCount === 3 && emptyCount === 1) return -110;
  if (humanCount === 2 && emptyCount === 2) return -18;
  if (humanCount === 1 && emptyCount === 3) return -2;
  return 0;
}

function crucialFourLineEvaluate(board, aiPlayer = 2, humanPlayer = 1) {
  let score = board[3].reduce((total, cell) => total + (cell === aiPlayer ? 7 : cell === humanPlayer ? -6 : 0), 0);
  const directions = [[1, 0], [0, 1], [1, 1], [1, -1]];
  for (let column = 0; column < CRUCIAL_FOURLINE_COLUMNS; column += 1) {
    for (let row = 0; row < CRUCIAL_FOURLINE_ROWS; row += 1) {
      for (const [dc, dr] of directions) {
        const endColumn = column + dc * 3;
        const endRow = row + dr * 3;
        if (endColumn < 0 || endColumn >= CRUCIAL_FOURLINE_COLUMNS || endRow < 0 || endRow >= CRUCIAL_FOURLINE_ROWS) continue;
        const cells = Array.from({ length: 4 }, (_, step) => board[column + dc * step][row + dr * step]);
        score += crucialFourLineWindowScore(cells, aiPlayer, humanPlayer);
      }
    }
  }
  return score;
}

function crucialFourLineBestMove(board, depth = 4, aiPlayer = 2, humanPlayer = 1) {
  const search = (remainingDepth, maximizing, alpha, beta) => {
    if (crucialFourLineWinner(board, aiPlayer)) return 100000 + remainingDepth;
    if (crucialFourLineWinner(board, humanPlayer)) return -100000 - remainingDepth;
    const validMoves = crucialFourLineValidMoves(board);
    if (!validMoves.length) return 0;
    if (remainingDepth <= 0) return crucialFourLineEvaluate(board, aiPlayer, humanPlayer);
    if (maximizing) {
      let best = -Infinity;
      for (const column of validMoves) {
        const row = crucialFourLineAvailableRow(board, column);
        board[column][row] = aiPlayer;
        best = Math.max(best, search(remainingDepth - 1, false, alpha, beta));
        board[column][row] = 0;
        alpha = Math.max(alpha, best);
        if (alpha >= beta) break;
      }
      return best;
    }
    let best = Infinity;
    for (const column of validMoves) {
      const row = crucialFourLineAvailableRow(board, column);
      board[column][row] = humanPlayer;
      best = Math.min(best, search(remainingDepth - 1, true, alpha, beta));
      board[column][row] = 0;
      beta = Math.min(beta, best);
      if (alpha >= beta) break;
    }
    return best;
  };

  const validMoves = crucialFourLineValidMoves(board);
  let bestColumn = validMoves[0] ?? -1;
  let bestScore = -Infinity;
  for (const column of validMoves) {
    const row = crucialFourLineAvailableRow(board, column);
    board[column][row] = aiPlayer;
    const score = search(Math.max(0, depth - 1), false, -Infinity, Infinity);
    board[column][row] = 0;
    if (score > bestScore) {
      bestScore = score;
      bestColumn = column;
    }
  }
  return bestColumn;
}

function crucialFourLineDepth(context = {}) {
  if (/FÓRMULA 1|INDYCAR/i.test(context.route ?? "") || ["monaco", "indy500"].includes(context.eventId)) return 5;
  if ((context.season ?? 1) >= 5 || (context.rating ?? 50) >= 72) return 4;
  return 3;
}

function crucialVehicleProfileFor({ discipline = "karting", eventId = "", route = "" } = {}) {
  if (eventId === "indy500" || /INDYCAR/i.test(route)) return { id: "indy", label: "INDYCAR", width: 0.9, length: 1.75, openWheel: true };
  if (/FÓRMULA 1/i.test(route)) return { id: "f1", label: "FÓRMULA 1", width: 1, length: 1.9, openWheel: true };
  if (discipline === "formula") return { id: "formula", label: "MONOPLAZA", width: 0.92, length: 1.78, openWheel: true };
  if (discipline === "endurance") return { id: "prototype", label: "PROTOTIPO", width: 1.08, length: 1.62, canopy: true };
  if (discipline === "touring") return { id: "touring", label: "TURISMO", width: 1.06, length: 1.5 };
  if (discipline === "rally") return { id: "rally", label: "RALLY", width: 1.05, length: 1.46 };
  if (discipline === "rallyraid") return { id: "raid", label: "RALLY-RAID", width: 1.15, length: 1.42 };
  return { id: "kart", label: "KART", width: 1.12, length: 1.25, kart: true };
}

function crucialTrackProfileFor({ eventId = "", discipline = "karting" } = {}) {
  if (eventId === "indy500") return { id: "oval", label: "INDIANAPOLIS MOTOR SPEEDWAY · ÓVALO", path: CRUCIAL_INDY_PATH, surface: "oval" };
  if (eventId === "monaco") return { id: "monaco", label: "CIRCUITO DE MÓNACO", path: CRUCIAL_MONACO_PATH, surface: "street" };
  if (eventId === "macau") return { id: "street", label: "CIRCUITO URBANO DE GUIA", path: "M80 410L100 130 180 50 420 80 380 190 260 220 330 340 240 460Z", surface: "street" };
  if (eventId === "lemans") return { id: "lemans", label: "CIRCUIT DE LA SARTHE", path: "M95 390L130 80 390 65 435 170 365 215 425 390 300 460 130 445Z", surface: "endurance" };
  if (["rally", "rallyraid"].includes(discipline)) return { id: "stage", label: discipline === "rallyraid" ? "ESPECIAL DE RALLY-RAID" : "TRAMO CRONOMETRADO", path: "M80 430C170 390 80 300 190 270S370 230 300 150 410 90 430 45", surface: "loose" };
  return { id: "circuit", label: discipline === "karting" ? "KARTÓDROMO" : "CIRCUITO PERMANENTE", path: "M110 420C55 285 85 105 240 65S455 165 390 285 310 470 110 420Z", surface: "circuit" };
}

function crucialEnduroOutcome(passed, collisions, remainingSeconds, goal = 12) {
  const completion = Math.min(1, passed / goal);
  const score = Math.max(2, Math.min(10, 3.5 + completion * 5.5 + Math.max(0, remainingSeconds) * 0.06 - collisions * 1.15));
  return {
    type: "crucial-enduro",
    completed: passed >= goal,
    score,
    positions: Math.max(-2, Math.min(4, Math.round(completion * 5 - collisions * 1.4))),
    incident: collisions >= 2,
    label: passed >= goal ? "Tráfico superado" : collisions >= 3 ? "El auto no llegó" : "La bandera cayó antes",
    copy: `Completaste ${passed} de ${goal} adelantamientos y sufriste ${collisions} ${collisions === 1 ? "contacto" : "contactos"}.`
  };
}

const CrucialGames = (() => {
  let cleanupTasks = [];
  let finishCallback = null;
  let activePlay = null;

  function schedule(callback, delay) {
    const id = window.setTimeout(callback, delay);
    cleanupTasks.push(() => window.clearTimeout(id));
    return id;
  }

  function on(target, event, handler, options) {
    target.addEventListener(event, handler, options);
    cleanupTasks.push(() => target.removeEventListener(event, handler, options));
  }

  function stop() {
    cleanupTasks.splice(0).forEach((task) => task());
  }

  function finish(result) {
    const callback = finishCallback;
    finishCallback = null;
    stop();
    activePlay?.querySelectorAll("button").forEach((button) => { button.disabled = true; });
    callback?.(result);
  }

  function mapMarkup(track, vehicle) {
    return `<aside class="crucial-context"><div><span>TRAZADO</span><strong>${track.label}</strong><small>VEHÍCULO · ${vehicle.label}</small></div><svg viewBox="0 0 500 500" role="img" aria-label="Mapa de ${track.label}"><path class="crucial-track-shadow" d="${track.path}"></path><path d="${track.path}"></path><circle cx="118" cy="247" r="12"></circle></svg></aside>`;
  }

  function shell(root, definition, context) {
    const vehicle = crucialVehicleProfileFor(context);
    const track = crucialTrackProfileFor(context);
    root.classList.remove("is-playing");
    root.innerHTML = `${mapMarkup(track, vehicle)}<div class="crucial-brief"><span>MOMENTO CRUCIAL</span><strong>${definition.title}</strong><p>${definition.lead}</p></div><div class="crucial-play" data-crucial-play></div>`;
    return { play: root.querySelector("[data-crucial-play]"), vehicle, track };
  }

  function startButton(play, label, callback) {
    play.innerHTML = `<button class="reaction-button crucial-start" type="button">${label}</button>`;
    const button = play.querySelector("button");
    on(button, "click", callback);
  }

  function drawVehicle(ctx, x, y, scale, color, profile, player = false) {
    const width = 26 * scale * profile.width;
    const height = width * profile.length;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(0,0,0,.35)";
    ctx.fillRect(-width * .58, height * .38, width * 1.16, height * .18);
    if (profile.kart) {
      ctx.fillStyle = "#14151a";
      ctx.fillRect(-width * .68, -height * .28, width * .28, height * .3);
      ctx.fillRect(width * .4, -height * .28, width * .28, height * .3);
      ctx.fillRect(-width * .68, height * .2, width * .28, height * .3);
      ctx.fillRect(width * .4, height * .2, width * .28, height * .3);
      ctx.fillStyle = color;
      ctx.fillRect(-width * .4, -height * .48, width * .8, height * .88);
      ctx.fillStyle = player ? "#f4f4f5" : "#191a20";
      ctx.beginPath(); ctx.arc(0, -height * .05, width * .28, 0, Math.PI * 2); ctx.fill();
    } else if (profile.openWheel) {
      ctx.fillStyle = "#0f1014";
      [[-.68,-.3],[.48,-.3],[-.68,.2],[.48,.2]].forEach(([px, py]) => ctx.fillRect(width * px, height * py, width * .2, height * .26));
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -height * .58); ctx.lineTo(width * .34, -height * .25); ctx.lineTo(width * .28, height * .45); ctx.lineTo(-width * .28, height * .45); ctx.lineTo(-width * .34, -height * .25); ctx.closePath(); ctx.fill();
      ctx.fillRect(-width * .62, -height * .5, width * 1.24, height * .08);
      ctx.fillRect(-width * .5, height * .36, width, height * .1);
      ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(0, -height * .02, width * .19, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.roundRect(-width * .5, -height * .52, width, height, Math.max(3, width * .16)); ctx.fill();
      ctx.fillStyle = "#17202d";
      ctx.fillRect(-width * .34, -height * .2, width * .68, height * .37);
      if (profile.canopy) { ctx.beginPath(); ctx.ellipse(0, -height * .08, width * .25, height * .22, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = player ? "#f8fafc" : "#ff3b30";
      ctx.fillRect(-width * .38, height * .34, width * .18, height * .06);
      ctx.fillRect(width * .2, height * .34, width * .18, height * .06);
    }
    ctx.restore();
  }

  function runEnduro(play, context, vehicle, track) {
    play.innerHTML = `<div class="crucial-hud"><span>ADELANTAMIENTOS <b data-passed>0/12</b></span><span>TIEMPO <b data-time>30.0</b></span><span>CONTACTOS <b data-hits>0/3</b></span></div><canvas class="crucial-enduro-canvas" width="420" height="500" aria-label="Carrera Enduro en ${track.label}"></canvas><div class="crucial-drive-controls"><button type="button" data-lane="0">IZQUIERDA</button><button type="button" data-lane="1">CENTRO</button><button type="button" data-lane="2">DERECHA</button></div>`;
    const canvas = play.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const state = { lane: 1, passed: 0, hits: 0, remaining: 30, cars: [], spawn: .45, running: true, last: performance.now(), road: 0 };
    let animationFrameId = 0;
    cleanupTasks.push(() => window.cancelAnimationFrame(animationFrameId));
    const buttons = [...play.querySelectorAll("[data-lane]")];
    const changeLane = (lane) => { state.lane = Math.max(0, Math.min(2, lane)); buttons.forEach((button) => button.classList.toggle("is-active", Number(button.dataset.lane) === state.lane)); };
    buttons.forEach((button) => on(button, "click", () => changeLane(Number(button.dataset.lane))));
    const keyHandler = (event) => {
      if (["ArrowLeft", "ArrowRight"].includes(event.key)) event.preventDefault();
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") changeLane(state.lane - 1);
      if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") changeLane(state.lane + 1);
    };
    on(window, "keydown", keyHandler);
    changeLane(1);

    function drawRoad() {
      const w = canvas.width, h = canvas.height;
      const sky = ctx.createLinearGradient(0, 0, 0, 135);
      if (track.surface === "street") { sky.addColorStop(0, "#1b2638"); sky.addColorStop(1, "#6b7f94"); }
      else { sky.addColorStop(0, "#1f6db2"); sky.addColorStop(1, "#9bd2ef"); }
      ctx.fillStyle = sky; ctx.fillRect(0, 0, w, 135);
      ctx.fillStyle = track.surface === "street" ? "#595c62" : track.surface === "loose" ? "#a56b36" : "#3d842d";
      ctx.fillRect(0, 135, w, h - 135);
      const curve = track.id === "oval" ? Math.sin(state.road * .35) * 34 : track.id === "monaco" ? Math.sin(state.road * 1.7) * 52 : Math.sin(state.road * .65) * 42;
      const topCenter = w / 2 + curve;
      ctx.fillStyle = "#34363c";
      ctx.beginPath(); ctx.moveTo(topCenter - 55, 120); ctx.lineTo(topCenter + 55, 120); ctx.lineTo(w - 38, h); ctx.lineTo(38, h); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = track.surface === "street" ? "#f3f4f6" : "#d92f2b"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(topCenter - 55, 120); ctx.lineTo(38, h); ctx.moveTo(topCenter + 55, 120); ctx.lineTo(w - 38, h); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 2; ctx.setLineDash([16, 22]);
      [1, 2].forEach((lane) => { const bottom = 38 + (w - 76) * lane / 3; const top = topCenter - 55 + 110 * lane / 3; ctx.beginPath(); ctx.moveTo(top, 120); ctx.lineTo(bottom, h); ctx.stroke(); });
      ctx.setLineDash([]);
      if (track.surface === "street") {
        ctx.fillStyle = "#24262b";
        for (let index = 0; index < 7; index += 1) { const y = 145 + index * 54; ctx.fillRect(0, y, 38, 40); ctx.fillRect(w - 38, y - 18, 38, 45); }
      }
    }

    function laneX(lane, y) {
      const progress = Math.max(0, Math.min(1, (y - 120) / 380));
      return canvas.width / 2 + (lane - 1) * (34 + progress * 82);
    }

    function draw() {
      drawRoad();
      [...state.cars].sort((a, b) => a.y - b.y).forEach((car) => {
        const scale = .35 + Math.max(0, car.y - 110) / 390 * 1.05;
        drawVehicle(ctx, laneX(car.lane, car.y), car.y, scale, car.color, vehicle, false);
      });
      drawVehicle(ctx, laneX(state.lane, 438), 438, 1.35, "#e10600", vehicle, true);
    }

    function end() {
      if (!state.running) return;
      state.running = false;
      finish(crucialEnduroOutcome(state.passed, state.hits, state.remaining));
    }

    function frame(now) {
      if (!state.running) return;
      const dt = Math.min(.05, (now - state.last) / 1000);
      state.last = now;
      state.remaining -= dt;
      state.spawn -= dt;
      state.road += dt * 2.5;
      if (state.spawn <= 0 && state.passed + state.cars.length < 12) {
        state.cars.push({ lane: Math.floor(Math.random() * 3), y: 105, color: ["#f2b705", "#29a6df", "#eef0f3", "#50bd69"][Math.floor(Math.random() * 4)] });
        state.spawn = .75 + Math.random() * .45;
      }
      state.cars.forEach((car) => { car.y += dt * (155 + state.passed * 4); });
      state.cars = state.cars.filter((car) => {
        if (car.y < 425) return true;
        if (car.lane === state.lane) state.hits += 1;
        else state.passed += 1;
        return false;
      });
      play.querySelector("[data-passed]").textContent = `${state.passed}/12`;
      play.querySelector("[data-time]").textContent = Math.max(0, state.remaining).toFixed(1);
      play.querySelector("[data-hits]").textContent = `${state.hits}/3`;
      draw();
      if (state.passed >= 12 || state.hits >= 3 || state.remaining <= 0) { end(); return; }
      animationFrameId = window.requestAnimationFrame(frame);
    }
    animationFrameId = window.requestAnimationFrame(frame);
  }

  function runAim(play) {
    play.innerHTML = `<div class="crucial-hud"><span>REFERENCIAS <b data-score>0/12</b></span><span>ERRORES <b data-misses>0/3</b></span></div><div class="crucial-target-arena" data-arena></div>`;
    const arena = play.querySelector("[data-arena]");
    let score = 0, misses = 0, current = null, timer = null;
    function conclude() {
      finish({ type: "crucial-aim", completed: score >= 12, score: Math.max(2, Math.min(10, 3 + score * .58 - misses)), positions: Math.max(-2, Math.min(4, Math.round(score / 3 - misses))), incident: false, label: score >= 12 ? "Referencias clavadas" : "Faltó precisión", copy: `Acertaste ${score} de 12 referencias con ${misses} ${misses === 1 ? "error" : "errores"}.` });
    }
    function spawn() {
      if (score >= 12 || misses >= 3) { conclude(); return; }
      current?.remove();
      const target = document.createElement("button");
      target.type = "button"; target.className = "crucial-target"; target.setAttribute("aria-label", "Marcar referencia");
      target.style.left = `clamp(44px, ${8 + Math.random() * 80}%, calc(100% - 44px))`; target.style.top = `${14 + Math.random() * 68}%`;
      target.style.setProperty("--target-size", `${72 - score * 2}px`);
      arena.append(target); current = target;
      on(target, "click", (event) => { event.stopPropagation(); window.clearTimeout(timer); score += 1; play.querySelector("[data-score]").textContent = `${score}/12`; spawn(); });
      timer = schedule(() => { misses += 1; play.querySelector("[data-misses]").textContent = `${misses}/3`; spawn(); }, Math.max(620, 1180 - score * 38));
    }
    on(arena, "click", () => { misses += 1; play.querySelector("[data-misses]").textContent = `${misses}/3`; if (misses >= 3) conclude(); });
    spawn();
  }

  function runLaneSequence(play, type) {
    const isDodge = type === "dodge";
    play.innerHTML = `<div class="crucial-hud"><span>${isDodge ? "SECTORES" : "ENERGÍA"} <b data-score>0/14</b></span><span>ERRORES <b data-errors>0/3</b></span></div><div class="crucial-lane-arena ${isDodge ? "is-dodge" : "is-energy"}"><div class="crucial-lane-obstacles" data-obstacles></div><div class="crucial-lane-player" data-player></div></div><div class="crucial-drive-controls"><button type="button" data-lane="0">IZQUIERDA</button><button type="button" data-lane="1">CENTRO</button><button type="button" data-lane="2">DERECHA</button></div>`;
    let lane = 1, round = 0, score = 0, errors = 0;
    const buttons = [...play.querySelectorAll("[data-lane]")];
    const player = play.querySelector("[data-player]");
    const choose = (next) => { lane = next; player.style.left = `${16.667 + lane * 33.333}%`; buttons.forEach((button) => button.classList.toggle("is-active", Number(button.dataset.lane) === lane)); };
    buttons.forEach((button) => on(button, "click", () => choose(Number(button.dataset.lane))));
    on(window, "keydown", (event) => {
      if (["1", "2", "3"].includes(event.key)) { event.preventDefault(); choose(Number(event.key) - 1); }
    });
    choose(1);
    function conclude() {
      const label = isDodge ? (errors ? "Tráfico con roces" : "Tráfico limpio") : (score >= 10 ? "Energía recuperada" : "Gestión incompleta");
      finish({ type: `crucial-${type}`, completed: round >= 14 && errors < 3, score: Math.max(2, Math.min(10, 3 + score * .5 - errors * .7)), positions: Math.max(-2, Math.min(4, Math.round(score / 4 - errors))), incident: errors >= 2, label, copy: `${score} de 14 secuencias correctas y ${errors} ${errors === 1 ? "error" : "errores"}.` });
    }
    function next() {
      if (round >= 14 || errors >= 3) { conclude(); return; }
      round += 1;
      const obstacleLane = Math.floor(Math.random() * 3);
      const useful = isDodge ? false : Math.random() > .36;
      const obstacle = play.querySelector("[data-obstacles]");
      obstacle.innerHTML = `<i class="${useful ? "is-useful" : "is-danger"}" style="left:${16.667 + obstacleLane * 33.333}%">${isDodge ? "INCIDENTE" : useful ? "RECUPERAR" : "ALERTA"}</i>`;
      schedule(() => {
        const correct = isDodge ? lane !== obstacleLane : useful ? lane === obstacleLane : lane !== obstacleLane;
        if (correct) score += 1; else errors += 1;
        play.querySelector("[data-score]").textContent = `${score}/14`;
        play.querySelector("[data-errors]").textContent = `${errors}/3`;
        next();
      }, Math.max(480, 820 - round * 16));
    }
    next();
  }

  function runFourLine(play, context) {
    play.innerHTML = `<div class="crucial-hud"><span>VOS <b>ROJO</b></span><span>RIVAL <b>BLANCO · IA</b></span><span>TURNO <b data-turn>VOS</b></span></div><div class="crucial-fourline" data-board aria-label="Tablero estratégico de siete columnas"></div><p class="skill-instruction">Elegí una columna. La IA analiza la posición y responde después de cada decisión.</p>`;
    const columns = 7, rows = 6, board = Array.from({ length: columns }, () => Array(rows).fill(0));
    const boardEl = play.querySelector("[data-board]");
    const turnLabel = play.querySelector("[data-turn]");
    const aiDepth = crucialFourLineDepth(context);
    let thinking = false;
    let completed = false;
    function render() {
      boardEl.classList.toggle("is-thinking", thinking);
      boardEl.innerHTML = Array.from({ length: columns }, (_, column) => `<button type="button" data-column="${column}" aria-label="Columna ${column + 1}, de abajo hacia arriba: ${board[column].map((cell) => cell === 1 ? "rojo" : cell === 2 ? "blanco" : "vacío").join(", ")}"${thinking || completed || crucialFourLineAvailableRow(board, column) < 0 ? " disabled" : ""}>${Array.from({ length: rows }, (_, visualRow) => { const row = rows - 1 - visualRow; return `<i class="player-${board[column][row]}"></i>`; }).join("")}</button>`).join("");
    }
    function rowFor(column) { return crucialFourLineAvailableRow(board, column); }
    function won(column, row, player) {
      return [[1,0],[0,1],[1,1],[1,-1]].some(([dc, dr]) => {
        let count = 1;
        [-1, 1].forEach((direction) => { for (let step = 1; step < 4; step += 1) { const c = column + dc * step * direction, r = row + dr * step * direction; if (c < 0 || c >= columns || r < 0 || r >= rows || board[c][r] !== player) break; count += 1; } });
        return count >= 4;
      });
    }
    function finishDuel(outcome) {
      completed = true;
      const win = outcome === 1, draw = outcome === 0;
      turnLabel.textContent = win ? "GANASTE" : draw ? "EMPATE" : "GANÓ EL RIVAL";
      render();
      finish({ type: "crucial-fourline", completed: win, score: win ? 9.2 : draw ? 6.2 : 3.4, positions: win ? 3 : draw ? 0 : -1, incident: false, label: win ? "Ganaste la batalla estratégica" : draw ? "Estrategias igualadas" : "El rival leyó tu estrategia", copy: win ? "Conectaste cuatro fichas antes que el rival." : draw ? "El tablero se llenó sin una línea de cuatro." : "El rival conectó primero cuatro fichas." });
    }
    function aiMove() {
      const valid = Array.from({ length: columns }, (_, column) => column).filter((column) => rowFor(column) >= 0);
      if (!valid.length) { finishDuel(0); return; }
      const choice = crucialFourLineBestMove(board, aiDepth);
      const row = rowFor(choice); board[choice][row] = 2; render();
      if (won(choice, row, 2)) { finishDuel(2); return; }
      if (!crucialFourLineValidMoves(board).length) { finishDuel(0); return; }
      thinking = false;
      turnLabel.textContent = "VOS";
      render();
    }
    on(boardEl, "click", (event) => {
      if (thinking || completed) return;
      const button = event.target.closest("[data-column]");
      if (!button) return;
      const column = Number(button.dataset.column), row = rowFor(column);
      if (row < 0) return;
      board[column][row] = 1; render();
      if (won(column, row, 1)) { finishDuel(1); return; }
      if (!crucialFourLineValidMoves(board).length) { finishDuel(0); return; }
      thinking = true;
      turnLabel.textContent = "IA CALCULANDO";
      render();
      schedule(aiMove, 420);
    });
    render();
  }

  function runGrid(play) {
    play.innerHTML = `<div class="crucial-hud"><span>COMANDOS <b data-score>0/12</b></span><span>FALLOS <b data-errors>0/3</b></span></div><div class="crucial-grid" data-grid></div>`;
    const grid = play.querySelector("[data-grid]");
    grid.innerHTML = Array.from({ length: 16 }, (_, index) => `<button type="button" data-cell="${index}" aria-label="Comando ${index + 1}"></button>`).join("");
    let active = -1, score = 0, errors = 0, timer = null;
    function conclude() {
      finish({ type: "crucial-grid", completed: score >= 12, score: Math.max(2, Math.min(10, 3 + score * .55 - errors)), positions: Math.max(-2, Math.min(4, Math.round(score / 3 - errors))), incident: false, label: score >= 12 ? "Tablero bajo control" : "Sistemas inestables", copy: `Resolviste ${score} de 12 comandos con ${errors} ${errors === 1 ? "fallo" : "fallos"}.` });
    }
    function activate() {
      if (score >= 12 || errors >= 3) { conclude(); return; }
      [...grid.children].forEach((cell, index) => {
        cell.classList.remove("is-active", "is-error");
        cell.setAttribute("aria-label", `Comando ${index + 1}`);
        cell.textContent = "";
      });
      let next; do next = Math.floor(Math.random() * 16); while (next === active);
      active = next; grid.children[active].classList.add("is-active");
      grid.children[active].textContent = "●";
      grid.children[active].setAttribute("aria-label", `Comando ${active + 1}: activar ahora`);
      timer = schedule(() => { errors += 1; play.querySelector("[data-errors]").textContent = `${errors}/3`; activate(); }, Math.max(430, 950 - score * 35));
    }
    on(grid, "click", (event) => {
      const button = event.target.closest("[data-cell]"); if (!button) return;
      window.clearTimeout(timer);
      if (Number(button.dataset.cell) === active) score += 1;
      else { errors += 1; button.classList.add("is-error"); }
      play.querySelector("[data-score]").textContent = `${score}/12`;
      play.querySelector("[data-errors]").textContent = `${errors}/3`;
      activate();
    });
    activate();
  }

  function runStroop(play) {
    const colors = [{name:"ROJO",hex:"#ff3b30"},{name:"AZUL",hex:"#3498db"},{name:"VERDE",hex:"#4cd964"},{name:"AMARILLO",hex:"#f5c542"},{name:"VIOLETA",hex:"#a66cff"},{name:"NARANJA",hex:"#ff8a2a"}];
    play.innerHTML = `<div class="crucial-hud"><span>SEÑALES <b data-score>0/10</b></span><span>TIEMPO <b data-time>1.7</b></span></div><div class="crucial-stroop-word" data-word></div><div class="crucial-stroop-options">${colors.map((color, index) => `<button type="button" data-color="${index}">${color.name}</button>`).join("")}</div>`;
    let score = 0, expected = 0, remaining = 1.7, interval = null;
    function conclude(error = false) {
      finish({ type: "crucial-stroop", completed: score >= 10 && !error, score: Math.max(2, Math.min(10, 3 + score * .68)), positions: Math.max(-2, Math.min(4, Math.round(score / 2.6 - (error ? 1 : 0)))), incident: false, label: score >= 10 ? "Código interpretado" : "La señal te confundió", copy: `Interpretaste correctamente ${score} de 10 señales antes de ${error ? "equivocarte o quedarte sin tiempo" : "completar la secuencia"}.` });
    }
    function next() {
      if (score >= 10) { conclude(false); return; }
      window.clearInterval(interval);
      const text = Math.floor(Math.random() * colors.length);
      expected = Math.floor(Math.random() * colors.length);
      if (Math.random() < .75 && expected === text) expected = (expected + 1) % colors.length;
      const word = play.querySelector("[data-word]"); word.textContent = colors[text].name; word.style.color = colors[expected].hex;
      remaining = Math.max(.7, 1.7 - score * .1);
      play.querySelector("[data-time]").textContent = remaining.toFixed(1);
      interval = window.setInterval(() => { remaining -= .05; play.querySelector("[data-time]").textContent = Math.max(0, remaining).toFixed(1); if (remaining <= 0) conclude(true); }, 50);
      cleanupTasks.push(() => window.clearInterval(interval));
    }
    on(play.querySelector(".crucial-stroop-options"), "click", (event) => {
      const button = event.target.closest("[data-color]"); if (!button) return;
      if (Number(button.dataset.color) !== expected) { conclude(true); return; }
      score += 1; play.querySelector("[data-score]").textContent = `${score}/10`; next();
    });
    next();
  }

  function launch(play, gameId, context, vehicle, track) {
    if (gameId === "crucial-enduro") runEnduro(play, context, vehicle, track);
    if (gameId === "crucial-aim") runAim(play);
    if (gameId === "crucial-dodge") runLaneSequence(play, "dodge");
    if (gameId === "crucial-falling") runLaneSequence(play, "falling");
    if (gameId === "crucial-fourline") runFourLine(play, context);
    if (gameId === "crucial-grid") runGrid(play);
    if (gameId === "crucial-stroop") runStroop(play);
  }

  function mount(root, gameId, context, onComplete) {
    stop();
    finishCallback = onComplete;
    const definition = CRUCIAL_GAME_DEFINITIONS[gameId];
    if (!definition) throw new Error(`Minijuego crucial desconocido: ${gameId}`);
    const { play, vehicle, track } = shell(root, definition, context);
    activePlay = play;
    startButton(play, "INICIAR MOMENTO CRUCIAL", () => {
      stop(); finishCallback = onComplete;
      root.classList.add("is-playing");
      launch(play, gameId, context, vehicle, track);
      play.scrollIntoView({ behavior: "instant", block: "start" });
    });
  }

  return { mount, stop };
})();
