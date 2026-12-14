// =====================================================================
// TIDE · routine.js — Mesociclo rotativo de 4 semanas · VERSIÓN SPORTCLUB
// ---------------------------------------------------------------------
// La app sigue leyendo `week` (array de 7 días, mismo formato de siempre).
// La diferencia: `week` ahora se elige solo según la fecha, rotando entre
// 4 semanas distintas (S1 Base → S2 Carga → S3 Pico → S4 Reset + Benchmark).
// Cada lunes cambia la semana. Al terminar S4 vuelve a S1.
//
// 14/12/2026: mesociclo reiniciado desde cero (pedido de Paul, ~3 semanas sin barra) y
//   rearmado para gimnasio comercial (SportClub): mancuernas pesadas, poleas, remo, ski,
//   bici de aire, cinta, trineo y barra de dominadas. Cada ejercicio que depende de una
//   máquina que puede faltar en la sede trae su alternativa en el detalle.
//
// Estructura días de fuerza: Calentamiento fijo (7) → Fuerza en series por ejercicio, 1' de descanso
//   (principal con barra 4 series + explosivo del mismo patrón 3 + accesorio/core de otro grupo 3; una sola estación)
//   → Híbrido largo 20-24' (30' sábado) con 2 ejercicios de core integrados. Jueves run, domingo descanso.
// IDs: s[semana]-[día]-[bloque]-[n]  ·  días: l, ma, mi, j, v, sa, d
// 1RM asumidos (cambiar cuando tengas datos reales):
//   Bench 76 · Back Squat 105 · Front Squat 85 · Deadlift ~135 (ya sin techo de discos)
//   Strict Press ~42 · Push Press ~52 · Bent Over Row 80
//   S1 de vuelta al ~65-70%, S2 ~75%, S3 ~80-82%, S4 ~65% + benchmark.
// =====================================================================

// Fecha de inicio del mesociclo (lunes). Antes de esta fecha se muestra S1.
export const MESO_START = '2026-12-14';

// Imágenes (si querés las tuyas, cambiá solo estas constantes)
const IMG = {
  push: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  pull: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
  legs: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&q=80',
  run: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80',
  shoulders: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
  hybrid: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=80',
  rest: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
};

