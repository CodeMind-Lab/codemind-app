// Schede pronte: programmi scritti fuori dall'app che si aggiungono alle Schede con un tocco.
// Dopo l'aggiunta sono schede normali (t:'s'): si modificano, duplicano ed eliminano.
// L'ID è fisso, così il pulsante sparisce quando la scheda c'è già.
// Ripetizioni serie per serie ("12 · 8 · 8 · 15"): l'allenamento propone il numero giusto
// a ogni serie. Recupero in secondi.
const S = 'Spinta (Push)', T = 'Tirata (Pull)', G = 'Gambe (Legs)', C = 'Core';
const e = (n, gruppo, serie, rip, rec, note = '') => ({ n, gruppo, serie, rip, rec, note });

export const SCHEDE_PRONTE = [
  {
    id: 'pronta-fase1-adattata',
    n: 'Fase 1 adattata',
    descrizione: '3 giorni · 5x5 a onde su panca, squat e stacco',
    giorni: [
      { n: 'G1 · Upper', eser: [
        e('Panca piana con bilanciere', S, 5, '5 · 5 · 5 · 5 · 5', 150, '5x5 a onde · riscaldamento 15 e 8'),
        e('Lat machine avanti', T, 4, '12 · 8 · 8 · 15', 90, 'Presa larga'),
        e('Chest press inclinata alla macchina', S, 3, '8 · 8 · 8', 90, '3" in discesa'),
        e('Pectoral machine', S, 3, '12 · 12 · 12', 60, 'Sett. 5–6: 2 drop set sull\'ultima serie'),
        e('Alzate laterali alla macchina', S, 4, '15 · 10 · 10 · 15', 60),
        e('Push down ai cavi', S, 3, '10 · 10 · 10', 60, 'Corda · sett. 3–6: rest pause sull\'ultima serie'),
      ] },
      { n: 'G2 · Lower', eser: [
        e('Squat con bilanciere', G, 5, '5 · 5 · 5 · 5 · 5', 150, '5x5 a onde · riscaldamento 15 e 8'),
        e('Hack squat', G, 4, '12 · 8 · 8 · 15', 90),
        e('Leg curl seduto', G, 4, '10 · 10 · 10 · 10', 60, '3" in discesa'),
        e('Leg extension', G, 3, '12 · 12 · 12', 60, 'Sett. 5–6: 2 drop set sull\'ultima serie'),
        e('Iperestensioni a 45°', G, 3, '12 · 12 · 12', 60, 'Sett. 3–6 con un disco al petto'),
        e('Abductor machine', G, 3, '15 · 15 · 15', 45, 'Sett. 5–6: 1 drop set sull\'ultima serie'),
        e('Calf alla macchina', G, 4, '20 · 20 · 20 · 20', 30),
        e('Crunch alla macchina', C, 3, '15 · 15 · 15', 45),
      ] },
      { n: 'G3 · Full', eser: [
        e('Stacco da terra', G, 5, '5 · 5 · 5 · 5 · 5', 180, '5x5 a onde · riscaldamento 15, 8 e 5'),
        e('Lat machine presa stretta', T, 4, '12 · 8 · 8 · 15', 90, 'Triangolo'),
        e('Pulley basso', T, 3, '10 · 10 · 10', 90, 'Triangolo'),
        e('Shoulder press alla macchina', S, 3, '12 · 8 · 8', 90),
        e('Croci ai cavi', S, 3, '10 · 10 · 10', 60, 'Dall\'alto'),
        e('Reverse pec deck', T, 3, '15 · 15 · 15', 60),
        e('Curl alla macchina Scott', T, 3, '10 · 10 · 10', 60, '3" in discesa'),
        e('Curl al cavo basso', T, 2, '12 · 12', 60, 'Barra dritta · sett. 5–6: 1 serie SST'),
      ] },
    ],
  },
];

// Le ripetizioni della serie i ("12 · 8 · 8 · 15" → 12, 8, 8, 15); oltre l'elenco vale l'ultima.
export function ripDellaSerie(rip, i) {
  const l = String(rip ?? '').split('·').map(x => { const m = /(\d+)/.exec(x); return m ? +m[1] : ''; });
  return l.length > 1 ? (l[i] ?? l[l.length - 1]) : null;
}
