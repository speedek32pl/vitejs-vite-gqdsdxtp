import { useState } from "react";

const themen = [
{
titel: "Eigenschaften saurer Lösungen",
farbe: "#e05c3a",
inhalt: [
{ frage: "Geschmack", antwort: "Sauer" },
{ frage: "Wirkung auf Carbonate/Hydrogencarbonate", antwort: "Es entsteht CO₂" },
{ frage: "Wirkung auf (bestimmte) Metalle", antwort: "Es entsteht Wasserstoffgas (H₂)" },
{ frage: "Ätzwirkung", antwort: "Sind ätzend → Gefahrensymbol" },
{ frage: "Elektrische Leitfähigkeit", antwort: "Leiten Strom → wegen H₃O⁺-Ionen (Oxoniumionen)" },
],
},
{
titel: "Eigenschaften basischer Lösungen (Laugen)",
farbe: "#3a7de0",
inhalt: [
{ frage: "Charakteristisches Ion", antwort: "Hydroxid-Ionen (OH⁻)" },
{ frage: "Elektrische Leitfähigkeit", antwort: "Elektrisch leitfähig" },
{ frage: "Ätzwirkung", antwort: "Sind ätzend → zersetzen Fette und Proteine" },
{ frage: "Synonym", antwort: "Basische Lösung = Lauge" },
{ frage: "Reaktion mit Aluminium", antwort: "Basische Lösungen reagieren mit Aluminium" },
],
},
{
titel: "Indikatoren",
farbe: "#7a3ae0",
inhalt: [
{ frage: "Was ist ein Indikator?", antwort: "Indikatoren zeigen an, ob eine Lösung sauer oder basisch ist." },
{ frage: "Methylorange: sauer / basisch", antwort: "Sauer: rot / Basisch: orange" },
{ frage: "Lackmus: sauer / basisch", antwort: "Sauer: rot / Basisch: blau" },
{ frage: "Phenolphthalein: sauer / basisch", antwort: "Sauer: farblos (–) / Basisch: rosa" },
{ frage: "Universalindikator (Unisol): sauer / basisch", antwort: "Sauer: rot / Basisch: blau" },
],
},
{
titel: "Stoffmengenkonzentration c(X)",
farbe: "#3aaa6e",
inhalt: [
{ frage: "Formel für Stoffmengenkonzentration", antwort: "c(X) = n(X) / V(Lösung), Einheit: mol/L" },
{ frage: "n berechnen aus c und V", antwort: "n = c · V" },
{ frage: "m berechnen aus n und M", antwort: "m = n · M" },
{ frage: "Beispiel: c(Ca(OH)₂) = 0,1 mol/L → c(OH⁻) = ?", antwort: "c(OH⁻) = 0,2 mol/L, da 2 OH⁻ pro Ca(OH)₂" },
],
},
{
titel: "pH-Wert",
farbe: "#e0a83a",
inhalt: [
{ frage: "pH < 7", antwort: "Saure Lösung – je kleiner der pH-Wert, desto höher die Oxoniumionen-Konzentration" },
{ frage: "pH = 7", antwort: "Neutrale Lösung" },
{ frage: "pH > 7", antwort: "Basische Lösung – je größer der pH-Wert, desto höher die Hydroxid-Ionen-Konzentration" },
{ frage: "c(H₃O⁺) = 10⁻³ mol/L → pH?", antwort: "pH = 3" },
{ frage: "c(H₃O⁺) = 10⁰ mol/L → pH?", antwort: "pH = 0" },
{ frage: "Zusammenhang: pH und c(H₃O⁺)", antwort: "pH = –log₁₀(c(H₃O⁺))" },
],
},
{
titel: "Säure-Base-Definition nach Brønsted",
farbe: "#e03a6e",
inhalt: [
{ frage: "Was ist eine Säure nach Brønsted?", antwort: "Säuren sind Protonendonatoren (geben H⁺ ab)" },
{ frage: "Was ist eine Base nach Brønsted?", antwort: "Basen sind Protonenakzeptoren (nehmen H⁺ auf)" },
{ frage: "Was ist Protolyse?", antwort: "Bei einer Säure-Base-Reaktion werden Protonen übertragen. Dieser Vorgang heißt Protolyse." },
{ frage: "Beispiel: HSO₄⁻ + H₂O → ?", antwort: "SO₄²⁻ + H₃O⁺ (HSO₄⁻ = Säure, H₂O = Base)" },
{ frage: "Beispiel: NH₃ + HBr → ?", antwort: "NH₄⁺ + Br⁻ (NH₃ = Base, HBr = Säure)" },
],
},
{
titel: "Säuren und saure Lösungen – Reaktionsgleichungen",
farbe: "#3aaae0",
inhalt: [
{ frage: "HCl in Wasser", antwort: "HCl(g) + H₂O(l) → H₃O⁺(aq) + Cl⁻(aq)" },
{ frage: "HNO₃ in Wasser", antwort: "HNO₃ + H₂O → H₃O⁺(aq) + NO₃⁻(aq)" },
{ frage: "Essigsäure in Wasser", antwort: "CH₃COOH + H₂O → H₃O⁺(aq) + CH₃COO⁻(aq)" },
{ frage: "Merkregel Säure + Wasser", antwort: "Reagiert eine Säure unter Protonenabgabe mit einem Wassermolekül, entsteht ein Oxonium-Ion und ein Säurerest-Ion → saure Lösung." },
],
},
{
titel: "Bildung typischer Säuren",
farbe: "#e08a3a",
inhalt: [
{ frage: "Chlorwasserstoff → Säure / Säurerest-Ion", antwort: "HCl (Chlorwasserstoffsäure) / Cl⁻ (Chlorid)" },
{ frage: "SO₃ + H₂O → ?", antwort: "H₂SO₄ (Schwefelsäure)" },
{ frage: "P₂O₅ + 3H₂O → ?", antwort: "2 H₃PO₄ (Phosphorsäure)" },
{ frage: "NO₂ → Säure / Säurerest-Ion", antwort: "HNO₃ (Salpetersäure) / NO₃⁻ (Nitrat)" },
{ frage: "CO₂ + H₂O → ?", antwort: "H₂CO₃ (Kohlensäure) → HCO₃⁻ (Hydrogencarbonat) / CO₃²⁻ (Carbonat)" },
],
},
{
titel: "Basen und basische Lösungen",
farbe: "#5a3ae0",
inhalt: [
{ frage: "NH₃ + H₂O → ?", antwort: "NH₄⁺ + OH⁻ (NH₃ = Base, H₂O = Säure)" },
{ frage: "CO₃²⁻ + H₂O → ?", antwort: "HCO₃⁻ + OH⁻" },
{ frage: "NaOH in Wasser", antwort: "NaOH(s) →(Wasser) Na⁺ + OH⁻(aq) → Natronlauge" },
{ frage: "Na₂O + H₂O → ?", antwort: "2 Na⁺ + 2 OH⁻ (O²⁻ ist Base, H₂O ist Säure)" },
{ frage: "Merkregel Base + Wasser", antwort: "Reagiert eine Base mit einem Wassermolekül, entsteht ein Hydroxid-Ion und ein protoniertes Teilchen → basische Lösung = Lauge" },
],
},
{
titel: "Ampholyte",
farbe: "#aa3ae0",
inhalt: [
{ frage: "Was ist ein Ampholyt?", antwort: "Stoffe, die sowohl als Base als auch als Säure reagieren können." },
{ frage: "Erkennungsmerkmal Ampholyt", antwort: "Besitzt mindestens ein freies Elektronenpaar an einem negativ polarisierten Atom UND mindestens ein positiv polarisiertes Wasserstoff-Atom." },
{ frage: "Beispiel: HCO₃⁻ + HCl → ?", antwort: "Cl⁻ + H₂CO₃ (HCO₃⁻ als Base)" },
{ frage: "Beispiel: HCO₃⁻ + NH₃ → ?", antwort: "NH₄⁺ + CO₃²⁻ (HCO₃⁻ als Säure)" },
{ frage: "Ist Wasser ein Ampholyt?", antwort: "Ja – Wasser kann als Säure und als Base reagieren." },
],
},
];