// =====================================================================
// SEMANA 1 · BASE (vuelta)
// =====================================================================
const week1 = [
  {
    id: 'lun', day: 'L', name: 'Lunes', type: 'bigg',
    title: 'Push · Bench',
    subtitle: 'S1 Base · Bench Press + AMRAP de empuje',
    duration: 48, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    intro: 'Bench Press (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's1-l-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's1-l-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's1-l-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's1-l-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's1-l-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's1-l-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's1-l-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's1-l-2-1', name: 'Barbell Bench Press', reps: '4 × 6 reps', rest: '60 seg', target: '~50 kg', detail: '~66% 1RM (76 kg estimado). Semana de vuelta: RPE 7, 3 reps en reserva. Pausa breve en el pecho. Antes: 2 series de aproximación.' },
          { id: 's1-l-2-2', name: 'Plyo Push Ups', reps: '3 × 6 reps', rest: '60 seg', detail: 'Explosivo, contraste del bench. Despegá las manos del piso; recepción suave.' },
          { id: 's1-l-2-3', name: 'Plank Pull-Through', reps: '3 × 10/10 reps', rest: '60 seg', target: 'DB 12,5 kg', detail: 'Core. En plancha alta, pasá la mancuerna de un lado al otro sin mover la cadera.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: 'AMRAP 24\'',
        exercises: [
          { id: 's1-l-3-1', name: 'Remo (ergómetro)', reps: '250 m', detail: 'Fuerte pero sostenible (~2:00/500 m).' },
          { id: 's1-l-3-2', name: 'DB Push Press', reps: '10 reps', target: '2 × DB 15 kg', detail: 'Dip corto y drive con piernas.' },
          { id: 's1-l-3-3', name: 'Burpee Box Jump Over', reps: '8 reps', target: 'Cajón 50-60 cm', detail: 'Burpee y saltá por encima del cajón.' },
          { id: 's1-l-3-4', name: 'Hand Release Push Ups', reps: '12 reps', detail: 'Pecho al piso, despegá las manos, cuerpo en bloque.' },
          { id: 's1-l-3-5', name: 'American Swing', reps: '15 reps', target: 'KB 24 kg', detail: 'Cadera manda, KB sobre la cabeza.' },
          { id: 's1-l-3-6', name: 'Fondos en paralelas', reps: '10 reps', detail: 'Rango completo. Si no salen: con banda o en banco.' },
          { id: 's1-l-3-7', name: 'Soga (Jump Rope)', reps: '60 saltos', detail: 'Ritmo alto.' },
          { id: 's1-l-3-8', name: 'Hollow Hold', reps: '30 seg', detail: 'Core. Lumbar pegada al piso.' },
          { id: 's1-l-3-9', name: 'Ab Wheel Rollout', reps: '10 reps', detail: 'Core. Sin arquear la zona lumbar; de rodillas.' },
        ] },
    ],
  },
  {
    id: 'mar', day: 'M', name: 'Martes', type: 'bigg',
    title: 'Run + Pull · Deadlift',
    subtitle: 'S1 Base · Deadlift + AMRAP A-B-C-D',
    duration: 48, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    intro: 'Deadlift (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's1-ma-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's1-ma-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's1-ma-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's1-ma-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's1-ma-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's1-ma-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's1-ma-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's1-ma-2-1', name: 'Barbell Deadlift', reps: '4 × 6 reps', rest: '60 seg', target: '~90-95 kg', detail: '~70% de un 1RM estimado de 135 kg (en el gimnasio ya no hay techo de discos). RPE 7. Bajada controlada. Antes: 2 series de aproximación.' },
          { id: 's1-ma-2-2', name: 'Broad Jump', reps: '3 × 4 reps', rest: '60 seg', detail: 'Explosivo, contraste del deadlift (extensión de cadera). Salto largo máximo, clavá la recepción 1 seg.' },
          { id: 's1-ma-2-3', name: 'Side Plank', reps: '3 × 30 seg/lado', rest: '60 seg', detail: 'Core. Cadera alta, cuerpo en línea.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: 'AMRAP 24\' · A → B → C → D seguido, sin descanso (D = core)',
        exercises: [
          { id: 's1-ma-3-1', name: 'Run', reps: 'A · 400 m', detail: 'Cinta o afuera. Ritmo fuerte y sostenible.' },
          { id: 's1-ma-3-2', name: 'Pull Ups', reps: 'A · 8 reps', detail: 'Estrictas. Si no salen limpias: con banda.' },
          { id: 's1-ma-3-3', name: 'DB Hang Power Clean', reps: 'B · 10 reps', target: '2 × DB 15 kg', detail: 'Desde la cadera, recepción en cuarto de sentadilla.' },
          { id: 's1-ma-3-4', name: 'Burpees', reps: 'B · 10 reps', detail: 'Pecho al piso.' },
          { id: 's1-ma-3-5', name: 'Sled Pull', reps: 'C · 20 m', target: '~60 kg sobre el trineo', detail: 'Con soga, de espaldas, mano sobre mano. Sin trineo: 15 reps de remo en polea baja.' },
          { id: 's1-ma-3-6', name: 'KB Gorilla Row', reps: 'C · 10/10 reps', target: '2 × KB 20 kg', detail: 'Bisagra, remá alternando sin rotar el torso.' },
          { id: 's1-ma-3-7', name: 'Hanging Knee Raises', reps: 'D · 12 reps', detail: 'Core. Colgado de la barra, rodillas al pecho sin balanceo.' },
          { id: 's1-ma-3-8', name: 'Plank Shoulder Taps', reps: 'D · 20 reps', detail: 'Core. Pies abiertos, cadera quieta.' },
        ] },
    ],
  },
  {
    id: 'mie', day: 'X', name: 'Miércoles', type: 'bigg',
    title: 'Legs · Back Squat',
    subtitle: 'S1 Base · Back Squat + 5 rondas de piernas',
    duration: 48, image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&q=80',
    intro: 'Back Squat (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's1-mi-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's1-mi-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's1-mi-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's1-mi-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's1-mi-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's1-mi-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's1-mi-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's1-mi-2-1', name: 'Barbell Back Squat', reps: '4 × 6 reps', rest: '60 seg', target: '~70 kg', detail: '~67% 1RM (105 kg estimado). Semana de vuelta: RPE 7. Profundidad bajo paralelo. Antes: 2 series de aproximación.' },
          { id: 's1-mi-2-2', name: 'Jump Squats', reps: '3 × 6 reps', rest: '60 seg', detail: 'Explosivo, contraste de la sentadilla. Sin peso, máxima altura, aterrizá suave.' },
          { id: 's1-mi-2-3', name: 'DB Bent Over Row', reps: '3 × 10 reps', rest: '60 seg', target: '2 × DB 20 kg', detail: 'De pie, sin banco. Torso a 45°, codos a la cadera.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: '5 rondas for time · cap 24\'',
        exercises: [
          { id: 's1-mi-3-1', name: 'Run', reps: '400 m', detail: 'Cinta o afuera.' },
          { id: 's1-mi-3-2', name: 'Wall Ball', reps: '15 reps', target: 'MB 9 kg', detail: 'Squat completo, objetivo a 3 m.' },
          { id: 's1-mi-3-3', name: 'DB Walking Lunges', reps: '16 reps', target: '2 × DB 15 kg', detail: 'Rodilla de atrás roza el piso.' },
          { id: 's1-mi-3-4', name: 'Assault Bike', reps: '12 cal', detail: 'Fuerte. Sin bici de aire: 300 m de remo.' },
          { id: 's1-mi-3-5', name: 'KB Goblet Squat', reps: '12 reps', target: 'KB 24 kg', detail: 'Codos dentro de las rodillas abajo.' },
          { id: 's1-mi-3-6', name: 'MB Russian Twist', reps: '20 reps', target: 'MB 6 kg', detail: 'Core. Pies elevados si podés.' },
          { id: 's1-mi-3-7', name: 'Back Extensions (banco 45°)', reps: '12 reps', detail: 'Core. Pausa 1 seg arriba con glúteos apretados.' },
        ] },
    ],
  },
  {
    id: 'jue', day: 'J', name: 'Jueves', type: 'run',
    title: 'Run · 4×4',
    subtitle: 'S1 Base · Intervalos 4×4 en Z4',
    duration: 38, image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80',
    intro: 'Intervalos noruegos 4×4: el estímulo aeróbico más rendidor para VO2max. Semana de vuelta: quedate en Z4, no Z5. Objetivo: ≥300 kcal (Garmin).',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Trote + drills',
        exercises: [
          { id: 's1-j-w-1', name: 'Trote suave', reps: '6 min', detail: 'Z1-Z2. En cinta: 1% de inclinación.' },
          { id: 's1-j-w-2', name: 'Drills A-Skip + Pogo Jumps', reps: '2 min', detail: '2 × 20 m cada uno.' },
        ] },
      { type: 'run', title: 'Intervalos 4×4', duration: 25, format: '4 × 4\' Z4 / 3\' trote',
        exercises: [
          { id: 's1-j-1-1', name: 'Intervalo Z4', reps: '4 × 4 min', detail: 'RPE 8, ~85-90% FCmax. Ritmo sostenible los 4 minutos. En cinta: 1% de inclinación.' },
          { id: 's1-j-1-2', name: 'Recuperación', reps: '3 × 3 min', detail: 'Trote muy suave, no caminar.' },
        ] },
      { type: 'run', title: 'Vuelta a la calma', duration: 5, format: 'Trote + GOWOD',
        exercises: [
          { id: 's1-j-2-1', name: 'Trote regenerativo', reps: '5 min', detail: 'Z1. Después GOWOD de piernas.' },
        ] },
    ],
  },
  {
    id: 'vie', day: 'V', name: 'Viernes', type: 'bigg',
    title: 'Push · Shoulder Press',
    subtitle: 'S1 Base · Shoulder Press + escalera',
    duration: 48, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
    intro: 'Shoulder Press (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's1-v-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's1-v-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's1-v-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's1-v-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's1-v-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's1-v-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's1-v-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's1-v-2-1', name: 'Barbell Shoulder Press', reps: '4 × 6 reps', rest: '60 seg', target: '~30 kg', detail: '~70% 1RM (42 kg estimado). Glúteos apretados, sin arquear. Antes: 2 series de aproximación.' },
          { id: 's1-v-2-2', name: 'MB Overhead Throw contra pared', reps: '3 × 6 reps', rest: '60 seg', target: 'MB 5 kg', detail: 'Explosivo, contraste del press. Lanzamiento por encima de la cabeza tipo line-out.' },
          { id: 's1-v-2-3', name: 'DB Suitcase Hold', reps: '3 × 30 seg/lado', rest: '60 seg', target: 'DB 24 kg', detail: 'Core. Parado con una mancuerna al costado, sin inclinarte.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: 'AMRAP 24\' · escalera 2-4-6-8-10…',
        exercises: [
          { id: 's1-v-3-1', name: 'Barbell Thruster', reps: 'escalera', target: '30 kg', detail: 'Squat completo + press sin pausa.' },
          { id: 's1-v-3-2', name: 'Burpee Broad Jump', reps: 'escalera', detail: 'Salto largo máximo.' },
          { id: 's1-v-3-3', name: 'DB Single-Arm Snatch', reps: 'escalera (total)', target: 'DB 17,5 kg', detail: 'Alterná brazos, del piso a bloqueo arriba.' },
          { id: 's1-v-3-4', name: 'DB Renegade Rows', reps: 'escalera', target: '2 × DB 12,5 kg', detail: 'Pies abiertos, cadera quieta.' },
          { id: 's1-v-3-5', name: 'Battle Ropes', reps: '30 seg', detail: 'Fijo cada ronda. Ondas alternas, sin parar.' },
          { id: 's1-v-3-6', name: 'Soga (Jump Rope)', reps: '60 saltos', detail: 'Fijo cada ronda. Ritmo alto.' },
          { id: 's1-v-3-7', name: 'Cable Woodchop alto a bajo', reps: '10/10 reps', detail: 'Core. Polea alta, rotá desde la cadera como un swing de golf.' },
          { id: 's1-v-3-8', name: 'V-Sit Ups', reps: '12 reps', detail: 'Core. Manos tocan pies arriba.' },
        ] },
    ],
  },
  {
    id: 'sab', day: 'S', name: 'Sábado', type: 'bigg',
    title: 'HYBRID · Hyrox Gym',
    subtitle: 'S1 Base · Hang Power Clean + Hyrox 5 rondas',
    duration: 54, image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=80',
    intro: 'Hang Power Clean (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 30\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's1-sa-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's1-sa-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's1-sa-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's1-sa-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's1-sa-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's1-sa-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's1-sa-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's1-sa-2-1', name: 'Barbell Hang Power Clean', reps: '4 × 5 reps', rest: '60 seg', target: '~45 kg', detail: 'Rápido y limpio, codos rápidos. Antes: 2 series de aproximación.' },
          { id: 's1-sa-2-2', name: 'Vertical Jump', reps: '3 × 5 reps', rest: '60 seg', detail: 'Explosivo, contraste de la cargada (triple extensión). Salto vertical máximo, recepción suave.' },
          { id: 's1-sa-2-3', name: 'RKC Plank', reps: '3 × 30 seg', rest: '60 seg', detail: 'Core. Plancha en antebrazos apretando glúteos y cuádriceps al máximo.' },
        ] },
      { type: 'metcon', title: 'Hyrox Gym', duration: 30, format: '5 rondas for time · cap 28\' · core al final de cada ronda',
        exercises: [
          { id: 's1-sa-3-1', name: 'Run', reps: '400 m', detail: 'Ritmo de carrera Hyrox, no sprint.' },
          { id: 's1-sa-3-2', name: 'Ski Erg', reps: '15 cal', detail: 'Tirón con cadera, no solo brazos. Sin ski: 40 seg de battle ropes con golpes dobles.' },
          { id: 's1-sa-3-3', name: 'Sled Push', reps: '20 m', target: '~80 kg sobre el trineo', detail: 'Brazos estirados, pasos cortos. Sin trineo: 20 m de bear crawl.' },
          { id: 's1-sa-3-4', name: 'Farmer Carry pesado', reps: '50 m', target: '2 × DB 24 kg', detail: 'Pasos cortos y rápidos.' },
          { id: 's1-sa-3-5', name: 'Sandbag Lunges', reps: '16 reps', target: 'Saco 20 kg', detail: 'Saco sobre los hombros. Sin saco: goblet lunges con KB 16.' },
          { id: 's1-sa-3-6', name: 'Tatun Sit Ups', reps: '12 reps', detail: 'Core. Sumá 1 rep por ronda.' },
          { id: 's1-sa-3-7', name: 'Copenhagen Plank', reps: '15 seg/lado', detail: 'Core. Rodilla en el banco si hace falta.' },
        ] },
    ],
  },
  {
    id: 'dom', day: 'D', name: 'Domingo', type: 'rest',
    title: 'Descanso activo',
    subtitle: 'Recuperación',
    duration: 45, image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
    intro: 'Moverse sin carga: caminata, surf suave o golf + GOWOD.',
    blocks: [
      { type: 'warmup', title: 'Descanso activo', duration: 45, format: 'Libre, Z1',
        exercises: [
          { id: 's1-d-w-1', name: 'Caminata / surf suave / golf', reps: '30-45 min', detail: 'Z1, sin buscar intensidad.' },
          { id: 's1-d-w-2', name: 'GOWOD movilidad completa', reps: '15 min', detail: 'Foco cadera y cadena posterior.' },
        ] },
    ],
  },
];

