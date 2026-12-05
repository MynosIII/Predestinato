// Copy that was still Spanish in the English version (found by the 2026-12 playthrough audit).
Object.assign(window.GAME_TRANSLATION_FRAGMENTS,Object.fromEntries(`
La nota combina los momentos de la temporada y lo que ocurrió fuera de tu control.|The score combines the season's key moments and what happened outside your control.
ganó la prueba y sube a lo más alto. La celebración es del equipo; la nota sigue considerando todo el fin de semana.|won the event and takes the top step. The celebration belongs to the team; the score still weighs the whole weekend.
No hubo podios; cerraste el año con|No podiums; you closed the year with
Después de este balance empieza la pretemporada|After this review, preseason begins for
El campeonato terminó en tus manos.|The championship ended in your hands.
El año terminó en la posición|The year ended in position
El próximo paso es convertir esos días brillantes en rendimiento durante todo el campeonato.|The next step is turning those brilliant days into performance across the whole championship.
al podio sin ganar. Ya conocés el ritmo de los mejores; ahora falta cerrar la oportunidad.|on the podium without winning. You know the pace of the best now; what is missing is closing the deal.
la victoria quedó pendiente.|the win is still pending.
Tu carrera ya puede abrirse: compará monoplazas, turismos, rally y resistencia además de renovar. Fórmula 1 exige 40 puntos de superlicencia; hoy tenés|Your career can branch out now: compare single-seaters, touring cars, rally and endurance besides renewing. Formula 1 requires 40 superlicence points; you have
Nadie en la historia del automovilismo reunió estas cuatro grandes victorias.|Nobody in motorsport history has gathered these four great wins.
Sos el primero en construir una colección semejante.|You are the first to build such a collection.
Para ganar, completá el objetivo del desafío con nota mínima de 7,5, sin perder posiciones ni sufrir un incidente.|To win, complete the challenge with a score of at least 7.5, without losing positions or having an incident.
La victoria queda registrada entre los grandes hitos de tu carrera.|The win is recorded among the great milestones of your career.
El resultado pertenece a toda la estructura; cada área cumplió su función.|The result belongs to the whole team; every department did its job.
El equipo trabajó; yo no siempre aproveché lo que tenía.|The team did its work; I did not always make the most of what I had.
Tu base se mantiene; la Forma define el rendimiento inmediato.|Your base stays the same; Form sets your immediate performance.
Fuera de presupuesto: el contrato completo cuesta|Over budget: the full contract costs
El contrato completo cuesta|The full contract costs
y tu capital es de|and your capital is
no vas a poder pagarlo entero.|you will not be able to pay all of it.
Al terminar el contrato te quedarían|When the contract ends you would have
menos de lo que cuesta un asiento para seguir.|less than a seat costs to carry on.
más lo que ganes.|plus whatever you earn.
Contrato por|Contract for
quedan reservados para pagar tu asiento hasta el final del contrato.|is set aside to pay your seat until the contract ends.
por temporada|per season
en total.|in total.
después del apoyo de|after support from
con el apoyo de|with support from
EL ASIENTO EXIGE|THE SEAT REQUIRES
TEMPORADAS DE ASIENTO EXIGEN|SEASONS OF SEAT COST REQUIRE
LAS|THE
Sólo disponías de|You only had
Sin fondos para asegurar un asiento, tu carrera termina acá.|Without funds to secure a seat, your career ends here.
No pudiste pagar el asiento de|You could not pay your seat at
No alcanzó la plata para pagar el asiento: faltaron|There was not enough money to pay the seat: you were short
El equipo rescindió el contrato y tu carrera termina acá.|The team terminated the contract and your career ends here.
El equipo rescinde el contrato y tu carrera termina acá.|The team terminates the contract and your career ends here.
La opción más barata era|The cheapest option was
Campeonato de España de Karting|Spanish Karting Championship
Copa Sudamericana de Turismos|South American Touring Cup
Indianápolis · Estados Unidos|Indianapolis · United States
Río de Janeiro · Brasil|Rio de Janeiro · Brazil
Empezá desde cero y construí una vida en el automovilismo. Cada decisión, cada riesgo y cada décima pueden cambiar tu destino.|Start from scratch and build a life in motorsport. Every decision, every risk and every tenth of a second can change your future.
de abajo hacia arriba|from bottom to top
y agregaste USD 25.000 a tu valor de mercado.|and added USD 25.000 to your market value.
Tu fama actual aporta hasta|Your current fame adds up to
agregaste USD 25.000 a tu valor de mercado.|added USD 25.000 to your market value.
CANCHERO Y FORMAL|CONFIDENT AND FORMAL
FORMAL Y PERSONALIDAD|FORMAL AND PERSONALITY
PERSONALIDAD Y HUMILDE|PERSONALITY AND HUMBLE
PERSONALIDAD Y FORMAL|PERSONALITY AND FORMAL
FORMAL Y HUMILDE|FORMAL AND HUMBLE
HUMILDE Y FORMAL|HUMBLE AND FORMAL
HUMILDE Y PERSONALIDAD|HUMBLE AND PERSONALITY
CANCHERO Y PERSONALIDAD|CONFIDENT AND PERSONALITY
PERSONALIDAD Y CANCHERO|PERSONALITY AND CONFIDENT
FORMAL Y CANCHERO|FORMAL AND CONFIDENT
CANCHERO Y HUMILDE|CONFIDENT AND HUMBLE
HUMILDE Y CANCHERO|HUMBLE AND CONFIDENT
Ganaste la prueba|You won the event
Carrera de casa de|Home race in
Gran Premio de casa de|Home Grand Prix in
Ganaste una carrera.|You won a race.
Ganaste|You won
carreras.|races.
Subiste una vez|You stood once
Subiste|You stood
veces|times
por 1 temporada|for 1 season
por 2 temporadas|for 2 seasons
por 3 temporadas|for 3 seasons
por 4 temporadas|for 4 seasons
1 temporada|1 season
2 temporadas|2 seasons
3 temporadas|3 seasons
4 temporadas|4 seasons
`.trim().split('\n').map(line=>line.split('|'))));

window.GAME_TRANSLATIONS.push(
  ['Your P{0} in {1} leaves your valid total at {2}/40.','Tu P{0} en {1} deja el total válido en {2}/40.'],
  ['At {0}, permanent retirement arrived. No new contracts appear, but your career closes with all its results.','Con {0} años llegó el retiro definitivo del automovilismo. Ya no aparecen nuevos contratos, pero tu trayectoria queda cerrada con todos sus resultados.']
);
// Reaction copy is followed by the event result in the same text node; match it before the shorter template.
window.GAME_TRANSLATIONS.unshift(['You reacted in {0} seconds using a {1} strategy. {2}','Reaccionaste en {0} segundos con una estrategia {1}. {2}']);
window.GAME_TRANSLATIONS.push(
  ['Average position {0} in {1} races.','Posición media {0} en {1} carreras.'],
  ['{0} podiums and {1} points.','{0} podios y {1} puntos.'],
  ['1 podium and {0} points.','1 podio y {0} puntos.']
);
