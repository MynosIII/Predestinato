# Predestinato

Prototipo inicial de un juego de carrera automovilística. El flujo jugable actual incluye la portada, creación del piloto con abreviación editable de tres letras, tres ofertas regionales de karting elegidas al azar por nivel de inversión, panel de carrera, compañero y archirrival, tienda funcional, historial del piloto y el primer evento narrativo.

El primer evento utiliza un mazo de 100 cartas: 70 normales, 20 raras y 10 doradas. Las cien combinaciones estadísticas son únicas incluso cuando se normaliza el orden de sus efectos. Las cartas pueden incluir mejoras permanentes, costos permanentes, penalizaciones temporales y un modificador de accidente válido durante una temporada. Por ejemplo, una carta puede entregar +3 de velocidad a cambio de -1 de consistencia temporal y +10% de probabilidad de accidente ese año. La consistencia reduce el riesgo de accidente mediante una escala jugable —55 puntos equivalen a 11,25% de riesgo base— y el modificador temporal se suma de forma explícita. Una carta dorada puede aparecer como máximo una vez por carrera completa.

La Forma va de -5 a +5 y se suma temporalmente a las cinco estadísticas efectivas: una prueba limpia la mejora y un accidente la reduce. La tienda separa staff, consumibles y estilo de vida; los objetos caros ya no otorgan estatus, sino Forma y Fama, con precios pensados para etapas profesionales. El panel de Entrenamiento entrega siete puntos de refuerzo por temporada y permite distribuirlos libremente entre las cinco habilidades. Cada punto suma 0,2 internamente, por lo que gastar los siete produce una mejora permanente total de 1,4. Los decimales se conservan para cálculos, riesgos y evolución, pero el HUD muestra estadísticas enteras redondeadas.

Las estadísticas muestran su variación permanente durante el año con flechas y signo. Además de cartas, tienda y entrenamiento, cada cambio de temporada aplica una curva de evolución por etapas: iniciación lenta, formación acelerada, ascenso hasta los 25 años, plenitud base entre los 25 y los 33, y declive desde los 34. La Forma positiva o negativa puede adelantar o retrasar un año el inicio de la caída. El deterioro se concentra en resistencia, ritmo y agresividad; la velocidad cae con menor frecuencia y la consistencia nunca disminuye por edad.

El kinesiólogo es una contratación renovable por temporada. Los años de cuidado físico se acumulan y pueden extender la plenitud hasta tres temporadas: contratarlo durante la formación suma más protección que hacerlo tarde. Si está activo al cerrar el año también puede evitar parte de una caída de resistencia.

El mercado entra en fase veterana para la temporada de los 35 años. Desde entonces, el valor contractual, los sueldos y las primas caen progresivamente, los contratos se acortan y las estructuras más competitivas dejan de aparecer. A partir de los 40 se mezclan ofertas de segunda carrera; al llegar a los 50 desaparecen por completo los asientos de monoplazas de élite y solamente quedan rutas de turismos, resistencia y rally-raid. El juego utiliza la denominación vigente TCR World Tour, además de WEC, ELMS y Dakar, con equipos ficticios para estas ofertas tardías. El retiro definitivo es obligatorio al terminar la temporada de los 55 años.

Cada equipo firma un contrato de una, dos o tres temporadas. Mientras está vigente no se puede abandonar la estructura; al vencer aparece el mercado con tres ofertas que detallan duración, costo del asiento o sueldo garantizado y primas por victoria, podio y punto. En karting predomina pagar por correr, mientras que los contratos profesionales aparecen con la edad y la media. Los resultados simulados de cada año liquidan las primas y actualizan victorias, carreras, títulos, capital e ingresos acumulados.

El mercado no obliga a seguir la pirámide de monoplazas. Desde el primer ascenso compatible con la edad aparecen tres rutas mezcladas: renovación, una alternativa de fórmulas y una opción de turismos, rally o resistencia. Existen escalones junior y profesionales para F4, Fórmula Regional, F3, F2 y Fórmula 1; turismos junior y TCR; Rally4, WRC2 y rally internacional; GT4, LMP3 y WEC. Los equipos de estas rutas son ficticios y están diseñados para que una carrera completa pueda desarrollarse sin tocar la Fórmula 1.

La Fórmula 1 exige una superlicencia: el HUD contractual muestra los puntos vigentes sobre 40, las temporadas de monoplazas completadas y la edad mínima pendiente. Los puntos se calculan con las tablas de F2, F3, Fórmula Regional europea, F4 nacional y WEC LMGT3, y solamente cuentan los obtenidos en la ventana móvil de las tres temporadas más recientes. Para el balance del prototipo, el requisito FIA de participación suficiente se representa como dos temporadas completas de monoplazas elegibles. Si el piloto no destaca en F3 o F2, el siguiente mercado conserva una posible renovación y prioriza dos salidas distintas entre rally, turismos y resistencia, en lugar de empujarlo artificialmente hacia la F1.