// =====================================================================
// SEMANA 2 · CARGA
// =====================================================================
const week2 = [
  {
    id: 'lun', day: 'L', name: 'Lunes', type: 'bigg',
    title: 'Push · Bench',
    subtitle: 'S2 Carga · Bench Press + 4 rondas por tiempo',
    duration: 48, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    intro: 'Bench Press (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's2-l-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's2-l-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's2-l-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's2-l-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's2-l-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's2-l-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's2-l-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's2-l-2-1', name: 'Barbell Bench Press', reps: '4 × 5 reps', rest: '60 seg', target: '~57,5 kg', detail: '~75% 1RM. RPE 8, 2 reps en reserva. Si S1 salió RPE ≤7, 60 kg. Antes: 2 series de aproximación.' },
          { id: 's2-l-2-2', name: 'MB Chest Pass contra pared', reps: '3 × 8 reps', rest: '60 seg', target: 'MB 6 kg', detail: 'Explosivo, contraste del bench. Pase de pecho con todo.' },
          { id: 's2-l-2-3', name: 'Bird Dog con pausa', reps: '3 × 8/8 reps', rest: '60 seg', detail: 'Core. 2 seg arriba sin rotar la cadera.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: '4 rondas for time · cap 24\'',
        exercises: [
          { id: 's2-l-3-1', name: 'Ski Erg', reps: '15 cal', detail: 'Fuerte desde el arranque. Sin ski: 40 seg de battle ropes.' },
          { id: 's2-l-3-2', name: 'Burpees Over The Bar', reps: '10 reps', detail: 'Salto lateral con dos pies.' },
          { id: 's2-l-3-3', name: 'DB Push Press', reps: '12 reps', target: '2 × DB 15 kg', detail: 'Dip & drive.' },
          { id: 's2-l-3-4', name: 'Box Jumps', reps: '12 reps', target: 'Cajón 60 cm', detail: 'Step down.' },
          { id: 's2-l-3-5', name: 'Push Ups', reps: '15 reps', detail: 'Pecho al piso, cuerpo en bloque.' },
          { id: 's2-l-3-6', name: 'Russian Swing', reps: '20 reps', target: 'KB 24 kg', detail: 'KB a la altura del pecho, cadera explosiva.' },
          { id: 's2-l-3-7', name: 'Soga (Jump Rope)', reps: '80 saltos', detail: 'Ritmo alto.' },
          { id: 's2-l-3-8', name: 'Hanging Leg Raises', reps: '10 reps', detail: 'Core. Piernas estiradas hasta 90°, sin balanceo.' },
          { id: 's2-l-3-9', name: 'Dead Bug con disco', reps: '12 reps', target: 'Disco 5 kg', detail: 'Core. Disco arriba con brazos estirados, lumbar pegada.' },
        ] },
    ],
  },
  {
    id: 'mar', day: 'M', name: 'Martes', type: 'bigg',
    title: 'Run + Pull · Row',
    subtitle: 'S2 Carga · Bent Over Row + AMRAP A-B-C-D',
    duration: 48, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    intro: 'Bent Over Row (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's2-ma-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's2-ma-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's2-ma-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's2-ma-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's2-ma-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's2-ma-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's2-ma-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's2-ma-2-1', name: 'Barbell Bent Over Row', reps: '4 × 6 reps', rest: '60 seg', target: '~60 kg', detail: '~75% 1RM (80 kg estimado). Torso a 45°, barra al ombligo. Antes: 2 series de aproximación.' },
          { id: 's2-ma-2-2', name: 'MB Slam', reps: '3 × 8 reps', rest: '60 seg', target: 'MB 10 kg', detail: 'Explosivo, contraste del remo (tirón). Extensión completa arriba y tirá con dorsales.' },
          { id: 's2-ma-2-3', name: 'Plank Pull-Through', reps: '3 × 10/10 reps', rest: '60 seg', target: 'DB 15 kg', detail: 'Core. Cadera quieta.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: 'AMRAP 24\' · A → B → C → D seguido, sin descanso (D = core)',
        exercises: [
          { id: 's2-ma-3-1', name: 'Run', reps: 'A · 400 m', detail: 'Cinta o afuera. Ritmo fuerte y sostenible.' },
          { id: 's2-ma-3-2', name: 'Chest to Bar Pull Ups', reps: 'A · 6 reps', detail: 'Pecho a la barra. Si no salen: pull ups estrictas.' },
          { id: 's2-ma-3-3', name: 'Barbell Power Clean', reps: 'B · 6 reps', target: '~50 kg', detail: 'Del piso, toque y vuelta.' },
          { id: 's2-ma-3-4', name: 'Burpee', reps: 'B · 8 reps', detail: 'Pecho al piso.' },
          { id: 's2-ma-3-5', name: 'Single-Arm DB Row', reps: 'C · 12/12 reps', target: 'DB 25 kg', detail: 'Mano en el banco, codo a la cadera.' },
          { id: 's2-ma-3-6', name: 'Lateral Bounds', reps: 'C · 12 reps', detail: 'Clavá la recepción 1 seg.' },
          { id: 's2-ma-3-7', name: 'Ab Wheel Rollout', reps: 'D · 12 reps', detail: 'Core. Rango un poco más largo que S1.' },
          { id: 's2-ma-3-8', name: 'Side Plank Hip Dips', reps: 'D · 12/12 reps', detail: 'Core. Cadera baja y sube, sin rotar.' },
        ] },
    ],
  },
  {
    id: 'mie', day: 'X', name: 'Miércoles', type: 'bigg',
    title: 'Legs · Hip Thrust',
    subtitle: 'S2 Carga · Hip Thrust + AMRAP de piernas',
    duration: 48, image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&q=80',
    intro: 'Hip Thrust (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's2-mi-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's2-mi-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's2-mi-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's2-mi-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's2-mi-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's2-mi-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's2-mi-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's2-mi-2-1', name: 'Barbell Hip Thrust', reps: '4 × 8 reps', rest: '60 seg', target: '~80-90 kg', detail: 'Espalda en el banco, pausa 1 seg arriba. RPE 8: elegí la carga que te deje 2 reps en reserva. Antes: 2 series de aproximación.' },
          { id: 's2-mi-2-2', name: 'Russian Swing', reps: '3 × 12 reps', rest: '60 seg', target: 'KB 24 kg', detail: 'Explosivo, contraste del hip thrust (extensión de cadera). KB a la altura del pecho.' },
          { id: 's2-mi-2-3', name: 'Half-Kneeling DB Press', reps: '3 × 8/8 reps', rest: '60 seg', target: 'DB 14 kg', detail: 'Rodilla de atrás en el piso, glúteo apretado, sin arquear.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: 'AMRAP 24\'',
        exercises: [
          { id: 's2-mi-3-1', name: 'Run', reps: '400 m', detail: 'Cinta o afuera.' },
          { id: 's2-mi-3-2', name: 'Assault Bike', reps: '15 cal', detail: 'Fuerte. Sin bici de aire: 300 m de remo.' },
          { id: 's2-mi-3-3', name: 'DB Box Step Ups', reps: '10/10 reps', target: '2 × DB 15 kg', detail: 'Cajón a la altura de la rodilla, subí empujando con el talón.' },
          { id: 's2-mi-3-4', name: 'KB Goblet Squat', reps: '15 reps', target: 'KB 24 kg', detail: 'Codos dentro de las rodillas.' },
          { id: 's2-mi-3-5', name: 'Jumping Lunges', reps: '20 reps', detail: 'Rodilla trasera cerca del piso.' },
          { id: 's2-mi-3-6', name: 'Sled Push', reps: '20 m', target: '~80-100 kg sobre el trineo', detail: 'Pasos cortos y potentes. Sin trineo: 20 m de bear crawl.' },
          { id: 's2-mi-3-7', name: 'Reverse Crunch', reps: '15 reps', detail: 'Core. Despegá la cadera del piso, bajada lenta.' },
          { id: 's2-mi-3-8', name: 'Cable Pallof Press', reps: '10/10 reps', detail: 'Core. Anti-rotación, 1 seg con brazos estirados.' },
        ] },
    ],
  },
  {
    id: 'jue', day: 'J', name: 'Jueves', type: 'run',
    title: 'Run · 30/30',
    subtitle: 'S2 Carga · 2 series × 10 × 30/30',
    duration: 38, image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80',
    intro: 'Intervalos cortos a velocidad alta: mucha calidad de zancada con recuperación incompleta. Objetivo: ≥300 kcal (Garmin).',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Trote + drills',
        exercises: [
          { id: 's2-j-w-1', name: 'Trote suave', reps: '6 min', detail: 'Z1-Z2. En cinta: 1% de inclinación.' },
          { id: 's2-j-w-2', name: 'Strides', reps: '3 × 15 seg', detail: 'Aceleraciones progresivas.' },
        ] },
      { type: 'run', title: '30/30', duration: 24, format: '2 × (10 × 30 seg rápido / 30 seg suave) · 4\' entre series',
        exercises: [
          { id: 's2-j-1-1', name: '30 seg rápido', reps: '2 × 10 reps', detail: 'RPE 8-9, ~ritmo 3-5 km. En cinta: subí la velocidad y saltá a los laterales en el suave, o hacelo afuera.' },
          { id: 's2-j-1-2', name: '30 seg suave', reps: '2 × 10 reps', detail: 'Trote, no frenar.' },
          { id: 's2-j-1-3', name: 'Pausa entre series', reps: '4 min', detail: 'Trote muy suave.' },
        ] },
      { type: 'run', title: 'Vuelta a la calma', duration: 6, format: 'Trote + GOWOD',
        exercises: [
          { id: 's2-j-2-1', name: 'Trote regenerativo', reps: '6 min', detail: 'Z1. Después GOWOD de piernas.' },
        ] },
    ],
  },
  {
    id: 'vie', day: 'V', name: 'Viernes', type: 'bigg',
    title: 'Push · Push Press',
    subtitle: 'S2 Carga · Push Press + AMRAP overhead',
    duration: 48, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
    intro: 'Push Press (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's2-v-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's2-v-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's2-v-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's2-v-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's2-v-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's2-v-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's2-v-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's2-v-2-1', name: 'Barbell Push Press', reps: '4 × 5 reps', rest: '60 seg', target: '~40 kg', detail: '~77% 1RM push press (52 kg estimado). Dip corto, drive explosivo. Antes: 2 series de aproximación.' },
          { id: 's2-v-2-2', name: 'MB Overhead Throw contra pared', reps: '3 × 6 reps', rest: '60 seg', target: 'MB 6 kg', detail: 'Explosivo, contraste del push press. Dip corto y lanzá con piernas.' },
          { id: 's2-v-2-3', name: 'KB Gorilla Row', reps: '3 × 10/10 reps', rest: '60 seg', target: '2 × KB 20 kg', detail: 'Bisagra, remá alternando sin rotar el torso.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: 'AMRAP 24\'',
        exercises: [
          { id: 's2-v-3-1', name: 'Soga (Jump Rope)', reps: '80 saltos', detail: 'Ritmo alto.' },
          { id: 's2-v-3-2', name: 'DB Thruster', reps: '12 reps', target: '2 × DB 15 kg', detail: 'Squat completo, bloqueo arriba.' },
          { id: 's2-v-3-3', name: 'DB Devil Press', reps: '8 reps', target: '2 × DB 15 kg', detail: 'Burpee con mancuernas y del piso a arriba en un solo movimiento.' },
          { id: 's2-v-3-4', name: 'Battle Ropes', reps: '30 seg', detail: 'Golpes dobles, sin parar.' },
          { id: 's2-v-3-5', name: 'Box Jump Over', reps: '10 reps', target: 'Cajón 60 cm', detail: 'Saltá por encima, sin parar arriba.' },
          { id: 's2-v-3-6', name: 'Hand Release Push Ups', reps: '12 reps', detail: 'Pecho al piso, despegá las manos.' },
          { id: 's2-v-3-7', name: 'Landmine Rotation', reps: '8/8 reps', target: 'Barra + 5 kg', detail: 'Core. Brazos estirados, rotá desde la cadera.' },
          { id: 's2-v-3-8', name: 'Hollow Rock', reps: '20 reps', detail: 'Core. Balanceo corto sin perder la forma de banana.' },
        ] },
    ],
  },
  {
    id: 'sab', day: 'S', name: 'Sábado', type: 'bigg',
    title: 'HYBRID · Hyrox Gym',
    subtitle: 'S2 Carga · Front Rack Lunges + Hyrox 4 rondas',
    duration: 54, image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=80',
    intro: 'Front Rack Lunges (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 30\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's2-sa-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's2-sa-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's2-sa-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's2-sa-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's2-sa-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's2-sa-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's2-sa-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's2-sa-2-1', name: 'Barbell Front Rack Lunges', reps: '4 × 6/6 reps', rest: '60 seg', target: '~45 kg', detail: 'Codos altos, rodilla roza el piso. Antes: 2 series de aproximación.' },
          { id: 's2-sa-2-2', name: 'Split Jumps', reps: '3 × 4/4 reps', rest: '60 seg', detail: 'Explosivo, contraste de las estocadas. Cambiá de pierna en el aire, recepción estable.' },
          { id: 's2-sa-2-3', name: 'DB Suitcase Hold', reps: '3 × 30 seg/lado', rest: '60 seg', target: 'DB 26 kg', detail: 'Core. Sin inclinarte.' },
        ] },
      { type: 'metcon', title: 'Hyrox Gym', duration: 30, format: '4 rondas for time · cap 28\' · core al final de cada ronda',
        exercises: [
          { id: 's2-sa-3-1', name: 'Run', reps: '500 m', detail: 'Ritmo de carrera Hyrox.' },
          { id: 's2-sa-3-2', name: 'Remo (ergómetro)', reps: '400 m', detail: '~1:55-2:05/500 m.' },
          { id: 's2-sa-3-3', name: 'Sled Pull', reps: '20 m', target: '~60 kg sobre el trineo', detail: 'Con soga, mano sobre mano. Sin trineo: 15 reps de remo en polea baja.' },
          { id: 's2-sa-3-4', name: 'Burpee Broad Jump', reps: '10 reps', detail: 'Salto largo después de cada burpee.' },
          { id: 's2-sa-3-5', name: 'Wall Ball', reps: '20 reps', target: 'MB 9 kg', detail: 'Squat completo, objetivo a 3 m.' },
          { id: 's2-sa-3-6', name: 'Sit Ups', reps: '20 reps', detail: 'Core. Con abmat si hay.' },
          { id: 's2-sa-3-7', name: 'Copenhagen Plank', reps: '20 seg/lado', detail: 'Core. Pierna larga si podés.' },
        ] },
    ],
  },
  {
    id: 'dom', day: 'D', name: 'Domingo', type: 'rest',
    title: 'Descanso activo',
    subtitle: 'Recuperación',
    duration: 45, image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
    intro: 'Moverse sin carga: caminata, surf suave o golf + GOWOD.',
    blocks: [
      { type: 'warmup', title: 'Descanso activo', duration: 45, format: 'Libre, Z1',
        exercises: [
          { id: 's2-d-w-1', name: 'Caminata / surf suave / golf', reps: '30-45 min', detail: 'Z1, sin buscar intensidad.' },
          { id: 's2-d-w-2', name: 'GOWOD movilidad completa', reps: '15 min', detail: 'Foco cadera y cadena posterior.' },
        ] },
    ],
  },
];

