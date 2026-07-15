// @ts-nocheck
import React, { useState, useEffect, useCallback, useMemo } from "react";

// ---------- Fonts ----------
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600&family=Noto+Naskh+Arabic:wght@500;700&display=swap');
  `}</style>
);

// ---------- Seed data ----------
const SEED_WORDS = [
  { id: "w1", word: "foray", arabic: "غزوة / محاولة", pos: "n.", category: "business",
    def: "A brief attempt or venture into a new activity.",
    sentence: "The company's first ___ into overseas markets taught them a lot.",
    relation: null,
    quotes: [
      { text: "Not waiting to see if his foray was successful.", source: "Harper Lee, To Kill a Mockingbird" },
      { text: "These frequent forays into Wizarding territory brought them within occasional sight of Snatchers.", source: "J. K. Rowling, Harry Potter and the Deathly Hallows" },
    ] },
  { id: "w2", word: "assertive", arabic: "حازم", pos: "adj.", category: "business",
    def: "Confident and direct in stating one's views.",
    sentence: "She was ___ in the negotiation, stating her terms clearly.",
    relation: { type: "opposite", word: "meekly" },
    quotes: [
      { text: "Rather awkwardly shy and therefore at times defensive and rather too assertive.", source: "John Williams, Stoner" },
      { text: "The assertive person stands ground, assesses the situation, adapts, and acts with purpose.", source: "Charles F. Glassman" },
    ] },
  { id: "w3", word: "meekly", arabic: "بخنوع / بتواضع زائد", pos: "adv.", category: "business",
    def: "In a quiet, submissive manner, without confidence.",
    sentence: "He ___ agreed to the new terms without raising a single objection.",
    relation: { type: "opposite", word: "assertive" },
    quotes: [
      { text: "He said meekly that he hadn't come to bother her.", source: "Edith Wharton, The House of Mirth" },
      { text: "A sure sign of servility to meekly reply to civil questions.", source: "Baroness Orczy, The Scarlet Pimpernel" },
    ] },
  { id: "w4", word: "periphery", arabic: "هامش / محيط خارجي", pos: "n.", category: "general",
    def: "The outer edge of an area, or a marginal position.",
    sentence: "As a young writer, he felt stuck on the ___ of the literary world.",
    relation: null,
    quotes: [
      { text: "At the periphery of the proceedings, Martens cleared his throat and began to pace.", source: "Alice Gregory, The New Yorker" },
      { text: "On the periphery of fame for more than half her life.", source: "Sarah Grant, SPIN" },
    ] },
  { id: "w5", word: "qualm", arabic: "تردد / وخز ضمير", pos: "n.", category: "general",
    def: "A slight feeling of unease or doubt about an action.",
    sentence: "I had a few ___s about signing the contract so quickly.",
    relation: null,
    quotes: [
      { text: "I did likewise with no qualms.", source: "Harper Lee, To Kill a Mockingbird" },
      { text: "No slightest qualm of conscience may doubt it.", source: "Arthur Miller, The Crucible" },
    ] },
  { id: "w6", word: "suboptimal", arabic: "دون المستوى الأمثل", pos: "adj.", category: "business",
    def: "Not as good, effective, or desirable as possible.",
    sentence: "The team knew the workaround was ___ but shipped it anyway.",
    relation: { type: "synonym", word: "inadequate" },
    quotes: [
      { text: "That was extremely suboptimal of me just now.", source: "E. Lockhart, We Were Liars" },
      { text: "The pursuit of self-interest frequently leads to suboptimal outcomes for all concerned.", source: "The Economist" },
    ] },
  { id: "w7", word: "candid", arabic: "صريح", pos: "adj.", category: "general",
    def: "Truthful and straightforward; frank.",
    sentence: "Her ___ feedback stung a little, but it made the draft stronger.",
    relation: { type: "opposite", word: "evasive" },
    quotes: [
      { text: "Was candid with Stuckey about his intent to spend the summer alone.", source: "Jon Krakauer, Into the Wild" },
      { text: "His face was completely questioning and candid.", source: "John Knowles, A Separate Peace" },
    ] },
  { id: "w8", word: "evasive", arabic: "مراوغ / متهرب", pos: "adj.", category: "general",
    def: "Tending to avoid giving a direct answer.",
    sentence: "When asked about the delay, the manager gave an ___ reply.",
    relation: { type: "opposite", word: "candid" },
    quotes: [
      { text: "She is not weepy or evasive, instead there's an urgency about her tone.", source: "Suzanne Collins, The Hunger Games" },
      { text: "Obviously disturbed—and evasive: Goody Proctor, I do not judge you.", source: "Arthur Miller, The Crucible" },
    ] },
  { id: "w9", word: "leverage", arabic: "استغلال / نفوذ", pos: "v./n.", category: "business",
    def: "To use something to maximum advantage.",
    sentence: "They plan to ___ their existing customer base to launch the new product.",
    relation: null,
    quotes: [
      { text: "Putin pretends to be crazy in order to scare us and to gain leverage.", source: "David Remnick, The New Yorker" },
      { text: "Here's a look at some of the key points of U.S. leverage.", source: "Katie Rogers, The New York Times" },
    ] },
  { id: "w10", word: "meticulous", arabic: "دقيق جداً", pos: "adj.", category: "general",
    def: "Showing great attention to detail; very careful.",
    sentence: "The editor was ___ about every comma in the manuscript.",
    relation: { type: "opposite", word: "sloppy" },
    quotes: [
      { text: "Block out the rest of the world as I take meticulous aim.", source: "Suzanne Collins, The Hunger Games" },
      { text: "All the things they had thought through so meticulously fell apart.", source: "Lois Lowry, The Giver" },
    ] },
  { id: "w11", word: "sloppy", arabic: "مهمل / غير متقن", pos: "adj.", category: "general",
    def: "Careless and lacking precision.",
    sentence: "The report was rejected for being ___ and full of errors.",
    relation: { type: "opposite", word: "meticulous" },
    quotes: [
      { text: "Everything online that had heretofore been separate and sloppy.", source: "Dave Eggers, The Circle" },
      { text: "About how lifeless and sloppy this game was.", source: "Derrik Klassen, The New York Times" },
    ] },
  { id: "w12", word: "streamline", arabic: "تبسيط / تسهيل", pos: "v.", category: "business",
    def: "To make a process simpler and more efficient.",
    sentence: "We need to ___ the approval process; it has too many steps.",
    relation: null,
    quotes: [
      { text: "I'll streamline their application process.", source: "Rick Riordan" },
      { text: "Modern red bars and modern streamlined trains and cars.", source: "E. B. White" },
    ] },
];

const CATEGORY_LABEL = { business: "Business", general: "General", mine: "My words" };

// ---------- Speech helper ----------
let voicesCache = [];
function loadVoices() {
  if (!window.speechSynthesis) return;
  const v = window.speechSynthesis.getVoices();
  if (v && v.length) voicesCache = v;
}
if (typeof window !== "undefined" && window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function SpeakerButton({ text, size = 18, label }) {
  const [state, setState] = useState("idle"); // idle | speaking | error

  // Must run synchronously inside the click handler — mobile browsers (especially
  // Safari/iOS) refuse to play speech that's been deferred via setTimeout/promises,
  // since it's no longer considered part of the direct user gesture.
  const handleClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (!text) return;
    if (!window.speechSynthesis) {
      setState("error");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = 0.92;
      const englishVoice = voicesCache.find((v) => v.lang && v.lang.startsWith("en"));
      if (englishVoice) utter.voice = englishVoice;
      utter.onstart = () => setState("speaking");
      utter.onerror = () => setState("error");
      utter.onend = () => setState("idle");
      window.speechSynthesis.speak(utter);
    } catch (err) {
      console.error("speech failed", err);
      setState("error");
    }
  };

  return (
    <button
      onClick={handleClick}
      aria-label={label || "Play pronunciation"}
      title={state === "error" ? "Audio isn't available in this browser" : label || "Play pronunciation"}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: size,
        lineHeight: 1,
        padding: 4,
        color: state === "error" ? "#B25A45" : state === "speaking" ? "#3D6B63" : "#9C6B2E",
        opacity: state === "speaking" ? 0.6 : 1,
        transition: "color 0.15s ease",
      }}
    >
      {state === "error" ? "🔇" : "🔊"}
    </button>
  );
}

// ---------- Storage helpers ----------
async function loadJSON(key, fallback) {
  try {
    const res = await window.storage.get(key);
    return res ? JSON.parse(res.value) : fallback;
  } catch {
    return fallback;
  }
}
async function saveJSON(key, value) {
  try {
    await window.storage.set(key, JSON.stringify(value));
  } catch (e) {
    console.error("storage save failed", e);
  }
}

// ---------- Small UI atoms ----------
function Tab({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        fontFamily: "Inter, sans-serif",
        fontSize: 13,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        padding: "10px 18px",
        background: active ? "#2B2118" : "transparent",
        color: active ? "#EFE6D8" : "#5B4E3E",
        border: "1px solid #2B2118",
        borderBottom: active ? "1px solid #2B2118" : "1px solid transparent",
        marginBottom: -1,
        cursor: "pointer",
        borderRadius: "6px 6px 0 0",
        transition: "all 0.15s ease",
      }}
    >
      {children}
    </button>
  );
}

function Pill({ children, color = "#9C6B2E" }) {
  return (
    <span
      style={{
        fontFamily: "Inter, sans-serif",
        fontSize: 11,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color: "#fff",
        background: color,
        padding: "3px 9px",
        borderRadius: 3,
      }}
    >
      {children}
    </span>
  );
}

// ---------- Flashcard ----------
function Flashcard({ card, onResult }) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => setFlipped(false), [card.id]);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <div
        onClick={() => setFlipped((f) => !f)}
        style={{
          width: "min(92vw, 480px)",
          minHeight: 260,
          background: "#FBF6EC",
          border: "1px solid #C9B48C",
          borderRadius: 4,
          boxShadow: "4px 4px 0 #C9B48C",
          padding: "28px 30px",
          cursor: "pointer",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: 14,
        }}
      >
        <div style={{ position: "absolute", top: 14, left: 16, display: "flex", gap: 6 }}>
          <Pill color={card.category === "business" ? "#8A5A2B" : card.category === "mine" ? "#3D6B63" : "#5B6B8A"}>
            {CATEGORY_LABEL[card.category] || card.category}
          </Pill>
        </div>
        <div style={{ position: "absolute", top: 14, right: 16, fontFamily: "Inter, sans-serif", fontSize: 11, color: "#9C8A6E" }}>
          tap to flip
        </div>

        {!flipped ? (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ fontFamily: "Fraunces, serif", fontSize: 42, color: "#2B2118", fontWeight: 600 }}>
                {card.word}
              </div>
              <SpeakerButton text={card.word} label={`Hear "${card.word}"`} />
            </div>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#9C6B2E", fontStyle: "italic" }}>
              {card.pos}
            </div>
          </>
        ) : (
          <>
            <div dir="rtl" style={{ fontFamily: "'Noto Naskh Arabic', serif", fontSize: 30, color: "#2B2118" }}>
              {card.arabic}
            </div>
            <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontSize: 17, color: "#4A3F30", maxWidth: 380 }}>
              {card.def}
            </div>
            {card.relation && (
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#3D6B63", marginTop: 4 }}>
                {card.relation.type === "opposite" ? "↔ opposite of " : "≈ close to "}
                <strong>{card.relation.word}</strong>
              </div>
            )}
            {card.quotes && card.quotes.length > 0 && (
              <div style={{ marginTop: 10, width: "100%", textAlign: "left", borderTop: "1px solid #E3D6BC", paddingTop: 12 }}>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "#9C8A6E", marginBottom: 6 }}>
                  Seen in the wild
                </div>
                {card.quotes.map((q, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 6 }}>
                    <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontSize: 13.5, color: "#4A3F30", flex: 1 }}>
                      “{q.text}” <span style={{ fontFamily: "Inter, sans-serif", fontStyle: "normal", fontSize: 11, color: "#9C8A6E" }}>— {q.source}</span>
                    </div>
                    <SpeakerButton text={q.text} size={14} label="Hear this sentence" />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {flipped && (
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => onResult(card.id, false)} style={btnStyle("#B25A45")}>
            Still shaky
          </button>
          <button onClick={() => onResult(card.id, true)} style={btnStyle("#3D6B63")}>
            Know it
          </button>
        </div>
      )}
    </div>
  );
}

function btnStyle(color) {
  return {
    fontFamily: "Inter, sans-serif",
    fontSize: 13,
    fontWeight: 600,
    color: "#fff",
    background: color,
    border: "none",
    padding: "9px 18px",
    borderRadius: 4,
    cursor: "pointer",
  };
}

// ---------- Fill in the blank ----------
function BlankPractice({ card, onResult }) {
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState(null); // null | true | false

  useEffect(() => {
    setValue("");
    setChecked(null);
  }, [card.id]);

  const check = () => {
    const correct = value.trim().toLowerCase() === card.word.toLowerCase();
    setChecked(correct);
    onResult(card.id, correct);
  };

  const parts = card.sentence.split("___");

  return (
    <div style={{ width: "min(92vw, 520px)", display: "flex", flexDirection: "column", gap: 16 }}>
      <div
        style={{
          background: "#FBF6EC",
          border: "1px solid #C9B48C",
          borderRadius: 4,
          boxShadow: "4px 4px 0 #C9B48C",
          padding: "26px 28px",
        }}
      >
        <div style={{ display: "flex", gap: 8, marginBottom: 14, alignItems: "center" }}>
          <Pill color={card.category === "business" ? "#8A5A2B" : card.category === "mine" ? "#3D6B63" : "#5B6B8A"}>
            {CATEGORY_LABEL[card.category] || card.category}
          </Pill>
          <span dir="rtl" style={{ fontFamily: "'Noto Naskh Arabic', serif", fontSize: 15, color: "#9C8A6E" }}>
            {card.arabic}
          </span>
          <span style={{ marginLeft: "auto" }}>
            <SpeakerButton
              text={checked !== null ? card.sentence.replace("___", card.word) : card.word}
              size={16}
              label={checked !== null ? "Hear the full sentence" : `Hear "${card.word}"`}
            />
          </span>
        </div>
        <div style={{ fontFamily: "Fraunces, serif", fontSize: 20, color: "#2B2118", lineHeight: 1.6 }}>
          {parts[0]}
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !checked && value && check()}
            placeholder="…"
            style={{
              fontFamily: "Fraunces, serif",
              fontStyle: "italic",
              fontSize: 20,
              width: Math.max(90, card.word.length * 14),
              borderBottom: `2px solid ${checked === null ? "#9C6B2E" : checked ? "#3D6B63" : "#B25A45"}`,
              border: "none",
              borderBottomWidth: 2,
              borderBottomStyle: "solid",
              background: "transparent",
              outline: "none",
              textAlign: "center",
              color: "#2B2118",
            }}
            disabled={checked !== null}
          />
          {parts[1]}
        </div>
        {checked === false && (
          <div style={{ marginTop: 12, fontFamily: "Inter, sans-serif", fontSize: 13, color: "#B25A45" }}>
            Correct word: <strong>{card.word}</strong> — {card.def}
          </div>
        )}
        {checked === true && (
          <div style={{ marginTop: 12, fontFamily: "Inter, sans-serif", fontSize: 13, color: "#3D6B63" }}>
            Exactly right.
          </div>
        )}
        {checked !== null && card.quotes && card.quotes.length > 0 && (
          <div style={{ marginTop: 14, borderTop: "1px solid #E3D6BC", paddingTop: 12 }}>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "#9C8A6E", marginBottom: 6 }}>
              Seen in the wild
            </div>
            {card.quotes.map((q, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 6 }}>
                <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontSize: 13.5, color: "#4A3F30", flex: 1 }}>
                  “{q.text}” <span style={{ fontFamily: "Inter, sans-serif", fontStyle: "normal", fontSize: 11, color: "#9C8A6E" }}>— {q.source}</span>
                </div>
                <SpeakerButton text={q.text} size={14} label="Hear this sentence" />
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        {checked === null ? (
          <button onClick={check} disabled={!value} style={btnStyle(value ? "#2B2118" : "#C9B48C")}>
            Check
          </button>
        ) : (
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#9C8A6E" }}>
            Next card loads automatically
          </span>
        )}
      </div>
    </div>
  );
}

// ---------- Add word form ----------
function AddWordForm({ onAdd, onClose }) {
  const [form, setForm] = useState({ word: "", arabic: "", def: "", sentence: "", pos: "", category: "general" });
  const [status, setStatus] = useState("idle"); // idle | loading | filled | error
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const lookup = async () => {
    const word = form.word.trim();
    if (!word) return;
    setStatus("loading");
    try {
      const prompt = `You help a writer build professional English vocabulary, translating into Arabic as a learning scaffold.