Las temporadas de pilotos consagrados pueden incluir eventos prestigiosos sin romper el contrato principal. Mónaco, el Gran Premio de Inglaterra, la carrera de casa del piloto, la carrera de casa de la estructura, el Rallye Monte-Carlo, Le Mans, Macao, Dakar y una invitación a las 500 Millas de Indianápolis entran como minijuegos obligatorios dentro del límite de tres interacciones por temporada. Una victoria recibe un bloque dorado en el informe, premios de fama y valor, y una marca permanente en el historial del piloto.

El juego registra dos colecciones históricas independientes. Ganar Mónaco, Indianápolis y Le Mans entrega la Triple Corona de grandes pruebas; sumar Montecarlo o Dakar la convierte en Cuarta Corona, y ganar ambos completa la Quinta Corona. La Gran Corona se construye con campeonatos: Fórmula 1, IndyCar y WEC forman la Gran Triple Corona, mientras que los títulos de WRC y Dakar amplían el logro hasta la Gran Quinta Corona. Para que la segunda ruta sea alcanzable, el mercado profesional incluye equipos ficticios específicos de IndyCar y WRC absoluto. Cada nivel se anuncia una sola vez en el resumen y queda registrado en el historial.

El historial de carrera solamente incorpora temporadas terminadas. Cada entrada conserva año, edad, equipo, campeonato, posición final, posición media, carreras, victorias, podios, puntos y título; la pretemporada, las cartas y las decisiones individuales no aparecen como hitos separados.

Después del resumen pueden aparecer ruedas de prensa, con mayor probabilidad tras campañas sobresalientes o decepcionantes. Cada conferencia contiene tres preguntas y cuatro tonos de respuesta —canchero, formal, humilde y personalidad— y cada equipo o programa de desarrollo favorece una combinación distinta. La fama mejora la probabilidad de que una respuesta sea bien recibida. Una promesa pública hecha con tono canchero queda pendiente hasta la temporada siguiente: cumplirla entrega fama y fallarla la reduce.

El mercado también puede incluir ofertas de programas de desarrollo. Red Bull, Mercedes, Ferrari, McLaren y Williams se basan en programas reales; Campos Racing se representa como una ruta formativa dentro del juego, no como el nombre de una academia oficial. Cada programa tiene financiación, aporte anual, grado de control y objetivos de temporada y carrera. Los porcentajes, montos, plazos, promesas y condiciones son enteramente ficticios y están diseñados para el balance del juego, no describen contratos reales.

Cada temporada arma una agenda breve después de la carta de pretemporada. Las temporadas 1 y 2 contienen un solo momento decisivo; de la 3 a la 5 contienen dos; desde la 6 alternan entre dos y tres. La agenda mezcla decisiones fuera de pista y minijuegos, pero nunca supera tres interacciones. Hay doce minijuegos: largada, frenada, tráfico, señales del ingeniero, memoria de box, cambios al corte, parada en boxes, trazada ideal, gestión de neumáticos, rebufo, control del kart y telemetría. La selección funciona como una bolsa: los doce deben aparecer antes de que cualquiera pueda repetirse, y nunca se repite el último al reiniciar el ciclo. La transición animada con un auto reemplaza cualquier metáfora de dado o «pasan cosas».

Debajo del evento se puede consultar el campeonato actual del jugador, Fórmula 1, Fórmula 2 y Fórmula 3, con tablas separadas de pilotos y equipos. El universo parte de las parrillas oficiales de 2026, pero todos los resultados posteriores son ficticios. Los equipos sólo pueden variar dos puestos por temporada y pueden entrar en ciclos de ascenso o descenso de tres o cuatro años, por lo que el orden evoluciona sin saltos incoherentes.

Los pilotos envejecen, se desarrollan y abandonan las categorías. Nadie puede permanecer en Fórmula 1 después de los 40 años; también pueden perder el asiento tras dos campañas en el fondo. Las vacantes de F1 se cubren desde F2, las de F2 desde F3 y la Fórmula 3 incorpora pilotos ficticios generados de manera persistente. La carrera del jugador termina obligatoriamente al completar la temporada de sus 40 años.

Un primer puesto válido activa una celebración propia del automovilismo: dos botellas y chorros animados de champán dentro del informe, sin confeti genérico. La victoria entrega Forma, Fama y valor de mercado una sola vez.

## Ejecutar

Abrí `index.html` en el navegador o iniciá un servidor local:

```powershell
python -m http.server 4173
```

Luego visitá `http://localhost:4173`.

## Fotografía

Imagen de Fórmula 1 por Jonathan Borba, descargada de Pexels y marcada como libre de uso bajo la licencia de Pexels:

- https://www.pexels.com/photo/high-speed-formula-racing-car-on-track-29252111/
- https://www.pexels.com/license/

## Marcas de karting