// =====================================================================
// SEMANA 3 · PICO
// =====================================================================
const week3 = [
  {
    id: 'lun', day: 'L', name: 'Lunes', type: 'bigg',
    title: 'Push · Bench',
    subtitle: 'S3 Pico · Bench pesado + rondas descendentes',
    duration: 48, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    intro: 'Bench Press (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's3-l-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's3-l-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's3-l-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's3-l-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's3-l-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's3-l-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's3-l-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's3-l-2-1', name: 'Barbell Bench Press', reps: '4 × 4 reps', rest: '60 seg', target: '~62,5 kg', detail: '~82% 1RM. RPE 8,5-9, 1 rep en reserva. Si la última ronda sale lenta, bajá 2,5 kg. Antes: 2 series de aproximación.' },
          { id: 's3-l-2-2', name: 'Plyo Push Ups', reps: '3 × 6 reps', rest: '60 seg', detail: 'Explosivo, contraste del bench. Máxima altura.' },
          { id: 's3-l-2-3', name: 'DB Bent Over Row', reps: '3 × 10 reps', rest: '60 seg', target: '2 × DB 22,5 kg', detail: 'De pie, sin banco. Pausa 1 seg arriba.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: '6 rondas descendentes 14-12-10-8-6-4 · cap 24\'',
        exercises: [
          { id: 's3-l-3-1', name: 'Burpees Over The Bar', reps: '14-12-10-8-6-4', detail: 'Salto lateral con dos pies.' },
          { id: 's3-l-3-2', name: 'DB Push Press', reps: '14-12-10-8-6-4', target: '2 × DB 15 kg', detail: 'Dip & drive.' },
          { id: 's3-l-3-3', name: 'American Swing', reps: '14-12-10-8-6-4', target: 'KB 24 kg', detail: 'KB sobre la cabeza.' },
          { id: 's3-l-3-4', name: 'Box Jumps', reps: '14-12-10-8-6-4', target: 'Cajón 60 cm', detail: 'Step down.' },
          { id: 's3-l-3-5', name: 'Fondos en paralelas', reps: '14-12-10-8-6-4', detail: 'Repartí si hace falta.' },
          { id: 's3-l-3-6', name: 'Soga (Jump Rope)', reps: '50 saltos', detail: 'Fijo cada ronda.' },
          { id: 's3-l-3-7', name: 'Hollow Hold', reps: '30 seg', detail: 'Core. Fijo cada ronda.' },
          { id: 's3-l-3-8', name: 'Cable Crunch', reps: '15 reps', target: 'Polea alta', detail: 'Core. De rodillas, enrollá la columna, no tires con los brazos.' },
        ] },
    ],
  },
  {
    id: 'mar', day: 'M', name: 'Martes', type: 'bigg',
    title: 'Run + Pull · Deadlift',
    subtitle: 'S3 Pico · Deadlift pesado + AMRAP A-B-C-D',
    duration: 48, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    intro: 'Deadlift (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's3-ma-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's3-ma-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's3-ma-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's3-ma-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's3-ma-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's3-ma-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's3-ma-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's3-ma-2-1', name: 'Barbell Deadlift', reps: '4 × 4 reps', rest: '60 seg', target: '~110 kg', detail: '~82% de un 1RM estimado de 135 kg. RPE 8,5. Si S1 se movió muy rápido, 115 kg. Antes: 2 series de aproximación.' },
          { id: 's3-ma-2-2', name: 'Russian Swing pesado', reps: '3 × 10 reps', rest: '60 seg', target: 'KB 32 kg', detail: 'Explosivo, contraste del deadlift. Cadera explosiva.' },
          { id: 's3-ma-2-3', name: 'RKC Plank', reps: '3 × 30 seg', rest: '60 seg', detail: 'Core. Tensión máxima.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: 'AMRAP 24\' · A → B → C → D seguido, sin descanso (D = core)',
        exercises: [
          { id: 's3-ma-3-1', name: 'Run', reps: 'A · 400 m', detail: 'Cinta o afuera. Ritmo fuerte.' },
          { id: 's3-ma-3-2', name: 'Sumo Deadlift High Pull', reps: 'A · 10 reps', target: '~40 kg', detail: 'Codos altos, barra al mentón.' },
          { id: 's3-ma-3-3', name: 'Burpee Pull Ups', reps: 'B · 6 reps', detail: 'Burpee debajo de la barra y saltá a una dominada.' },
          { id: 's3-ma-3-4', name: 'Sled Pull', reps: 'B · 20 m', target: '~70 kg sobre el trineo', detail: 'Mano sobre mano. Sin trineo: 15 reps de remo en polea baja.' },
          { id: 's3-ma-3-5', name: 'DB Hang Clean & Jerk', reps: 'C · 8 reps', target: '2 × DB 15 kg', detail: 'Cargada desde la cadera y jerk con dip corto.' },
          { id: 's3-ma-3-6', name: 'Mountain Climbers', reps: 'C · 30 reps', detail: 'Rápidos, cadera baja.' },
          { id: 's3-ma-3-7', name: 'Hanging Knee Raises', reps: 'D · 15 reps', detail: 'Core. Sin balanceo.' },
          { id: 's3-ma-3-8', name: 'Bear Plank Hold', reps: 'D · 30 seg', detail: 'Core. Rodillas a 2 cm del piso, espalda plana.' },
        ] },
    ],
  },
  {
    id: 'mie', day: 'X', name: 'Miércoles', type: 'bigg',
    title: 'Legs · Front Squat',
    subtitle: 'S3 Pico · Front Squat + AMRAP de piernas',
    duration: 48, image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&q=80',
    intro: 'Front Squat (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's3-mi-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's3-mi-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's3-mi-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's3-mi-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's3-mi-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's3-mi-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's3-mi-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's3-mi-2-1', name: 'Barbell Front Squat', reps: '4 × 4 reps', rest: '60 seg', target: '~67,5 kg', detail: '~80% 1RM (85 kg estimado). Codos altos, RPE 8,5. Antes: 2 series de aproximación.' },
          { id: 's3-mi-2-2', name: 'Tuck Jumps', reps: '3 × 5 reps', rest: '60 seg', detail: 'Explosivo, contraste del front squat. Rodillas al pecho, aterrizá suave.' },
          { id: 's3-mi-2-3', name: 'Side Plank', reps: '3 × 40 seg/lado', rest: '60 seg', detail: 'Core. Cadera alta.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: 'AMRAP 24\'',
        exercises: [
          { id: 's3-mi-3-1', name: 'Run', reps: '400 m', detail: 'Cinta o afuera.' },
          { id: 's3-mi-3-2', name: 'Wall Ball', reps: '20 reps', target: 'MB 9 kg', detail: 'Squat completo.' },
          { id: 's3-mi-3-3', name: 'DB Walking Lunges', reps: '20 reps', target: '2 × DB 15 kg', detail: 'Rodilla roza el piso.' },
          { id: 's3-mi-3-4', name: 'Assault Bike', reps: '15 cal', detail: 'Fuerte. Sin bici de aire: 300 m de remo.' },
          { id: 's3-mi-3-5', name: 'Jumping Squats', reps: '15 reps', detail: 'Aterrizá suave, rodillas afuera.' },
          { id: 's3-mi-3-6', name: 'KB Goblet Squat', reps: '15 reps', target: 'KB 24 kg', detail: 'Pausa 1 seg abajo.' },
          { id: 's3-mi-3-7', name: 'Back Extensions (banco 45°)', reps: '15 reps', detail: 'Core. Con disco de 5 kg si salen fácil.' },
          { id: 's3-mi-3-8', name: 'Reverse Crunch', reps: '15 reps', detail: 'Core. Bajada lenta.' },
        ] },
    ],
  },
  {
    id: 'jue', day: 'J', name: 'Jueves', type: 'run',
    title: 'Run · 4×4 progresivo',
    subtitle: 'S3 Pico · 4×4 con recuperación decreciente',
    duration: 38, image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80',
    intro: '4×4 más exigente: cada intervalo un poco más rápido y menos recuperación. Objetivo: ≥300 kcal (Garmin).',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 9, format: 'Trote + drills',
        exercises: [
          { id: 's3-j-w-1', name: 'Trote suave', reps: '6 min', detail: 'Z1-Z2. En cinta: 1% de inclinación.' },
          { id: 's3-j-w-2', name: 'Drills + Strides', reps: '3 min', detail: 'A-skip, B-skip, 3 × 15 seg aceleración.' },
        ] },
      { type: 'run', title: '4×4 progresivo', duration: 24, format: '4 × 4\' Z4→Z5 / rec 3\' · 2\'30 · 2\'',
        exercises: [
          { id: 's3-j-1-1', name: 'Intervalo progresivo', reps: '4 × 4 min', detail: 'Arrancá RPE 8, terminá RPE 9. En cinta: +0,2 km/h en cada intervalo.' },
          { id: 's3-j-1-2', name: 'Recuperación decreciente', reps: '3\' · 2\'30 · 2\'', detail: 'Trote muy suave.' },
        ] },
      { type: 'run', title: 'Vuelta a la calma', duration: 5, format: 'Trote + GOWOD',
        exercises: [
          { id: 's3-j-2-1', name: 'Trote regenerativo', reps: '5 min', detail: 'Z1. Después GOWOD de piernas.' },
        ] },
    ],
  },
  {
    id: 'vie', day: 'V', name: 'Viernes', type: 'bigg',
    title: 'Push · Strict Press',
    subtitle: 'S3 Pico · Strict Press + escalera',
    duration: 48, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
    intro: 'Strict Press (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's3-v-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's3-v-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's3-v-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's3-v-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's3-v-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's3-v-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's3-v-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's3-v-2-1', name: 'Barbell Shoulder Press', reps: '4 × 4 reps', rest: '60 seg', target: '~34 kg', detail: '~80% 1RM (42 kg estimado). Glúteos apretados, sin inclinarte atrás. Si sale RPE ≤7, 35-36 kg. Antes: 2 series de aproximación.' },
          { id: 's3-v-2-2', name: 'MB Push Press Throw', reps: '3 × 6 reps', rest: '60 seg', target: 'MB 5 kg', detail: 'Explosivo, contraste del strict press. Desde el pecho, lanzá vertical y atajá.' },
          { id: 's3-v-2-3', name: 'KB Gorilla Row', reps: '3 × 10/10 reps', rest: '60 seg', target: '2 × KB 24 kg', detail: 'Sin rotar el torso.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: 'AMRAP 24\' · escalera 2-4-6-8-10…',
        exercises: [
          { id: 's3-v-3-1', name: 'Barbell Thruster', reps: 'escalera', target: '30 kg', detail: 'Sin pausa entre squat y press.' },
          { id: 's3-v-3-2', name: 'DB Devil Press', reps: 'escalera', target: '2 × DB 12,5 kg', detail: 'Fluido.' },
          { id: 's3-v-3-3', name: 'DB Single-Arm Snatch', reps: 'escalera (total)', target: 'DB 17,5 kg', detail: 'Alterná brazos.' },
          { id: 's3-v-3-4', name: 'DB Renegade Rows', reps: 'escalera', target: '2 × DB 12,5 kg', detail: 'Pies abiertos.' },
          { id: 's3-v-3-5', name: 'Remo (ergómetro)', reps: '250 m', detail: 'Fijo cada ronda.' },
          { id: 's3-v-3-6', name: 'Soga (Jump Rope)', reps: '60 saltos', detail: 'Fijo cada ronda.' },
          { id: 's3-v-3-7', name: 'L-Sit Hold', reps: '20 seg', detail: 'Core. En paralelas; con rodillas flexionadas si hace falta.' },
          { id: 's3-v-3-8', name: 'Plank Jacks', reps: '20 reps', detail: 'Core. Cadera estable.' },
        ] },
    ],
  },
  {
    id: 'sab', day: 'S', name: 'Sábado', type: 'bigg',
    title: 'HYBRID · Hyrox Gym',
    subtitle: 'S3 Pico · Clean & Jerk + Hyrox 5 rondas',
    duration: 54, image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=80',
    intro: 'Clean & Jerk (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 30\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's3-sa-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's3-sa-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's3-sa-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's3-sa-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's3-sa-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's3-sa-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's3-sa-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 16, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's3-sa-2-1', name: 'Barbell Clean & Jerk', reps: '4 × 3 reps', rest: '60 seg', target: '~50 kg', detail: 'Power clean + push jerk. Toque y vuelta. Antes: 2 series de aproximación.' },
          { id: 's3-sa-2-2', name: 'Vertical Jump', reps: '3 × 5 reps', rest: '60 seg', detail: 'Explosivo, contraste del clean & jerk. Máxima altura.' },
          { id: 's3-sa-2-3', name: 'Bird Dog con pausa', reps: '3 × 8/8 reps', rest: '60 seg', detail: 'Core. 2 seg arriba.' },
        ] },
      { type: 'metcon', title: 'Hyrox Gym', duration: 30, format: '5 rondas for time · cap 28\' · core al final de cada ronda',
        exercises: [
          { id: 's3-sa-3-1', name: 'Run', reps: '400 m', detail: 'Ritmo de carrera Hyrox.' },
          { id: 's3-sa-3-2', name: 'Ski Erg', reps: '15 cal', detail: 'Sin ski: 40 seg de battle ropes con golpes dobles.' },
          { id: 's3-sa-3-3', name: 'Sled Push', reps: '20 m', target: '~100 kg sobre el trineo', detail: 'Sin trineo: 20 m de bear crawl.' },
          { id: 's3-sa-3-4', name: 'Burpee Broad Jump', reps: '8 reps', detail: 'Salto largo después de cada burpee.' },
          { id: 's3-sa-3-5', name: 'Farmer Carry pesado', reps: '50 m', target: '2 × DB 26 kg', detail: 'Pasos cortos y rápidos.' },
          { id: 's3-sa-3-6', name: 'Sandbag Lunges', reps: '16 reps', target: 'Saco 20 kg', detail: 'Sin saco: goblet lunges con KB 16.' },
          { id: 's3-sa-3-7', name: 'Tatun Sit Ups', reps: '12 reps', detail: 'Core. Sumá 1 rep por ronda.' },
          { id: 's3-sa-3-8', name: 'Side Plank Hip Dips', reps: '10/10 reps', detail: 'Core. Sin rotar.' },
        ] },
    ],
  },
  {
    id: 'dom', day: 'D', name: 'Domingo', type: 'rest',
    title: 'Descanso activo',
    subtitle: 'Recuperación',
    duration: 45, image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
    intro: 'Moverse sin carga: caminata, surf suave o golf + GOWOD.',
    blocks: [
      { type: 'warmup', title: 'Descanso activo', duration: 45, format: 'Libre, Z1',
        exercises: [
          { id: 's3-d-w-1', name: 'Caminata / surf suave / golf', reps: '30-45 min', detail: 'Z1, sin buscar intensidad.' },
          { id: 's3-d-w-2', name: 'GOWOD movilidad completa', reps: '15 min', detail: 'Foco cadera y cadena posterior.' },
        ] },
    ],
  },
];