For the English word "${word}", respond with ONLY strict JSON, no markdown fences, no commentary, matching exactly this shape:
{"arabic":"<Arabic translation, a short word or phrase>","pos":"<part of speech, e.g. adj., n., v., adv.>","def":"<clear one-sentence English definition>","sentence":"<one natural example sentence using the word, with the word itself replaced by exactly ___>","category":"business or general — pick whichever this word is more typically associated with"}
The sentence must contain the literal substring ___ in place of the word. Keep the definition under 20 words.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 500,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await response.json();
      const textBlocks = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n");
      const cleaned = textBlocks.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);

      setForm((f) => ({
        ...f,
        arabic: parsed.arabic || "",
        pos: parsed.pos || "",
        def: parsed.def || "",
        sentence: parsed.sentence && parsed.sentence.includes("___") ? parsed.sentence : f.sentence,
        category: parsed.category === "business" ? "business" : "general",
      }));
      setStatus("filled");
    } catch (err) {
      console.error("lookup failed", err);
      setStatus("error");
    }
  };

  const submit = () => {
    if (!form.word || !form.def || !form.sentence.includes("___")) return;
    onAdd({
      id: "u_" + Date.now(),
      word: form.word.trim(),
      arabic: form.arabic.trim(),
      def: form.def.trim(),
      sentence: form.sentence.trim(),
      pos: form.pos.trim() || "—",
      category: form.category === "business" ? "business" : "mine",
      relation: null,
      quotes: [],
    });
    onClose();
  };

  const inputStyle = {
    fontFamily: "Inter, sans-serif",
    fontSize: 14,
    padding: "9px 11px",
    border: "1px solid #C9B48C",
    borderRadius: 3,
    background: "#FBF6EC",
    outline: "none",
  };

  return (
    <div style={{ width: "min(92vw, 480px)", display: "flex", flexDirection: "column", gap: 10, background: "#FBF6EC", border: "1px solid #C9B48C", borderRadius: 4, padding: 22, boxShadow: "4px 4px 0 #C9B48C" }}>
      <div style={{ fontFamily: "Fraunces, serif", fontSize: 20, color: "#2B2118", marginBottom: 4 }}>Add a word</div>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          placeholder="Word (English)"
          value={form.word}
          onChange={set("word")}
          onKeyDown={(e) => e.key === "Enter" && status !== "loading" && lookup()}
          style={{ ...inputStyle, flex: 1 }}
        />
        <button
          onClick={lookup}
          disabled={!form.word.trim() || status === "loading"}
          style={btnStyle(!form.word.trim() ? "#C9B48C" : "#3D6B63")}
        >
          {status === "loading" ? "Looking up…" : "Look it up"}
        </button>
      </div>

      {status === "error" && (
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#B25A45" }}>
          Couldn't fetch a definition — you can fill the fields in by hand below.
        </div>
      )}
      {status === "filled" && (
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#3D6B63" }}>
          Filled in below — check it over, then save.
        </div>
      )}

      <input placeholder="Arabic meaning" value={form.arabic} onChange={set("arabic")} dir="rtl" style={{ ...inputStyle, fontFamily: "'Noto Naskh Arabic', serif" }} />
      <input placeholder="Part of speech (e.g. adj., n., v.)" value={form.pos} onChange={set("pos")} style={inputStyle} />
      <textarea placeholder="Definition" value={form.def} onChange={set("def")} style={{ ...inputStyle, minHeight: 50, resize: "vertical" }} />
      <textarea
        placeholder="Example sentence — use ___ where the word goes"
        value={form.sentence}
        onChange={set("sentence")}
        style={{ ...inputStyle, minHeight: 60, resize: "vertical" }}
      />
      <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
        <button onClick={submit} style={btnStyle("#2B2118")}>Save word</button>
        <button onClick={onClose} style={{ ...btnStyle("#9C8A6E") }}>Cancel</button>
      </div>
    </div>
  );
}