const alleKarten = themen.flatMap((t) =>
t.inhalt.map((k) => ({ ...k, thema: t.titel, farbe: t.farbe }))
);

function shuffle(arr) {
const a = [...arr];
for (let i = a.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[a[i], a[j]] = [a[j], a[i]];
}
return a;
}

export default function App() {
const [ansicht, setAnsicht] = useState("menu"); // menu | lernen | abfrage
const [aktivesThema, setAktivesThema] = useState(null);
const [kartenIndex, setKartenIndex] = useState(0);
const [aufgedeckt, setAufgedeckt] = useState(false);
const [abfrageKarten, setAbfrageKarten] = useState([]);
const [abfrageIndex, setAbfrageIndex] = useState(0);
const [abfrageAufgedeckt, setAbfrageAufgedeckt] = useState(false);
const [richtig, setRichtig] = useState(0);
const [falsch, setFalsch] = useState(0);
const [fertig, setFertig] = useState(false);

function startLernen(thema) {
setAktivesThema(thema);
setKartenIndex(0);
setAufgedeckt(false);
setAnsicht("lernen");
}

function startAbfrage() {
const karten = shuffle(alleKarten);
setAbfrageKarten(karten);
setAbfrageIndex(0);
setAbfrageAufgedeckt(false);
setRichtig(0);
setFalsch(0);
setFertig(false);
setAnsicht("abfrage");
}

function naechsteKarte(korrekt) {
if (korrekt) setRichtig((r) => r + 1);
else setFalsch((f) => f + 1);
if (abfrageIndex + 1 >= abfrageKarten.length) {
setFertig(true);
} else {
setAbfrageIndex((i) => i + 1);
setAbfrageAufgedeckt(false);
}
}

if (ansicht === "menu") {
return (
<div style={styles.page}>
<div style={styles.header}>
<div style={styles.headerBadge}>Klasse 10 · Bayern · G9</div>
<h1 style={styles.headerTitle}>Säure-Base-Reaktionen</h1>
<p style={styles.headerSub}>Chemie — Lernkarten & Abfrage</p>
<button style={styles.abfrageBtn} onClick={startAbfrage}>
🎯 Gesamtabfrage starten ({alleKarten.length} Karten)
</button>
</div>

<div style={styles.grid}>
{themen.map((t, i) => (
<div
key={i}
style={{ ...styles.themaCard, borderLeft: `5px solid ${t.farbe}` }}
onClick={() => startLernen(t)}
>
<div style={{ ...styles.themaFarbe, background: t.farbe + "22" }}>
<span style={{ ...styles.themaKreis, background: t.farbe }}>
{t.inhalt.length}
</span>
</div>
<div style={styles.themaInfo}>
<div style={styles.themaTitle}>{t.titel}</div>
<div style={styles.themaSub}>{t.inhalt.length} Karten</div>
</div>
<span style={{ color: t.farbe, fontSize: 20 }}>→</span>
</div>
))}
</div>
</div>
);
}

if (ansicht === "lernen" && aktivesThema) {
const karte = aktivesThema.inhalt[kartenIndex];
return (
<div style={styles.page}>
<div style={styles.topBar}>
<button style={styles.backBtn} onClick={() => setAnsicht("menu")}>← Zurück</button>
<div style={styles.topTitle}>{aktivesThema.titel}</div>
<div style={styles.topCount}>{kartenIndex + 1} / {aktivesThema.inhalt.length}</div>
</div>
<div style={styles.lernCenter}>
<div
style={{
...styles.lernKarte,
borderTop: `5px solid ${aktivesThema.farbe}`,
cursor: aufgedeckt ? "default" : "pointer",
}}
onClick={() => !aufgedeckt && setAufgedeckt(true)}
>
<div style={styles.frageLabel}>Frage</div>
<div style={styles.frageText}>{karte.frage}</div>

{!aufgedeckt && (
<div style={styles.tipp}>Tippen zum Aufdecken</div>
)}

{aufgedeckt && (
<>
<div style={{ ...styles.trennlinie, background: aktivesThema.farbe }} />
<div style={styles.antwortLabel}>Antwort</div>
<div style={{ ...styles.antwortText, color: aktivesThema.farbe }}>{karte.antwort}</div>
</>
)}
</div>

<div style={styles.navRow}>
<button
style={styles.navBtn}
disabled={kartenIndex === 0}
onClick={() => { setKartenIndex((i) => i - 1); setAufgedeckt(false); }}
>← Zurück</button>
<button
style={{ ...styles.navBtn, background: aktivesThema.farbe, color: "#fff" }}
onClick={() => { setAufgedeckt(true); }}
disabled={aufgedeckt}
>Aufdecken</button>
<button
style={styles.navBtn}
disabled={kartenIndex + 1 >= aktivesThema.inhalt.length}
onClick={() => { setKartenIndex((i) => i + 1); setAufgedeckt(false); }}
>Weiter →</button>
</div>
{kartenIndex + 1 === aktivesThema.inhalt.length && aufgedeckt && (
<button style={{ ...styles.abfrageBtn, marginTop: 16 }} onClick={() => setAnsicht("menu")}>
✓ Thema abgeschlossen
</button>
)}
</div>
</div>
);
}

if (ansicht === "abfrage") {
if (fertig) {
const gesamt = richtig + falsch;
const prozent = Math.round((richtig / gesamt) * 100);
return (
<div style={styles.page}>
<div style={styles.ergebnisBox}>
<div style={styles.ergebnisTitel}>Abfrage abgeschlossen! 🎉</div>
<div style={styles.ergebnisProzent}>{prozent}%</div>
<div style={styles.ergebnisSub}>{richtig} richtig · {falsch} falsch · {gesamt} gesamt</div>
<div style={{ ...styles.fortschritt, width: "100%", marginTop: 16 }}>
<div style={{ ...styles.fortschrittFill, width: `${prozent}%`, background: prozent > 70 ? "#3aaa6e" : "#e05c3a" }} />
</div>
<div style={{ display: "flex", gap: 12, marginTop: 24 }}>
<button style={styles.abfrageBtn} onClick={startAbfrage}>Neu starten</button>
<button style={{ ...styles.abfrageBtn, background: "#444" }} onClick={() => setAnsicht("menu")}>Menü</button>
</div>
</div>
</div>
);
}

const karte = abfrageKarten[abfrageIndex];
const fortschrittProzent = Math.round(((richtig + falsch) / abfrageKarten.length) * 100);

return (
<div style={styles.page}>
<div style={styles.topBar}>
<button style={styles.backBtn} onClick={() => setAnsicht("menu")}>← Abbrechen</button>
<div style={styles.topTitle}>Abfrage</div>
<div style={styles.topCount}>{abfrageIndex + 1} / {abfrageKarten.length}</div>
</div>

<div style={styles.fortschrittsRow}>
<span style={{ color: "#3aaa6e", fontWeight: 700 }}>✓ {richtig}</span>
<div style={{ ...styles.fortschritt, flex: 1, margin: "0 12px" }}>
<div style={{ ...styles.fortschrittFill, width: `${fortschrittProzent}%` }} />
</div>
<span style={{ color: "#e05c3a", fontWeight: 700 }}>✗ {falsch}</span>
</div>

<div style={styles.lernCenter}>
<div style={styles.themaChip}>
<span style={{ background: karte.farbe, ...styles.themaChipDot }} />
{karte.thema}
</div>

<div
style={{
...styles.lernKarte,
borderTop: `5px solid ${karte.farbe}`,
cursor: abfrageAufgedeckt ? "default" : "pointer",
}}
onClick={() => !abfrageAufgedeckt && setAbfrageAufgedeckt(true)}
>
<div style={styles.frageLabel}>Frage</div>
<div style={styles.frageText}>{karte.frage}</div>

{!abfrageAufgedeckt && (
<div style={styles.tipp}>Tippen zum Aufdecken</div>
)}

{abfrageAufgedeckt && (
<>
<div style={{ ...styles.trennlinie, background: karte.farbe }} />
<div style={styles.antwortLabel}>Antwort</div>
<div style={{ ...styles.antwortText, color: karte.farbe }}>{karte.antwort}</div>
</>
)}
</div>

{abfrageAufgedeckt && (
<div style={styles.bewertungRow}>
<button style={styles.falschBtn} onClick={() => naechsteKarte(false)}>✗ Falsch</button>
<button style={styles.richtigBtn} onClick={() => naechsteKarte(true)}>✓ Richtig</button>
</div>
)}
{!abfrageAufgedeckt && (
<button
style={{ ...styles.abfrageBtn, marginTop: 16 }}
onClick={() => setAbfrageAufgedeckt(true)}
>Aufdecken</button>
)}
</div>
</div>
);
}

return null;
}