El prototipo usa logotipos descargados de los sitios de Tony Kart, Kart Republic, Birelart, CRG, Karting M101, Crosta Kart Racing, PDKART, DPK Racing, Solgat Motorsport, Strawberry Racing, Fusion Motorsport, Victory Lane Karting y Energy Corse. Son marcas de sus respectivos titulares y se incorporan únicamente como material de prototipo; una publicación comercial requerirá revisar y obtener los permisos correspondientes.

Fuentes de referencia: [Tony Kart](https://www.tonykart.com/strutture_en.php), [Kart Republic](https://www.kartrepublic.com/racing-team/), [Birelart](https://www.birelart.com/), [CRG](https://kartcrg.com/racing-team-2/?lang=en), [Karting M101](https://www.kartingm101.com/content/category/1-home), [Crosta Kart Racing](https://www.iantaborda.ar/), [PDKART](https://pdkart.com.br/), [DPK Racing](https://dpkstore.com/content/4-dpkracing), [Solgat Motorsport](https://solgat.de/solgat-motorsport-professioneller-kartsport/), [Strawberry Racing](https://www.strawberryracing.co.uk/), [Fusion Motorsport](https://fusionmotorsport.online/team), [Victory Lane Karting](https://www.victorylanekarting.com/our-team) y [Energy Corse](https://energycorse.com/presentation/).

## Programas de desarrollo

Referencias oficiales utilizadas para verificar que los programas representados siguen activos: [Red Bull Junior Team](https://www.redbull.com/int-en/juniorteam), [Mercedes Junior Programme](https://www.mercedesamgf1.com/news/introducing-our-2026-junior-driver-line-up), [McLaren Driver Development Programme](https://www.mclaren.com/racing/formula-1/2026/reserve-drivers-and-driver-development-programme-line-up/), [Williams F1 Team Driver Academy](https://www.williamsf1.com/articles/e585a9bc-289d-440e-9553-7dac715b4e73/luke-browning-atlassian-williams-f1-team-reserve-role-full-driver-academy-2026), [Scuderia Ferrari Driver Academy](https://www.ferrari.com/en-EN/fda/articles/filippo-sala-joins-the-scuderia-ferrari-driver-academy) y [Campos Racing](https://camposracing.com/en/News).

## Superlicencia FIA

La regla y las tablas de puntos se basan en el [Apéndice L del Código Deportivo Internacional de la FIA, edición 2026](https://www.fia.com/system/files/documents/appendix_l_2026_publie_le_26_mars_2026.pdf). Los equipos, contratos y resultados del juego siguen siendo ficticios.

## Parrillas iniciales

Las parrillas que alimentan la primera temporada se basan en las listas oficiales de [Fórmula 1 2026](https://www.formula1.com/en/teams), [Fórmula 2 2026](https://www.fiaformula2.com/en/latest/article/2026-fia-formula-2-season-everything-you-need-to-know-about-calendar-drivers.1FThPa9Dbn1yCx0A1UEXq9) y [Fórmula 3 2026](https://www.fiaformula3.com/en/teams). A partir de ahí, posiciones, fichajes, retiros, edades simuladas y pilotos nuevos pertenecen exclusivamente al universo ficticio del juego.

## Nombres regionales

Los compañeros y rivales del karting inicial se generan con distribuciones ponderadas del país donde compite el equipo. Los nombres propios toman como referencia registros de nacimientos cercanos a la edad de la primera temporada; los apellidos se basan en rankings de población o bases onomásticas nacionales. Los pesos son aproximaciones de diseño derivadas del orden y la frecuencia publicada, no porcentajes demográficos exactos ni categorías étnicas.

Fuentes principales: [RENAPER Argentina](https://portal-andino.datos.gob.ar/dataset/renaper-demo-nombres-propios-argentina), [IBGE Brasil](https://educa.ibge.gov.br/criancas/brasil/2848-nosso-povo/23062-quais-sao-os-nomes-do-brasil.html), [ONS Inglaterra y Gales](https://www.ons.gov.uk/releases/babynamesinenglandandwales2024), [INE España](https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736177009&idp=1254735572981&menu=ultiDatos), [INSEE Francia](https://www.insee.fr/fr/statistiques/8595130), [ISTAT Italia](https://www.istat.it/dati/calcolatori/contanomi/), [GfdS Alemania](https://gfds.de/die-beliebtesten-vornamen-2025/), [Universidad de Leipzig](https://www.uni-leipzig.de/newsdetail/artikel/alles-mueller-oder-was-2021-05-24), [SVB Países Bajos](https://www.svb.nl/nl/kindernamen/archief/meisjesnamen-2018), [CBG Familienamenbank Países Bajos](https://www.cbgfamilienamen.nl/nfb/index.php), [Statbel Bélgica](https://statbel.fgov.be/fr/open-data?category=214) e [IRN Portugal](https://irn.justica.gov.pt/Noticias-do-IRN/Confira-os-nomes-mais-populares-de-2022).