// =====================================================================
// SEMANA 4 · RESET + BENCHMARK
// =====================================================================
const week4 = [
  {
    id: 'lun', day: 'L', name: 'Lunes', type: 'bigg',
    title: 'Push · Bench',
    subtitle: 'S4 Reset · Bench velocidad + AMRAP 20',
    duration: 42, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    intro: 'Bench Press (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 20\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's4-l-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's4-l-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's4-l-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's4-l-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's4-l-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's4-l-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's4-l-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 14, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's4-l-2-1', name: 'Barbell Bench Press', reps: '3 × 5 reps', rest: '60 seg', target: '~50 kg', detail: '~65% 1RM, velocidad máxima en cada rep. RPE 6-7. Antes: 2 series de aproximación.' },
          { id: 's4-l-2-2', name: 'MB Chest Pass contra pared', reps: '3 × 8 reps', rest: '60 seg', target: 'MB 5 kg', detail: 'Explosivo, contraste del bench. Rápido.' },
          { id: 's4-l-2-3', name: 'Dead Bug lento', reps: '3 × 8/8 reps', rest: '60 seg', detail: 'Core. Lumbar pegada, exhalá al estirar.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 20, format: 'AMRAP 20\'',
        exercises: [
          { id: 's4-l-3-1', name: 'Run', reps: '200 m', detail: 'Cinta o afuera. Ritmo firme.' },
          { id: 's4-l-3-2', name: 'DB Push Press', reps: '10 reps', target: '2 × DB 12,5 kg', detail: 'Rápido.' },
          { id: 's4-l-3-3', name: 'Push Ups', reps: '12 reps', detail: 'Cuerpo en bloque.' },
          { id: 's4-l-3-4', name: 'Russian Swing', reps: '15 reps', target: 'KB 24 kg', detail: 'Cadera explosiva.' },
          { id: 's4-l-3-5', name: 'Burpee Box Jump Over', reps: '6 reps', target: 'Cajón 50 cm', detail: 'Fluido.' },
          { id: 's4-l-3-6', name: 'Soga (Jump Rope)', reps: '60 saltos', detail: 'Ritmo alto.' },
          { id: 's4-l-3-7', name: 'Dead Bug con disco', reps: '12 reps', target: 'Disco 5 kg', detail: 'Core. Lumbar pegada.' },
          { id: 's4-l-3-8', name: 'Cable Pallof Press', reps: '10/10 reps', detail: 'Core. Anti-rotación.' },
        ] },
    ],
  },
  {
    id: 'mar', day: 'M', name: 'Martes', type: 'bigg',
    title: 'Run + Pull · Row',
    subtitle: 'S4 Reset · Bent Over Row + AMRAP A-B-C-D',
    duration: 46, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    intro: 'Bent Over Row (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 24\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's4-ma-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's4-ma-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's4-ma-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's4-ma-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's4-ma-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's4-ma-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's4-ma-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 14, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's4-ma-2-1', name: 'Barbell Bent Over Row', reps: '3 × 8 reps', rest: '60 seg', target: '~55 kg', detail: '~68% 1RM. Control total, pausa 1 seg en el abdomen. Antes: 2 series de aproximación.' },
          { id: 's4-ma-2-2', name: 'MB Slam', reps: '3 × 8 reps', rest: '60 seg', target: 'MB 10 kg', detail: 'Explosivo, contraste del remo.' },
          { id: 's4-ma-2-3', name: 'Plank Reach', reps: '3 × 8/8 reps', rest: '60 seg', detail: 'Core. En plancha alta, estirá un brazo adelante sin mover la cadera.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 24, format: 'AMRAP 24\' · A → B → C → D seguido, sin descanso (D = core)',
        exercises: [
          { id: 's4-ma-3-1', name: 'Run', reps: 'A · 400 m', detail: 'Cinta o afuera. Ritmo cómodo-fuerte.' },
          { id: 's4-ma-3-2', name: 'Pull Ups', reps: 'A · 6 reps', detail: 'Estrictas.' },
          { id: 's4-ma-3-3', name: 'DB Hang Power Clean', reps: 'B · 10 reps', target: '2 × DB 12,5 kg', detail: 'Rápido.' },
          { id: 's4-ma-3-4', name: 'Burpees', reps: 'B · 8 reps', detail: 'Pecho al piso.' },
          { id: 's4-ma-3-5', name: 'KB Gorilla Row', reps: 'C · 8/8 reps', target: '2 × KB 20 kg', detail: 'Sin rotar el torso.' },
          { id: 's4-ma-3-6', name: 'Lateral Bounds', reps: 'C · 10 reps', detail: 'Recepción estable.' },
          { id: 's4-ma-3-7', name: 'Hanging Leg Raises', reps: 'D · 10 reps', detail: 'Core. Sin balanceo.' },
          { id: 's4-ma-3-8', name: 'Plank Shoulder Taps', reps: 'D · 20 reps', detail: 'Core. Cadera quieta.' },
        ] },
    ],
  },
  {
    id: 'mie', day: 'X', name: 'Miércoles', type: 'bigg',
    title: 'Legs · Back Squat',
    subtitle: 'S4 Reset · Back Squat liviano + 4 rondas',
    duration: 44, image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&q=80',
    intro: 'Back Squat (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 22\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's4-mi-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's4-mi-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's4-mi-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's4-mi-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's4-mi-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's4-mi-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's4-mi-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 14, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's4-mi-2-1', name: 'Barbell Back Squat', reps: '3 × 5 reps', rest: '60 seg', target: '~70 kg', detail: '~67% 1RM, velocidad en la subida. RPE 6-7. Antes: 2 series de aproximación.' },
          { id: 's4-mi-2-2', name: 'Jump Squats', reps: '3 × 5 reps', rest: '60 seg', detail: 'Explosivo, contraste de la sentadilla.' },
          { id: 's4-mi-2-3', name: 'Half-Kneeling DB Press', reps: '3 × 8/8 reps', rest: '60 seg', target: 'DB 12 kg', detail: 'Glúteo apretado.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 22, format: '4 rondas for time · cap 22\'',
        exercises: [
          { id: 's4-mi-3-1', name: 'Run', reps: '400 m', detail: 'Cinta o afuera.' },
          { id: 's4-mi-3-2', name: 'Assault Bike', reps: '12 cal', detail: 'Sin bici de aire: 250 m de remo.' },
          { id: 's4-mi-3-3', name: 'DB Box Step Ups', reps: '8/8 reps', target: '2 × DB 12,5 kg', detail: 'Controlado.' },
          { id: 's4-mi-3-4', name: 'Box Jumps', reps: '10 reps', target: 'Cajón 60 cm', detail: 'Step down.' },
          { id: 's4-mi-3-5', name: 'KB Goblet Squat', reps: '12 reps', target: 'KB 20 kg', detail: 'Controlado.' },
          { id: 's4-mi-3-6', name: 'MB Russian Twist', reps: '20 reps', target: 'MB 6 kg', detail: 'Core.' },
          { id: 's4-mi-3-7', name: 'V-Sit Ups', reps: '12 reps', detail: 'Core.' },
        ] },
    ],
  },
  {
    id: 'jue', day: 'J', name: 'Jueves', type: 'run',
    title: 'Run · 30/30',
    subtitle: 'S4 Reset · 3 series × 7 × 30/30',
    duration: 38, image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80',
    intro: 'Mismo estímulo de velocidad, repartido en 3 bloques más cortos para llegar fresco al benchmark. Objetivo: ≥300 kcal (Garmin): los 30 seg rápidos tienen que llevarte a Z4-Z5. Si lo hacés en spinning, mismo esquema con resistencia alta (no aflojes el pedaleo en el suave).',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Trote + drills',
        exercises: [
          { id: 's4-j-w-1', name: 'Trote suave', reps: '6 min', detail: 'Z1-Z2. En spinning: 6 min cadencia 85-90 rpm, resistencia media.' },
          { id: 's4-j-w-2', name: 'Strides', reps: '3 × 15 seg', detail: 'Aceleraciones progresivas. En spinning: 3 × 15 seg sprint sentado.' },
        ] },
      { type: 'run', title: '30/30', duration: 25, format: '3 × (7 × 30 seg rápido / 30 seg suave) · 2\' entre series',
        exercises: [
          { id: 's4-j-1-1', name: '30 seg rápido', reps: '3 × 7 reps', detail: 'RPE 8-9, FC Z4-Z5. En spinning: resistencia alta, 100+ rpm, de pie las últimas 10 seg.' },
          { id: 's4-j-1-2', name: '30 seg suave', reps: '3 × 7 reps', detail: 'Trote (o pedaleo suave con resistencia baja, sin parar).' },
          { id: 's4-j-1-3', name: 'Pausa entre series', reps: '2 × 2 min', detail: 'Trote muy suave, sin pararte.' },
        ] },
      { type: 'run', title: 'Vuelta a la calma', duration: 5, format: 'Trote + GOWOD',
        exercises: [
          { id: 's4-j-2-1', name: 'Trote regenerativo', reps: '5 min', detail: 'Z1. Después GOWOD de piernas.' },
        ] },
    ],
  },
  {
    id: 'vie', day: 'V', name: 'Viernes', type: 'bigg',
    title: 'Push · Push Press',
    subtitle: 'S4 Reset · Push Press velocidad + escalera',
    duration: 42, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
    intro: 'Push Press (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 20\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's4-v-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's4-v-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's4-v-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's4-v-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's4-v-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's4-v-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's4-v-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 14, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's4-v-2-1', name: 'Barbell Push Press', reps: '3 × 5 reps', rest: '60 seg', target: '~37,5 kg', detail: '~72% 1RM, velocidad. RPE 7. Antes: 2 series de aproximación.' },
          { id: 's4-v-2-2', name: 'MB Overhead Throw contra pared', reps: '3 × 5 reps', rest: '60 seg', target: 'MB 5 kg', detail: 'Explosivo, contraste del push press.' },
          { id: 's4-v-2-3', name: 'Dead Bug lento', reps: '3 × 8/8 reps', rest: '60 seg', detail: 'Core.' },
        ] },
      { type: 'metcon', title: 'Hybrid Long', duration: 20, format: 'AMRAP 20\' · escalera 2-4-6-8-10…',
        exercises: [
          { id: 's4-v-3-1', name: 'DB Thruster', reps: 'escalera', target: '2 × DB 12,5 kg', detail: 'Fluido.' },
          { id: 's4-v-3-2', name: 'Burpees Over The Bar', reps: 'escalera', detail: 'Salto lateral.' },
          { id: 's4-v-3-3', name: 'DB Single-Arm Snatch', reps: 'escalera (total)', target: 'DB 15 kg', detail: 'Alterná brazos.' },
          { id: 's4-v-3-4', name: 'Battle Ropes', reps: '30 seg', detail: 'Fijo cada ronda.' },
          { id: 's4-v-3-5', name: 'Soga (Jump Rope)', reps: '60 saltos', detail: 'Fijo cada ronda.' },
          { id: 's4-v-3-6', name: 'Hollow Rock', reps: '20 reps', detail: 'Core.' },
          { id: 's4-v-3-7', name: 'Landmine Rotation', reps: '8/8 reps', target: 'Barra sola', detail: 'Core. Desde la cadera.' },
        ] },
    ],
  },
  {
    id: 'sab', day: 'S', name: 'Sábado', type: 'bigg',
    title: 'HYBRID · Hyrox Benchmark',
    subtitle: 'S4 · Benchmark Hyrox Gym (registrá el tiempo)',
    duration: 52, image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=80',
    intro: 'Hang Power Clean (series con 1\' de descanso) + explosivo + accesorio/core, y un híbrido largo de 30\' con core integrado. Versión SportClub: la fuerza usa una sola estación. Objetivo: ≥300 kcal (Garmin): densidad alta en el híbrido.',
    blocks: [
      { type: 'warmup', title: 'Calentamiento', duration: 8, format: 'Movilidad fija · 7 ejercicios',
        exercises: [
          { id: 's4-sa-w-1', name: 'Gato contento / enojado', reps: '5 reps', target: 'Columna segmento a segmento, exhalá al redondear.' },
          { id: 's4-sa-w-2', name: 'Cuadrupedia: alcanzo y tiro', reps: '10 reps (5/5)', target: 'En cuatro apoyos: estirá un brazo adelante y tirá el codo hacia atrás rotando el pecho.' },
          { id: 's4-sa-w-3', name: 'Estocada con giro y me estiro', reps: '10 reps (5/5)', target: 'Estocada larga, girá el torso hacia la pierna de adelante y estirá el brazo al techo.' },
          { id: 's4-sa-w-4', name: '90/90', reps: '10 reps', target: 'Sentado, rotá las dos rodillas de lado a lado sin usar las manos si podés.' },
          { id: 's4-sa-w-5', name: 'Sentadilla y estiro brazos', reps: '10 reps', target: 'Sentadilla profunda, abajo estirá los brazos arriba y empujá las rodillas afuera.' },
          { id: 's4-sa-w-6', name: 'Extensión de isquios', reps: '10 reps', target: 'Desde cuclillas tomando las puntas de los pies, estirá las rodillas sin soltar.' },
          { id: 's4-sa-w-7', name: 'Movimiento de espalda', reps: '10 reps', target: 'Rotaciones y extensiones torácicas controladas, sin dolor.' },
        ] },
      { type: 'strength', title: 'Fuerza', duration: 14, format: 'Series por ejercicio · 1\' de descanso entre series',
        exercises: [
          { id: 's4-sa-2-1', name: 'Barbell Hang Power Clean', reps: '3 × 5 reps', rest: '60 seg', target: '~45 kg', detail: 'Rápido y limpio, sin fatigar para el benchmark. Antes: 2 series de aproximación.' },
          { id: 's4-sa-2-2', name: 'Vertical Jump', reps: '3 × 4 reps', rest: '60 seg', detail: 'Explosivo, contraste de la cargada.' },
          { id: 's4-sa-2-3', name: 'Plank Reach', reps: '3 × 8/8 reps', rest: '60 seg', detail: 'Core.' },
        ] },
      { type: 'metcon', title: 'Hyrox Gym Benchmark', duration: 30, format: 'For time · 7 × (Run 400 m + estación) · cap 28\' · core entre estaciones',
        exercises: [
          { id: 's4-sa-3-1', name: 'Run', reps: '7 × 400 m', detail: 'Antes de cada estación. Anotá el tiempo total.' },
          { id: 's4-sa-3-2', name: 'Ski Erg', reps: '500 m', detail: 'Estación 1. Sin ski: 600 m de remo.' },
          { id: 's4-sa-3-3', name: 'Sled Push', reps: '2 × 15 m', target: '~100 kg sobre el trineo', detail: 'Estación 2. Sin trineo: 2 × 10 m de bear crawl.' },
          { id: 's4-sa-3-4', name: 'Burpee Broad Jump', reps: '15 reps', detail: 'Estación 3.' },
          { id: 's4-sa-3-5', name: 'Remo (ergómetro)', reps: '500 m', detail: 'Estación 4.' },
          { id: 's4-sa-3-6', name: 'Farmer Carry pesado', reps: '100 m', target: '2 × DB 24 kg', detail: 'Estación 5.' },
          { id: 's4-sa-3-7', name: 'Sandbag Lunges', reps: '30 reps', target: 'Saco 20 kg', detail: 'Estación 6. Sin saco: goblet lunges con KB 16.' },
          { id: 's4-sa-3-8', name: 'Wall Ball', reps: '40 reps', target: 'MB 9 kg', detail: 'Estación 7.' },
          { id: 's4-sa-3-9', name: 'Sit Ups', reps: '15 reps', detail: 'Core. Entre estaciones 3 y 4.' },
          { id: 's4-sa-3-10', name: 'Bear Plank Hold', reps: '30 seg', detail: 'Core. Entre estaciones 6 y 7.' },
        ] },
    ],
  },
  {
    id: 'dom', day: 'D', name: 'Domingo', type: 'rest',
    title: 'Descanso activo',
    subtitle: 'Recuperación',
    duration: 45, image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
    intro: 'Moverse sin carga: caminata, surf suave o golf + GOWOD.',
    blocks: [
      { type: 'warmup', title: 'Descanso activo', duration: 45, format: 'Libre, Z1',
        exercises: [
          { id: 's4-d-w-1', name: 'Caminata / surf suave / golf', reps: '30-45 min', detail: 'Z1, sin buscar intensidad.' },
          { id: 's4-d-w-2', name: 'GOWOD movilidad completa', reps: '15 min', detail: 'Foco cadera y cadena posterior.' },
        ] },
    ],
  },
];

// =====================================================================
// ROTACIÓN AUTOMÁTICA
// =====================================================================
export const weeks = [week1, week2, week3, week4];
export const weekLabels = ['S1 · Base', 'S2 · Carga', 'S3 · Pico', 'S4 · Reset + Benchmark'];

export function getWeekIndex(date = new Date()) {
  const start = new Date(`${MESO_START}T00:00:00`);
  const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.floor((today - start) / 86400000);
  if (diffDays < 0) return 0;
  return Math.floor(diffDays / 7) % weeks.length;
}

// La app sigue consumiendo `week` igual que antes.
export const week = weeks[getWeekIndex()];