const styles = {
page: {
minHeight: "100vh",
background: "#f4f3ef",
fontFamily: "'Georgia', 'Times New Roman', serif",
color: "#1a1a1a",
paddingBottom: 40,
},
header: {
background: "#1a1a1a",
color: "#fff",
textAlign: "center",
padding: "36px 24px 28px",
},
headerBadge: {
display: "inline-block",
background: "#e05c3a",
color: "#fff",
fontSize: 11,
fontFamily: "monospace",
letterSpacing: 2,
padding: "4px 12px",
borderRadius: 2,
marginBottom: 12,
textTransform: "uppercase",
},
headerTitle: {
fontSize: 30,
fontWeight: "bold",
margin: "0 0 6px",
letterSpacing: -1,
},
headerSub: {
fontSize: 15,
color: "#aaa",
margin: "0 0 20px",
fontStyle: "italic",
},
abfrageBtn: {
background: "#e05c3a",
color: "#fff",
border: "none",
borderRadius: 4,
padding: "12px 24px",
fontSize: 15,
cursor: "pointer",
fontFamily: "Georgia, serif",
fontWeight: "bold",
},
grid: {
maxWidth: 700,
margin: "28px auto",
padding: "0 16px",
display: "flex",
flexDirection: "column",
gap: 12,
},
themaCard: {
background: "#fff",
borderRadius: 6,
padding: "14px 18px",
display: "flex",
alignItems: "center",
gap: 14,
cursor: "pointer",
boxShadow: "0 1px 4px #0001",
transition: "box-shadow 0.15s",
},
themaFarbe: {
width: 40,
height: 40,
borderRadius: 6,
display: "flex",
alignItems: "center",
justifyContent: "center",
flexShrink: 0,
},
themaKreis: {
width: 28,
height: 28,
borderRadius: "50%",
color: "#fff",
fontSize: 12,
fontWeight: "bold",
display: "flex",
alignItems: "center",
justifyContent: "center",
},
themaInfo: { flex: 1 },
themaTitle: { fontWeight: "bold", fontSize: 15 },
themaSub: { fontSize: 12, color: "#888", marginTop: 2 },
topBar: {
background: "#fff",
borderBottom: "1px solid #e8e8e8",
display: "flex",
alignItems: "center",
padding: "12px 20px",
gap: 12,
},
backBtn: {
background: "none",
border: "1px solid #ddd",
borderRadius: 4,
padding: "6px 12px",
cursor: "pointer",
fontSize: 13,
fontFamily: "Georgia, serif",
},
topTitle: {
flex: 1,
textAlign: "center",
fontWeight: "bold",
fontSize: 15,
},
topCount: {
fontSize: 13,
color: "#888",
},
lernCenter: {
maxWidth: 600,
margin: "30px auto",
padding: "0 16px",
display: "flex",
flexDirection: "column",
alignItems: "center",
},
lernKarte: {
background: "#fff",
borderRadius: 8,
padding: "30px 28px",
width: "100%",
boxShadow: "0 2px 12px #0001",
minHeight: 180,
boxSizing: "border-box",
},
frageLabel: {
fontSize: 11,
letterSpacing: 2,
textTransform: "uppercase",
color: "#aaa",
fontFamily: "monospace",
marginBottom: 10,
},
frageText: {
fontSize: 20,
fontWeight: "bold",
lineHeight: 1.4,
},
tipp: {
marginTop: 28,
color: "#bbb",
fontSize: 13,
fontStyle: "italic",
textAlign: "center",
},
trennlinie: {
height: 2,
borderRadius: 2,
margin: "20px 0",
},
antwortLabel: {
fontSize: 11,
letterSpacing: 2,
textTransform: "uppercase",
fontFamily: "monospace",
marginBottom: 10,
color: "#888",
},
antwortText: {
fontSize: 18,
fontWeight: "bold",
lineHeight: 1.5,
},
navRow: {
display: "flex",
gap: 10,
marginTop: 20,
width: "100%",
justifyContent: "center",
},
navBtn: {
border: "1px solid #ddd",
background: "#fff",
borderRadius: 4,
padding: "10px 20px",
cursor: "pointer",
fontSize: 14,
fontFamily: "Georgia, serif",
},
themaChip: {
display: "flex",
alignItems: "center",
gap: 7,
background: "#fff",
border: "1px solid #e8e8e8",
borderRadius: 20,
padding: "5px 14px",
fontSize: 12,
marginBottom: 16,
},
themaChipDot: {
display: "inline-block",
width: 10,
height: 10,
borderRadius: "50%",
},
fortschrittsRow: {
display: "flex",
alignItems: "center",
padding: "10px 24px",
background: "#fff",
borderBottom: "1px solid #eee",
},
fortschritt: {
height: 8,
background: "#eee",
borderRadius: 4,
overflow: "hidden",
},
fortschrittFill: {
height: "100%",
background: "#3aaa6e",
borderRadius: 4,
transition: "width 0.3s",
},
bewertungRow: {
display: "flex",
gap: 16,
marginTop: 20,
width: "100%",
justifyContent: "center",
},
falschBtn: {
flex: 1,
maxWidth: 160,
background: "#e05c3a",
color: "#fff",
border: "none",
borderRadius: 6,
padding: "14px 0",
fontSize: 16,
fontWeight: "bold",
cursor: "pointer",
fontFamily: "Georgia, serif",
},
richtigBtn: {
flex: 1,
maxWidth: 160,
background: "#3aaa6e",
color: "#fff",
border: "none",
borderRadius: 6,
padding: "14px 0",
fontSize: 16,
fontWeight: "bold",
cursor: "pointer",
fontFamily: "Georgia, serif",
},
ergebnisBox: {
maxWidth: 440,
margin: "60px auto",
background: "#fff",
borderRadius: 10,
padding: "40px 32px",
textAlign: "center",
boxShadow: "0 2px 16px #0001",
},
ergebnisTitel: {
fontSize: 22,
fontWeight: "bold",
marginBottom: 16,
},
ergebnisProzent: {
fontSize: 60,
fontWeight: "bold",
color: "#e05c3a",
lineHeight: 1,
},
ergebnisSub: {
color: "#888",
fontSize: 15,
marginTop: 10,
},
};