// ---------- Main App ----------
export default function VocabTrainer() {
  const [userWords, setUserWords] = useState([]);
  const [progress, setProgress] = useState({}); // id -> {seen, known}
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState("flash"); // flash | blank | add | stats
  const [filter, setFilter] = useState("all"); // all | business | general | mine
  const [index, setIndex] = useState(0);

  useEffect(() => {
    (async () => {
      const words = await loadJSON("user-words", []);
      const prog = await loadJSON("progress", {});
      setUserWords(words);
      setProgress(prog);
      setLoaded(true);
    })();
  }, []);

  const allWords = useMemo(() => [...SEED_WORDS, ...userWords], [userWords]);

  const deck = useMemo(() => {
    const filtered = filter === "all" ? allWords : allWords.filter((w) => w.category === filter);
    return filtered.length ? filtered : allWords;
  }, [allWords, filter]);

  useEffect(() => {
    setIndex(0);
  }, [filter, tab]);

  const card = deck[index % deck.length];

  const handleAddWord = useCallback(
    (w) => {
      const next = [...userWords, w];
      setUserWords(next);
      saveJSON("user-words", next);
    },
    [userWords]
  );

  const handleResult = useCallback(
    (id, correct) => {
      setProgress((prev) => {
        const cur = prev[id] || { seen: 0, known: 0 };
        const next = { ...prev, [id]: { seen: cur.seen + 1, known: cur.known + (correct ? 1 : 0) } };
        saveJSON("progress", next);
        return next;
      });
      setTimeout(() => setIndex((i) => i + 1), correct ? 500 : 1400);
    },
    []
  );

  const stats = useMemo(() => {
    const total = allWords.length;
    const attempted = Object.keys(progress).length;
    const mastered = Object.values(progress).filter((p) => p.known > 0 && p.known === p.seen && p.seen > 0).length;
    return { total, attempted, mastered };
  }, [allWords, progress]);

  if (!loaded) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#EFE6D8", fontFamily: "Inter, sans-serif", color: "#9C8A6E" }}>
        Opening the drawer…
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#EFE6D8", padding: "36px 18px 60px" }}>
      <FontLoader />
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 26, textAlign: "center" }}>
          <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "#9C6B2E", marginBottom: 6 }}>
            A Lexicon, Kept
          </div>
          <div style={{ fontFamily: "Fraunces, serif", fontSize: 34, color: "#2B2118", fontWeight: 600 }}>
            Vocabulary Drawer
          </div>
          <div style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#6B5D48", marginTop: 6 }}>
            {stats.mastered} of {stats.total} words settled in · {stats.attempted} attempted
          </div>
        </div>

        {/* Category filter */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 20, flexWrap: "wrap" }}>
          {["all", "business", "general", "mine"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 12,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                padding: "6px 14px",
                borderRadius: 20,
                border: "1px solid #C9B48C",
                background: filter === f ? "#2B2118" : "transparent",
                color: filter === f ? "#EFE6D8" : "#6B5D48",
                cursor: "pointer",
              }}
            >
              {f === "all" ? "All" : CATEGORY_LABEL[f]}
            </button>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 30 }}>
          <Tab active={tab === "flash"} onClick={() => setTab("flash")}>Flashcards</Tab>
          <Tab active={tab === "blank"} onClick={() => setTab("blank")}>Fill the blank</Tab>
          <Tab active={tab === "add"} onClick={() => setTab("add")}>Add word</Tab>
        </div>

        {/* Content */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          {tab === "flash" && card && <Flashcard key={card.id} card={card} onResult={handleResult} />}
          {tab === "blank" && card && <BlankPractice key={card.id} card={card} onResult={handleResult} />}
          {tab === "add" && <AddWordForm onAdd={handleAddWord} onClose={() => setTab("flash")} />}
        </div>

        {(tab === "flash" || tab === "blank") && (
          <div style={{ textAlign: "center", marginTop: 22, fontFamily: "Inter, sans-serif", fontSize: 12, color: "#9C8A6E" }}>
            Card {(index % deck.length) + 1} of {deck.length}
            <button
              onClick={() => setIndex((i) => i + 1)}
              style={{ marginLeft: 12, background: "none", border: "none", color: "#9C6B2E", cursor: "pointer", fontFamily: "Inter, sans-serif", fontSize: 12, textDecoration: "underline" }}
            >
              skip →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
