// Schede pronte: aggiunta con un tocco, ripetizioni serie per serie, kg tenuti se si riaggiunge.
import assert from 'node:assert/strict';
const memoria = new Map();
globalThis.localStorage = { getItem: k => memoria.get(k) ?? null, setItem: (k, v) => memoria.set(k, String(v)), removeItem: k => memoria.delete(k) };
Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, configurable: true });
const { SCHEDE_PRONTE, ripDellaSerie } = await import('../dist/js/utils/schedePronte.js?v=88');
const U = await import('../dist/js/utils/palestra.js?v=77');
const { state } = await import('../dist/js/services/store.js?v=65');
const P = await import('../dist/js/services/palestraService.js?v=88');

// Ripetizioni serie per serie; un valore solo o un intervallo restano al vecchio modo.
assert.equal(ripDellaSerie('12 · 8 · 8 · 15', 0), 12);
assert.equal(ripDellaSerie('12 · 8 · 8 · 15', 3), 15);
assert.equal(ripDellaSerie('12 · 8', 5), 8);
assert.equal(ripDellaSerie('8–10', 0), null);
assert.equal(ripDellaSerie(10, 0), null);

// I dati delle schede pronte sono validi per l'archivio.
const fase1 = SCHEDE_PRONTE.find(p => p.id === 'pronta-fase1-adattata');
assert.ok(fase1);
assert.deepEqual(fase1.giorni.map(g => g.n), ['G1 · Upper', 'G2 · Lower', 'G3 · Full']);
for (const p of SCHEDE_PRONTE) for (const g of p.giorni) for (const e of g.eser) {
  assert.ok(e.n.length <= 120 && String(e.rip).length <= 20, e.n);
  assert.ok(Number.isInteger(e.serie) && e.serie >= 1 && e.serie <= 20, e.n);
  const l = String(e.rip).split('·');
  assert.ok(l.length === 1 || l.length === e.serie, `${e.n}: ${e.serie} serie e ${l.length} ripetizioni`);
  assert.ok(e.rec > 0 && e.rec <= 900, e.n);
  assert.ok(!U.isCardio(e), e.n);
}
// Vincoli della scheda: niente affondi, rematori o superserie.
const nomi = fase1.giorni.flatMap(g => g.eser.map(e => e.n.toLowerCase()));
assert.ok(!nomi.some(n => /affond|bulgarian|rematore|row machine|t-bar/.test(n)));

state.mode = 'demo'; state.formaArchive = null; state.sportConnection = null; state.timezone = 'Europe/Rome';
await P.creaArchivio();

// Aggiunta: scheda normale con ID fisso, gruppi, recuperi e note.
const s = P.aggiungiSchedaPronta(fase1);
assert.equal(s.id, fase1.id);
let sch = P.archivio().items.find(i => i.id === fase1.id);
assert.equal(sch.t, 's'); assert.equal(sch.n, 'Fase 1 adattata'); assert.equal(sch.abc, undefined);
assert.equal(sch.giorni[0].eser[0].n, 'Panca piana con bilanciere');
assert.equal(sch.giorni[0].eser[0].gruppo, 'Spinta (Push)');
assert.equal(sch.giorni[2].eser[0].rec, 180);
assert.equal(U.schedeDi(P.archivio()).filter(x => x.id === fase1.id).length, 1);

// Si modifica come le altre schede.
P.aggiornaEsercizio(fase1.id, 1, 0, { peso: '80' });
P.aggiornaEsercizio(fase1.id, 1, 1, { serie: '5' });

// L'allenamento propone le ripetizioni di ogni serie.
P.impostaGiornoSettimana('lun', fase1.id, 'G2 · Lower');
const lunedi = '2026-12-21';
assert.equal(U.allenamentoDelGiorno(P.archivio(), lunedi).giorno.n, 'G2 · Lower');
const w = P.avviaAllenamento(lunedi, fase1.id, 'G2 · Lower');
assert.deepEqual(w.eser[0].sets.map(x => x.r), [5, 5, 5, 5, 5]);
assert.equal(w.eser[0].sets[0].w, 80);
assert.deepEqual(w.eser[1].sets.map(x => x.r), [12, 8, 8, 15, 15]);
assert.deepEqual(w.eser[2].sets.map(x => x.r), [10, 10, 10, 10]);

// Riaggiunta: torna come in origine, i kg restano, il piano della settimana pure.
P.aggiungiSchedaPronta(fase1);
sch = P.archivio().items.find(i => i.id === fase1.id);
assert.equal(sch.giorni[1].eser[0].peso, 80);
assert.equal(sch.giorni[1].eser[1].serie, 4);
assert.equal(U.allenamentoDelGiorno(P.archivio(), lunedi).giorno.n, 'G2 · Lower');

// Eliminata e riaggiunta: torna senza restare tra le voci cancellate.
P.eliminaScheda(fase1.id);
assert.ok(!P.archivio().items.some(i => i.id === fase1.id));
P.aggiungiSchedaPronta(fase1);
assert.ok(P.archivio().items.some(i => i.id === fase1.id));
assert.equal(P.archivio().graves[fase1.id], undefined);

assert.throws(() => P.aggiungiSchedaPronta({ id: 'x', n: 'Vuota', giorni: [] }), /non valida/);
await P.salva();
console.log('schedePronte: ok');
