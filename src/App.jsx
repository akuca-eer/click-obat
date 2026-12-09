import React, { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";

/**
 * Click.Obat — Apotek Digital & Telefarmasi
 */

// ============================================================================
// 1. TRANSITIONS.DEV CSS TOKENS & MOTION SYSTEM
// ============================================================================
const TRANSITIONS_DEV_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

:root {
  --t-ease-soft: cubic-bezier(0.22, 1, 0.36, 1);
  --t-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --t-ease-snappy: cubic-bezier(0.2, 0, 0, 1);
  --t-dur-fast: 180ms;
  --t-dur-med: 320ms;
  --t-dur-slow: 480ms;
}

html {
  font-size: clamp(14px, 0.25vw + 13px, 16px);
  max-width: 100%;
  overflow-x: clip;
}

html, body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background-color: #F8FAFC;
  color: #111111;
  max-width: 100%;
  overflow-x: clip;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

* {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

*::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

h1, h2, h3, h4, .font-display {
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
}

@layer base {
  img, video {
    max-width: 100%;
    height: auto;
  }
  p {
    text-align: justify;
    text-justify: inter-word;
  }
}

.article-body p {
  text-align: justify;
  text-justify: inter-word;
}

.internal-scroll {
  scrollbar-width: thin !important;
  scrollbar-color: #94A3B8 transparent;
}
.internal-scroll::-webkit-scrollbar {
  display: block !important;
  width: 6px !important;
  height: 6px !important;
}
.internal-scroll::-webkit-scrollbar-thumb {
  background: #94A3B8;
  border-radius: 9999px;
}

.neo-card {
  background: #FFFFFF;
  border: 2px solid #111111;
  border-radius: 1rem;
  box-shadow: 0.25rem 0.25rem 0px #111111;
  transition: transform var(--t-dur-fast) var(--t-ease-soft),
              box-shadow var(--t-dur-fast) var(--t-ease-soft);
}
.neo-card-hover:hover,
.neo-card-hover:focus-within {
  transform: translate(-0.125rem, -0.125rem);
  box-shadow: 0.375rem 0.375rem 0px #111111;
}
.neo-btn {
  border: 2px solid #111111;
  border-radius: 0.75rem;
  box-shadow: 0.25rem 0.25rem 0px #111111;
  min-height: 2.75rem;
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  font-weight: 700;
  touch-action: manipulation;
  transition: transform var(--t-dur-fast) var(--t-ease-snappy),
              box-shadow var(--t-dur-fast) var(--t-ease-snappy),
              background-color var(--t-dur-fast) ease;
}
.neo-btn:hover:not(:disabled),
.neo-btn:focus-visible:not(:disabled) {
  transform: translate(-0.125rem, -0.125rem);
  box-shadow: 0.375rem 0.375rem 0px #111111;
  outline: none;
}
.neo-btn:active:not(:disabled) {
  transform: translate(0.125rem, 0.125rem);
  box-shadow: 0px 0px 0px #111111;
}
.neo-input {
  background: #FFFFFF;
  border: 2px solid #111111;
  border-radius: 0.75rem;
  min-height: 2.75rem;
  transition: box-shadow var(--t-dur-fast) var(--t-ease-soft),
              border-color var(--t-dur-fast) ease;
}
textarea.neo-input {
  min-height: 5.5rem;
}
.neo-input:focus {
  outline: none;
  box-shadow: 0.25rem 0.25rem 0px #52C498;
}

select,
select.neo-input {
  appearance: none;
  -webkit-appearance: none;
  background-color: #FFFFFF;
  border: 2px solid #111111;
  border-radius: 0.75rem;
  box-shadow: 0.1875rem 0.1875rem 0px #111111;
  min-height: 2.75rem;
  padding-right: 2.5rem;
  font-weight: 800;
  color: #111111;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%23111111' stroke-width='3' stroke-linecap='square' stroke-linejoin='miter'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1rem 1rem;
  transition: transform var(--t-dur-fast) var(--t-ease-snappy),
              box-shadow var(--t-dur-fast) var(--t-ease-snappy);
}
select:focus {
  outline: none;
  box-shadow: 0.25rem 0.25rem 0px #52C498;
}
select option {
  background-color: #FFFFFF;
  color: #111111;
  font-weight: 700;
  padding: 0.5rem;
}
select option:checked {
  background-color: #FFD166;
  color: #111111;
  font-weight: 800;
}

@keyframes tPanelReveal {
  from { opacity: 0; transform: translateY(14px) scale(0.985); filter: blur(4px); }
  to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
}
.t-panel-reveal { animation: tPanelReveal var(--t-dur-slow) var(--t-ease-soft) both; }

@keyframes tTextReveal {
  from { opacity: 0; transform: translateY(12px); filter: blur(6px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}
.t-text-reveal { animation: tTextReveal var(--t-dur-slow) var(--t-ease-soft) both; }

@keyframes tModalIn {
  from { opacity: 0; transform: scale(0.92) translateY(10px); filter: blur(4px); }
  to { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
}
.t-modal-in { animation: tModalIn var(--t-dur-med) var(--t-ease-spring) both; }

@keyframes tBackdropIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
.t-backdrop-in { animation: tBackdropIn var(--t-dur-fast) ease-out both; }

@keyframes tDropdownIn {
  from { opacity: 0; transform: scale(0.95) translateY(-6px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
.t-dropdown-in {
  transform-origin: top right;
  animation: tDropdownIn var(--t-dur-fast) var(--t-ease-spring) both;
}

@keyframes tBadgePop {
  0% { opacity: 0; transform: scale(0.5) translate(-4px, 4px); }
  70% { transform: scale(1.12) translate(0, 0); }
  100% { opacity: 1; transform: scale(1) translate(0, 0); }
}
.t-badge-pop { animation: tBadgePop var(--t-dur-med) var(--t-ease-spring) both; }

@keyframes tNumberPop {
  0% { opacity: 0; transform: translateY(8px) scale(0.92); filter: blur(3px); }
  100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
}
.t-number-pop { animation: tNumberPop var(--t-dur-med) var(--t-ease-spring) both; }

@keyframes tSuccessCheck {
  0% { opacity: 0; transform: scale(0.5) rotate(-18deg); filter: blur(4px); }
  65% { opacity: 1; transform: scale(1.08) rotate(4deg); filter: blur(0); }
  100% { opacity: 1; transform: scale(1) rotate(0deg); }
}
.t-success-check { animation: tSuccessCheck 420ms var(--t-ease-spring) both; }

@keyframes tErrorShake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}
.t-error-shake { animation: tErrorShake 380ms var(--t-ease-snappy); }

@keyframes tSplashCursor {
  0% { transform: translate(70px, 50px) scale(1); opacity: 0; }
  35% { transform: translate(0px, 0px) scale(1); opacity: 1; }
  55% { transform: translate(0px, 0px) scale(0.84); opacity: 1; }
  70% { transform: translate(0px, 0px) scale(1.06); opacity: 1; }
  100% { transform: translate(0px, 0px) scale(1); opacity: 1; }
}
.t-splash-cursor { animation: tSplashCursor 1.5s var(--t-ease-spring) both; }

@keyframes tSplashMarqueeRight {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0%); }
}
.t-splash-marquee-right {
  display: flex;
  width: max-content;
  animation: tSplashMarqueeRight 5s linear infinite;
}

@keyframes tSplashMarqueeLeft {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}
.t-splash-marquee-left {
  display: flex;
  width: max-content;
  animation: tSplashMarqueeLeft 5s linear infinite;
}

@keyframes tSplashImageEnter {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
.t-splash-img-enter {
  animation: tSplashImageEnter 1.5s ease-in-out both;
}

@keyframes tSplashExit {
  0% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.03); pointer-events: none; }
}
.t-splash-exit { animation: tSplashExit 420ms var(--t-ease-soft) forwards; }

.t-stagger > * { animation: tPanelReveal var(--t-dur-med) var(--t-ease-soft) both; }
.t-stagger > *:nth-child(1) { animation-delay: 20ms; }
.t-stagger > *:nth-child(2) { animation-delay: 60ms; }
.t-stagger > *:nth-child(3) { animation-delay: 100ms; }
.t-stagger > *:nth-child(4) { animation-delay: 140ms; }
.t-stagger > *:nth-child(5) { animation-delay: 180ms; }
.t-stagger > *:nth-child(6) { animation-delay: 220ms; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
`;

// ============================================================================
// 2. HOOK LOCALSTORAGE & HELPERS (AUTO-HAPUS OTOMATIS > 1 HARI / 24 JAM)
// ============================================================================
const CLICKOBAT_STORAGE_TTL_MS = 24 * 60 * 60 * 1000;
const CLICKOBAT_STORAGE_TS_KEY = "clickobat_storage_created_at";

const enforceOneDayStorageTTL = () => {
  try {
    const now = Date.now();
    const rawTs = localStorage.getItem(CLICKOBAT_STORAGE_TS_KEY);
    if (!rawTs) {
      localStorage.setItem(CLICKOBAT_STORAGE_TS_KEY, String(now));
      return false;
    }
    const createdAt = Number(rawTs);
    if (
      !Number.isFinite(createdAt) ||
      now - createdAt > CLICKOBAT_STORAGE_TTL_MS
    ) {
      Object.keys(localStorage)
        .filter((k) => k.startsWith("clickobat_"))
        .forEach((k) => localStorage.removeItem(k));
      localStorage.setItem(CLICKOBAT_STORAGE_TS_KEY, String(now));
      return true;
    }
  } catch {
    // Abaikan jika storage diblokir
  }
  return false;
};

enforceOneDayStorageTTL();

function useLocalStorageState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved === null) return defaultValue;
      const parsed = JSON.parse(saved);
      if (Array.isArray(defaultValue) && !Array.isArray(parsed))
        return defaultValue;
      if (
        defaultValue !== null &&
        typeof defaultValue === "object" &&
        !Array.isArray(defaultValue) &&
        (parsed === null || typeof parsed !== "object" || Array.isArray(parsed))
      ) {
        return defaultValue;
      }
      return parsed;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      if (state === undefined) return;
      if (!localStorage.getItem(CLICKOBAT_STORAGE_TS_KEY)) {
        localStorage.setItem(CLICKOBAT_STORAGE_TS_KEY, String(Date.now()));
      }
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Abaikan jika storage penuh
    }
  }, [key, state]);

  return [state, setState];
}

const getMedIllustrationType = (med) => {
  if (!med) return "vitamin";
  const map = {
    "OBT-001": "antibiotic",
    "OBT-002": "painkiller",
    "OBT-003": "vitamin",
    "OBT-004": "heart",
    "OBT-005": "skincare",
    "OBT-006": "calcium",
    "OBT-007": "syrup",
    "OBT-008": "softgel",
    "OBT-009": "cholesterol",
    "OBT-010": "stomach",
    "OBT-011": "allergy",
    "OBT-012": "neuro",
  };
  if (map[med.id]) return map[med.id];
  if (med.requiresRx) return "antibiotic";
  return "vitamin";
};

// Mesin AI Faktual Sumber Internet + Ekstraksi Kata Kunci Medis Cerdas
const VERIFIED_PHARMACY_FACTS = [
  {
    keywords: [
      "paracetamol",
      "asetaminofen",
      "panadol",
      "demam",
      "panas",
      "meriang",
      "sakit kepala",
      "pusing",
      "migrain",
    ],
    ai: "Paracetamol (asetaminofen) bekerja di pusat pengatur suhu otak untuk menurunkan demam dan meredakan nyeri ringan hingga sedang. Untuk dewasa, dosis lazimnya 500–1000 mg tiap 4–6 jam (maksimal 4.000 mg per hari) dan tergolong aman bagi lambung.",
    apoteker:
      "Untuk meredakan demam atau sakit kepala, Paracetamol 500mg bisa Anda minum 1–2 tablet setiap 4–6 jam sesudah atau sebelum makan, maksimal 8 tablet dalam 24 jam. Pastikan Anda tidak mengonsumsi obat flu lain yang juga mengandung paracetamol agar aman bagi hati.",
  },
  {
    keywords: [
      "ibuprofen",
      "asam mefenamat",
      "sakit gigi",
      "nyeri haid",
      "radang",
      "nsaid",
      "nyeri sendi",
    ],
    ai: "Ibuprofen dan asam mefenamat termasuk golongan antiinflamasi non-steroid (NSAID) yang meredakan nyeri sekaligus pembengkakan atau peradangan. Keduanya paling baik diminum tepat sesudah makan agar tidak mengiritasi lambung.",
    apoteker:
      "Bila tidak memiliki riwayat sakit maag atau gangguan ginjal, Ibuprofen 200–400mg cukup efektif untuk nyeri gigi maupun nyeri haid asalkan diminum sesudah makan. Kalau lambung Anda sensitif, sebaiknya pilih Paracetamol saja.",
  },
  {
    keywords: [
      "amoxicillin",
      "antibiotik",
      "infeksi",
      "bakteri",
      "kebal",
      "resistensi",
    ],
    ai: "Amoxicillin adalah antibiotik golongan penisilin yang membunuh bakteri dengan menghambat pembentukan dinding selnya. Karena tidak mempan melawan virus flu biasa, antibiotik hanya boleh digunakan dengan resep dokter dan wajib dihabiskan.",
    apoteker:
      "Amoxicillin tergolong Obat Keras yang harus memakai resep dokter. Aturan pakainya umumnya 3 kali sehari (setiap 8 jam) sesudah makan dan wajib dihabiskan sampai tuntas meski badan sudah terasa enakan, ya.",
  },
  {
    keywords: [
      "batuk",
      "berdahak",
      "kering",
      "obh",
      "pilek",
      "flu",
      "hidung",
      "sesak",
    ],
    ai: "Penanganan batuk bergantung pada jenisnya: batuk berdahak memerlukan ekspektoran seperti OBH atau guaifenesin untuk mengencerkan lendir, sedangkan batuk kering diredakan dengan antitusif seperti dekstrometorfan.",
    apoteker:
      "Untuk batuk berdahak, Anda bisa minum OBH Combi 3 kali sehari 15 ml sesudah makan dan perbanyak minum air hangat. Kalau batuk berlangsung lebih dari 2 minggu atau disertai sesak napas, sebaiknya segera periksa ke dokter.",
  },
  {
    keywords: [
      "tenggorokan",
      "radang tenggorokan",
      "serak",
      "nyeri telan",
      "amandel",
    ],
    ai: "Nyeri menelan atau radang tenggorokan paling sering dipicu infeksi virus ringan atau iritasi udara kering. Berkumur air garam hangat, cukup minum air putih, dan tablet hisap antiseptik dapat membantu meredakan peradangan.",
    apoteker:
      "Untuk radang tenggorokan ringan, perbanyak minum air hangat, kurangi gorengan, dan Anda bisa menggunakan tablet hisap tenggorokan atau Paracetamol bila disertai demam. Jika muncul bercak putih di amandel dan demam tinggi, perlu evaluasi dokter.",
  },
  {
    keywords: [
      "alergi",
      "cetirizine",
      "loratadine",
      "gatal",
      "biduran",
      "urtikaria",
      "bersin",
      "bentol",
      "ruam",
    ],
    ai: "Reaksi alergi ringan dipicu oleh pelepasan histamin tubuh. Antihistamin generasi kedua seperti Cetirizine 10mg atau Loratadine bekerja memblokir histamin untuk meredakan bersin dan gatal kulit dengan rasa kantuk minimal.",
    apoteker:
      "Cetirizine 10mg cukup diminum 1 tablet sekali sehari pada malam hari. Bila suatu saat muncul pembengkakan di bibir/kelopak mata atau sesak napas, segera cari pertolongan medis darurat.",
  },
  {
    keywords: [
      "maag",
      "asam lambung",
      "gerd",
      "promag",
      "antasida",
      "omeprazole",
      "mual",
      "ulu hati",
      "kembung",
      "perut",
    ],
    ai: "Antasida (seperti Promag) bekerja cepat menetralkan asam lambung yang sudah terbentuk, sedangkan Omeprazole menekan pompa produksi asam lambung hingga 24 jam. Keduanya membantu meredakan nyeri ulu hati dan sensasi terbakar di dada (GERD).",
    apoteker:
      "Untuk keluhan maag yang baru terasa, kunyah 1–2 tablet Antasida 1 jam sebelum makan. Usahakan tidak langsung berbaring dalam 2–3 jam setelah makan dan batasi kopi serta makanan pedas atau asam.",
  },
  {
    keywords: [
      "hipertensi",
      "darah tinggi",
      "amlodipine",
      "tensi",
      "tekanan darah",
    ],
    ai: "Amlodipine melebarkan pembuluh darah secara bertahap sehingga tekanan darah terkontrol dan beban kerja jantung berkurang. Obat hipertensi perlu diminum rutin setiap hari di jam yang sama meski tidak ada keluhan pusing.",
    apoteker:
      "Amlodipine 5mg sebaiknya Anda minum rutin 1 kali sehari setiap pagi di jam yang sama. Jangan menghentikan obat mendadak tanpa arahan dokter, dan tetap pantau tensi secara berkala.",
  },
  {
    keywords: ["hipotensi", "darah rendah", "lemas", "kunang", "pingsan"],
    ai: "Tekanan darah rendah (hipotensi, umumnya di bawah 90/60 mmHg) dapat memicu pusing atau pandangan berkunang saat berdiri mendadak. Penanganan awalnya meliputi cukup cairan, sedikit asupan garam seimbang, dan bangkit dari duduk secara perlahan.",
    apoteker:
      "Pastikan kebutuhan cairan harian tercukupi dan hindari berdiri terlalu cepat dari posisi tidur atau duduk. Bila sering disertai pusing hebat atau hampir pingsan, sebaiknya cek tekanan darah dan kadar hemoglobin Anda.",
  },
  {
    keywords: ["kolesterol", "simvastatin", "ldl", "trigliserida"],
    ai: "Simvastatin menghambat enzim pembentuk kolesterol di hati (HMG-CoA reduktase). Karena produksi kolesterol alami tubuh memuncak di malam hari, obat golongan statin paling efektif diminum pada malam hari.",
    apoteker:
      "Simvastatin 10mg diminum 1 kali sehari malam hari sebelum tidur. Imbangi dengan mengurangi gorengan/lemak jenuh, dan beri tahu dokter bila muncul nyeri otot yang tidak biasa.",
  },
  {
    keywords: [
      "diabetes",
      "gula darah",
      "metformin",
      "kencing manis",
      "insulin",
    ],
    ai: "Pada diabetes tipe 2, Metformin membantu sel tubuh lebih peka terhadap insulin dan menurunkan pelepasan gula dari hati. Obat ini lazim diminum bersama atau sesudah makan agar lebih nyaman di perut.",
    apoteker:
      "Minum obat diabetes sesuai jadwal makan yang dianjurkan dokter dan jangan menggandakan dosis bila terlewat. Pantau kadar gula darah puasa serta HbA1c secara teratur.",
  },
  {
    keywords: [
      "asam urat",
      "gout",
      "allopurinol",
      "nyeri jempol",
      "bengkak sendi",
    ],
    ai: "Kadar asam urat tinggi terjadi saat kristal urat menumpuk di persendian sehingga memicu nyeri dan bengkak. Allopurinol menurunkan produksi asam urat jangka panjang, sedangkan nyeri akut diredakan dengan antiinflamasi sesuai anjuran dokter.",
    apoteker:
      "Perbanyak minum air putih untuk membantu pembuangan asam urat lewat ginjal dan batasi jeroan, emping, serta seafood. Obat penurun asam urat seperti Allopurinol tidak diminum mendadak saat serangan nyeri akut tanpa arahan dokter.",
  },
  {
    keywords: [
      "anemia",
      "kurang darah",
      "hemoglobin",
      "hb rendah",
      "zat besi",
      "tambah darah",
      "pucat",
    ],
    ai: "Anemia defisiensi besi ditandai dengan mudah lelah, pucat, dan pusing akibat rendahnya sel darah merah pembawa oksigen. Suplemen zat besi (Fe) yang disertai Vitamin C membantu penyerapan besi lebih optimal.",
    apoteker:
      "Tablet tambah darah paling baik diminum dengan air putih atau jus jeruk (Vitamin C), dan hindari meminumnya bersamaan dengan teh, kopi, atau susu karena dapat menghambat penyerapan zat besi.",
  },
  {
    keywords: [
      "tidur",
      "insomnia",
      "susah tidur",
      "begadang",
      "melatonin",
      "mengantuk",
    ],
    ai: "Susah tidur (insomnia) umumnya membaik dengan menjaga jam tidur konsisten, meredupkan cahaya gawai 1 jam sebelum tidur, serta menghindari kafein di sore/malam hari. Suplemen seperti melatonin dosis rendah dapat membantu mengatur ritme sirkadian.",
    apoteker:
      "Coba terapkan jadwal tidur yang sama setiap malam dan hindari kopi atau teh setelah pukul 15.00. Jangan sembarangan memakai obat tidur keras tanpa resep dokter karena berisiko menyebabkan ketergantungan.",
  },
  {
    keywords: ["sariawan", "bibir pecah", "mulut", "gusi", "kumur"],
    ai: "Sariawan sering dipicu tergigit, stres, atau kekurangan Vitamin B kompleks, Vitamin C, dan zat besi. Gel oles sariawan atau obat kumur antiseptik membantu mengurangi perih dan mempercepat pemulihan jaringan mulut.",
    apoteker:
      "Anda bisa mengoleskan gel sariawan atau berkumur larutan antiseptik/air garam hangat, serta mencukupi asupan Vitamin C dan B kompleks. Bila sariawan tidak sembuh lebih dari 2 minggu, periksakan ke dokter gigi.",
  },
  {
    keywords: [
      "mata",
      "mata merah",
      "mata kering",
      "iritasi mata",
      "tetes mata",
      "belekan",
    ],
    ai: "Mata kering atau iritasi ringan akibat debu dan layar gawai dapat diredakan dengan tetes mata air mata buatan (artificial tears) tanpa pengawet. Hindari tetes mata mengandung steroid tanpa resep dokter karena berisiko meningkatkan tekanan bola mata.",
    apoteker:
      "Untuk mata kering atau lelah, gunakan tetes mata pelembap (artificial tears) dan hindari mengucek mata. Bila mata merah disertai nyeri hebat, silau, atau pandangan kabur, segera periksa ke dokter mata.",
  },
  {
    keywords: ["jerawat", "acnes", "kulit", "komedo", "wajah", "skincare"],
    ai: "Perawatan jerawat ringan menggunakan bahan aktif seperti asam salisilat (salicylic acid), sulfur, atau benzoil peroksida untuk membersihkan pori dan mengurangi bakteri penyebab jerawat.",
    apoteker:
      "Oleskan gel jerawat tipis 2–3 kali sehari pada area berjerawat setelah mencuci muka dengan pembersih lembut. Hindari memencet jerawat agar tidak menimbulkan bekas kehitaman atau infeksi.",
  },
  {
    keywords: [
      "luka",
      "tergores",
      "antiseptik",
      "betadine",
      "povidone",
      "luka bakar",
      "plester",
    ],
    ai: "Luka ringan perlu dibersihkan terlebih dahulu dengan air mengalir atau larutan NaCl 0,9%, lalu diolesi antiseptik seperti povidone-iodine dan ditutup kasa steril agar terhindar dari infeksi.",
    apoteker:
      "Untuk luka bakar ringan, segera aliri air sejuk (bukan air es atau pasta gigi) selama 10–15 menit, lalu oleskan salep luka bakar atau tutup dengan kasa steril bersih.",
  },
  {
    keywords: [
      "sembelit",
      "susah bab",
      "konstipasi",
      "pencernaan",
      "serat",
      "dulcolax",
    ],
    ai: "Sembelit terjadi ketika pergerakan usus melambat akibat kurang serat, kurang cairan, atau kurang aktivitas fisik. Penanganan pertamanya adalah menambah air putih, sayur/buah berserat, dan bila perlu pencahar ringan sesuai aturan.",
    apoteker:
      "Pastikan minum air minimal 2 liter sehari dan perbanyak buah seperti pepaya atau sayur hijau. Obat pencahar sebaiknya hanya dipakai jangka pendek agar usus tidak bergantung.",
  },
  {
    keywords: [
      "otot",
      "kram",
      "pegal",
      "keseleo",
      "memar",
      "nyeri punggung",
      "pinggang",
    ],
    ai: "Kram atau pegal otot ringan dapat diredakan dengan peregangan lembut, kompres hangat (untuk otot kaku) atau kompres dingin (untuk memar/keseleo baru 24–48 jam pertama), serta krim/gel pereda nyeri topikal.",
    apoteker:
      "Untuk keseleo atau memar baru, gunakan kompres es terbungkus kain selama 15 menit dan istirahatkan bagian tersebut. Anda juga bisa memakai gel antiinflamasi oles atau Paracetamol bila nyeri mengganggu.",
  },
  {
    keywords: [
      "vitamin",
      "imun",
      "enervon",
      "vitamin c",
      "vitamin d",
      "d3",
      "kalsium",
      "cdr",
      "neurobion",
      "kesemutan",
    ],
    ai: "Vitamin C (500–1000 mg) dan Vitamin D3 (1000 IU) memperkuat respons imun, Kalsium menjaga kepadatan tulang, sedangkan Vitamin B1-B6-B12 (Neurobion) membantu memperbaiki fungsi saraf tepi pada keluhan kesemutan.",
    apoteker:
      "Suplemen vitamin paling baik diminum sesudah makan pagi atau siang hari agar penyerapannya maksimal dan tetap nyaman di lambung.",
  },
  {
    keywords: ["diare", "mencret", "oralit", "dehidrasi", "muntah"],
    ai: "Langkah utama mengatasi diare adalah mengganti cairan dan elektrolit yang hilang menggunakan larutan Oralit setiap kali buang air besar cair, serta suplementasi Zinc untuk membantu pemulihan mukosa usus.",
    apoteker:
      "Minum Oralit secara bertahap setiap habis BAB cair dan konsumsi makanan lunak rendah serat. Segera ke dokter bila diare berlangsung >2 hari, disertai demam tinggi, atau tinja berdarah.",
  },
  {
    keywords: ["hamil", "menyusui", "ibu hamil", "bayi", "anak", "balita"],
    ai: "Keamanan obat bagi ibu hamil, menyusui, dan anak-anak sangat bergantung pada usia kehamilan atau berat badan anak. Paracetamol umumnya aman untuk demam kehamilan, sedangkan beberapa obat NSAID dan obat keras perlu dihindari.",
    apoteker:
      "Boleh informasikan berapa usia kehamilan atau usia/berat badan anak Anda saat ini? Dengan begitu saya bisa memastikan pilihan obat dan takaran dosis yang paling aman.",
  },
  {
    keywords: [
      "bpom",
      "obat bebas",
      "obat keras",
      "lingkaran hijau",
      "lingkaran biru",
      "lingkaran merah",
      "simpan obat",
    ],
    ai: "BPOM menggolongkan obat menjadi Obat Bebas (lingkaran hijau), Obat Bebas Terbatas (lingkaran biru), dan Obat Keras (lingkaran merah bertanda K yang wajib resep dokter). Simpan obat di tempat sejuk dan kering di bawah 30°C.",
    apoteker:
      "Seluruh obat di Click.Obat memiliki nomor izin edar BPOM resmi dan disimpan sesuai standar suhu farmasi untuk menjaga kualitas zat aktifnya.",
  },
];

const extractCoreMedicalTerms = (raw) => {
  const stop = new Set([
    "apa",
    "itu",
    "ini",
    "yang",
    "di",
    "ke",
    "dari",
    "dan",
    "atau",
    "adalah",
    "untuk",
    "pada",
    "dengan",
    "bagaimana",
    "cara",
    "kapan",
    "berapa",
    "kali",
    "sehari",
    "boleh",
    "bolehkah",
    "aman",
    "apakah",
    "bagus",
    "terbaik",
    "mengatasi",
    "menyembuhkan",
    "mengobati",
    "diminum",
    "minum",
    "saya",
    "aku",
    "jika",
    "kalau",
    "saat",
    "sedang",
    "tolong",
    "jelaskan",
    "sebutkan",
    "obat",
    "penyakit",
    "gejala",
    "setelah",
    "sebelum",
    "makan",
    "dok",
    "bu",
    "pak",
    "kak",
    "ya",
    "sih",
    "nih",
    "dong",
  ]);
  return (raw || "")
    .toLowerCase()
    .replace(/[?!.,;:()]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stop.has(w));
};

const fetchWithTimeout = async (url, options = {}, timeoutMs = 6000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
};

const HEALTH_TOPIC_KEYWORDS = [
  "obat",
  "sakit",
  "nyeri",
  "demam",
  "panas",
  "batuk",
  "pilek",
  "flu",
  "pusing",
  "mual",
  "muntah",
  "diare",
  "sembelit",
  "maag",
  "lambung",
  "gerd",
  "asam",
  "alergi",
  "gatal",
  "ruam",
  "infeksi",
  "luka",
  "bengkak",
  "radang",
  "sesak",
  "asma",
  "hipertensi",
  "tensi",
  "darah",
  "diabetes",
  "gula",
  "kolesterol",
  "urat",
  "jantung",
  "ginjal",
  "hati",
  "paru",
  "usus",
  "kulit",
  "mata",
  "telinga",
  "hidung",
  "tenggorokan",
  "gigi",
  "mulut",
  "kepala",
  "perut",
  "dada",
  "punggung",
  "sendi",
  "otot",
  "tulang",
  "saraf",
  "tidur",
  "insomnia",
  "stres",
  "cemas",
  "vitamin",
  "suplemen",
  "mineral",
  "imun",
  "vaksin",
  "antibiotik",
  "antivirus",
  "antijamur",
  "analgesik",
  "paracetamol",
  "ibuprofen",
  "amoxicillin",
  "omeprazole",
  "antasida",
  "cetirizine",
  "loratadine",
  "salep",
  "tablet",
  "kapsul",
  "sirup",
  "tetes",
  "inhaler",
  "dosis",
  "aturan pakai",
  "efek samping",
  "interaksi",
  "resep",
  "apotek",
  "apoteker",
  "dokter",
  "kesehatan",
  "sehat",
  "medis",
  "klinik",
  "rumah sakit",
  "hamil",
  "menyusui",
  "bayi",
  "obat anak",
  "demam anak",
  "dosis anak",
  "lansia",
  "bpom",
  "kedaluwarsa",
  "kadaluarsa",
  "penyakit",
  "gejala",
  "keluhan",
  "terapi",
  "sembuh",
  "minum obat",
  "sebelum makan",
  "sesudah makan",
  "haid",
  "menstruasi",
  "kram",
  "migrain",
  "vertigo",
  "covid",
  "tbc",
  "dbd",
  "tifus",
  "tipes",
  "anemia",
  "lemas",
  "dehidrasi",
  "oralit",
  "gizi",
  "nutrisi",
  "kanker",
  "tumor",
  "stroke",
  "operasi",
  "diagnosa",
  "diagnosis",
  "lab",
  "urin",
  "feses",
  "flu",
  "pilek",
  "bersin",
  "meriang",
  "menggigil",
  "serak",
  "sariawan",
  "bisul",
  "jerawat",
  "eksim",
  "jamur",
  "kapsul",
  "puyer",
  "infus",
  "suntik",
  "imunisasi",
  "kadar",
  "tekanan",
  "denyut",
  "nadi",
  "napas",
];

const isHealthOrPharmacyQuestion = (rawInput) => {
  const lower = (rawInput || "").toLowerCase();
  if (HEALTH_TOPIC_KEYWORDS.some((kw) => lower.includes(kw))) return true;
  if (
    VERIFIED_PHARMACY_FACTS.some((item) =>
      item.keywords.some((kw) => lower.includes(kw)),
    )
  )
    return true;
  return false;
};

const APOTEKER_REFUSAL_MSG =
  "Maaf, saya sebagai Apoteker hanya melayani dan menjawab pertanyaan seputar kesehatan, gejala penyakit, dan penggunaan obat. Untuk pertanyaan umum di luar bidang kesehatan, saya tidak dapat menjawabnya.";

const APOTEKER_SARAN_TOPIC_POOLS = [
  {
    keywords: ["paracetamol", "demam", "panas", "meriang", "sakit kepala", "pusing", "migrain", "suhu"],
    replies: [
      "Halo {name}, untuk membantu menurunkan demam dan meredakan nyeri, Paracetamol 500mg dapat diminum 1 tablet tiap 6–8 jam sesudah makan (maksimal 4 gram/hari). Jangan lupa perbanyak air putih dan pantau suhu tubuh; bila demam >3 hari atau muncul bintik merah, segera periksa ke dokter ya.",
      "Baik {name}, silakan konsumsi Paracetamol 500mg setiap 6–8 jam bila suhu tubuh masih di atas 37,5°C, dan pastikan tidak mengonsumsi obat flu lain yang juga mengandung paracetamol agar aman bagi hati. Istirahat cukup dan kompres hangat di dahi atau lipatan tubuh juga sangat membantu.",
      "Untuk keluhan demam/nyeri yang {name} rasakan, Paracetamol adalah pilihan paling ramah lambung. Minumlah dengan air putih yang cukup, hindari kafein berlebih, dan segera evaluasi ke fasilitas kesehatan jika demam tidak turun setelah 72 jam."
    ]
  },
  {
    keywords: ["tenggorokan", "faringitis", "radang", "nelan", "menelan", "serak", "amandel"],
    replies: [
      "Untuk nyeri menelan yang {name} alami, perbanyak minum air hangat dan berkumur air garam hangat 2–3 kali sehari untuk meredakan iritasi tenggorokan. Sementara hindari gorengan, makanan pedas, dan minuman dingin; Paracetamol 500mg bisa diminum bila disertai demam atau nyeri.",
      "Halo {name}, radang tenggorokan ringan umumnya membaik dalam 3–5 hari dengan istirahat cukup, hidrasi air hangat, dan tablet hisap antiseptik. Bila muncul demam tinggi menetap atau bercak putih di amandel, sebaiknya periksakan langsung ke dokter untuk evaluasi lebih lanjut.",
      "Baik {name}, selain minum obat sesuai anjuran, jaga kelembapan tenggorokan dengan minum air putih hangat secara berkala dan gunakan masker saat beraktivitas di luar ruangan agar tidak terpapar debu atau polusi."
    ]
  },
  {
    keywords: ["batuk", "berdahak", "kering", "obh", "pilek", "flu", "hidung", "ispa", "sesak"],
    replies: [
      "Untuk keluhan batuk dan pilek {name}, pastikan memilih obat sesuai jenis batuknya: ekspektoran (seperti OBH/guaifenesin) untuk batuk berdahak agar dahak mudah keluar, atau antitusif untuk batuk kering. Perbanyak air hangat, gunakan masker, dan jaga ventilasi ruangan tetap baik.",
      "Halo {name}, di tengah cuaca yang berubah-ubah dan risiko ISPA terkini, jaga daya tahan tubuh dengan istirahat cukup, hidrasi hangat, dan konsumsi obat batuk/pilek sesuai aturan pakai. Segera ke dokter bila batuk >2 minggu atau disertai sesak napas dan nyeri dada.",
      "Baik {name}, uap air hangat atau semprotan salin hidung bisa membantu melegakan hidung tersumbat secara alami. Hindari asap rokok dan debu, serta catat bila ada dahak berwarna kuning/hijau pekat disertai demam tinggi."
    ]
  },
  {
    keywords: ["alergi", "cetirizine", "loratadine", "gatal", "biduran", "urtikaria", "bersin", "bentol", "ruam"],
    replies: [
      "Untuk meredakan bersin atau gatal alergi, {name} dapat mengonsumsi Cetirizine 10mg 1x1 tablet pada malam hari sebelum tidur agar tidak mengganggu aktivitas karena efek kantuk ringan. Hindari pemicu seperti debu, suhu dingin, atau makanan pencetus alergi.",
      "Halo {name}, antihistamin generasi kedua seperti Cetirizine 10mg cukup diminum sekali sehari. Bila keluhan gatal/biduran disertai pembengkakan di bibir, kelopak mata, atau sesak napas, segera cari pertolongan medis darurat ya.",
      "Baik {name}, selain minum obat antialergi sesuai dosis, jaga kebersihan sprei/bantal dari tungau debu dan gunakan pelembap kulit non-parfum bila kulit terasa kering atau gatal."
    ]
  },
  {
    keywords: ["maag", "asam lambung", "gerd", "promag", "antasida", "omeprazole", "mual", "ulu hati", "kembung", "perut"],
    replies: [
      "Untuk keluhan maag atau asam lambung, {name} dapat mengunyah Antasida 1–2 tablet saat nyeri terasa, atau minum Omeprazole 20mg 30–60 menit sebelum makan pagi. Usahakan makan porsi kecil tapi sering dan tidak langsung berbaring minimal 2–3 jam setelah makan.",
      "Halo {name}, agar terapi lambung bekerja optimal, hindari dulu kopi, teh pekat, makanan pedas, asam, serta gorengan berlemak. Bila nyeri ulu hati disertai muntah berulang atau BAB berwarna hitam, segera konsultasikan ke dokter.",
      "Baik {name}, biasakan jadwal makan teratur dan kelola stres dengan baik karena keduanya sangat memengaruhi produksi asam lambung. Obat lambung seperti Omeprazole paling efektif diminum sebelum sarapan."
    ]
  },
  {
    keywords: ["amoxicillin", "antibiotik", "infeksi", "bakteri", "kebal", "resistensi", "resep"],
    replies: [
      "Untuk antibiotik resep seperti Amoxicillin, {name} wajib meminumnya teratur tiap 8 jam (3x1 hari) sesudah makan dan menghabiskannya sampai tuntas meski gejala sudah membaik. Langkah ini penting untuk mencegah resistensi bakteri (kebal antibiotik) sesuai kampanye kesehatan terkini.",
      "Halo {name}, pastikan antibiotik diminum tepat waktu dan tidak dihentikan sepihak atau dibagi ke orang lain. Jika muncul ruam gatal atau sesak setelah minum obat, segera hentikan dan hubungi apoteker atau dokter.",
      "Baik {name}, antibiotik hanya bekerja untuk infeksi bakteri dan bukan virus flu biasa. Simpan di tempat sejuk dan kering, serta beri jeda 2 jam bila Anda juga mengonsumsi suplemen mineral atau antasida."
    ]
  },
  {
    keywords: ["hipertensi", "darah tinggi", "amlodipine", "tensi", "tekanan darah", "kolesterol", "simvastatin", "diabetes", "gula darah", "metformin"],
    replies: [
      "Untuk menjaga tekanan darah dan metabolisme tetap stabil, {name} perlu minum obat rutin di jam yang sama setiap hari: Amlodipine paling baik pagi hari, Metformin bersama/sesudah makan, dan Simvastatin malam hari sebelum tidur. Jangan menghentikan obat mendadak meski tidak ada keluhan pusing.",
      "Halo {name}, kepatuhan minum obat kronis dan pemantauan tensi/gula darah mandiri secara berkala sangat penting untuk mencegah komplikasi jantung dan pembuluh darah. Imbangi dengan kurangi garam, gula, dan lemak jenuh serta aktivitas fisik ringan 30 menit sehari.",
      "Baik {name}, silakan aktifkan pengingat jadwal obat di aplikasi agar tidak ada dosis yang terlewat. Bila suatu hari lupa minum obat, segera minum saat ingat—namun jangan menggandakan dosis di jadwal berikutnya."
    ]
  },
  {
    keywords: ["asam urat", "gout", "allopurinol", "otot", "kram", "pegal", "keseleo", "memar", "sendi", "nyeri"],
    replies: [
      "Untuk keluhan sendi atau asam urat, {name} disarankan memperbanyak minum air putih minimal 2 liter sehari dan membatasi jeroan, emping, serta seafood tinggi purin. Perlu diingat, obat penurun asam urat seperti Allopurinol tidak dimulai mendadak saat serangan nyeri akut tanpa arahan dokter.",
      "Halo {name}, bila nyeri berasal dari otot kaku atau keseleo baru (<48 jam), gunakan kompres dingin terbungkus kain selama 15 menit dan istirahatkan area tersebut. Gel pereda nyeri oles atau Paracetamol dapat membantu meredakan rasa tidak nyaman.",
      "Baik {name}, hindari memijat keras bagian sendi yang sedang bengkak/meradang. Jika nyeri sendi disertai kemerahan hebat, bengkak panas, dan demam, sebaiknya segera periksa ke dokter."
    ]
  },
  {
    keywords: ["diare", "mencret", "oralit", "dehidrasi", "muntah", "sembelit", "konstipasi", "pencernaan", "bab"],
    replies: [
      "Untuk mengatasi diare, langkah utama yang perlu {name} lakukan adalah minum larutan Oralit sedikit demi sedikit setiap kali BAB cair guna mencegah dehidrasi, ditambah konsumsi makanan lunak rendah serat. Segera ke dokter bila diare >2 hari, demam tinggi, atau tinja berdarah.",
      "Halo {name}, bila keluhannya susah BAB/sembelit, tingkatkan asupan air putih minimal 2 liter sehari serta perbanyak buah berserat seperti pepaya dan sayur hijau. Obat pencahar sebaiknya hanya dipakai jangka pendek.",
      "Baik {name}, menjaga kebersihan tangan sebelum makan dan mengonsumsi probiotik (seperti yogurt atau suplemen probiotik) dapat membantu memulihkan keseimbangan flora usus lebih cepat."
    ]
  },
  {
    keywords: ["vitamin", "imun", "enervon", "kalsium", "neurobion", "kesemutan", "anemia", "kurang darah", "zat besi", "tambah darah"],
    replies: [
      "Suplemen vitamin seperti Vitamin C, Vitamin D3, atau Vitamin B1-B6-B12 (Neurobion) paling baik {name} konsumsi sesudah makan pagi/siang agar penyerapannya optimal dan nyaman di lambung. Imbangi dengan pola makan gizi seimbang dan tidur cukup 7–8 jam.",
      "Halo {name}, khusus untuk tablet tambah darah (zat besi), minumlah dengan air putih atau jus jeruk (Vitamin C) agar penyerapannya maksimal, dan beri jeda minimal 2 jam dari teh, kopi, atau susu karena dapat menghambat penyerapan zat besi.",
      "Baik {name}, konsumsi suplemen harian sebaiknya sesuai Angka Kecukupan Gizi (AKG) pada kemasan dan diimbangi minum air putih yang cukup agar tetap aman bagi fungsi ginjal."
    ]
  },
  {
    keywords: ["hamil", "menyusui", "ibu hamil", "bayi", "anak", "balita"],
    replies: [
      "Untuk ibu hamil, menyusui, maupun anak-anak, pemilihan dan dosis obat harus ekstra hati-hati. Boleh informasikan berapa usia kehamilan atau usia serta berat badan anak saat ini agar saya bisa memastikan pilihan terapi yang paling aman untuk {name}?",
      "Halo {name}, selama masa kehamilan dan menyusui, Paracetamol umumnya menjadi pilihan penurun demam/nyeri yang lebih aman dibandingkan golongan NSAID, sementara dosis antihistamin seperti Cetirizine perlu disesuaikan dengan pengawasan tenaga medis.",
      "Baik {name}, hindari memberikan obat dewasa yang dibelah untuk anak atau mengonsumsi obat bebas tanpa mengecek kategori keamanan kehamilan/menyusui bersama apoteker terlebih dahulu."
    ]
  },
  {
    keywords: ["mata", "jerawat", "kulit", "sariawan", "luka", "tidur", "insomnia", "begadang"],
    replies: [
      "Untuk perawatan keluhan ringan tersebut, {name} dapat menggunakan produk topikal atau tetes pelembap sesuai indikasi (misalnya artificial tears tanpa pengawet untuk mata kering, atau gel antiseptik/salicylic acid tipis untuk kulit). Hindari penggunaan salep/tetes mengandung steroid tanpa resep dokter.",
      "Halo {name}, bila keluhan berkaitan dengan kualitas tidur atau kelelahan, terapkan sleep hygiene: jadwalkan jam tidur konsisten, redupkan layar gawai 1 jam sebelum tidur, dan hindari kafein setelah pukul 15.00 WIB.",
      "Baik {name}, jaga selalu kebersihan area yang dikeluhkan dan pantau perkembangan gejalanya dalam 2–3 hari; bila memburuk atau muncul tanda infeksi (nanah, nyeri hebat, pandangan kabur), segera periksakan ke dokter."
    ]
  }
];

const APOTEKER_CURRENT_HEALTH_TEMPLATES = [
  "Halo {name}, terkait keluhan {topic}, pastikan obat yang dikonsumsi memiliki izin edar BPOM (terapkan Cek KLIK: Kemasan, Label, Izin edar, Kedaluwarsa) dan ikuti prinsip DAGUSIBU agar terapi berjalan aman serta efektif.",
  "Baik {name}, untuk mendukung pemulihan {topic}, terapkan pola hidup bersih dan sehat, cukupi kebutuhan cairan harian minimal 8 gelas air putih, serta aktifkan pengingat jadwal minum obat agar dosis tidak terlewat.",
  "Halo {name}, di tengah kondisi cuaca dan tren infeksi saluran napas saat ini, jaga imunitas dengan tidur 7–8 jam per malam, asupan gizi seimbang, serta gunakan masker bila berada di tempat ramai selama keluhan {topic} masih berlangsung.",
  "Baik {name}, simpan seluruh obat di tempat sejuk dan kering (<30°C) jauh dari jangkauan anak-anak, dan segera konsultasikan kembali ke Apoteker atau dokter bila keluhan {topic} tidak membaik dalam 3 hari atau muncul gejala baru."
];

const buildApotekerSaranTemplate = ({
  patientName = "",
  age = 30,
  topic = "",
  soapNote = "",
  lastPatientMsg = "",
  excludeTexts = []
}) => {
  const cleanName = (patientName || "").trim();
  const firstName = cleanName ? cleanName.split(/\s+/)[0] : "";
  const greetingName = firstName
    ? Number(age) >= 40
      ? `Pak/Bu ${firstName}`
      : `Kak ${firstName}`
    : "Anda";
  const cleanTopic = (topic || "keluhan kesehatan Anda").trim();
  const combined = `${topic} ${soapNote} ${lastPatientMsg}`.toLowerCase();
  const msgLower = (lastPatientMsg || "").toLowerCase();

  const candidates = [];

  // 1. Cek respons spesifik terhadap pesan terakhir pasien (follow-up nyambung)
  if (/terima kasih|makasih|makasi|siap|mengerti|paham|jelas|baik bu|baik pak|noted|oke/.test(msgLower) && msgLower.length < 120) {
    candidates.push(
      `Sama-sama ${greetingName}, senang bisa membantu. Tetap ikuti aturan minum obat untuk ${cleanTopic} secara teratur, cukupi minum air putih, dan jangan ragu menghubungi kami kembali bila ada keluhan baru atau gejala belum membaik dalam 3 hari.`,
      `Baik ${greetingName}, terima kasih sudah berkonsultasi di Click.Obat. Jangan lupa aktifkan alarm pengingat jadwal minum obat Anda serta simpan obat sesuai petunjuk kemasan agar khasiatnya tetap terjaga.`
    );
  }
  if (/tidak ada alergi|tidak alergi|nggak alergi|ga alergi|tidak sesak|belum membaik|sudah \d+ hari|berapa dosis|saran dosis/.test(msgLower)) {
    candidates.push(
      `Terima kasih informasinya ${greetingName}. Karena tidak ada riwayat alergi obat yang dilaporkan, terapi untuk ${cleanTopic} dapat dilanjutkan sesuai dosis anjuran sesudah makan sambil memantau perkembangan gejala dalam 2–3 hari ke depan.`
    );
  }
  if (/efek samping|bahaya|aman|interaksi|jadwal|jam berapa|sebelum makan|sesudah makan/.test(msgLower)) {
    candidates.push(
      `Pertanyaan yang sangat baik ${greetingName}. Untuk keamanan terapi ${cleanTopic}, perhatikan jeda minum obat terhadap makanan (sesudah/sebelum makan) dan beri jarak minimal 2 jam bila mengonsumsi suplemen mineral atau antasida agar tidak terjadi interaksi obat.`
    );
  }

  // 2. Cocokkan dengan pool topik klinis terverifikasi
  const scoredPools = APOTEKER_SARAN_TOPIC_POOLS.map((pool) => ({
    pool,
    score: pool.keywords.reduce((acc, kw) => (combined.includes(kw) ? acc + kw.length : acc), 0)
  }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  for (const item of scoredPools.slice(0, 2)) {
    for (const tpl of item.pool.replies) {
      candidates.push(tpl.replace(/\{name\}/g, greetingName));
    }
  }

  // 3. Tambahkan template edukasi kesehatan terkini (selalu relevan & kontekstual)
  for (const tpl of APOTEKER_CURRENT_HEALTH_TEMPLATES) {
    candidates.push(
      tpl.replace(/\{name\}/g, greetingName).replace(/\{topic\}/g, cleanTopic)
    );
  }

  const excluded = new Set((excludeTexts || []).filter(Boolean).map((t) => t.trim()));
  const fresh = candidates.filter((c) => !excluded.has(c.trim()));
  const finalPool = fresh.length > 0 ? fresh : candidates;
  return finalPool[Math.floor(Math.random() * finalPool.length)];
};

const fetchInternetHealthFact = async (
  rawInput,
  isApoteker,
  chatHistory = [],
  saranMeta = null,
) => {
  const raw = (rawInput || "").trim();

  const combinedHealthCheck = saranMeta
    ? `${saranMeta.topic || ""} ${saranMeta.soapNote || ""} ${saranMeta.lastPatientMsg || raw}`
    : raw;
  if (isApoteker && !isHealthOrPharmacyQuestion(combinedHealthCheck)) {
    return APOTEKER_REFUSAL_MSG;
  }

  // 1. Coba AI Internet Otomatis (POST -> GET)
  const recentTurns = (chatHistory || []).slice(-6).map((m) => ({
    role: m.sender === "patient" ? "user" : "assistant",
    content: m.text,
  }));
  const systemPrompt = isApoteker
    ? "Kamu adalah apt. Ryu Hasan, S.Farm., Apoteker Click.Obat. Berikan jawaban atau saran klinis apoteker yang akurat, empatik, dan nyambung dengan keluhan/gejala kesehatan pasien dalam 2-3 kalimat Bahasa Indonesia (TANPA link/URL). Jika pertanyaan pasien berada di luar topik kesehatan/medis/obat (pertanyaan umum), TOLAK dengan sopan dan jawab persis: 'Maaf, saya sebagai Apoteker hanya melayani dan menjawab pertanyaan seputar kesehatan, gejala penyakit, dan penggunaan obat. Untuk pertanyaan umum di luar bidang kesehatan, saya tidak dapat menjawabnya.'"
    : "Kamu adalah Asisten AI Click.Obat yang ramah, natural, dan mudah dipahami. Jawablah pertanyaan pengguna—baik seputar kesehatan/obat maupun pertanyaan umum—dengan bahasa Indonesia yang mengalir alami seperti percakapan manusia, tetap akurat dan faktual dalam 2-4 kalimat (TANPA link/URL).";

  try {
    const res = await fetchWithTimeout(
      "https://text.pollinations.ai/",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "openai",
          messages: [
            { role: "system", content: systemPrompt },
            ...recentTurns,
            { role: "user", content: raw },
          ],
        }),
      },
      6500,
    );
    if (res.ok) {
      const txt = await res.text();
      if (txt && txt.trim().length > 10 && !txt.includes("<!DOCTYPE")) {
        return txt.replace(/https?:\/\/\S+/g, "").trim();
      }
    }
  } catch {}

  try {
    const res = await fetchWithTimeout(
      `https://text.pollinations.ai/${encodeURIComponent(`${systemPrompt}\nPertanyaan: ${raw}`)}?model=openai`,
      {},
      6000,
    );
    if (res.ok) {
      const txt = await res.text();
      if (txt && txt.trim().length > 10 && !txt.includes("<!DOCTYPE")) {
        return txt.replace(/https?:\/\/\S+/g, "").trim();
      }
    }
  } catch {}

  if (isApoteker && !isHealthOrPharmacyQuestion(combinedHealthCheck)) {
    return APOTEKER_REFUSAL_MSG;
  }

  // Jika mode Saran AI Apoteker dan AI internet gagal/lambat, langsung gunakan template acak klinis & kesehatan terkini yang nyambung
  if (saranMeta) {
    return buildApotekerSaranTemplate({
      patientName: saranMeta.patientName,
      age: saranMeta.age,
      topic: saranMeta.topic,
      soapNote: saranMeta.soapNote,
      lastPatientMsg: saranMeta.lastPatientMsg || raw,
      excludeTexts: saranMeta.excludeTexts || [],
    });
  }

  // 2. Ekstrak kata kunci inti medis untuk pencarian Wikipedia (ID -> EN) & Wikidata
  const coreTerms = extractCoreMedicalTerms(raw);
  const candidateQueries = [
    coreTerms.slice(0, 3).join(" "),
    coreTerms[0] || "",
    coreTerms[1] || "",
  ].filter(Boolean);

  for (const q of candidateQueries) {
    for (const lang of ["id", "en"]) {
      try {
        const sRes = await fetchWithTimeout(
          `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
            q,
          )}&srlimit=2&format=json&origin=*`,
          {},
          4500,
        );
        if (sRes.ok) {
          const sData = await sRes.json();
          const hit = (sData?.query?.search || [])[0];
          if (hit?.title) {
            const eRes = await fetchWithTimeout(
              `https://${lang}.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=true&explaintext=true&exsentences=3&titles=${encodeURIComponent(
                hit.title,
              )}&format=json&origin=*`,
              {},
              4500,
            );
            if (eRes.ok) {
              const eData = await eRes.json();
              const page = Object.values(eData?.query?.pages || {})[0];
              if (page?.extract && page.extract.trim().length > 20) {
                return page.extract.trim();
              }
            }
          }
        }
      } catch {}
    }
  }

  // 3. Cadangan fakta farmakologi & klinis terverifikasi agar pertanyaan obat/kesehatan SELALU terjawab valid
  const lower = raw.toLowerCase();
  let bestFact = null;
  let bestScore = 0;
  for (const item of VERIFIED_PHARMACY_FACTS) {
    const score = item.keywords.reduce(
      (acc, kw) => (lower.includes(kw) ? acc + kw.length : acc),
      0,
    );
    if (score > bestScore) {
      bestScore = score;
      bestFact = item;
    }
  }
  if (bestFact) {
    return isApoteker ? bestFact.apoteker : bestFact.ai;
  }

  if (coreTerms.length > 0) {
    const topicLabel = coreTerms.slice(0, 3).join(" ");
    if (isApoteker) {
      return isHealthOrPharmacyQuestion(raw)
        ? `Mengenai ${topicLabel}, langkah teraman adalah memastikan penyebab pastinya sebelum memilih obat—perhatikan gejala penyerta, riwayat alergi obat, dan kondisi seperti maag, hipertensi, atau kehamilan. Boleh ceritakan keluhan yang Anda rasakan sudah berapa hari dan usia pasien saat ini?`
        : APOTEKER_REFUSAL_MSG;
    }
    return `Boleh ceritakan sedikit lebih detail soal "${topicLabel}" yang ingin Anda tahu? Nanti saya bantu jelaskan dengan ringkas dan mudah dipahami.`;
  }

  return "Maaf, saya tidak bisa menjawab pertanyaan tersebut karena kurang spesifik. Silakan tuliskan nama obat, gejala, atau topik kesehatan yang ingin Anda tanyakan.";
};

const sendChatMessage = async ({
  chatInput,
  metadata = {},
  chatHistory = [],
}) => {
  const raw = (chatInput || "").trim();
  const text = raw.toLowerCase();
  const resolvedMode =
    metadata?.portal === "apoteker"
      ? "patient-sim"
      : metadata?.mode === "apoteker" || metadata?.portal === "apoteker-saran"
        ? "apoteker"
        : "ai";

  if (
    resolvedMode !== "patient-sim" &&
    /^(halo|hai|hi|pagi|siang|sore|malam|permisi|assalam)\b/.test(text) &&
    text.length < 30
  ) {
    return {
      ok: true,
      text:
        resolvedMode === "apoteker"
          ? "Halo! Saya apt. Ryu Hasan, S.Farm. Silakan tanyakan seputar obat, dosis, atau keluhan kesehatan Anda."
          : "Halo! Saya Asisten AI Click.Obat. Silakan tanyakan seputar kesehatan, gejala penyakit, atau informasi obat.",
    };
  }

  if (resolvedMode === "patient-sim") {
    const pickVaried = (options) => {
      const lastPatientMsg = [...(chatHistory || [])]
        .reverse()
        .find((m) => m.sender === "patient")?.text;
      const pool = options.filter((opt) => opt !== lastPatientMsg);
      const list = pool.length > 0 ? pool : options;
      return list[Math.floor(Math.random() * list.length)];
    };
    const msgType = metadata?.msgType || "text";
    if (msgType === "voice") {
      return {
        ok: true,
        text: pickVaried([
          "Baik Pak Apoteker, pesan suara penjelasannya sudah saya dengarkan dengan jelas. Akan saya ikuti sesuai anjuran.",
          "Terima kasih Pak Apoteker atas pesan suaranya, aturan minum obatnya sudah saya pahami.",
          "Pesan suaranya terdengar jelas Pak Apoteker, saya segera siapkan obat sesuai arahan tadi.",
        ]),
      };
    }
    if (msgType === "image") {
      return {
        ok: true,
        text: pickVaried([
          "Terima kasih Pak Apoteker, foto panduan obatnya sudah masuk dan terbaca jelas di layar saya.",
          "Baik Pak Apoteker, gambar kemasannya sudah saya lihat. Apakah obat ini diminum sesudah makan?",
          "Foto petunjuknya sudah tersimpan Pak Apoteker, sangat membantu agar tidak salah dosis.",
        ]),
      };
    }
    if (/tenggorokan|faringitis|radang|nelan|menelan|serak/.test(text)) {
      return {
        ok: true,
        text: pickVaried([
          "Iya Pak Apoteker, tenggorokan saya memang terasa perih saat menelan sejak 2 hari lalu. Saya akan perbanyak minum air hangat juga.",
          "Baik Pak, selain minum obat saya hindari dulu makanan gorengan dan minuman dingin agar radang tenggorokannya cepat reda.",
        ]),
      };
    }
    if (/paracetamol|demam|panas|suhu/.test(text)) {
      return {
        ok: true,
        text: pickVaried([
          "Baik Pak Apoteker, saya catat Paracetamol 500mg diminum sesudah makan. Suhu badan saya saat ini masih sekitar 38,2°C.",
          "Siap Pak Apoteker, saya minum Paracetamol tiap 6–8 jam bila demam masih terasa, dan tetap memantau suhu tubuh.",
          "Mengerti Pak Apoteker, obat penurun panasnya akan saya konsumsi setelah makan agar lambung tetap nyaman.",
        ]),
      };
    }
    if (/cetirizine|batuk|alergi|pilek|gatal|bersin/.test(text)) {
      return {
        ok: true,
        text: pickVaried([
          "Siap Pak Apoteker, saya minum Cetirizine malam hari sebelum tidur sesuai arahan agar tidak mengganggu aktivitas.",
          "Baik Pak, bersin dan gatal tenggorokannya biasanya muncul malam hari, jadi jadwal malam sangat pas untuk saya.",
        ]),
      };
    }
    if (/maag|lambung|omeprazole|antasida|perut|gerd/.test(text)) {
      return {
        ok: true,
        text: pickVaried([
          "Baik Pak Apoteker, kebetulan lambung saya memang mudah perih jika telat makan. Obat lambungnya saya minum 30 menit sebelum makan ya Bu.",
          "Siap Pak, saya hindari dulu kopi dan makanan pedas sambil rutin minum obat lambung sesuai jadwal.",
        ]),
      };
    }
    if (/antibiotik|amoxicillin|habiskan|resep/.test(text)) {
      return {
        ok: true,
        text: pickVaried([
          "Siap Pak Apoteker, antibiotik/resepnya akan saya tebus dan habiskan tepat waktu sesuai aturan pakai.",
          "Baik Pak, meskipun nanti demam sudah turun, antibiotiknya tetap saya habiskan sampai tuntas.",
        ]),
      };
    }
    if (
      /alarm|jadwal|jam|07:00|13:00|19:00|hidrasi|air putih|istirahat/.test(
        text,
      )
    ) {
      return {
        ok: true,
        text: pickVaried([
          "Baik Pak Apoteker, alarm pengingat minum obat sudah saya aktifkan dan saya akan cukup istirahat serta minum air putih.",
          "Siap Pak, jadwal minum obat pagi, siang, dan malam akan saya ikuti tepat waktu.",
        ]),
      };
    }
    if (/alergi|riwayat|berapa hari|usia|umur|\?/.test(text)) {
      return {
        ok: true,
        text: pickVaried([
          "Keluhannya sudah terasa sekitar 3 hari Pak Apoteker, dan sejauh ini saya tidak memiliki riwayat alergi obat.",
          "Tidak ada alergi obat Pak Apoteker, hanya kadang sedikit perih di lambung kalau minum obat sebelum makan.",
        ]),
      };
    }
    if (/halo|hai|selamat|pagi|siang|sore|malam/.test(text)) {
      return {
        ok: true,
        text: `Halo Pak Apoteker, terima kasih sudah merespons. Saya ${metadata?.patientName || "pasien"} ingin berkonsultasi mengenai ${metadata?.topic || "keluhan kesehatan saya"}.`,
      };
    }
    return {
      ok: true,
      text: pickVaried([
        "Baik Pak Apoteker, arahan dan penjelasannya sangat jelas dan membantu. Terima kasih banyak!",
        "Siap Pak Apoteker, saya ikuti petunjuk pemakaian obatnya. Jika ada perubahan gejala akan saya kabari lagi.",
        "Terima kasih banyak Pak Apoteker atas konsultasinya, saya merasa jauh lebih tenang sekarang.",
      ]),
    };
  }

  const factualAnswer = await fetchInternetHealthFact(
    raw,
    resolvedMode === "apoteker",
    chatHistory,
    metadata?.portal === "apoteker-saran" ? metadata : null,
  );
  return { ok: true, text: factualAnswer };
};

const makeId = (prefix = "ID") => {
  try {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      return `${prefix}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    }
  } catch {}
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
};

const formatWibDateTime = (d = new Date()) => {
  try {
    const parts = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Asia/Jakarta",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(d);
    return `${parts.replace("T", " ")} WIB`;
  } catch {
    return (
      new Date(d.getTime() + 7 * 3600 * 1000)
        .toISOString()
        .slice(0, 16)
        .replace("T", " ") + " WIB"
    );
  }
};

let activeBodyScrollLocks = 0;
let savedBodyOverflow = "";
let savedHtmlOverflow = "";
const lockBodyScroll = () => {
  if (activeBodyScrollLocks === 0) {
    savedBodyOverflow = document.body.style.overflow;
    savedHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
  }
  activeBodyScrollLocks += 1;
};
const unlockBodyScroll = () => {
  activeBodyScrollLocks = Math.max(0, activeBodyScrollLocks - 1);
  if (activeBodyScrollLocks === 0) {
    document.body.style.overflow = savedBodyOverflow;
    document.documentElement.style.overflow = savedHtmlOverflow;
  }
};

const formatRupiah = (num) => "Rp " + Number(num || 0).toLocaleString("id-ID");

const getAgeCategoryFromYears = (ageInput) => {
  const age = Number(ageInput);
  if (!ageInput || Number.isNaN(age) || age <= 0) return "Semua";
  if (age >= 10 && age <= 19) return "Remaja";
  if (age >= 20 && age <= 59) return "Dewasa";
  if (age >= 60) return "Lansia";
  return "Semua";
};

// ============================================================================
// 3. DATA AWAL (SEED DATA LENGKAP & VARIATIF)
// ============================================================================
const RESERVED_ACCOUNTS = {
  "admin@gmail.com": {
    email: "admin@gmail.com",
    name: "Super Admin Click.Obat",
    role: "superadmin",
  },
  "apoteker@gmail.com": {
    email: "apoteker@gmail.com",
    name: "apt. Ryu Hasan, S.Farm.",
    role: "apoteker",
  },
};

const INITIAL_MEDICINES = [
  {
    id: "OBT-001",
    sku: "OBK-9921",
    name: "Amoxicillin Trihydrate 500mg",
    pack: "Strip 10 Kaplet",
    category: "Obat Keras (K)",
    bpom: "GKL9805024104A1",
    price: 18500,
    stock: 42,
    pharmacyLocation: "Apotek Click.Obat Gubeng, Surabaya",
    requiresRx: true,
    locked: true,
    ageGroup: "Dewasa",
    shortDesc: "Antibiotik spektrum luas untuk infeksi saluran napas & THT.",
    indication:
      "Antibiotik spektrum luas untuk infeksi saluran pernapasan, THT, dan kulit.",
    dosage: "3x sehari 1 kaplet sesudah makan, habiskan sesuai resep dokter.",
    warning:
      "Wajib resep dokter. Hati-hati pada pasien dengan riwayat alergi penisilin.",
  },
  {
    id: "OBT-002",
    sku: "OBB-1104",
    name: "Paracetamol 500mg Extra",
    pack: "Strip 10 Tablet",
    category: "Obat Bebas",
    bpom: "DBL7811602110A1",
    price: 6500,
    stock: 150,
    pharmacyLocation: "Apotek Mitra Dharmawangsa, Surabaya",
    requiresRx: false,
    locked: false,
    ageGroup: "Dewasa",
    shortDesc: "Pereda demam, sakit kepala, dan nyeri otot ringan cepat.",
    indication:
      "Meredakan demam, sakit kepala, nyeri gigi, dan nyeri otot ringan.",
    dosage: "1-2 tablet setiap 4-6 jam bila perlu (maksimal 8 tablet/hari).",
    warning: "Hindari penggunaan berlebih pada penderita gangguan fungsi hati.",
  },
  {
    id: "OBT-003",
    sku: "VIT-2011",
    name: "Enervon-C Active Tablet",
    pack: "Botol 30 Tablet",
    category: "Vitamin & Suplemen",
    bpom: "SD011500991",
    price: 44000,
    stock: 64,
    pharmacyLocation: "Apotek Click.Obat Menteng, Jakarta Pusat",
    requiresRx: false,
    locked: false,
    ageGroup: "Remaja",
    shortDesc:
      "Multivitamin C & B kompleks untuk energi pelajar & remaja aktif.",
    indication:
      "Membantu menjaga daya tahan tubuh dan metabolisme energi harian.",
    dosage: "1 tablet per hari sesudah makan pagi.",
    warning: "Simpan di tempat sejuk dan kering di bawah suhu 30°C.",
  },
  {
    id: "OBT-004",
    sku: "OBK-3302",
    name: "Amlodipine 5mg",
    pack: "Strip 10 Tablet",
    category: "Obat Keras (K)",
    bpom: "GKL1205046510A1",
    price: 12000,
    stock: 14,
    pharmacyLocation: "Apotek Mitra Senopati, Jakarta Selatan",
    requiresRx: true,
    locked: true,
    ageGroup: "Lansia",
    shortDesc: "Kontrol tekanan darah tinggi (hipertensi) khusus terapi rutin.",
    indication:
      "Menurunkan tekanan darah tinggi (hipertensi) dan mencegah angina.",
    dosage: "1x sehari 1 tablet pada jam yang sama setiap hari.",
    warning: "Wajib resep dokter. Jangan menghentikan obat secara tiba-tiba.",
  },
  {
    id: "OBT-005",
    sku: "OBB-5509",
    name: "Acnes Sealing Jell 18g",
    pack: "Tube 18 gram",
    category: "Obat Bebas Terbatas",
    bpom: "NA18150103241",
    price: 32500,
    stock: 38,
    pharmacyLocation: "Apotek Click.Obat Dago, Bandung",
    requiresRx: false,
    locked: false,
    ageGroup: "Remaja",
    shortDesc: "Gel perawatan jerawat remaja untuk meredakan kemerahan kulit.",
    indication:
      "Gel transparan untuk merawat kulit berjerawat dan mengurangi kemerahan.",
    dosage: "Oleskan tipis pada area berjerawat 2-3 kali sehari.",
    warning: "Hanya untuk pemakaian luar. Hindari kontak dengan mata.",
  },
  {
    id: "OBT-006",
    sku: "VIT-7740",
    name: "CDR Fortos Kalsium + Vit D",
    pack: "Tube 10 Tablet Effervescent",
    category: "Vitamin & Suplemen",
    bpom: "SD141545721",
    price: 53000,
    stock: 9,
    pharmacyLocation: "Apotek Click.Obat Gubeng, Surabaya",
    requiresRx: false,
    locked: false,
    ageGroup: "Lansia",
    shortDesc:
      "Suplemen kalsium dosis tinggi untuk menjaga kepadatan tulang lansia.",
    indication:
      "Menjaga kepadatan tulang dan memenuhi kebutuhan kalsium lansia.",
    dosage: "1 tablet effervescent dilarutkan dalam 200 ml air setiap hari.",
    warning:
      "Mengandung pemanis buatan aspartam. Tidak untuk penderita fenilketonuria.",
  },
  {
    id: "OBT-007",
    sku: "OBB-4412",
    name: "OBH Combi Batuk Berdahak 100ml",
    pack: "Botol 100 ml",
    category: "Obat Bebas Terbatas",
    bpom: "DTL7204116137A1",
    price: 19500,
    stock: 54,
    pharmacyLocation: "Apotek Mitra Malioboro, Yogyakarta",
    requiresRx: false,
    locked: false,
    ageGroup: "Dewasa",
    shortDesc: "Sirup pereda batuk berdahak dengan ekstrak Succus Liquiritiae.",
    indication: "Membantu meredakan batuk berdahak dan melegakan tenggorokan.",
    dosage: "3x sehari 15 ml sesudah makan.",
    warning: "Dapat menyebabkan kantuk ringan. Kocok dahulu sebelum diminum.",
  },
  {
    id: "OBT-008",
    sku: "VIT-8821",
    name: "Blackmores Vitamin D3 1000 IU",
    pack: "Botol 60 Kapsul Lunak",
    category: "Vitamin & Suplemen",
    bpom: "SI204309481",
    price: 135000,
    stock: 28,
    pharmacyLocation: "Apotek Click.Obat Kemang, Jakarta Selatan",
    requiresRx: false,
    locked: false,
    ageGroup: "Remaja",
    shortDesc: "Menunjang daya tahan tubuh dan penyerapan kalsium harian.",
    indication: "Memenuhi kebutuhan Vitamin D harian dan menjaga imun tubuh.",
    dosage: "1 kapsul lunak sekali sehari sesudah makan.",
    warning:
      "Periksa kadar vitamin D darah secara berkala pada penggunaan jangka panjang.",
  },
  {
    id: "OBT-009",
    sku: "OBK-7105",
    name: "Simvastatin 10mg",
    pack: "Strip 10 Tablet",
    category: "Obat Keras (K)",
    bpom: "GKL0805043210A1",
    price: 14500,
    stock: 19,
    pharmacyLocation: "Apotek Mitra Renon, Denpasar",
    requiresRx: true,
    locked: true,
    ageGroup: "Lansia",
    shortDesc: "Terapi penurun kolesterol jahat (LDL) dan trigliserida.",
    indication:
      "Menurunkan kadar kolesterol total dan LDL pada hiperkolesterolemia.",
    dosage: "1x sehari 1 tablet pada malam hari sebelum tidur.",
    warning:
      "Wajib resep dokter. Hindari konsumsi jus jeruk bali (grapefruit) berlebih.",
  },
  {
    id: "OBT-010",
    sku: "OBB-6208",
    name: "Promag Tablet Kunyah",
    pack: "Blister 12 Tablet",
    category: "Obat Bebas",
    bpom: "DBL9111601963A1",
    price: 9800,
    stock: 112,
    pharmacyLocation: "Apotek Click.Obat Sukajadi, Bandung",
    requiresRx: false,
    locked: false,
    ageGroup: "Remaja",
    shortDesc: "Meredakan sakit maag, nyeri ulu hati, dan asam lambung naik.",
    indication:
      "Mengurangi gejala kelebihan asam lambung, gastritis, dan tukak lambung.",
    dosage: "1-2 tablet dikunyah 3-4 kali sehari, 1 jam sebelum makan.",
    warning:
      "Jangan diberikan terus menerus lebih dari 2 minggu tanpa saran dokter.",
  },
  {
    id: "OBT-011",
    sku: "OBB-9034",
    name: "Cetirizine HCl 10mg",
    pack: "Strip 10 Tablet",
    category: "Obat Bebas Terbatas",
    bpom: "GKL0505039817A1",
    price: 8500,
    stock: 76,
    pharmacyLocation: "Apotek Mitra Simpang Lima, Semarang",
    requiresRx: false,
    locked: false,
    ageGroup: "Dewasa",
    shortDesc:
      "Antihistamin non-sedatif untuk alergi, bersin, dan gatal kulit.",
    indication:
      "Meredakan rinitis alergi menahun, musiman, dan urtikaria idiopatik.",
    dosage: "1x sehari 1 tablet pada malam hari.",
    warning:
      "Hati-hati bila mengendarai kendaraan bermotor atau mengoperasikan mesin.",
  },
  {
    id: "OBT-012",
    sku: "VIT-5190",
    name: "Neurobion Forte Pink",
    pack: "Strip 10 Tablet Salut Gula",
    category: "Vitamin & Suplemen",
    bpom: "DBL7215805916B1",
    price: 46500,
    stock: 34,
    pharmacyLocation: "Apotek Click.Obat Gubeng, Surabaya",
    requiresRx: false,
    locked: false,
    ageGroup: "Lansia",
    shortDesc:
      "Vitamin B1, B6, B12 untuk mengatasi kesemutan dan kebas saraf tepi.",
    indication:
      "Membantu menjaga kesehatan fungsi saraf tepi dan mengatasi neuropati.",
    dosage: "1 tablet sekali sehari sesudah makan.",
    warning:
      "Konsultasikan dengan apoteker bila sedang mengonsumsi terapi levodopa.",
  },
];

const INITIAL_RX_QUEUE = [
  {
    id: "RX-2025-0891",
    patientName: "Bimo Santoso",
    age: 54,
    timeAgo: "2 mnt lalu",
    urgency: "Sedang",
    status: "Menunggu",
    doctor: "dr. Hendra Kusuma, Sp.PD",
    allergy: "Tidak Ada Alergi",
    items: "Amoxicillin 500mg (10 kaplet), Paracetamol 500mg (10 tablet)",
    interactionNote:
      "Aman: Tidak ditemukan interaksi mayor antar obat pada resep ini.",
  },
  {
    id: "RX-2025-0892",
    patientName: "Siti Aminah",
    age: 29,
    timeAgo: "7 mnt lalu",
    urgency: "Aman",
    status: "Disetujui",
    doctor: "dr. Maya Putri",
    allergy: "Alergi Sulfa",
    items: "Cetirizine 10mg (10 tablet), Vitamin C 500mg (10 tablet)",
    interactionNote: "Aman: Bebas dari golongan sulfonamida.",
  },
  {
    id: "RX-2025-0893",
    patientName: "Raka Pratama",
    age: 62,
    timeAgo: "15 mnt lalu",
    urgency: "Tinggi",
    status: "Menunggu",
    doctor: "dr. Bambang S., Sp.JP",
    allergy: "Alergi Aspirin",
    items: "Amlodipine 5mg (30 tablet), Simvastatin 10mg (30 tablet)",
    interactionNote:
      "Perhatian: Pantau nyeri otot & tekanan darah ortostatik pada lansia.",
  },
];

const INITIAL_CLINICAL_HISTORY = [
  {
    id: "RM-101",
    patientName: "Bimo Santoso",
    age: 54,
    bloodType: "O+",
    allergies: "Tidak Ada Alergi",
    diagnosis: "ISPA Ringan & Hipertensi Terkontrol",
    lastMed: "Amoxicillin 500mg, Amlodipine 5mg",
    updatedAt: "2026-12-05",
  },
  {
    id: "RM-102",
    patientName: "Siti Aminah",
    age: 29,
    bloodType: "A+",
    allergies: "Alergi Sulfa",
    diagnosis: "Rinitis Alergi Musiman",
    lastMed: "Cetirizine 10mg",
    updatedAt: "2026-12-04",
  },
  {
    id: "RM-103",
    patientName: "Dewi Lestari",
    age: 35,
    bloodType: "B+",
    allergies: "Alergi Penisilin",
    diagnosis: "Gastritis Akut",
    lastMed: "Omeprazole 20mg, Antasida Doen",
    updatedAt: "2026-12-02",
  },
];

const INITIAL_CONSULTATIONS = [
  {
    id: "KONS-01",
    patientName: "Bimo Santoso",
    age: 54,
    topic: "Demam & Nyeri Tenggorokan 3 Hari",
    status: "Menunggu Takeover",
    aiSummary:
      "AI: Suhu 38.2°C, tidak ada sesak napas. Merekomendasikan Paracetamol 500mg & konsultasi apoteker.",
    soapNote:
      "S: Demam 3 hari. O: Suhu 38.2°C. A: Suspek faringitis ringan. P: Berikan Paracetamol 500mg + hidrasi cukup.",
    alarmSchedule: "07:00, 13:00, 19:00 WIB",
    messages: [
      {
        sender: "patient",
        text: "Halo, saya demam 3 hari dan tenggorokan nyeri saat menelan.",
        time: "08:10",
      },
      {
        sender: "ai",
        text: "AI: Terima kasih Pak Bimo. Apakah disertai sesak napas atau alergi obat tertentu?",
        time: "08:11",
      },
      {
        sender: "patient",
        text: "Tidak sesak, tidak ada alergi. Saya butuh saran dosis obat.",
        time: "08:12",
      },
    ],
  },
  {
    id: "KONS-02",
    patientName: "Siti Aminah",
    age: 29,
    topic: "Tanya Dosis Obat Alergi Ibu Menyusui",
    status: "Aktif",
    aiSummary: "Pasien menyusui bayi 4 bulan, menanyakan keamanan Cetirizine.",
    soapNote:
      "S: Bersin pagi hari. O: Ibu menyusui. A: Rinitis alergi. P: Edukasi Cetirizine dosis rendah malam hari.",
    alarmSchedule: "21:00 WIB",
    messages: [
      {
        sender: "patient",
        text: "Apakah aman minum Cetirizine saat sedang menyusui bayi 4 bulan?",
        time: "07:50",
      },
      {
        sender: "apoteker",
        text: "Halo Bu Siti, saya apt. Rina. Cetirizine relatif aman dalam dosis rendah 10mg malam hari.",
        time: "07:53",
      },
    ],
  },
  {
    id: "KONS-03",
    patientName: "Raka Pratama",
    age: 62,
    topic: "Jadwal Minum Amlodipine & Kolesterol",
    status: "Selesai",
    aiSummary:
      "Edukasi pemisahan jadwal pagi (Amlodipine) dan malam (Simvastatin).",
    soapNote:
      "S: Lupa jadwal obat. O: Lansia 62 th. A: Kepatuhan terapi. P: Sinkronkan alarm aplikasi.",
    alarmSchedule: "07:00 & 21:00 WIB",
    messages: [
      {
        sender: "patient",
        text: "Jam berapa sebaiknya saya minum Amlodipine dan Simvastatin?",
        time: "Kemarin",
      },
      {
        sender: "apoteker",
        text: "Amlodipine diminum pagi pukul 07.00 WIB, sedangkan Simvastatin malam hari sebelum tidur.",
        time: "Kemarin",
      },
    ],
  },
];

const INITIAL_LEGALITIES = [
  {
    id: "LEG-01",
    name: "apt. Ryu Hasan, S.Farm.",
    role: "Apoteker Penanggung Jawab",
    credentialNo: "SIPA: 19920512/SIPA_35.04/2025/2019",
    psefStatus: "Terintegrasi Kemenkes RI",
    status: "Terverifikasi",
    expiry: "2028-05-12",
  },
  {
    id: "LEG-02",
    name: "Apotek Click.Obat Cabang Surabaya",
    role: "Fasilitas Apotek Mitra",
    credentialNo: "SIA: 503/0412/SIA-DINKES/2025",
    psefStatus: "PSEF #00491-KEMENKES",
    status: "Menunggu",
    expiry: "2027-11-20",
  },
  {
    id: "LEG-03",
    name: "apt. Dimas Prakoso, M.Farm.",
    role: "Apoteker Konseling 24 Jam",
    credentialNo: "STRA: 19901103/STRA-UI/2024/112",
    psefStatus: "Verifikasi Dokumen",
    status: "Menunggu",
    expiry: "2029-01-15",
  },
];

const INITIAL_SECURITY_LOGS = [
  {
    id: "LOG-901",
    actor: "Super Admin (admin@gmail.com)",
    activity: "Mengubah harga master Amoxicillin 500mg",
    ip: "103.45.12.88",
    time: "2 menit lalu",
    status: "Berhasil",
  },
  {
    id: "LOG-902",
    actor: "apt. Ryu Hasan, S.Farm.",
    activity: "Menyetujui resep elektronik #RX-2025-0892",
    ip: "182.1.44.19",
    time: "14 menit lalu",
    status: "Terverifikasi",
  },
  {
    id: "LOG-903",
    actor: "System Guard (PSEF Monitor)",
    activity: "Percobaan login berulang dari IP tidak dikenal",
    ip: "45.88.192.11",
    time: "1 jam lalu",
    status: "Diblokir",
  },
];

const INITIAL_OMNICHANNEL = [
  {
    id: "OMN-01",
    channelName: "WhatsApp",
    platform: "WhatsApp Business API",
    endpoint: "https://wa.clickobat.id/...",
    status: "Aktif",
    syncCount: "1.420 chat/hari",
  },
  {
    id: "OMN-02",
    channelName: "Portal SatuSehat & PSEF Kemenkes",
    platform: "Kemenkes FHIR API",
    endpoint: "https://api-satusehat.kemkes.go.id/...",
    status: "Aktif",
    syncCount: "385 resep/hari",
  },
  {
    id: "OMN-03",
    channelName: "Modul Edukasi Video & Artikel",
    platform: "CMS Edukasi Click.Obat",
    endpoint: "https://cms.clickobat.id/...",
    status: "Nonaktif",
    syncCount: "48 artikel",
  },
];

const INITIAL_USER_PROFILE = {
  name: "Bimo Santoso",
  email: "bimo.santoso@gmail.com",
  phone: "081234567890",
  age: "",
  bloodType: "",
  allergy: "",
  address: "",
};

const INITIAL_ORDERS = [
  {
    id: "ORD-2026-1042",
    date: "2026-12-05 08:15",
    items: [
      { name: "Paracetamol 500mg Extra", qty: 2, price: 6500 },
      { name: "Amoxicillin Trihydrate 500mg", qty: 1, price: 18500 },
    ],
    total: 31500,
    status: "Dalam Pengiriman",
    courier: "Andi Pratama",
    eta: "12 Menit",
    rxFile: "resep-dr-ryu.jpg",
  },
  {
    id: "ORD-2026-0988",
    date: "2026-11-28 14:30",
    items: [{ name: "Enervon-C Active Tablet", qty: 1, price: 44000 }],
    total: 44000,
    status: "Selesai",
    courier: "Bima Sakti",
    eta: "Terkirim",
    rxFile: "-",
  },
];

const EDUCATION_ARTICLES = [
  {
    id: "ART-01",
    topic: "Penggunaan Obat",
    title: "Panduan Lengkap Cara Minum Antibiotik yang Benar Agar Tidak Kebal",
    readTime: "6 mnt baca",
    author: "apt. Ryu Hasan, S.Farm.",
    summary:
      "Mengapa antibiotik harus dihabiskan, aturan jeda waktu minum yang tepat, interaksi makanan, dan hal yang wajib dihindari.",
    body: [
      "Antibiotik adalah kelompok obat yang bekerja secara spesifik untuk membunuh atau menghambat pertumbuhan bakteri penyebab infeksi, bukan untuk mengatasi infeksi virus seperti flu atau pilek biasa. Menghentikan konsumsi antibiotik lebih awal hanya karena gejala demam atau nyeri sudah mereda berisiko menyisakan koloni bakteri yang bertahan hidup dan bermutasi menjadi kebal terhadap pengobatan (resistensi antimikroba).",
      "Agar efektivitas terapi tetap terjaga, minumlah antibiotik pada jam yang konsisten sesuai pembagian waktu 24 jam. Sebagai contoh, aturan pakai 3 kali sehari berarti obat dikonsumsi setiap 8 jam sekali (misalnya pukul 06.00, 14.00, dan 22.00 WIB), sedangkan aturan 2 kali sehari berarti setiap 12 jam sekali. Pola ini memastikan kadar hambat minimum obat di dalam darah selalu stabil untuk menuntaskan bakteri.",
      "Perhatikan pula interaksi antibiotik dengan makanan maupun obat lain. Beberapa jenis antibiotik seperti golongan tetrasiklin dan fluorokuinolon tidak dianjurkan diminum bersamaan dengan susu, produk olahan susu, suplemen kalsium, zat besi, atau obat maag antasida karena mineral di dalamnya dapat mengikat molekul obat sehingga penyerapannya di saluran cerna menurun drastis. Berikan jeda minimal 2 jam apabila Anda tetap perlu mengonsumsi produk tersebut.",
      "Apabila Anda tidak sengaja melewatkan satu jadwal minum obat, segera konsumsi dosis yang tertinggal begitu ingat, selama jaraknya masih cukup jauh dari jadwal berikutnya. Namun, jika sudah mendekati waktu minum dosis selanjutnya, lewati dosis yang terlupa dan lanjutkan jadwal normal tanpa pernah menggandakan dua dosis sekaligus karena dapat meningkatkan risiko efek samping pada pencernaan maupun organ lain.",
      "Jangan pernah menyimpan sisa antibiotik untuk dipakai ulang pada keluhan sakit di kemudian hari, dan hindari memberikannya kepada anggota keluarga lain meskipun gejalanya tampak serupa. Setiap jenis bakteri memerlukan golongan antibiotik, dosis, serta durasi terapi yang berbeda berdasarkan penilaian medis dokter dan verifikasi apoteker.",
      "Terakhir, simpan antibiotik sesuai petunjuk pada kemasan—umumnya di tempat sejuk dan kering yang terhindar dari sinar matahari langsung. Khusus untuk sediaan sirup kering anak yang telah dilarutkan dengan air matang, perhatikan batas waktu penggunaan (umumnya 7 hingga 14 hari tergantung jenisnya) dan segera hubungi apoteker Click.Obat apabila muncul reaksi alergi seperti ruam gatal, sesak napas, atau bengkak pada wajah.",
    ],
  },
  {
    id: "ART-02",
    topic: "Penggunaan Obat",
    title: "Perbedaan Paracetamol & Ibuprofen: Kapan Harus Memilihnya?",
    readTime: "5 mnt baca",
    author: "apt. Galuh Wicaksono, M.Farm.",
    summary:
      "Kenali cara kerja analgesik, antipiretik, dan anti-inflamasi agar aman bagi lambung, hati, dan ginjal Anda.",
    body: [
      "Meskipun sama-sama sering digunakan untuk meredakan demam dan nyeri, Paracetamol dan Ibuprofen berasal dari kelas farmakologi yang berbeda. Paracetamol bekerja terutama di sistem saraf pusat sebagai analgesik (pereda nyeri) dan antipiretik (penurun panas), sedangkan Ibuprofen termasuk golongan Obat Anti-Inflamasi Nonsteroid (OAINS/NSAID) yang juga bekerja menghambat enzim COX di jaringan perifer untuk meredakan peradangan.",
      "Paracetamol menjadi pilihan pertama yang lebih ramah terhadap dinding lambung sehingga cocok untuk mengatasi demam, sakit kepala tegang, nyeri otot ringan, maupun keluhan pasca-imunisasi. Selain itu, Paracetamol relatif lebih aman digunakan oleh pasien dengan riwayat maag atau GERD, serta kerap direkomendasikan sebagai opsi pereda demam bagi ibu hamil dengan pengawasan dosis dari dokter.",
      "Sebaliknya, Ibuprofen memiliki keunggulan pada nyeri yang disertai pembengkakan atau reaksi peradangan aktif, seperti sakit gigi, nyeri sendi, cedera otot ringan, serta nyeri haid (dismenore). Karena mekanismenya dapat mengurangi lapisan pelindung mukosa lambung, Ibuprofen sangat disarankan untuk diminum segera sesudah makan atau bersama segelas air penuh guna meminimalkan rasa perih di ulu hati.",
      "Dari sisi keamanan organ, penggunaan Paracetamol tidak boleh melebihi batas maksimal harian orang dewasa sehat (umumnya 4.000 mg per 24 jam) karena kelebihan dosis dapat membebani fungsi hati. Sementara itu, penggunaan Ibuprofen secara terus-menerus atau tanpa indikasi yang jelas berisiko memicu iritasi lambung serta memengaruhi aliran darah ke ginjal, terutama pada lansia atau penderita dehidrasi dan hipertensi.",
      "Hal yang sering terlewat adalah risiko dosis ganda akibat mengonsumsi obat kombinasi. Banyak obat flu, batuk, dan pilek yang dijual bebas sudah mengandung Paracetamol atau turunan NSAID di dalam komposisinya. Selalu periksa daftar zat aktif pada kemasan sebelum mengombinasikan beberapa obat sekaligus agar tidak terjadi kelebihan dosis tanpa disadari.",
      "Jika demam tidak kunjung turun setelah 3 hari, nyeri tidak membaik setelah 5 hari, atau muncul keluhan seperti tinja berwarna gelap, nyeri ulu hati berat, dan sesak napas, hentikan swamedikasi dan segera konsultasikan kondisi Anda melalui layanan telefarmasi apoteker Click.Obat maupun pemeriksaan langsung ke dokter.",
    ],
  },
  {
    id: "ART-03",
    topic: "Vitamin & Imunitas",
    title: "5 Cara Meningkatkan Daya Tahan Tubuh Saat Musim Hujan",
    readTime: "6 mnt baca",
    author: "apt. Dewi Lestari, S.Farm.",
    summary:
      "Kombinasi nutrisi mikronutrien terukur, kualitas tidur, hidrasi, dan kebiasaan higienis agar tubuh tetap bugar.",
    body: [
      "Perubahan suhu yang drastis, kelembapan udara tinggi, serta berkurangnya paparan sinar matahari saat musim hujan membuat tubuh lebih rentan terhadap infeksi saluran pernapasan atas seperti influenza dan radang tenggorokan. Udara yang lebih dingin juga dapat membuat selaput lendir hidung lebih kering sehingga pertahanan lini pertama tubuh melemah.",
      "Langkah pertama adalah memenuhi kebutuhan mikronutrien esensial secara terukur. Asupan Vitamin C 500–1000 mg per hari membantu mendukung kerja sel darah putih dan berperan sebagai antioksidan pelindung jaringan, sementara Vitamin D3 1000 IU membantu memodulasi respons imun di tengah minimnya cahaya matahari pagi. Penambahan mineral Zinc juga bermanfaat dalam menjaga integritas mukosa dan mempercepat pemulihan saat tubuh mulai terasa kurang fit.",
      "Kedua, jaga kualitas dan durasi tidur minimal 7 hingga 8 jam setiap malam. Selama fase tidur nyenyak, tubuh memproduksi protein sitokin pelindung serta mengoptimalkan regenerasi sel T yang bertugas mengenali dan menghancurkan patogen penyebab penyakit. Kurang tidur kronis terbukti menurunkan respons antibodi tubuh secara signifikan.",
      "Ketiga, perhatikan kecukupan hidrasi dan pola makan bergizi seimbang. Meskipun cuaca dingin sering mengurangi rasa haus, usahakan tetap minum air putih minimal 2 liter per hari agar kelembapan saluran napas tetap terjaga. Lengkapi piring makan Anda dengan protein hewani atau nabati, sayuran berwarna, serta makanan kaya prebiotik karena sekitar 70 persen sel sistem imun berinteraksi erat dengan mikrobiota di saluran pencernaan.",
      "Keempat, terapkan kebiasaan higienis dan manajemen stres harian. Biasakan mencuci tangan dengan sabun dan air mengalir minimal 20 detik setelah menggunakan transportasi umum, menyentuh gagang pintu, atau sebelum makan. Di sisi lain, kelola stres pekerjaan dengan peregangan ringan atau latihan pernapasan karena lonjakan hormon kortisol yang berkepanjangan dapat menekan efektivitas sistem kekebalan tubuh.",
      "Kelima, konsumsi suplemen secara bijak sesuai profil kesehatan pribadi. Penderita riwayat batu ginjal, gangguan fungsi hati, atau pasien yang rutin meminum obat kronis sebaiknya berkonsultasi terlebih dahulu dengan apoteker di Click.Obat untuk menentukan dosis vitamin yang paling aman dan terhindar dari interaksi obat.",
    ],
  },
  {
    id: "ART-04",
    topic: "Penyimpanan Obat",
    title: "Cara Menyimpan Obat di Rumah Agar Tidak Rusak dan Tetap Efektif",
    readTime: "5 mnt baca",
    author: "apt. Ryu Hasan, S.Farm.",
    summary:
      "Panduan suhu simpan ideal, tanda kerusakan obat fisik, dan bahaya menyimpan obat di kamar mandi atau dasbor mobil.",
    body: [
      "Banyak orang masih menyimpan obat di kamar mandi atau di dekat jendela dapur karena dianggap praktis. Padahal, kelembapan tinggi dan paparan panas berlebih dapat mempercepat penguraian zat aktif di dalam tablet, kapsul, maupun sirup sehingga khasiatnya menurun bahkan sebelum tanggal kedaluwarsa tiba.",
      "Secara umum, obat oral disimpan pada suhu ruang yang sejuk dan kering (15–25 derajat Celsius) dalam wadah tertutup rapat serta terhindar dari sinar matahari langsung. Hanya sediaan tertentu seperti insulin yang belum dibuka, supositoria, atau beberapa jenis tetes mata khusus yang memerlukan penyimpanan di lemari pendingin pada suhu 2–8 derajat Celsius.",
      "Sebelum mengonsumsi obat yang sudah lama disimpan, periksa selalu perubahan warna, bau menyengat, tablet yang rapuh atau berbintik, serta cairan sirup yang mengental atau memisah. Apabila ditemukan tanda kerusakan fisik tersebut, segera pisahkan obat dan konsultasikan penggantinya bersama apoteker Click.Obat.",
    ],
  },
  {
    id: "ART-05",
    topic: "Pertolongan Pertama",
    title: "Daftar Obat & Alat Wajib di Kotak P3K Keluarga Anda",
    readTime: "4 mnt baca",
    author: "apt. Galuh Wicaksono, M.Farm.",
    summary:
      "Perlengkapan dasar penanganan luka ringan, demam mendadak, diare, serta cara rutin memeriksa tanggal kedaluwarsa P3K.",
    body: [
      "Kotak Pertolongan Pertama pada Kecelakaan (P3K) yang lengkap membantu keluarga menangani kondisi darurat ringan secara cepat sebelum mendapatkan pemeriksaan medis lanjutan. Pastikan kotak P3K diletakkan di tempat yang mudah dijangkau orang dewasa namun tetap aman dari jangkauan anak-anak.",
      "Isi standar yang disarankan meliputi cairan antiseptik non-perih, kasa steril, plester luka berbagai ukuran, perban elastis, termometer digital, serta obat bebas dasar seperti penurun demam, oralit untuk mencegah dehidrasi akibat diare, dan salep luka bakar ringan.",
      "Lakukan pemeriksaan rutin setiap tiga hingga enam bulan sekali untuk mengganti barang yang habis terpakai serta membuang obat yang telah melewati masa kedaluwarsa atau berubah bentuk.",
    ],
  },
  {
    id: "ART-06",
    topic: "Kesehatan Pencernaan",
    title: "Mengatasi Maag dan GERD: Pola Makan serta Waktu Minum Obat",
    readTime: "5 mnt baca",
    author: "apt. Dewi Lestari, S.Farm.",
    summary:
      "Memahami perbedaan antasida dan penghambat asam lambung agar keluhan perih di ulu hati cepat mereda.",
    body: [
      "Keluhan perih di ulu hati, mual, dan sensasi panas di dada akibat naiknya asam lambung (GERD) sering kambuh ketika jadwal makan tidak teratur atau setelah mengonsumsi makanan tinggi lemak dan kafein. Mengatur porsi makan lebih kecil tetapi sering dapat membantu meringankan tekanan pada katup lambung.",
      "Dari sisi terapi obat, antasida bekerja cepat menetralkan asam lambung yang sudah terbentuk dan umumnya dikonsumsi 1 jam sesudah makan atau saat gejala muncul. Sementara itu, obat golongan penghambat pompa proton (PPI) seperti omeprazole sebaiknya diminum 30–60 menit sebelum sarapan agar bekerja optimal sepanjang hari.",
      "Hindari langsung berbaring minimal 2 hingga 3 jam setelah makan malam, dan segera hubungi apoteker atau dokter apabila keluhan disertai muntah berulang, sulit menelan, atau penurunan berat badan tanpa sebab yang jelas.",
    ],
  },
];

// ============================================================================
const INITIAL_PRODUCT_REVIEWS = [
  {
    id: "REV-01",
    medName: "Amoxicillin Trihydrate 500mg",
    buyerName: "Bimo Santoso",
    rating: 5,
    tags: ["Pengiriman Cepat", "Kemasan Aman"],
    comment:
      "Antibiotik tersegel rapi dan sesuai resep dokter. Verifikasi apoteker tidak sampai 3 menit.",
    date: "05 Des 2026",
    photo: "pixel-pkg-1",
  },
  {
    id: "REV-02",
    medName: "Amoxicillin Trihydrate 500mg",
    buyerName: "Nadia Kusuma",
    rating: 5,
    tags: ["Apoteker Ramah"],
    comment:
      "Dapat panduan jadwal minum tiap 8 jam dari apoteker, sangat membantu.",
    date: "02 Des 2026",
    photo: "",
  },
  {
    id: "REV-03",
    medName: "Paracetamol 500mg Extra",
    buyerName: "Siti Aminah",
    rating: 5,
    tags: ["Pengiriman Cepat", "Kemasan Aman"],
    comment:
      "Demam anak muda langsung turun, kurir sampai rumah dalam 15 menit dengan box aman.",
    date: "04 Des 2026",
    photo: "pixel-pkg-2",
  },
  {
    id: "REV-04",
    medName: "Paracetamol 500mg Extra",
    buyerName: "Bagas Pratama",
    rating: 4,
    tags: ["Aplikasi Mudah"],
    comment:
      "Harga terjangkau dan tanggal kedaluwarsa masih sangat panjang (2028).",
    date: "01 Des 2026",
    photo: "",
  },
  {
    id: "REV-05",
    medName: "Enervon-C Active Tablet",
    buyerName: "Rendra Wijaya",
    rating: 5,
    tags: ["Kemasan Aman", "Aplikasi Mudah"],
    comment: "Botol tersegel plastik utuh dan dapat bonus bubble wrap tebal.",
    date: "03 Des 2026",
    photo: "pixel-pkg-3",
  },
  {
    id: "REV-06",
    medName: "Amlodipine 5mg",
    buyerName: "H. Slamet Riyadi",
    rating: 5,
    tags: ["Apoteker Ramah", "Pengiriman Cepat"],
    comment:
      "Sangat terbantu dengan fitur pengingat beli ulang obat hipertensi rutin tiap bulan.",
    date: "04 Des 2026",
    photo: "pixel-pkg-4",
  },
  {
    id: "REV-07",
    medName: "Acnes Sealing Jell 18g",
    buyerName: "Clarissa Putri",
    rating: 5,
    tags: ["Kemasan Aman"],
    comment:
      "Gel jerawat original BPOM, kemasan tube mulus tidak penyok sama sekali.",
    date: "02 Des 2026",
    photo: "pixel-pkg-5",
  },
  {
    id: "REV-08",
    medName: "CDR Fortos Kalsium + Vit D",
    buyerName: "Ibu Hartini",
    rating: 5,
    tags: ["Pengiriman Cepat", "Kemasan Aman"],
    comment:
      "Praktis untuk menjaga kekuatan tulang lansia, rasa jeruknya segar dan tidak enek.",
    date: "01 Des 2026",
    photo: "",
  },
  {
    id: "REV-09",
    medName: "OBH Combi Batuk Berdahak 100ml",
    buyerName: "Dimas Saputra",
    rating: 5,
    tags: ["Kemasan Aman", "Pengiriman Cepat"],
    comment:
      "Botol sirup dibungkus pelindung khusus anti pecah, aman sampai alamat desa.",
    date: "03 Des 2026",
    photo: "pixel-pkg-6",
  },
  {
    id: "REV-10",
    medName: "Blackmores Vitamin D3 1000 IU",
    buyerName: "Maya Anggraini",
    rating: 5,
    tags: ["Apoteker Ramah", "Aplikasi Mudah"],
    comment:
      "Softgel asli bersegel resmi, membantu daya tahan tubuh saat musim hujan.",
    date: "02 Des 2026",
    photo: "pixel-pkg-3",
  },
  {
    id: "REV-11",
    medName: "Simvastatin 10mg",
    buyerName: "Pak Hendarto",
    rating: 5,
    tags: ["Apoteker Ramah"],
    comment:
      "Apoteker mengingatkan untuk diminum malam hari sebelum tidur, pelayanan profesional.",
    date: "30 Nov 2026",
    photo: "",
  },
  {
    id: "REV-12",
    medName: "Promag Tablet Kunyah",
    buyerName: "Rizky Ramadhan",
    rating: 4,
    tags: ["Pengiriman Cepat"],
    comment:
      "Langsung meredakan perih lambung saat lembur malam, kurir 24 jam sangat menolong.",
    date: "04 Des 2026",
    photo: "pixel-pkg-2",
  },
  {
    id: "REV-13",
    medName: "Cetirizine HCl 10mg",
    buyerName: "Dewi Puspita",
    rating: 5,
    tags: ["Kemasan Aman", "Aplikasi Mudah"],
    comment:
      "Alergi debu cepat reda dan tidak terlalu menyebabkan kantuk berlebihan.",
    date: "01 Des 2026",
    photo: "",
  },
  {
    id: "REV-14",
    medName: "Neurobion Forte Pink",
    buyerName: "Fajar Nugroho",
    rating: 5,
    tags: ["Pengiriman Cepat", "Kemasan Aman"],
    comment:
      "Kesemutan di tangan berkurang setelah rutin konsumsi sesuai anjuran apoteker.",
    date: "03 Des 2026",
    photo: "pixel-pkg-1",
  },
];

function PixelArtReviewPhoto({ photoKey, className = "w-24 h-20" }) {
  if (!photoKey) return null;
  if (!String(photoKey).startsWith("pixel-pkg-")) {
    return (
      <img
        src={photoKey}
        alt="Foto paket diterima"
        className={`${className} object-cover rounded-lg border-2 border-[#111111]`}
      />
    );
  }
  const palettes = {
    "pixel-pkg-1": {
      bg: "#9CD5E8",
      box: "#FFD166",
      accent: "#52C498",
      label: "PAKET OK",
    },
    "pixel-pkg-2": {
      bg: "#52C498",
      box: "#FFFFFF",
      accent: "#EF4444",
      label: "SEGEL BPOM",
    },
    "pixel-pkg-3": {
      bg: "#FFD166",
      box: "#9CD5E8",
      accent: "#111111",
      label: "BOTOL UTUH",
    },
    "pixel-pkg-4": {
      bg: "#D1FAE5",
      box: "#FFD166",
      accent: "#006c4d",
      label: "RESEP AMAN",
    },
    "pixel-pkg-5": {
      bg: "#FCE7F3",
      box: "#FFFFFF",
      accent: "#EC4899",
      label: "RAPI 100%",
    },
    "pixel-pkg-6": {
      bg: "#E0F2FE",
      box: "#52C498",
      accent: "#FFD166",
      label: "ANTI PECAH",
    },
  };
  const pal = palettes[photoKey] || palettes["pixel-pkg-1"];
  return (
    <svg
      viewBox="0 0 120 90"
      shapeRendering="crispEdges"
      className={`${className} rounded-lg border-2 border-[#111111] shadow-[2px_2px_0px_#111111]`}
      fill="none"
    >
      <rect x="0" y="0" width="120" height="90" fill={pal.bg} />
      {/* Meja */}
      <rect x="0" y="64" width="120" height="26" fill="#F8FAFC" />
      <rect x="0" y="62" width="120" height="4" fill="#111111" />
      {/* Kardus Paket Click.Obat */}
      <rect
        x="24"
        y="24"
        width="52"
        height="42"
        fill={pal.box}
        stroke="#111111"
        strokeWidth="3"
      />
      <rect
        x="24"
        y="24"
        width="52"
        height="10"
        fill={pal.accent}
        stroke="#111111"
        strokeWidth="2"
      />
      {/* Lakban Segel */}
      <rect x="44" y="24" width="12" height="42" fill="#FFFFFF" opacity="0.7" />
      {/* Strip Obat di Samping */}
      <rect
        x="82"
        y="34"
        width="24"
        height="32"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="3"
      />
      <rect x="88" y="40" width="5" height="6" fill={pal.accent} />
      <rect x="96" y="40" width="5" height="6" fill={pal.accent} />
      <rect x="88" y="50" width="5" height="6" fill={pal.accent} />
      <rect x="96" y="50" width="5" height="6" fill={pal.accent} />
      {/* Stiker Verified */}
      <rect x="8" y="8" width="64" height="14" fill="#111111" />
      <text
        x="13"
        y="18"
        fontSize="8"
        fontWeight="900"
        fontFamily="monospace"
        fill="#FFD166"
      >
        {pal.label}
      </text>
    </svg>
  );
}

function PixelArtVoiceBubble({
  durationSec = 4,
  audioUrl = null,
  isMine = false,
}) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);
  const safeDur = Math.max(1, Number(durationSec) || 4);

  useEffect(() => {
    if (!playing) return;
    if (audioUrl) {
      try {
        const audio = new Audio(audioUrl);
        audioRef.current = audio;
        audio.onended = () => {
          setPlaying(false);
          setProgress(0);
        };
        audio.play().catch(() => {});
      } catch {}
    }
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = (Date.now() - start) / 1000;
      const pct = Math.min(100, (elapsed / safeDur) * 100);
      setProgress(pct);
      if (elapsed >= safeDur) {
        setPlaying(false);
        setProgress(0);
        clearInterval(timer);
      }
    }, 120);
    return () => {
      clearInterval(timer);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [playing, audioUrl, safeDur]);

  const bars = [35, 65, 90, 50, 80, 100, 60, 85, 45, 70];
  const mins = String(Math.floor(safeDur / 60)).padStart(2, "0");
  const secs = String(safeDur % 60).padStart(2, "0");

  return (
    <div
      className={`mt-1 flex items-center gap-2.5 p-2 rounded-xl border-2 border-[#111111] shadow-[2px_2px_0px_#111111] ${
        isMine ? "bg-white" : "bg-[#FFD166]"
      }`}
    >
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Jeda pesan suara" : "Putar pesan suara"}
        className="w-9 h-9 shrink-0 rounded-lg border-2 border-[#111111] bg-[#111111] text-[#FFD166] font-extrabold text-xs flex items-center justify-center shadow-[2px_2px_0px_#52C498]"
      >
        {playing ? "❚❚" : "▶"}
      </button>
      <div className="flex items-end gap-1 h-6 flex-1 min-w-[96px]">
        {bars.map((h, idx) => {
          const active = progress >= ((idx + 1) / bars.length) * 100;
          return (
            <span
              key={idx}
              style={{ height: `${h}%` }}
              className={`w-2 border border-[#111111] transition-colors ${
                active ? "bg-[#006c4d]" : playing ? "bg-[#52C498]" : "bg-white"
              }`}
            />
          );
        })}
      </div>
      <span className="font-mono text-[10px] font-extrabold px-1.5 py-0.5 rounded border border-[#111111] bg-white text-[#111111] shrink-0">
        {mins}:{secs}
      </span>
    </div>
  );
}

function PixelArtChatSimSvg({
  simKey = "sim-patient-pkg",
  className = "w-full h-32",
}) {
  const isGuide = simKey === "sim-med-guide";
  return (
    <svg
      viewBox="0 0 180 110"
      className={className}
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="180" height="110" fill={isGuide ? "#9CD5E8" : "#FFD166"} />
      {/* Grid piksel latar */}
      <rect x="0" y="88" width="180" height="22" fill="#52C498" />
      <rect x="0" y="86" width="180" height="4" fill="#111111" />
      {/* Kotak Obat / Panduan Pixel Art */}
      <rect
        x="22"
        y="24"
        width="66"
        height="58"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="4"
      />
      <rect
        x="22"
        y="24"
        width="66"
        height="14"
        fill={isGuide ? "#52C498" : "#EF4444"}
        stroke="#111111"
        strokeWidth="4"
      />
      <rect x="30" y="46" width="50" height="6" fill="#111111" />
      <rect x="30" y="56" width="38" height="5" fill="#64748B" />
      <rect x="30" y="66" width="44" height="5" fill="#10B981" />
      {/* Simbol Medis Pixel */}
      <rect
        x="108"
        y="22"
        width="52"
        height="60"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="4"
      />
      <rect x="128" y="32" width="12" height="28" fill="#EF4444" />
      <rect x="120" y="40" width="28" height="12" fill="#EF4444" />
      <rect
        x="116"
        y="66"
        width="36"
        height="8"
        fill="#FFD166"
        stroke="#111111"
        strokeWidth="2"
      />
      {/* Bintang / Highlight Piksel */}
      <rect x="12" y="10" width="6" height="6" fill="#111111" />
      <rect x="162" y="10" width="6" height="6" fill="#FFFFFF" />
    </svg>
  );
}

function PixelArtChatPhoto({
  imageUrl = null,
  simPhotoKey = null,
  fileName = "Foto Lampiran",
  onZoom,
}) {
  const payload = { imageUrl, simPhotoKey, fileName };
  return (
    <div className="mt-1.5 relative inline-block max-w-[220px] p-1.5 rounded-xl border-2 border-[#111111] bg-white shadow-[3px_3px_0px_#111111]">
      <div
        onClick={() => onZoom?.(payload)}
        className="relative overflow-hidden rounded-lg border-2 border-[#111111] bg-[#F8FAFC] cursor-pointer"
      >
        {simPhotoKey ? (
          <PixelArtChatSimSvg simKey={simPhotoKey} className="w-[196px] h-28" />
        ) : (
          <img
            src={imageUrl}
            alt={fileName}
            className="w-full max-h-[160px] object-cover"
          />
        )}
        <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-[#111111] text-[#FFD166] font-mono text-[9px] font-extrabold">
          {simPhotoKey ? "PIXEL ART" : "PIXEL IMG"}
        </span>
      </div>
      <div className="mt-1 flex items-center justify-between gap-2 text-[10px] font-extrabold">
        <span className="truncate text-[#111111]">{fileName}</span>
        {onZoom && (
          <button
            type="button"
            onClick={() => onZoom(payload)}
            className="shrink-0 underline text-[#006c4d]"
          >
            Lihat
          </button>
        )}
      </div>
    </div>
  );
}

// 4. INLINE SVG ICON SYSTEM
// ============================================================================
function Icon({ name, className = "w-5 h-5" }) {
  const props = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.6,
    strokeLinecap: "square",
    strokeLinejoin: "miter",
  };

  switch (name) {
    case "logo":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M12 8v8" />
          <path d="M8 12h8" />
        </svg>
      );
    case "logout":
      return (
        <svg {...props}>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      );
    case "camera":
      return (
        <svg {...props}>
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      );
    case "mic":
      return (
        <svg {...props}>
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="22" />
        </svg>
      );
    case "pill":
      return (
        <svg {...props}>
          <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
          <path d="m8.5 8.5 7 7" />
        </svg>
      );
    case "cart":
      return (
        <svg {...props}>
          <circle cx="8" cy="21" r="1" />
          <circle cx="19" cy="21" r="1" />
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </svg>
      );
    case "rx":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M9 15h6" />
          <path d="M12 12v6" />
        </svg>
      );
    case "chat":
      return (
        <svg {...props}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "map":
      return (
        <svg {...props}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "user":
      return (
        <svg {...props}>
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case "book":
      return (
        <svg {...props}>
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      );
    case "shield":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "chart":
      return (
        <svg {...props}>
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      );
    case "box":
      return (
        <svg {...props}>
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      );
    case "camera":
      return (
        <svg {...props}>
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      );
    case "mic":
      return (
        <svg {...props}>
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="22" />
        </svg>
      );
    case "lock":
      return (
        <svg {...props}>
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case "hub":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <circle cx="19" cy="5" r="2" />
          <circle cx="5" cy="19" r="2" />
          <circle cx="5" cy="5" r="2" />
          <path d="m14.2 9.8 3.4-3.4" />
          <path d="m6.4 17.6 3.4-3.4" />
          <path d="m6.4 6.4 3.4 3.4" />
        </svg>
      );
    case "settings":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" />
        </svg>
      );
    case "plus":
      return (
        <svg {...props}>
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </svg>
      );
    case "edit":
      return (
        <svg {...props}>
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      );
    case "trash":
      return (
        <svg {...props}>
          <path d="M3 6h18" />
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
        </svg>
      );
    case "search":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );
    case "check":
      return (
        <svg {...props}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      );
    case "x":
      return (
        <svg {...props}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      );
    case "menu":
      return (
        <svg {...props}>
          <line x1="4" x2="20" y1="12" y2="12" />
          <line x1="4" x2="20" y1="6" y2="6" />
          <line x1="4" x2="20" y1="18" y2="18" />
        </svg>
      );
    case "upload":
      return (
        <svg {...props}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" x2="12" y1="3" y2="15" />
        </svg>
      );
    case "file":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" x2="16" y1="13" y2="13" />
          <line x1="8" x2="16" y1="17" y2="17" />
        </svg>
      );
    case "download":
      return (
        <svg {...props}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" x2="12" y1="15" y2="3" />
        </svg>
      );
    case "refresh":
      return (
        <svg {...props}>
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      );
    case "truck":
      return (
        <svg {...props}>
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
          <path d="M15 18H9" />
          <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
          <circle cx="17" cy="18" r="2" />
          <circle cx="7" cy="18" r="2" />
        </svg>
      );
    case "bell":
      return (
        <svg {...props}>
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      );
    case "clock":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case "send":
      return (
        <svg {...props}>
          <line x1="22" x2="11" y1="2" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

// ============================================================================
// 4B. PIXEL ART NEO-BRUTALISM PRODUCT ILLUSTRATIONS (KATALOG OBAT)
// ============================================================================
function NeoIllustration({ type = "pill", className = "w-full h-28" }) {
  switch (type) {
    case "antibiotic":
      return (
        <svg
          viewBox="0 0 180 100"
          shapeRendering="crispEdges"
          className={className}
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="92"
            rx="10"
            fill="#9CD5E8"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect x="14" y="14" width="8" height="8" fill="#FFFFFF" />
          <rect x="26" y="14" width="8" height="8" fill="#FFD166" />
          {/* Kapsul Pixel */}
          <rect
            x="46"
            y="32"
            width="44"
            height="32"
            fill="#EF4444"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="90"
            y="32"
            width="44"
            height="32"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect x="54" y="38" width="14" height="6" fill="#FCA5A5" />
          <rect x="112" y="38" width="12" height="6" fill="#CBD5E1" />
          {/* Badge RX */}
          <rect x="14" y="70" width="52" height="18" fill="#111111" />
          <text
            x="20"
            y="83"
            fontSize="9"
            fontWeight="900"
            fontFamily="monospace"
            fill="#FFD166"
          >
            RX-ONLY
          </text>
          <rect
            x="146"
            y="14"
            width="20"
            height="20"
            fill="#FFD166"
            stroke="#111111"
            strokeWidth="3"
          />
          <rect x="154" y="18" width="4" height="12" fill="#111111" />
          <rect x="150" y="22" width="12" height="4" fill="#111111" />
        </svg>
      );
    case "painkiller":
      return (
        <svg
          viewBox="0 0 180 100"
          shapeRendering="crispEdges"
          className={className}
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="92"
            rx="10"
            fill="#FFD166"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Blister Strip Pixel */}
          <rect
            x="42"
            y="16"
            width="96"
            height="68"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="4"
          />
          {[54, 84, 114].map((x) => (
            <React.Fragment key={x}>
              <rect
                x={x}
                y="26"
                width="14"
                height="14"
                fill="#52C498"
                stroke="#111111"
                strokeWidth="3"
              />
              <rect
                x={x}
                y="56"
                width="14"
                height="14"
                fill="#52C498"
                stroke="#111111"
                strokeWidth="3"
              />
            </React.Fragment>
          ))}
          <rect
            x="14"
            y="22"
            width="14"
            height="14"
            fill="#EF4444"
            stroke="#111111"
            strokeWidth="3"
          />
          <rect
            x="152"
            y="64"
            width="14"
            height="14"
            fill="#9CD5E8"
            stroke="#111111"
            strokeWidth="3"
          />
        </svg>
      );
    case "vitamin":
      return (
        <svg
          viewBox="0 0 180 100"
          shapeRendering="crispEdges"
          className={className}
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="92"
            rx="10"
            fill="#52C498"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Botol Vitamin Pixel */}
          <rect
            x="64"
            y="28"
            width="52"
            height="58"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="72"
            y="14"
            width="36"
            height="14"
            fill="#FFD166"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="72"
            y="44"
            width="36"
            height="26"
            fill="#FFD166"
            stroke="#111111"
            strokeWidth="3"
          />
          <text
            x="79"
            y="61"
            fontSize="11"
            fontWeight="900"
            fontFamily="monospace"
            fill="#111111"
          >
            VIT
          </text>
          <rect
            x="24"
            y="34"
            width="12"
            height="12"
            fill="#FFD166"
            stroke="#111111"
            strokeWidth="2"
          />
          <rect
            x="142"
            y="38"
            width="14"
            height="14"
            fill="#9CD5E8"
            stroke="#111111"
            strokeWidth="2"
          />
        </svg>
      );
    case "heart":
      return (
        <svg
          viewBox="0 0 180 100"
          shapeRendering="crispEdges"
          className={className}
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="92"
            rx="10"
            fill="#FEE2E2"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Pixel Heart */}
          <rect
            x="64"
            y="26"
            width="18"
            height="14"
            fill="#EF4444"
            stroke="#111111"
            strokeWidth="2"
          />
          <rect
            x="98"
            y="26"
            width="18"
            height="14"
            fill="#EF4444"
            stroke="#111111"
            strokeWidth="2"
          />
          <rect
            x="58"
            y="38"
            width="64"
            height="18"
            fill="#EF4444"
            stroke="#111111"
            strokeWidth="2"
          />
          <rect
            x="70"
            y="56"
            width="40"
            height="14"
            fill="#EF4444"
            stroke="#111111"
            strokeWidth="2"
          />
          <rect
            x="82"
            y="70"
            width="16"
            height="10"
            fill="#EF4444"
            stroke="#111111"
            strokeWidth="2"
          />
          {/* ECG Pixel */}
          <rect x="18" y="48" width="32" height="6" fill="#111111" />
          <rect x="130" y="48" width="32" height="6" fill="#111111" />
        </svg>
      );
    case "skincare":
      return (
        <svg
          viewBox="0 0 180 100"
          shapeRendering="crispEdges"
          className={className}
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="92"
            rx="10"
            fill="#E0F2FE"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Pixel Tube */}
          <rect
            x="66"
            y="18"
            width="48"
            height="52"
            fill="#52C498"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="78"
            y="70"
            width="24"
            height="14"
            fill="#FFD166"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="78"
            y="34"
            width="24"
            height="18"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2"
          />
          <rect
            x="136"
            y="24"
            width="14"
            height="14"
            fill="#FFD166"
            stroke="#111111"
            strokeWidth="2"
          />
        </svg>
      );
    case "syrup":
      return (
        <svg
          viewBox="0 0 180 100"
          shapeRendering="crispEdges"
          className={className}
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="92"
            rx="10"
            fill="#FEF3C7"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Botol Sirup Batuk OBH */}
          <rect
            x="68"
            y="28"
            width="44"
            height="58"
            fill="#B45309"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect x="76" y="14" width="28" height="14" fill="#111111" />
          <rect
            x="74"
            y="44"
            width="32"
            height="26"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2"
          />
          <text
            x="79"
            y="61"
            fontSize="10"
            fontWeight="900"
            fontFamily="monospace"
            fill="#111111"
          >
            OBH
          </text>
          {/* Sendok Takar Pixel */}
          <rect
            x="128"
            y="64"
            width="32"
            height="10"
            fill="#9CD5E8"
            stroke="#111111"
            strokeWidth="3"
          />
          <rect
            x="22"
            y="24"
            width="14"
            height="14"
            fill="#52C498"
            stroke="#111111"
            strokeWidth="3"
          />
        </svg>
      );
    case "softgel":
      return (
        <svg
          viewBox="0 0 180 100"
          shapeRendering="crispEdges"
          className={className}
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="92"
            rx="10"
            fill="#DBEAFE"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Matahari Vitamin D3 */}
          <rect
            x="20"
            y="18"
            width="26"
            height="26"
            fill="#FBBF24"
            stroke="#111111"
            strokeWidth="3"
          />
          <rect
            x="56"
            y="34"
            width="38"
            height="24"
            fill="#F59E0B"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="102"
            y="48"
            width="38"
            height="24"
            fill="#FBBF24"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect x="130" y="16" width="34" height="20" fill="#111111" />
          <text
            x="137"
            y="30"
            fontSize="10"
            fontWeight="900"
            fontFamily="monospace"
            fill="#FFD166"
          >
            D3
          </text>
        </svg>
      );
    case "cholesterol":
      return (
        <svg
          viewBox="0 0 180 100"
          shapeRendering="crispEdges"
          className={className}
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="92"
            rx="10"
            fill="#1E293B"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Bulan Sabit Malam (Simvastatin diminum malam) */}
          <rect
            x="22"
            y="18"
            width="24"
            height="24"
            fill="#FFD166"
            stroke="#111111"
            strokeWidth="3"
          />
          <rect x="32" y="22" width="14" height="14" fill="#1E293B" />
          {/* Grafik Penurun LDL */}
          <rect
            x="64"
            y="28"
            width="90"
            height="54"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="3"
          />
          <rect x="74" y="38" width="18" height="10" fill="#EF4444" />
          <rect x="96" y="48" width="18" height="10" fill="#F59E0B" />
          <rect x="118" y="60" width="24" height="12" fill="#10B981" />
          <text
            x="74"
            y="74"
            fontSize="9"
            fontWeight="900"
            fontFamily="monospace"
            fill="#111111"
          >
            LDL ↓
          </text>
        </svg>
      );
    case "stomach":
      return (
        <svg
          viewBox="0 0 180 100"
          shapeRendering="crispEdges"
          className={className}
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="92"
            rx="10"
            fill="#DCFCE7"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Tablet Kunyah Lambung / Promag */}
          <rect
            x="52"
            y="24"
            width="76"
            height="52"
            fill="#52C498"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="64"
            y="34"
            width="52"
            height="32"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="3"
          />
          <text
            x="71"
            y="54"
            fontSize="11"
            fontWeight="900"
            fontFamily="monospace"
            fill="#111111"
          >
            MAAG
          </text>
          <rect
            x="18"
            y="62"
            width="16"
            height="16"
            fill="#FFD166"
            stroke="#111111"
            strokeWidth="3"
          />
          <rect
            x="146"
            y="22"
            width="16"
            height="16"
            fill="#9CD5E8"
            stroke="#111111"
            strokeWidth="3"
          />
        </svg>
      );
    case "allergy":
      return (
        <svg
          viewBox="0 0 180 100"
          shapeRendering="crispEdges"
          className={className}
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="92"
            rx="10"
            fill="#E0E7FF"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Perisai Anti-Alergi Cetirizine */}
          <rect
            x="66"
            y="20"
            width="48"
            height="58"
            fill="#9CD5E8"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="76"
            y="34"
            width="28"
            height="24"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2"
          />
          <text
            x="79"
            y="50"
            fontSize="9"
            fontWeight="900"
            fontFamily="monospace"
            fill="#111111"
          >
            ALRG
          </text>
          <rect
            x="26"
            y="30"
            width="16"
            height="16"
            fill="#EF4444"
            stroke="#111111"
            strokeWidth="3"
          />
          <rect
            x="138"
            y="56"
            width="16"
            height="16"
            fill="#FFD166"
            stroke="#111111"
            strokeWidth="3"
          />
        </svg>
      );
    case "neuro":
      return (
        <svg
          viewBox="0 0 180 100"
          shapeRendering="crispEdges"
          className={className}
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="92"
            rx="10"
            fill="#FCE7F3"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Tablet Pink Neurobion + Kilatan Saraf */}
          <rect
            x="42"
            y="28"
            width="42"
            height="42"
            fill="#EC4899"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="96"
            y="28"
            width="42"
            height="42"
            fill="#F472B6"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="52"
            y="40"
            width="22"
            height="16"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2"
          />
          <text
            x="54"
            y="52"
            fontSize="9"
            fontWeight="900"
            fontFamily="monospace"
            fill="#111111"
          >
            B12
          </text>
          <rect
            x="110"
            y="38"
            width="14"
            height="22"
            fill="#FFD166"
            stroke="#111111"
            strokeWidth="2"
          />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 180 100"
          shapeRendering="crispEdges"
          className={className}
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="92"
            rx="10"
            fill="#F3E8FF"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="68"
            y="16"
            width="44"
            height="68"
            fill="#FFD166"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="76"
            y="34"
            width="28"
            height="24"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2"
          />
          <text
            x="82"
            y="50"
            fontSize="11"
            fontWeight="900"
            fontFamily="monospace"
            fill="#111111"
          >
            Ca
          </text>
          <rect
            x="26"
            y="52"
            width="16"
            height="16"
            fill="#52C498"
            stroke="#111111"
            strokeWidth="3"
          />
          <rect
            x="138"
            y="32"
            width="16"
            height="16"
            fill="#9CD5E8"
            stroke="#111111"
            strokeWidth="3"
          />
        </svg>
      );
  }
}

// ============================================================================
// 4C. PIXEL ART NEO-BRUTALISM ARTICLE ILLUSTRATIONS
// ============================================================================
function PixelArtArticleIllustration({
  articleId,
  stage = "ondelivery",
  className = "w-full h-36",
}) {
  if (articleId === "ART-01") {
    // Pixel Art: Kapsul Antibiotik + Jam Jadwal + Perisai
    return (
      <svg
        viewBox="0 0 240 120"
        shapeRendering="crispEdges"
        className={className}
        fill="none"
      >
        <rect
          x="4"
          y="4"
          width="232"
          height="112"
          rx="10"
          fill="#9CD5E8"
          stroke="#111111"
          strokeWidth="4"
        />
        {/* Pixel Grid Accents */}
        <rect x="16" y="16" width="8" height="8" fill="#FFFFFF" />
        <rect x="32" y="16" width="8" height="8" fill="#FFD166" />
        <rect
          x="208"
          y="88"
          width="12"
          height="12"
          fill="#52C498"
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Pixel Capsule */}
        <rect
          x="52"
          y="42"
          width="52"
          height="36"
          fill="#EF4444"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="104"
          y="42"
          width="52"
          height="36"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect x="60" y="50" width="16" height="6" fill="#FCA5A5" />
        <rect x="132" y="50" width="12" height="6" fill="#CBD5E1" />
        {/* Pixel Clock / 8H Badge */}
        <rect
          x="168"
          y="24"
          width="44"
          height="44"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect x="188" y="32" width="4" height="16" fill="#111111" />
        <rect x="188" y="44" width="14" height="4" fill="#111111" />
        {/* Pixel Label */}
        <rect x="16" y="88" width="96" height="18" fill="#111111" />
        <text
          x="24"
          y="101"
          fontSize="10"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFD166"
        >
          HABISKAN 3X1
        </text>
      </svg>
    );
  }

  if (articleId === "ART-02") {
    // Pixel Art: Paracetamol vs Ibuprofen
    return (
      <svg
        viewBox="0 0 240 120"
        shapeRendering="crispEdges"
        className={className}
        fill="none"
      >
        <rect
          x="4"
          y="4"
          width="232"
          height="112"
          rx="10"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="4"
        />
        {/* Tablet Kiri (Paracetamol) */}
        <rect
          x="28"
          y="32"
          width="54"
          height="54"
          fill="#52C498"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect x="38" y="42" width="10" height="10" fill="#FFFFFF" />
        <rect x="34" y="64" width="42" height="14" fill="#111111" />
        <text
          x="39"
          y="74"
          fontSize="9"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFFFFF"
        >
          PARA
        </text>
        {/* Pixel VS */}
        <rect x="100" y="44" width="40" height="30" fill="#111111" />
        <text
          x="110"
          y="64"
          fontSize="14"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFD166"
        >
          VS
        </text>
        {/* Tablet Kanan (Ibuprofen) */}
        <rect
          x="158"
          y="32"
          width="54"
          height="54"
          fill="#EF4444"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect x="168" y="42" width="10" height="10" fill="#FCA5A5" />
        <rect x="164" y="64" width="42" height="14" fill="#111111" />
        <text
          x="169"
          y="74"
          fontSize="9"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFFFFF"
        >
          IBUP
        </text>
      </svg>
    );
  }

  if (articleId === "catalog-pixel") {
    // Pixel Art: Etalase Katalog Obat & Vitamin
    return (
      <svg
        viewBox="0 0 240 120"
        shapeRendering="crispEdges"
        className={className}
        fill="none"
      >
        <rect
          x="4"
          y="4"
          width="232"
          height="112"
          rx="10"
          fill="#9CD5E8"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="24"
          y="26"
          width="44"
          height="68"
          fill="#52C498"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="34"
          y="38"
          width="24"
          height="24"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="86"
          y="34"
          width="68"
          height="60"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="114" y="44" width="12" height="40" fill="#EF4444" />
        <rect x="100" y="58" width="40" height="12" fill="#EF4444" />
        <rect
          x="172"
          y="26"
          width="44"
          height="68"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="182" y="46" width="24" height="24" fill="#111111" />
        <text
          x="186"
          y="62"
          fontSize="9"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFD166"
        >
          RX
        </text>
      </svg>
    );
  }

  if (articleId === "cart-pixel") {
    // Pixel Art: Keranjang Belanja Obat
    return (
      <svg
        viewBox="0 0 240 120"
        shapeRendering="crispEdges"
        className={className}
        fill="none"
      >
        <rect
          x="4"
          y="4"
          width="232"
          height="112"
          rx="10"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="64"
          y="36"
          width="112"
          height="48"
          fill="#52C498"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect x="52" y="24" width="20" height="14" fill="#111111" />
        <rect
          x="80"
          y="48"
          width="28"
          height="18"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="124"
          y="48"
          width="32"
          height="18"
          fill="#EF4444"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect x="76" y="88" width="18" height="18" fill="#111111" />
        <rect x="146" y="88" width="18" height="18" fill="#111111" />
      </svg>
    );
  }

  if (articleId === "rx-pixel") {
    // Pixel Art: Resep Dokter Digital Terverifikasi
    return (
      <svg
        viewBox="0 0 240 120"
        shapeRendering="crispEdges"
        className={className}
        fill="none"
      >
        <rect
          x="4"
          y="4"
          width="232"
          height="112"
          rx="10"
          fill="#E0F2FE"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="66"
          y="18"
          width="108"
          height="84"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="82"
          y="30"
          width="32"
          height="22"
          fill="#EF4444"
          stroke="#111111"
          strokeWidth="2"
        />
        <text
          x="89"
          y="45"
          fontSize="12"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFFFFF"
        >
          Rx
        </text>
        <rect x="82" y="62" width="76" height="8" fill="#111111" />
        <rect x="82" y="78" width="54" height="8" fill="#52C498" />
        <rect
          x="152"
          y="66"
          width="32"
          height="32"
          fill="#10B981"
          stroke="#111111"
          strokeWidth="3"
        />
        <text x="161" y="87" fontSize="14" fontWeight="900" fill="#111111">
          ✓
        </text>
      </svg>
    );
  }

  if (articleId === "gta-gps-pixel") {
    // Denah Peta Pelacakan GPS Kompleks & Detail Skala 1 Kabupaten (Pixel Art GTA VI)
    const isPacked = stage === "packed";
    const isCompleted = stage === "completed";
    const courierX = isPacked ? 56 : isCompleted ? 542 : 302;
    const courierY = isPacked ? 154 : isCompleted ? 62 : 150;

    return (
      <svg
        viewBox="-160 -90 960 500"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="crispEdges"
        className={className}
        fill="none"
      >
        {/* Latar Wilayah Sekitar Skala 500 KM (Utara, Selatan, Barat, Timur) */}
        <rect x="-320" y="-180" width="1280" height="680" fill="#0F172A" />
        {/* Wilayah Sekitar Utara (-180..4): Pegunungan, Bendungan, Bandara & Tol Lintas */}
        <rect x="-320" y="-180" width="1280" height="184" fill="#14532D" />
        {/* Puncak Pegunungan & Hutan Pinus Utara */}
        <rect
          x="-288"
          y="-160"
          width="136"
          height="74"
          fill="#166534"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="-256"
          y="-144"
          width="38"
          height="24"
          fill="#CBD5E1"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="-130"
          y="-154"
          width="124"
          height="68"
          fill="#15803D"
          stroke="#111111"
          strokeWidth="3"
        />
        {/* Bendungan & Waduk Utara */}
        <rect
          x="18"
          y="-158"
          width="134"
          height="72"
          fill="#0284C7"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="44" y="-138" width="46" height="10" fill="#7DD3FC" />
        <text
          x="48"
          y="-100"
          fontSize="9"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFFFFF"
        >
          WADUK
        </text>
        {/* Bandara Regional Utara & Runway */}
        <rect
          x="220"
          y="-158"
          width="152"
          height="74"
          fill="#334155"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="234" y="-128" width="124" height="16" fill="#0F172A" />
        <rect x="246" y="-122" width="18" height="4" fill="#FFD166" />
        <rect x="284" y="-122" width="18" height="4" fill="#FFD166" />
        <rect x="322" y="-122" width="18" height="4" fill="#FFD166" />
        <text
          x="242"
          y="-140"
          fontSize="9"
          fontWeight="900"
          fontFamily="monospace"
          fill="#9CD5E8"
        >
          BANDARA UTARA
        </text>
        {/* Kota Satelit & Gerbang Tol */}
        <rect
          x="424"
          y="-158"
          width="164"
          height="74"
          fill="#166534"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="440"
          y="-142"
          width="44"
          height="36"
          fill="#FDE68A"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="498"
          y="-142"
          width="54"
          height="36"
          fill="#9CD5E8"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="640"
          y="-156"
          width="150"
          height="70"
          fill="#22C55E"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="810"
          y="-150"
          width="124"
          height="64"
          fill="#15803D"
          stroke="#111111"
          strokeWidth="3"
        />
        {/* Jalan Tol Lintas Utara + Marka */}
        <rect x="-320" y="-58" width="1280" height="24" fill="#334155" />
        <rect x="-240" y="-48" width="40" height="4" fill="#FFD166" />
        <rect x="-80" y="-48" width="40" height="4" fill="#FFD166" />
        <rect x="80" y="-48" width="40" height="4" fill="#FFD166" />
        <rect x="260" y="-48" width="40" height="4" fill="#FFD166" />
        <rect x="440" y="-48" width="40" height="4" fill="#FFD166" />
        <rect x="660" y="-48" width="40" height="4" fill="#FFD166" />
        <rect x="820" y="-48" width="40" height="4" fill="#FFD166" />
        <rect x="164" y="-180" width="24" height="184" fill="#0F172A" />
        <rect x="384" y="-180" width="24" height="184" fill="#0F172A" />
        <text
          x="-150"
          y="-20"
          fontSize="11"
          fontWeight="900"
          fontFamily="monospace"
          fill="#BBF7D0"
        >
          WILAYAH UTARA • PEGUNUNGAN, WADUK, BANDARA &amp; TOL (500 KM)
        </text>

        {/* Wilayah Sekitar Barat (-320..4): Pabrik Farmasi, Gudang Logistik & Kota Barat */}
        <rect x="-320" y="4" width="324" height="312" fill="#1E293B" />
        <rect
          x="-296"
          y="20"
          width="136"
          height="74"
          fill="#475569"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="-282"
          y="34"
          width="42"
          height="28"
          fill="#9CD5E8"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="-226"
          y="34"
          width="48"
          height="28"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="2"
        />
        <text
          x="-284"
          y="84"
          fontSize="8"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFFFFF"
        >
          PABRIK FARMASI
        </text>
        <rect
          x="-144"
          y="20"
          width="124"
          height="74"
          fill="#334155"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="-128"
          y="34"
          width="38"
          height="28"
          fill="#52C498"
          stroke="#111111"
          strokeWidth="2"
        />
        <text
          x="-132"
          y="84"
          fontSize="8"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FDE68A"
        >
          GUDANG BARAT
        </text>
        <rect
          x="-296"
          y="106"
          width="276"
          height="34"
          fill="#64748B"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="-296"
          y="212"
          width="136"
          height="86"
          fill="#334155"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="-280"
          y="226"
          width="46"
          height="24"
          fill="#EC4899"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="-222"
          y="226"
          width="46"
          height="24"
          fill="#FDE68A"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="-144"
          y="212"
          width="124"
          height="86"
          fill="#0284C7"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="-112" y="242" width="54" height="10" fill="#7DD3FC" />
        <text
          x="-122"
          y="284"
          fontSize="8"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFFFFF"
        >
          DANAU BARAT
        </text>
        <rect x="-320" y="148" width="326" height="34" fill="#0F172A" />
        <rect x="-320" y="192" width="326" height="6" fill="#475569" />
        <text
          x="-284"
          y="128"
          fontSize="11"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FDE68A"
        >
          KOTA &amp; INDUSTRI BARAT (500 KM)
        </text>

        {/* Wilayah Sekitar Timur (636..960): Helipad Medis, Perkebunan & Danau Timur */}
        <rect x="636" y="4" width="324" height="312" fill="#166534" />
        <rect
          x="656"
          y="20"
          width="134"
          height="76"
          fill="#22C55E"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="670"
          y="34"
          width="44"
          height="20"
          fill="#4ADE80"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="724"
          y="34"
          width="50"
          height="20"
          fill="#86EFAC"
          stroke="#111111"
          strokeWidth="2"
        />
        <text
          x="674"
          y="84"
          fontSize="8"
          fontWeight="900"
          fontFamily="monospace"
          fill="#111111"
        >
          KEBUN TEH
        </text>
        {/* Helipad Medis Timur */}
        <rect
          x="806"
          y="20"
          width="128"
          height="76"
          fill="#475569"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="844"
          y="34"
          width="50"
          height="44"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="2"
        />
        <text
          x="862"
          y="64"
          fontSize="22"
          fontWeight="900"
          fontFamily="monospace"
          fill="#111111"
        >
          H
        </text>
        <rect
          x="656"
          y="104"
          width="278"
          height="36"
          fill="#0284C7"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="636" y="148" width="324" height="34" fill="#0F172A" />
        <rect x="656" y="206" width="304" height="110" fill="#0EA5E9" />
        <rect
          x="734"
          y="224"
          width="96"
          height="48"
          fill="#FDE68A"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="752"
          y="236"
          width="28"
          height="22"
          fill="#EF4444"
          stroke="#111111"
          strokeWidth="2"
        />
        <text
          x="668"
          y="126"
          fontSize="11"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFFFFF"
        >
          HELIPAD &amp; AGROWISATA TIMUR (500 KM)
        </text>

        {/* Wilayah Sekitar Selatan (316..500): Pelabuhan, Mercusuar, Pulau & Samudera Selatan */}
        <rect x="-320" y="316" width="1280" height="184" fill="#0369A1" />
        <rect x="-320" y="316" width="540" height="28" fill="#FDE68A" />
        <rect x="192" y="316" width="36" height="184" fill="#0284C7" />
        <rect x="164" y="316" width="24" height="184" fill="#0F172A" />
        <rect x="384" y="316" width="24" height="184" fill="#0F172A" />
        {/* Pulau Barat Selatan + Mercusuar */}
        <rect
          x="-200"
          y="378"
          width="124"
          height="58"
          fill="#22C55E"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="-184"
          y="388"
          width="30"
          height="30"
          fill="#FDE68A"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="-118"
          y="360"
          width="16"
          height="42"
          fill="#EF4444"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="-122"
          y="352"
          width="24"
          height="10"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="2"
        />
        <text
          x="-192"
          y="428"
          fontSize="8"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFFFFF"
        >
          PULAU MERCUSUAR
        </text>
        {/* Kapal Kargo Medis */}
        <rect
          x="268"
          y="382"
          width="66"
          height="18"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="284"
          y="370"
          width="26"
          height="12"
          fill="#52C498"
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Pulau Timur Selatan */}
        <rect
          x="516"
          y="364"
          width="136"
          height="64"
          fill="#22C55E"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="532"
          y="378"
          width="44"
          height="26"
          fill="#15803D"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="590"
          y="382"
          width="46"
          height="26"
          fill="#FDE68A"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect x="700" y="400" width="70" height="10" fill="#7DD3FC" />
        <rect
          x="790"
          y="372"
          width="54"
          height="14"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="2"
        />
        <text
          x="-60"
          y="466"
          fontSize="11"
          fontWeight="900"
          fontFamily="monospace"
          fill="#E0F2FE"
        >
          PESISIR, PULAU MERCUSUAR &amp; SAMUDERA SELATAN (500 KM)
        </text>

        {/* Dasar Wilayah Utama 1 Kabupaten */}
        <rect
          x="4"
          y="4"
          width="632"
          height="312"
          rx="10"
          fill="#1E293B"
          stroke="#111111"
          strokeWidth="4"
        />

        {/* Zona 1: Kec. Kota / Alun-Alun & Grid Jalan Perumahan Barat */}
        <rect x="12" y="14" width="160" height="292" fill="#1E293B" />
        {/* Kompleks Gedung & RSUD Kota */}
        <rect
          x="18"
          y="20"
          width="66"
          height="54"
          fill="#334155"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="26" y="28" width="16" height="16" fill="#9CD5E8" />
        <rect x="48" y="28" width="24" height="30" fill="#64748B" />
        <rect x="26" y="50" width="14" height="14" fill="#FFD166" />
        {/* RSUD Mini Icon */}
        <rect
          x="92"
          y="20"
          width="62"
          height="54"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="118" y="30" width="10" height="26" fill="#EF4444" />
        <rect x="110" y="38" width="26" height="10" fill="#EF4444" />
        <text
          x="103"
          y="68"
          fontSize="8"
          fontWeight="900"
          fontFamily="monospace"
          fill="#111111"
        >
          RSUD
        </text>
        {/* Taman Alun-Alun & Bundaran */}
        <rect
          x="18"
          y="84"
          width="52"
          height="44"
          fill="#22C55E"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect x="28" y="94" width="12" height="12" fill="#15803D" />
        <rect x="48" y="102" width="12" height="12" fill="#4ADE80" />
        {/* Blok Pemukiman & Pertokoan Selatan Kota */}
        <rect
          x="18"
          y="216"
          width="136"
          height="82"
          fill="#334155"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="26"
          y="224"
          width="28"
          height="24"
          fill="#EC4899"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="62"
          y="224"
          width="32"
          height="24"
          fill="#9CD5E8"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="102"
          y="224"
          width="42"
          height="24"
          fill="#FDE68A"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="26"
          y="258"
          width="54"
          height="28"
          fill="#475569"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="88"
          y="258"
          width="56"
          height="28"
          fill="#64748B"
          stroke="#111111"
          strokeWidth="2"
        />

        {/* Zona 2: Sungai Besar Bercabang & 2 Jembatan */}
        <rect x="192" y="6" width="36" height="308" fill="#0284C7" />
        <rect x="200" y="22" width="8" height="26" fill="#7DD3FC" />
        <rect x="206" y="102" width="8" height="24" fill="#7DD3FC" />
        <rect x="202" y="214" width="8" height="32" fill="#7DD3FC" />
        <rect x="208" y="270" width="8" height="24" fill="#7DD3FC" />
        {/* Anak Sungai ke Timur */}
        <rect x="228" y="236" width="160" height="18" fill="#0284C7" />
        <rect x="264" y="242" width="22" height="5" fill="#7DD3FC" />
        <rect x="332" y="242" width="24" height="5" fill="#7DD3FC" />

        {/* Zona 3: Kec. Tengah (Kawasan Industri, Stasiun & Persawahan) */}
        <rect
          x="242"
          y="18"
          width="136"
          height="74"
          fill="#16A34A"
          stroke="#111111"
          strokeWidth="3"
        />
        {/* Petak Sawah Terasering */}
        <rect
          x="250"
          y="26"
          width="54"
          height="24"
          fill="#4ADE80"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="312"
          y="26"
          width="56"
          height="24"
          fill="#22C55E"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="250"
          y="56"
          width="118"
          height="26"
          fill="#86EFAC"
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Jalan Kolektor & Perumahan Kec. Tengah */}
        <rect
          x="242"
          y="102"
          width="60"
          height="34"
          fill="#475569"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="312"
          y="102"
          width="66"
          height="34"
          fill="#FDE68A"
          stroke="#111111"
          strokeWidth="2"
        />
        <text
          x="320"
          y="122"
          fontSize="8"
          fontWeight="900"
          fontFamily="monospace"
          fill="#111111"
        >
          PASAR
        </text>
        <rect
          x="242"
          y="262"
          width="136"
          height="38"
          fill="#334155"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="252"
          y="270"
          width="38"
          height="22"
          fill="#9CD5E8"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="302"
          y="270"
          width="62"
          height="22"
          fill="#64748B"
          stroke="#111111"
          strokeWidth="2"
        />

        {/* Zona 4: Perbukitan, Menara Pemancar & Kec. Pedesaan Timur (Utara) */}
        <rect x="404" y="6" width="230" height="196" fill="#166534" />
        <rect
          x="418"
          y="18"
          width="58"
          height="38"
          fill="#22C55E"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="488"
          y="16"
          width="64"
          height="34"
          fill="#15803D"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="564"
          y="18"
          width="58"
          height="38"
          fill="#4ADE80"
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Rumah-rumah Desa & Balai Desa */}
        <rect
          x="420"
          y="104"
          width="34"
          height="28"
          fill="#FDE68A"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="462"
          y="104"
          width="28"
          height="28"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="526"
          y="102"
          width="42"
          height="32"
          fill="#334155"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="578"
          y="104"
          width="40"
          height="28"
          fill="#9CD5E8"
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Menara Pemancar Bukit */}
        <rect
          x="600"
          y="66"
          width="10"
          height="24"
          fill="#EF4444"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect x="596" y="62" width="18" height="6" fill="#FFD166" />

        {/* Zona 5: Pesisir, Dermaga & Lautan Selatan Kabupaten */}
        <rect x="424" y="206" width="210" height="108" fill="#0EA5E9" />
        <rect x="406" y="206" width="20" height="108" fill="#FDE68A" />
        {/* Dermaga Kayu & Kapal Pixel */}
        <rect
          x="422"
          y="226"
          width="32"
          height="12"
          fill="#92400E"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="466"
          y="224"
          width="22"
          height="12"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect x="472" y="218" width="8" height="6" fill="#EF4444" />
        <rect x="518" y="260" width="44" height="6" fill="#7DD3FC" />
        <rect x="454" y="286" width="30" height="6" fill="#7DD3FC" />
        <rect x="560" y="228" width="26" height="6" fill="#7DD3FC" />

        {/* Jaringan Jalan Nasional, Kolektor & Rel Kereta Lintas Kabupaten */}
        <rect x="6" y="148" width="628" height="34" fill="#0F172A" />
        <rect x="164" y="6" width="24" height="308" fill="#0F172A" />
        <rect x="384" y="6" width="24" height="308" fill="#0F172A" />
        <rect x="494" y="6" width="24" height="176" fill="#0F172A" />
        {/* Jembatan Sungai Utama & Jembatan Anak Sungai */}
        <rect
          x="188"
          y="142"
          width="44"
          height="46"
          fill="#475569"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="380"
          y="232"
          width="32"
          height="26"
          fill="#475569"
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Bundaran Simpang Kota */}
        <rect
          x="156"
          y="140"
          width="40"
          height="48"
          fill="#334155"
          stroke="#FFD166"
          strokeWidth="2"
        />
        {/* Rel Kereta Api Horizontal Bawah */}
        <rect x="6" y="192" width="400" height="6" fill="#475569" />
        {[16, 40, 64, 88, 112, 136, 240, 264, 288, 312, 336, 360].map((rx) => (
          <rect key={rx} x={rx} y="191" width="6" height="8" fill="#94A3B8" />
        ))}
        {/* Marka Kuning Jalan Nasional */}
        {[20, 62, 108, 244, 290, 336, 434, 528, 580].map((x) => (
          <rect key={x} x={x} y="163" width="22" height="4" fill="#FFD166" />
        ))}

        {/* Label Wilayah 1 Kabupaten */}
        <text
          x="18"
          y="212"
          fontSize="8"
          fontWeight="900"
          fontFamily="monospace"
          fill="#9CD5E8"
        >
          KEC. KOTA PUSAT
        </text>
        <text
          x="242"
          y="212"
          fontSize="8"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FDE68A"
        >
          KEC. TENGAH
        </text>
        <text
          x="424"
          y="196"
          fontSize="8"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFFFFF"
        >
          KEC. GEDEG (DESA)
        </text>

        {/* Jalur Rute GPS Kabupaten (Berubah Warna & Progress Sesuai Status) */}
        {isPacked && (
          <>
            <line
              x1="56"
              y1="164"
              x2="506"
              y2="164"
              stroke="#FFD166"
              strokeWidth="8"
              strokeDasharray="12 10"
            />
            <line
              x1="506"
              y1="164"
              x2="506"
              y2="72"
              stroke="#FFD166"
              strokeWidth="8"
              strokeDasharray="12 10"
            />
            <line
              x1="506"
              y1="72"
              x2="564"
              y2="72"
              stroke="#FFD166"
              strokeWidth="8"
              strokeDasharray="12 10"
            />
          </>
        )}
        {!isPacked && !isCompleted && (
          <>
            <rect x="56" y="160" width="256" height="10" fill="#52C498" />
            <rect x="312" y="160" width="198" height="10" fill="#EC4899" />
            <rect x="500" y="68" width="10" height="102" fill="#EC4899" />
            <rect x="500" y="68" width="68" height="10" fill="#EC4899" />
          </>
        )}
        {isCompleted && (
          <>
            <rect x="56" y="160" width="454" height="10" fill="#52C498" />
            <rect x="500" y="68" width="10" height="102" fill="#52C498" />
            <rect x="500" y="68" width="68" height="10" fill="#52C498" />
          </>
        )}

        {/* Titik A: Apotek Click.Obat Pusat */}
        <rect
          x="28"
          y="146"
          width="32"
          height="32"
          fill="#52C498"
          stroke="#111111"
          strokeWidth="3"
        />
        <text
          x="38"
          y="167"
          fontSize="14"
          fontWeight="900"
          fontFamily="monospace"
          fill="#111111"
        >
          A
        </text>

        {/* Pin Tujuan: Alamat Pasien di Kec. Pedesaan */}
        <rect
          x="556"
          y="52"
          width="34"
          height="36"
          fill={isCompleted ? "#10B981" : "#EF4444"}
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="567" y="63" width="12" height="12" fill="#FFFFFF" />

        {/* Ikon Kurir Dinamis Sesuai Status */}
        <rect
          x={courierX}
          y={courierY}
          width="38"
          height="28"
          fill={isCompleted ? "#52C498" : "#FFD166"}
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x={courierX + 6}
          y={courierY + 6}
          width="12"
          height="10"
          fill="#111111"
        />
        <rect
          x={courierX + 22}
          y={courierY + 6}
          width="10"
          height="10"
          fill={isCompleted ? "#10B981" : "#EF4444"}
        />

        {/* Garis Batas Wilayah Regional 500 KM & Zona Inti Kabupaten */}
        <rect
          x="-280"
          y="-156"
          width="1200"
          height="632"
          rx="14"
          stroke="#9CD5E8"
          strokeWidth="4"
          strokeDasharray="16 10"
          fill="none"
        />
        <rect
          x="4"
          y="4"
          width="632"
          height="312"
          rx="10"
          stroke="#FFD166"
          strokeWidth="4"
          strokeDasharray="14 8"
          fill="none"
        />
        <rect
          x="148"
          y="-14"
          width="344"
          height="22"
          fill="#111111"
          stroke="#FFD166"
          strokeWidth="2"
        />
        <text
          x="160"
          y="1"
          fontSize="10"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFD166"
        >
          ◀ CAKUPAN WILAYAH 500 KM × 310 KM ▶
        </text>

        {/* HUD Mini Radar GTA Style */}
        <rect
          x="14"
          y="12"
          width="176"
          height="24"
          fill="#111111"
          stroke="#FFD166"
          strokeWidth="2"
        />
        <text
          x="22"
          y="28"
          fontSize="10"
          fontWeight="900"
          fontFamily="monospace"
          fill="#52C498"
        >
          {isPacked
            ? "KABUPATEN • DIKEMAS"
            : isCompleted
              ? "KABUPATEN • TIBA ✓"
              : "KABUPATEN • 24.5 KM"}
        </text>
        <rect
          x="488"
          y="282"
          width="136"
          height="24"
          fill="#111111"
          stroke="#EC4899"
          strokeWidth="2"
        />
        <text
          x="496"
          y="298"
          fontSize="10"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFD166"
        >
          {isPacked
            ? "SIAP KIRIM 25M"
            : isCompleted
              ? "PESANAN SELESAI"
              : "ETA 18 MENIT"}
        </text>
      </svg>
    );
  }

  if (articleId === "resep-doc-pixel") {
    // Pratinjau Foto Resep Dokter Gaya Pixel Art Neobrutalism (pengganti resep_dr_hendra.jpg)
    return (
      <svg
        viewBox="0 0 260 150"
        shapeRendering="crispEdges"
        className={className}
        fill="none"
      >
        <rect
          x="4"
          y="4"
          width="252"
          height="142"
          rx="10"
          fill="#9CD5E8"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="28"
          y="14"
          width="204"
          height="122"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="4"
        />
        {/* Header Dokter */}
        <rect
          x="38"
          y="24"
          width="184"
          height="24"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="3"
        />
        <text
          x="46"
          y="40"
          fontSize="10"
          fontWeight="900"
          fontFamily="monospace"
          fill="#111111"
        >
          dr. Hendra K, Sp.PD
        </text>
        {/* Simbol Rx */}
        <rect
          x="40"
          y="56"
          width="34"
          height="28"
          fill="#EF4444"
          stroke="#111111"
          strokeWidth="3"
        />
        <text
          x="47"
          y="75"
          fontSize="14"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFFFFF"
        >
          Rx
        </text>
        {/* Baris Resep */}
        <rect x="84" y="58" width="128" height="8" fill="#111111" />
        <rect x="84" y="74" width="104" height="8" fill="#52C498" />
        <rect x="40" y="96" width="136" height="8" fill="#111111" />
        <rect x="40" y="112" width="96" height="8" fill="#94A3B8" />
        {/* Stempel Apoteker */}
        <rect
          x="172"
          y="94"
          width="48"
          height="32"
          fill="#10B981"
          stroke="#111111"
          strokeWidth="3"
        />
        <text
          x="179"
          y="114"
          fontSize="10"
          fontWeight="900"
          fontFamily="monospace"
          fill="#111111"
        >
          SIPA✓
        </text>
      </svg>
    );
  }

  if (articleId === "chat-pixel") {
    // Pixel Art: Konsultasi AI & Apoteker
    return (
      <svg
        viewBox="0 0 240 120"
        shapeRendering="crispEdges"
        className={className}
        fill="none"
      >
        <rect
          x="4"
          y="4"
          width="232"
          height="112"
          rx="10"
          fill="#52C498"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="28"
          y="24"
          width="96"
          height="44"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="40" y="38" width="60" height="8" fill="#111111" />
        <rect x="40" y="52" width="40" height="8" fill="#9CD5E8" />
        <rect
          x="116"
          y="54"
          width="96"
          height="44"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="130" y="68" width="64" height="8" fill="#111111" />
        <rect x="130" y="82" width="44" height="8" fill="#EF4444" />
      </svg>
    );
  }

  if (articleId === "profile-pixel") {
    // Pixel Art: Kartu Pasien & Riwayat Medis
    return (
      <svg
        viewBox="0 0 240 120"
        shapeRendering="crispEdges"
        className={className}
        fill="none"
      >
        <rect
          x="4"
          y="4"
          width="232"
          height="112"
          rx="10"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="26"
          y="22"
          width="188"
          height="76"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="42"
          y="36"
          width="40"
          height="46"
          fill="#9CD5E8"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="54" y="44" width="16" height="16" fill="#111111" />
        <rect x="96" y="38" width="98" height="12" fill="#111111" />
        <rect x="96" y="58" width="76" height="10" fill="#52C498" />
        <rect x="96" y="74" width="54" height="10" fill="#EF4444" />
      </svg>
    );
  }

  if (articleId === "ART-04") {
    // Pixel Art: Penyimpanan Obat di Rumah (Kotak Obat + Termometer Suhu 15-25C)
    return (
      <svg
        viewBox="0 0 240 120"
        shapeRendering="crispEdges"
        className={className}
        fill="none"
      >
        <rect
          x="4"
          y="4"
          width="232"
          height="112"
          rx="10"
          fill="#9CD5E8"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="28"
          y="22"
          width="112"
          height="76"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect x="34" y="56" width="100" height="6" fill="#111111" />
        <rect
          x="44"
          y="30"
          width="20"
          height="26"
          fill="#52C498"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="48" y="24" width="12" height="6" fill="#111111" />
        <rect
          x="76"
          y="36"
          width="48"
          height="20"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="44"
          y="68"
          width="36"
          height="22"
          fill="#9CD5E8"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="90"
          y="68"
          width="36"
          height="22"
          fill="#EF4444"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="162"
          y="22"
          width="52"
          height="76"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="182"
          y="30"
          width="12"
          height="36"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="185" y="42" width="6" height="24" fill="#EF4444" />
        <rect x="168" y="74" width="40" height="16" fill="#111111" />
        <text
          x="171"
          y="85"
          fontSize="8"
          fontWeight="900"
          fontFamily="monospace"
          fill="#52C498"
        >
          15-25C
        </text>
      </svg>
    );
  }

  if (articleId === "ART-05") {
    // Pixel Art: Kotak P3K Keluarga (Tas Medis + Palang + Plester)
    return (
      <svg
        viewBox="0 0 240 120"
        shapeRendering="crispEdges"
        className={className}
        fill="none"
      >
        <rect
          x="4"
          y="4"
          width="232"
          height="112"
          rx="10"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect x="92" y="16" width="56" height="14" fill="#111111" />
        <rect
          x="46"
          y="28"
          width="148"
          height="74"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="108"
          y="40"
          width="24"
          height="50"
          fill="#EF4444"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="95"
          y="53"
          width="50"
          height="24"
          fill="#EF4444"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="111" y="55" width="18" height="20" fill="#EF4444" />
        <rect
          x="58"
          y="44"
          width="28"
          height="14"
          fill="#52C498"
          stroke="#111111"
          strokeWidth="2"
        />
        <rect x="158" y="76" width="28" height="16" fill="#111111" />
        <text
          x="163"
          y="88"
          fontSize="10"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFD166"
        >
          P3K
        </text>
      </svg>
    );
  }

  if (articleId === "ART-06") {
    // Pixel Art: Kesehatan Pencernaan Maag & GERD (Lambung + Gelas Air + Tablet)
    return (
      <svg
        viewBox="0 0 240 120"
        shapeRendering="crispEdges"
        className={className}
        fill="none"
      >
        <rect
          x="4"
          y="4"
          width="232"
          height="112"
          rx="10"
          fill="#D1FAE5"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="34"
          y="24"
          width="76"
          height="72"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="4"
        />
        <rect
          x="52"
          y="34"
          width="16"
          height="20"
          fill="#EF4444"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="50"
          y="50"
          width="44"
          height="32"
          fill="#FCA5A5"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="64" y="58" width="16" height="10" fill="#52C498" />
        <rect
          x="128"
          y="28"
          width="38"
          height="48"
          fill="#9CD5E8"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="134" y="42" width="26" height="28" fill="#38BDF8" />
        <rect
          x="178"
          y="30"
          width="36"
          height="36"
          fill="#FFD166"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect x="188" y="44" width="16" height="8" fill="#111111" />
        <rect x="128" y="82" width="86" height="18" fill="#111111" />
        <text
          x="136"
          y="95"
          fontSize="9"
          fontWeight="900"
          fontFamily="monospace"
          fill="#FFD166"
        >
          MAAG &amp; GERD
        </text>
      </svg>
    );
  }

  // ART-03: Imunitas Musim Hujan (Payung Pixel + Vitamin + Hujan)
  return (
    <svg
      viewBox="0 0 240 120"
      shapeRendering="crispEdges"
      className={className}
      fill="none"
    >
      <rect
        x="4"
        y="4"
        width="232"
        height="112"
        rx="10"
        fill="#52C498"
        stroke="#111111"
        strokeWidth="4"
      />
      {/* Pixel Raindrops */}
      <rect
        x="30"
        y="20"
        width="6"
        height="14"
        fill="#9CD5E8"
        stroke="#111111"
        strokeWidth="2"
      />
      <rect
        x="64"
        y="14"
        width="6"
        height="14"
        fill="#9CD5E8"
        stroke="#111111"
        strokeWidth="2"
      />
      <rect
        x="196"
        y="22"
        width="6"
        height="14"
        fill="#9CD5E8"
        stroke="#111111"
        strokeWidth="2"
      />
      {/* Pixel Umbrella */}
      <rect
        x="86"
        y="30"
        width="68"
        height="14"
        fill="#FFD166"
        stroke="#111111"
        strokeWidth="3"
      />
      <rect
        x="74"
        y="44"
        width="92"
        height="14"
        fill="#EF4444"
        stroke="#111111"
        strokeWidth="3"
      />
      <rect x="118" y="58" width="6" height="34" fill="#111111" />
      <rect x="106" y="88" width="18" height="6" fill="#111111" />
      {/* Pixel Vitamin C Shield */}
      <rect
        x="172"
        y="56"
        width="42"
        height="42"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="3"
      />
      <rect
        x="180"
        y="64"
        width="26"
        height="26"
        fill="#FFD166"
        stroke="#111111"
        strokeWidth="2"
      />
      <text
        x="184"
        y="81"
        fontSize="10"
        fontWeight="900"
        fontFamily="monospace"
        fill="#111111"
      >
        VIT
      </text>
    </svg>
  );
}

// ============================================================================
// 5. MODAL & KONFIRMASI HAPUS
// ============================================================================
function Modal({
  open,
  onClose,
  title,
  children,
  footer = null,
  maxWidth = "max-w-lg",
}) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    lockBodyScroll();
    const onKeyDown = (e) => {
      if (e.key === "Escape") onCloseRef.current?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      unlockBodyScroll();
    };
  }, [open]);

  if (!open) return null;
  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/55 p-3 sm:p-5 overflow-hidden overscroll-contain t-backdrop-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`w-full ${maxWidth} mx-auto bg-white border-[3px] border-[#111111] rounded-2xl shadow-[4px_4px_0px_#111111] sm:shadow-[6px_6px_0px_#111111] overflow-hidden flex flex-col max-h-[90dvh] touch-auto t-modal-in`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal (Tetap) */}
        <div className="flex items-start sm:items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 bg-[#FFD166] border-b-2 border-[#111111] shrink-0">
          <h3 className="text-base sm:text-lg font-extrabold text-[#111111] leading-snug break-words">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[2.75rem] min-h-[2.75rem] shrink-0 flex items-center justify-center rounded-xl bg-white border-2 border-[#111111] hover:bg-[#EF4444] hover:text-white active:bg-[#EF4444] active:text-white transition-colors"
            aria-label="Tutup modal"
          >
            <Icon name="x" className="w-4 h-4" />
          </button>
        </div>

        {/* Isi Modal (Bergulir jika layar tidak cukup) */}
        <div className="p-4 sm:p-5 flex-1 min-h-0 overflow-y-auto overscroll-contain">
          {children}
        </div>

        {/* Footer Modal (Tetap jika ada) */}
        {footer && (
          <div className="px-4 sm:px-5 py-3.5 bg-white border-t-2 border-[#111111] shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

const STATUS_POPUP_CONFIG = {
  success: {
    title: "Berhasil",
    headerBg: "bg-[#52C498] text-[#111111]",
    btnBg: "bg-[#52C498] text-[#111111]",
    video:
      "https://public-assets.content-platform.envatousercontent.com/50db33bf-a0c5-451b-864b-a317e47c8b33/2d3fa140-a02f-4f42-ba6e-a18e2929d891/downloaded-file20261126-7-wtmzvz.mp4",
  },
  error: {
    title: "Gagal",
    headerBg: "bg-[#EF4444] text-white",
    btnBg: "bg-[#EF4444] text-white",
    video:
      "https://public-assets.content-platform.envatousercontent.com/5bf76dde-8318-4cb7-acf8-4047f8ba8838/c0782031-e274-41b4-9fcf-66ce899dafbd/downloaded-file20261126-7-11vz15.mp4",
  },
  payment_success: {
    title: "Pembayaran Berhasil",
    headerBg: "bg-[#10B981] text-[#111111]",
    btnBg: "bg-[#10B981] text-[#111111]",
    video:
      "https://public-assets.content-platform.envatousercontent.com/a37e4a58-1311-4bdd-a87f-4d0237f665f0/165d6762-5757-4f62-964a-79b039d32fd4/downloaded-file20261126-7-dlpc31.mp4",
  },
  payment_fail: {
    title: "Pembayaran Gagal",
    headerBg: "bg-[#EF4444] text-white",
    btnBg: "bg-[#EF4444] text-white",
    video:
      "https://public-assets.content-platform.envatousercontent.com/c4ebc648-6058-40c9-9214-54dcc36078ca/05588661-fa28-43fa-b503-3f3d93ddf78b/downloaded-file20261126-7-vuc6s7.mp4",
  },
};

function StatusPopupModal({ popup, onClose }) {
  const onCloseRef = useRef(onClose);
  const timerRef = useRef(null);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const scheduleAutoClose = (ms) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      onCloseRef.current?.();
    }, ms);
  };

  useEffect(() => {
    if (!popup) return;
    lockBodyScroll();
    scheduleAutoClose(5000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      unlockBodyScroll();
    };
  }, [popup]);

  if (!popup) return null;
  const cfg = STATUS_POPUP_CONFIG[popup.type] || STATUS_POPUP_CONFIG.success;

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 backdrop-blur-[2px] p-4 overflow-hidden overscroll-contain t-backdrop-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm mx-auto bg-white border-[3px] border-[#111111] rounded-2xl shadow-[6px_6px_0px_#111111] overflow-hidden flex flex-col touch-auto t-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`flex items-center justify-between gap-3 px-5 py-3 border-b-2 border-[#111111] ${cfg.headerBg}`}
        >
          <h3 className="text-base font-extrabold">{cfg.title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[2.75rem] min-h-[2.75rem] shrink-0 flex items-center justify-center rounded-xl bg-white text-[#111111] border-2 border-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
            aria-label="Tutup pop-up"
          >
            <Icon name="x" className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 text-center space-y-3.5">
          <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-2xl border-2 border-[#111111] bg-[#F8FAFC] overflow-hidden shadow-[4px_4px_0px_#111111]">
            <video
              key={cfg.video}
              src={cfg.video}
              autoPlay
              muted
              playsInline
              onLoadedMetadata={(e) => {
                const dur = e.currentTarget.duration;
                if (Number.isFinite(dur) && dur > 0) {
                  scheduleAutoClose(
                    Math.min(
                      10000,
                      Math.max(1500, Math.ceil(dur * 1000) + 150),
                    ),
                  );
                }
              }}
              onEnded={() => {
                if (timerRef.current) clearTimeout(timerRef.current);
                onCloseRef.current?.();
              }}
              onError={() => scheduleAutoClose(2400)}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-sm font-bold text-[#111111] text-center leading-relaxed">
            {popup.message}
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}

const getWibTimeInfo = () => {
  try {
    const now = new Date();
    const hourStr = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      hour12: false,
    }).format(now);
    const timeLabel = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(now);
    const hour = Number(hourStr) % 24;
    return {
      isMaintenance: hour >= 21 || hour < 6,
      timeLabel: `${timeLabel} WIB`,
    };
  } catch {
    const wibDate = new Date(Date.now() + 7 * 3600 * 1000);
    const hour = wibDate.getUTCHours();
    const min = String(wibDate.getUTCMinutes()).padStart(2, "0");
    const sec = String(wibDate.getUTCSeconds()).padStart(2, "0");
    return {
      isMaintenance: hour >= 21 || hour < 6,
      timeLabel: `${String(hour).padStart(2, "0")}.${min}.${sec} WIB`,
    };
  }
};

function MaintenancePage({ timeLabel: initialTimeLabel }) {
  const [timeLabel, setTimeLabel] = useState(
    () => initialTimeLabel || getWibTimeInfo().timeLabel,
  );

  useEffect(() => {
    const secTimer = setInterval(() => {
      setTimeLabel(getWibTimeInfo().timeLabel);
    }, 1000);
    return () => clearInterval(secTimer);
  }, []);
  return (
    <div className="h-[100dvh] max-h-[100dvh] w-full bg-[#F8FAFC] text-[#111111] flex items-center justify-center px-4 py-4 overflow-hidden t-panel-reveal">
      <div className="neo-card max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto internal-scroll p-4 sm:p-6 text-center space-y-3.5 sm:space-y-4 bg-white flex flex-col justify-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD166] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] text-[11px] sm:text-xs font-extrabold text-[#111111]">
            <Icon name="clock" className="w-3.5 h-3.5 text-[#111111]" />
            21.00 WIB – 06.00 WIB • Lagi Maintenance
          </span>
        </div>
        <div className="w-28 h-28 sm:w-40 sm:h-40 max-h-[26dvh] aspect-square mx-auto rounded-2xl border-2 border-[#111111] bg-[#F8FAFC] overflow-hidden shadow-[4px_4px_0px_#111111] shrink-0">
          <video
            src="https://public-assets.content-platform.envatousercontent.com/3aa68ce2-7836-4e31-8047-6d2085cc3deb/2df85a6e-3b8a-4e69-bcae-7f82a6aa2c60/downloaded-file20261126-6-hiw1ct.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-1.5">
          <h1 className="font-display text-lg sm:text-2xl font-extrabold text-[#111111] leading-tight">
            Sistem Rehat Dulu!
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 text-justify leading-relaxed">
            Maaf banget ya, Click.Obat lagi perbaikan sistem rutin tiap pukul{" "}
            <span className="font-extrabold text-[#111111]">
              21.00 WIB – 06.00 WIB.
            </span>{" "}
            Bukan ngambek, cuma lagi berbenah biar gak nge-lag pas kamu butuh.
            Coba mampir lagi nanti pagi ya!
          </p>
          {timeLabel && (
            <div className="inline-block px-3 py-1 rounded-xl bg-[#DDF7E3] border-2 border-[#111111] text-[11px] sm:text-xs font-extrabold text-[#111111]">
              Jam sekarang: <span className="font-mono">{timeLabel}</span>
            </div>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="neo-btn flex-1 py-2.5 px-4 bg-[#52C498] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5"
          >
            <Icon name="refresh" className="w-4 h-4" />
            Refresh Halaman
          </button>
          <a
            href="https://wa.me/6283833606649"
            target="_blank"
            rel="noopener noreferrer"
            className="neo-btn flex-1 py-2.5 px-4 bg-white text-xs sm:text-sm font-extrabold no-underline hover:no-underline flex items-center justify-center"
          >
            Chat Developer
          </a>
        </div>
      </div>
    </div>
  );
}

function SystemErrorPage() {
  return (
    <div className="h-[100dvh] max-h-[100dvh] w-full bg-[#F8FAFC] text-[#111111] flex items-center justify-center px-4 py-4 overflow-hidden t-panel-reveal">
      <div className="neo-card max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto internal-scroll p-4 sm:p-6 text-center space-y-3.5 sm:space-y-4 bg-white flex flex-col justify-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD166] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] text-[11px] sm:text-xs font-extrabold text-[#111111]">
            <Icon name="shield" className="w-3.5 h-3.5 text-[#111111]" />
            500 • Lagi Oleng
          </span>
        </div>
        <div className="w-28 h-28 sm:w-40 sm:h-40 max-h-[26dvh] aspect-square mx-auto rounded-2xl border-2 border-[#111111] bg-[#F8FAFC] overflow-hidden shadow-[4px_4px_0px_#111111] shrink-0">
          <video
            src="https://public-assets.content-platform.envatousercontent.com/5d2c8cac-bf99-48e2-bfcc-4c2283134435/70bbdd5d-460b-4036-9260-aa7b9700b799/downloaded-file20261126-7-95k9q2.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-1.5">
          <h1 className="font-display text-lg sm:text-2xl font-extrabold text-[#111111] leading-tight">
            Sistem Tumbang Dulu!
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 text-justify leading-relaxed">
            Maaf banget ya, Click.Obat lagi ngalamin masalah teknis sementara
            nih. Coba refresh halaman dulu, kalau masih error langsung kabarin
            developer aja ya.
          </p>
          <div className="inline-block px-3 py-1 rounded-xl bg-[#DDF7E3] border-2 border-[#111111] text-[11px] sm:text-xs font-extrabold text-[#111111]">
            Status: Server / Sistem Terkendala
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="neo-btn flex-1 py-2.5 px-4 bg-[#52C498] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5"
          >
            <Icon name="refresh" className="w-4 h-4" />
            Refresh Halaman
          </button>
          <a
            href="https://wa.me/6283833606649"
            target="_blank"
            rel="noopener noreferrer"
            className="neo-btn flex-1 py-2.5 px-4 bg-white text-xs sm:text-sm font-extrabold no-underline hover:no-underline flex items-center justify-center"
          >
            Sambat ke Developer
          </a>
        </div>
      </div>
    </div>
  );
}

// Komponen Kartu Produk & Modal Detail Bersama (Identik di Guest & User, 100% Responsif)
function ProductCatalogCard({
  med,
  isSeniorMode = false,
  onOpenDetail,
  onDirectBuy,
  onAddToCart,
}) {
  return (
    <div
      onClick={() => onOpenDetail(med)}
      className="neo-card neo-card-hover p-4 sm:p-5 flex flex-col justify-between gap-3.5 sm:gap-4 cursor-pointer h-full"
    >
      <div className="space-y-2.5 sm:space-y-3">
        <NeoIllustration
          type={getMedIllustrationType(med)}
          className="w-full h-24 sm:h-28"
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border-2 border-[#111111] ${
              med.requiresRx
                ? "bg-[#EF4444] text-white"
                : "bg-[#10B981] text-[#111111]"
            }`}
          >
            {med.requiresRx ? "Butuh Resep" : "Terverifikasi BPOM"}
          </span>
          <span
            className={`text-xs font-bold ${med.stock <= 0 ? "text-[#EF4444]" : "text-slate-500"}`}
          >
            {med.stock <= 0 ? "Stok Habis" : `Stok: ${med.stock}`}
          </span>
        </div>
        <h3
          className={`font-extrabold leading-snug break-words ${isSeniorMode ? "text-lg sm:text-xl" : "text-sm sm:text-base"}`}
        >
          {med.name}
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          {med.shortDesc}
        </p>
        <div className="text-[11px] font-semibold text-slate-500 space-y-0.5">
          <p className="truncate">📍 {med.pharmacyLocation}</p>
          <p className="truncate">
            📦 {med.pack} • BPOM: {med.bpom}
          </p>
        </div>
      </div>
      <div className="space-y-3 pt-3 border-t-2 border-slate-100">
        <div className="flex items-center justify-between gap-2">
          <span className="text-base sm:text-lg font-extrabold text-[#006c4d]">
            {formatRupiah(med.price)}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(med);
            }}
            className="min-h-[2.75rem] px-2 inline-flex items-center text-xs font-extrabold underline hover:text-[#006c4d] shrink-0"
          >
            Detail Obat
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={med.stock <= 0}
            onClick={(e) => {
              e.stopPropagation();
              onDirectBuy(med);
            }}
            className={`neo-btn py-2 px-3 text-xs w-full ${
              med.stock <= 0
                ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                : "bg-[#FFD166]"
            }`}
          >
            {med.stock <= 0 ? "Stok Habis" : "Beli Langsung"}
          </button>
          <button
            type="button"
            disabled={med.stock <= 0}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(med);
            }}
            className={`neo-btn py-2 px-3 text-xs w-full ${
              med.stock <= 0
                ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                : "bg-[#52C498]"
            }`}
          >
            {med.stock <= 0 ? "Stok Habis" : "Keranjang"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductDetailModal({
  med,
  reviews = [],
  onClose,
  onDirectBuy,
  onAddToCart,
}) {
  const medReviews = useMemo(() => {
    if (!med) return [];
    return reviews.filter(
      (r) => r.medName?.toLowerCase() === med.name?.toLowerCase(),
    );
  }, [med, reviews]);
  const avgRating = useMemo(() => {
    if (medReviews.length === 0) return null;
    const sum = medReviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
    return (sum / medReviews.length).toFixed(1);
  }, [medReviews]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [med?.id]);

  const maxStock = Math.max(1, Number(med?.stock) || 99);

  return (
    <Modal
      open={Boolean(med)}
      onClose={onClose}
      title={med?.name || "Detail Obat"}
      maxWidth="max-w-lg"
      footer={
        med && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="block text-[11px] font-bold text-slate-500">
                Subtotal ({qty} item)
              </span>
              <span className="text-xl font-extrabold text-[#006c4d]">
                {formatRupiah(med.price * qty)}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:flex gap-2.5 w-full sm:w-auto">
              <button
                onClick={() => {
                  onDirectBuy(med, qty);
                  onClose();
                }}
                className="neo-btn px-4 py-2.5 bg-[#FFD166] text-xs"
              >
                Beli Langsung
              </button>
              <button
                onClick={() => {
                  onAddToCart(med, qty);
                  onClose();
                }}
                className="neo-btn px-4 py-2.5 bg-[#52C498] text-xs"
              >
                Keranjang
              </button>
            </div>
          </div>
        )
      }
    >
      {med && (
        <div className="space-y-4 text-sm">
          <NeoIllustration
            type={getMedIllustrationType(med)}
            className="w-full h-28 sm:h-36"
          />
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-[#9CD5E8] border-2 border-[#111111] text-[11px] sm:text-xs font-extrabold">
              {med.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-white border-2 border-[#111111] text-[11px] sm:text-xs font-bold">
              BPOM: {med.bpom}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#FFD166] border-2 border-[#111111] text-[11px] sm:text-xs font-bold">
              Stok: {med.stock}
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-white border-2 border-[#111111] flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold text-[#111111] text-justify">
                Jumlah Pembelian (Qty)
              </p>
              <p className="text-[11px] text-slate-500 text-justify">
                Maksimal sesuai stok tersedia ({maxStock})
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Kurangi jumlah"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="min-w-[2.75rem] min-h-[2.75rem] rounded-xl bg-[#F8FAFC] border-2 border-[#111111] font-extrabold text-sm neo-btn flex items-center justify-center"
              >
                −
              </button>
              <span className="w-9 text-center font-extrabold text-sm">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Tambah jumlah"
                onClick={() => setQty((q) => Math.min(maxStock, q + 1))}
                className="min-w-[2.75rem] min-h-[2.75rem] rounded-xl bg-[#9CD5E8] border-2 border-[#111111] font-extrabold text-sm neo-btn flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>
          <div className="p-3.5 sm:p-4 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] space-y-2 text-xs leading-relaxed">
            <p>
              <strong>Lokasi Apotek:</strong> {med.pharmacyLocation}
            </p>
            <p>
              <strong>Indikasi & Manfaat:</strong> {med.indication}
            </p>
            <p>
              <strong>Komposisi & Dosis:</strong> {med.dosage}
            </p>
            <p className="text-[#EF4444]">
              <strong>Peringatan:</strong> {med.warning}
            </p>
          </div>

          {/* Ulasan Kepuasan Pembeli */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-white border-2 border-[#111111] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-extrabold text-xs sm:text-sm text-[#111111]">
                Ulasan Kepuasan Pembeli ({medReviews.length})
              </h4>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFD166] border-2 border-[#111111] text-[11px] font-extrabold">
                {avgRating ? `★ ${avgRating} / 5` : "Belum ada ulasan"}
              </span>
            </div>
            <div className="space-y-2.5">
              {medReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-3 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-[#111111]">
                      {rev.buyerName}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">
                      {"★".repeat(rev.rating || 5)} • {rev.date}
                    </span>
                  </div>
                  {rev.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {rev.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-full bg-[#D1FAE5] border border-[#111111] text-[10px] font-bold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-slate-700 leading-relaxed text-justify">
                    {rev.comment}
                  </p>
                  {rev.photo && (
                    <div className="pt-1">
                      <PixelArtReviewPhoto
                        photoKey={rev.photo}
                        className="w-28 h-20"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

function ConfirmDeleteModal({ open, itemName, onCancel, onConfirm }) {
  return (
    <Modal
      open={open}
      onClose={onCancel}
      title="Konfirmasi Hapus Data"
      maxWidth="max-w-md"
    >
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-[#FEF2F2] border-2 border-[#111111]">
          <p className="text-sm font-medium text-[#111111]">
            Apakah Anda yakin ingin menghapus{" "}
            <span className="font-extrabold text-[#EF4444]">"{itemName}"</span>?
          </p>
          <p className="text-xs text-slate-600 mt-1">
            Tindakan ini tidak dapat dibatalkan.
          </p>
        </div>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="neo-btn px-4 py-2 bg-white text-[#111111] text-sm"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="neo-btn px-4 py-2 bg-[#EF4444] text-white text-sm flex items-center gap-1.5"
          >
            <Icon name="trash" className="w-4 h-4" />
            Ya, Hapus
          </button>
        </div>
      </div>
    </Modal>
  );
}

// ============================================================================
function TablePagination({
  totalItems,
  itemsPerPage = 6,
  currentPage,
  onPageChange,
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  if (totalItems <= itemsPerPage) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
      <p className="text-xs font-bold text-slate-600 text-justify">
        Menampilkan {(safePage - 1) * itemsPerPage + 1}–
        {Math.min(safePage * itemsPerPage, totalItems)} dari {totalItems} data
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {safePage > 1 && (
          <button
            type="button"
            onClick={() => onPageChange(safePage - 1)}
            className="neo-btn px-3.5 py-2 bg-white text-xs"
          >
            ← Sebelumnya
          </button>
        )}
        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onPageChange(num)}
            className={`neo-btn min-w-[2.75rem] min-h-[2.75rem] text-xs flex items-center justify-center ${
              safePage === num ? "bg-[#FFD166]" : "bg-white"
            }`}
          >
            {num}
          </button>
        ))}
        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          className={`neo-btn px-3 py-1.5 text-xs ${
            safePage >= totalPages
              ? "bg-slate-200 text-slate-500 cursor-not-allowed"
              : "bg-[#52C498]"
          }`}
        >
          Berikutnya →
        </button>
      </div>
    </div>
  );
}

// 5B. SPLASH INTRO (LANGSUNG MASUK + TEKS CLICK.OBAT BERGULIR CEPAT KE KANAN)
// ============================================================================
function SplashIntro({ onFinish }) {
  const [exiting, setExiting] = useState(false);
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    const tExit = setTimeout(() => setExiting(true), 3500);
    const tDone = setTimeout(() => onFinishRef.current?.(), 4000);
    return () => {
      clearTimeout(tExit);
      clearTimeout(tDone);
    };
  }, []);

  return (
    <div
      style={{
        transition: "opacity 500ms cubic-bezier(0.22, 1, 0.36, 1)",
        opacity: exiting ? 0 : 1,
      }}
      className={`fixed inset-0 h-[100dvh] z-[100] bg-[#ECEEEF] flex flex-col justify-between overflow-hidden select-none ${
        exiting ? "pointer-events-none" : ""
      }`}
    >
      {/* Teks CLICK.OBAT di Atas Bergulir ke Kiri (Latar Transparan) */}
      <div className="absolute top-0 left-0 right-0 z-10 py-3 sm:py-4 bg-transparent overflow-hidden pointer-events-none">
        <div className="t-splash-marquee-left text-[10px] sm:text-xs font-extrabold tracking-[0.2em] sm:tracking-[0.26em] text-[#111111] uppercase">
          {Array.from({ length: 13 }).map((_, idx) => (
            <span key={idx} className="mx-6 sm:mx-10">
              CLICK.OBAT
            </span>
          ))}
        </div>
      </div>

      {/* Gambar Opening Responsif Semua Device (Latar Blur + Gambar Utuh Fade-In Tanpa Terpotong) */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden bg-[#ECEEEF]">
        <img
          src="/open-website.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-xl opacity-35 pointer-events-none select-none"
        />
        <img
          src="/open-website.png"
          alt="Click.Obat Opening"
          className="relative z-[1] w-full h-full object-contain object-center pointer-events-none t-splash-img-enter"
        />
      </div>

      {/* Teks CLICK.OBAT di Bawah Bergulir ke Kanan (Latar Transparan) */}
      <div className="absolute bottom-0 left-0 right-0 z-10 py-3 sm:py-4 bg-transparent overflow-hidden pointer-events-none">
        <div className="t-splash-marquee-right text-[10px] sm:text-xs font-extrabold tracking-[0.2em] sm:tracking-[0.26em] text-[#111111] uppercase">
          {Array.from({ length: 13 }).map((_, idx) => (
            <span key={idx} className="mx-6 sm:mx-10">
              CLICK.OBAT
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. KOMPONEN UTAMA APP.JSX
// ============================================================================
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
    this.handleRuntimeError = this.handleRuntimeError.bind(this);
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidMount() {
    window.addEventListener("error", this.handleRuntimeError);
    window.addEventListener("unhandledrejection", this.handleRuntimeError);
  }
  componentWillUnmount() {
    window.removeEventListener("error", this.handleRuntimeError);
    window.removeEventListener("unhandledrejection", this.handleRuntimeError);
  }
  handleRuntimeError() {
    if (!this.state.hasError) {
      this.setState({ hasError: true });
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <>
          <style>{TRANSITIONS_DEV_CSS}</style>
          <SystemErrorPage onBack={() => this.setState({ hasError: false })} />
        </>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [wibStatus, setWibStatus] = useState(() => getWibTimeInfo());

  useEffect(() => {
    const timer = setInterval(() => {
      const next = getWibTimeInfo();
      setWibStatus((prev) =>
        prev.isMaintenance === next.isMaintenance ? prev : next,
      );
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <AppErrorBoundary>
      <style>{TRANSITIONS_DEV_CSS}</style>
      {wibStatus.isMaintenance ? (
        <MaintenancePage timeLabel={wibStatus.timeLabel} />
      ) : (
        <AppInner />
      )}
    </AppErrorBoundary>
  );
}

function AppInner() {
  const [currentUser, setCurrentUser] = useLocalStorageState(
    "clickobat_session",
    null,
  );
  const [registeredUsers, setRegisteredUsers] = useLocalStorageState(
    "clickobat_registered_users_v2",
    [
      {
        id: "USR-01",
        email: "admin@gmail.com",
        name: "Super Admin Click.Obat",
        phone: "081100000001",
        password: "adminco",
        role: "superadmin",
        status: "Aktif",
      },
      {
        id: "USR-02",
        email: "apoteker@gmail.com",
        name: "apt. Ryu Hasan, S.Farm.",
        phone: "081234560002",
        password: "apoteker",
        role: "apoteker",
        status: "Aktif",
      },
      {
        id: "USR-03",
        email: "bimo.santoso@gmail.com",
        name: "Bimo Santoso",
        phone: "081234567890",
        password: "bimosantoso",
        role: "user",
        status: "Aktif",
      },
    ],
  );

  const [portal, setPortal] = useLocalStorageState("clickobat_portal", "guest");
  const [showSplash, setShowSplash] = useState(
    () => portal === "guest" && !currentUser,
  );
  const [userTab, setUserTab] = useLocalStorageState(
    "clickobat_user_tab",
    "catalog",
  );
  const [apotekerMenu, setApotekerMenu] = useLocalStorageState(
    "clickobat_apoteker_menu",
    "rx-queue",
  );
  const [adminMenu, setAdminMenu] = useLocalStorageState(
    "clickobat_admin_menu",
    "metrics",
  );
  const isFormDirtyRef = useRef(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    setMobileNavOpen(false);
    isFormDirtyRef.current = false;
    window.scrollTo(0, 0);
    try {
      sessionStorage.removeItem("clickobat_form_reloaded");
    } catch {}
  }, [portal, userTab, apotekerMenu, adminMenu]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("clickobat_form_reloaded") === "1") {
        sessionStorage.removeItem("clickobat_form_reloaded");
        showToast(
          "Halaman dimuat ulang saat Anda sedang mengisi form. Periksa kembali isian Anda.",
          "error",
        );
      }
    } catch {}
  }, []);

  useEffect(() => {
    const markDirty = (e) => {
      const target = e.target;
      if (!target) return;
      const tag = target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        if (target.type === "checkbox" || target.type === "radio") return;
        const val = String(target.value || "").trim();
        if (val.length > 0) {
          isFormDirtyRef.current = true;
        }
      }
    };
    const clearDirtyOnSubmit = () => {
      isFormDirtyRef.current = false;
      try {
        sessionStorage.removeItem("clickobat_form_reloaded");
      } catch {}
    };
    document.addEventListener("input", markDirty, true);
    document.addEventListener("submit", clearDirtyOnSubmit, true);
    return () => {
      document.removeEventListener("input", markDirty, true);
      document.removeEventListener("submit", clearDirtyOnSubmit, true);
    };
  }, []);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (!isFormDirtyRef.current) return;
      try {
        sessionStorage.setItem("clickobat_form_reloaded", "1");
      } catch {}
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 320);
      setIsHeaderScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [toast, setToast] = useState(null);
  const [footerModal, setFooterModal] = useState(null);
  const [systemErrorPage, setSystemErrorPage] = useState(null);

  useEffect(() => {
    const ttlInterval = setInterval(() => {
      if (enforceOneDayStorageTTL()) {
        resetAllData();
      }
    }, 60000);
    return () => clearInterval(ttlInterval);
  }, []);

  useEffect(() => {
    if (systemErrorPage) {
      window.scrollTo(0, 0);
    }
  }, [systemErrorPage]);
  const showToast = (message, type = "success") => {
    if (type === "system_error") {
      setSystemErrorPage({ message });
      return;
    }
    setToast({ message, type, id: Date.now() });
  };

  // Persistent States
  const [medicines, setMedicines] = useLocalStorageState(
    "clickobat_medicines_v4",
    INITIAL_MEDICINES,
  );
  const [rxQueue, setRxQueue] = useLocalStorageState(
    "clickobat_rx_queue",
    INITIAL_RX_QUEUE,
  );
  const [clinicalHistory, setClinicalHistory] = useLocalStorageState(
    "clickobat_clinical_history",
    INITIAL_CLINICAL_HISTORY,
  );
  const [consultations, setConsultations] = useLocalStorageState(
    "clickobat_consultations",
    INITIAL_CONSULTATIONS,
  );
  const [legalities, setLegalities] = useLocalStorageState(
    "clickobat_legalities",
    INITIAL_LEGALITIES,
  );
  const [securityLogs, setSecurityLogs] = useLocalStorageState(
    "clickobat_security_logs",
    INITIAL_SECURITY_LOGS,
  );
  const [omnichannels, setOmnichannels] = useLocalStorageState(
    "clickobat_omnichannels",
    INITIAL_OMNICHANNEL,
  );
  const [directBuyItem, setDirectBuyItem] = useLocalStorageState(
    "clickobat_direct_buy",
    null,
  );
  const [cart, setCart] = useLocalStorageState("clickobat_cart", [
    { id: "OBT-002", qty: 2, selected: true },
    { id: "OBT-001", qty: 1, selected: true },
  ]);
  const [userProfile, setUserProfile] = useLocalStorageState(
    "clickobat_user_profile",
    INITIAL_USER_PROFILE,
  );
  const [orders, setOrders] = useLocalStorageState(
    "clickobat_orders",
    INITIAL_ORDERS,
  );
  const [productReviews, setProductReviews] = useLocalStorageState(
    "clickobat_product_reviews",
    INITIAL_PRODUCT_REVIEWS,
  );
  const [apotekerSettings, setApotekerSettings] = useLocalStorageState(
    "clickobat_apoteker_settings",
    {
      pharmacistName: "apt. Ryu Hasan, S.Farm.",
      sipa: "19920512/SIPA_35.04/2025/2019",
      shiftStatus: "Online 24 Jam",
    },
  );
  const [adminSettings, setAdminSettings] = useLocalStorageState(
    "clickobat_admin_settings",
    {
      platformName: "Click.Obat",
      psefAutoReport: true,
      strictRxLock: true,
    },
  );

  const cartCount = useMemo(
    () =>
      cart.reduce((acc, item) => {
        const exists = medicines.some((m) => m.id === item.id);
        return exists ? acc + (Number(item.qty) || 0) : acc;
      }, 0),
    [cart, medicines],
  );

  const addToCart = (medId, qty = 1) => {
    const med = medicines.find((m) => m.id === medId);
    if (!med) return;
    if ((med.stock ?? 0) <= 0) {
      showToast(`Stok ${med.name} sedang habis.`, "error");
      return;
    }
    const safeQty = Math.min(Math.max(1, Number(qty) || 1), med.stock);
    setCart((prev) => {
      const existing = prev.find((i) => i.id === medId);
      if (existing) {
        const nextQty = Math.min(med.stock, existing.qty + safeQty);
        return prev.map((i) => (i.id === medId ? { ...i, qty: nextQty } : i));
      }
      return [...prev, { id: medId, qty: safeQty, selected: true }];
    });
    showToast(`${med.name} (${safeQty}x) ditambahkan ke keranjang!`);
  };

  const canAccessPortal = (targetPortal, userObj = currentUser) => {
    if (targetPortal === "guest" || targetPortal === "auth") return true;
    if (!userObj) return false;
    if (targetPortal === "superadmin") return userObj.role === "superadmin";
    if (targetPortal === "apoteker") return userObj.role === "apoteker";
    if (targetPortal === "user") return userObj.role === "user";
    return false;
  };

  useEffect(() => {
    if (currentUser?.email) {
      const liveUser = registeredUsers.find(
        (u) => u.email.toLowerCase() === currentUser.email.toLowerCase(),
      );
      if (!liveUser || liveUser.status === "Nonaktif") {
        setCurrentUser(null);
        setPortal("auth");
        showToast(
          "Sesi berakhir karena akun dinonaktifkan atau dihapus.",
          "error",
        );
        return;
      }
      if (
        liveUser.name !== currentUser.name ||
        liveUser.role !== currentUser.role
      ) {
        setCurrentUser((prev) =>
          prev ? { ...prev, name: liveUser.name, role: liveUser.role } : prev,
        );
      }
    }
    if (portal === "auth" && currentUser?.role) {
      setPortal(currentUser.role);
      return;
    }
    if (!canAccessPortal(portal, currentUser)) {
      setPortal(currentUser ? currentUser.role : "auth");
    }
  }, [portal, currentUser, registeredUsers]);

  const navigatePortal = (targetPortal, tab) => {
    if (!canAccessPortal(targetPortal, currentUser)) {
      if (!currentUser) {
        showToast(
          "Silakan masuk (login) terlebih dahulu untuk melanjutkan.",
          "error",
        );
        setPortal("auth");
      } else {
        showToast(
          "Akses ditolak: Level akun Anda tidak memiliki izin ke halaman tersebut.",
          "error",
        );
      }
      return;
    }
    setPortal(targetPortal);
    if (tab) setUserTab(tab);
  };

  const clearTransientCheckoutStorage = () => {
    [
      "clickobat_tx_step_passed",
      "clickobat_tracked_order_id",
      "clickobat_rx_uploaded",
      "clickobat_rx_sim_status",
      "clickobat_rx_filename",
      "clickobat_active_rx_id",
      "clickobat_rx_allergy",
      "clickobat_rx_notes",
      "clickobat_shipping_opt",
      "clickobat_promo_code",
      "clickobat_promo_discount",
      "clickobat_payment_method",
      "clickobat_payment_verified",
      "clickobat_direct_buy",
    ].forEach((k) => localStorage.removeItem(k));
    setDirectBuyItem(null);
  };

  // Logout: data localStorage dipertahankan 1 hari (otomatis terhapus > 24 jam).
  // Hapus Akun Profil (isAccountDelete = true): hapus data akun & localStorage langsung.
  const handleUserLogout = (isAccountDelete = false) => {
    if (isAccountDelete) {
      if (currentUser?.email && currentUser.role === "user") {
        setRegisteredUsers((prev) =>
          prev.filter(
            (u) => u.email.toLowerCase() !== currentUser.email.toLowerCase(),
          ),
        );
      }
      [
        "clickobat_session",
        "clickobat_cart",
        "clickobat_user_profile",
        "clickobat_orders",
        "clickobat_portal",
      ].forEach((k) => localStorage.removeItem(k));
      clearTransientCheckoutStorage();
      setCart([]);
      setUserProfile({
        name: "",
        email: "",
        phone: "",
        age: "",
        bloodType: "",
        allergy: "",
        address: "",
      });
      setOrders([]);
      setUserTab("catalog");
      setCurrentUser(null);
      setPortal("guest");
      showToast("Akun Anda telah berhasil dihapus.");
      return;
    }

    ["clickobat_session", "clickobat_portal"].forEach((k) =>
      localStorage.removeItem(k),
    );
    setUserTab("catalog");
    setCurrentUser(null);
    setPortal("guest");
    showToast("Anda telah berhasil keluar.");
  };

  const handleApotekerLogout = () => {
    ["clickobat_session", "clickobat_portal"].forEach((k) =>
      localStorage.removeItem(k),
    );
    setApotekerMenu("rx-queue");
    setCurrentUser(null);
    setPortal("guest");
    showToast(
      "Anda telah keluar dari Panel Apoteker. Perubahan tersimpan selama 1 hari.",
    );
  };

  const handleSuperAdminLogout = () => {
    ["clickobat_session", "clickobat_portal"].forEach((k) =>
      localStorage.removeItem(k),
    );
    setAdminMenu("metrics");
    setCurrentUser(null);
    setPortal("guest");
    showToast(
      "Anda telah keluar dari Panel Super Admin. Perubahan tersimpan selama 1 hari.",
    );
  };

  const resetAllData = () => {
    localStorage.clear();
    setMedicines(INITIAL_MEDICINES);
    setRxQueue(INITIAL_RX_QUEUE);
    setClinicalHistory(INITIAL_CLINICAL_HISTORY);
    setConsultations(INITIAL_CONSULTATIONS);
    setLegalities(INITIAL_LEGALITIES);
    setSecurityLogs(INITIAL_SECURITY_LOGS);
    setOmnichannels(INITIAL_OMNICHANNEL);
    showToast("Pengaturan sistem telah dikembalikan ke awal.");
  };

  if (systemErrorPage) {
    return <SystemErrorPage onBack={() => setSystemErrorPage(null)} />;
  }

  return (
    <div
      className={`flex flex-col bg-[#F8FAFC] text-[#111111] overflow-x-clip ${
        (portal === "apoteker" || portal === "superadmin") && !systemErrorPage
          ? "min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden"
          : portal === "user" && userTab === "consultation" && !systemErrorPage
            ? "h-[100dvh] overflow-hidden"
            : "min-h-[100dvh]"
      }`}
    >
      <style>{TRANSITIONS_DEV_CSS}</style>
      {showSplash && portal === "guest" && !currentUser && (
        <SplashIntro onFinish={() => setShowSplash(false)} />
      )}

      {/* POP-UP STATUS FIXED MODAL DENGAN VIDEO ANIMASI */}
      <StatusPopupModal popup={toast} onClose={() => setToast(null)} />

      {/* TOMBOL GULIR KE ATAS (MUNCUL SAAT HALAMAN DIGULIR KE BAWAH) */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Gulir ke atas"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 neo-btn px-3.5 py-2.5 bg-[#FFD166] text-xs flex items-center gap-1.5 t-badge-pop"
        >
          <span>Hihu~</span>
        </button>
      )}

      {/* HEADER BERSIH SESUAI PERAN (TANPA SWITCHER ROLE) */}
      <header
        className={`sticky top-0 z-40 shrink-0 border-b-[3px] transition-all duration-200 ${
          isHeaderScrolled
            ? "bg-white/60 backdrop-blur-md border-[#111111]/85"
            : "bg-white border-[#111111]"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-3">
          <button
            onClick={() =>
              setPortal(
                currentUser?.role === "apoteker"
                  ? "apoteker"
                  : currentUser?.role === "superadmin"
                    ? "superadmin"
                    : "guest",
              )
            }
            className="flex items-center gap-2.5 group"
          >
            <img
              src="/icon-navbar.png"
              alt="Logo Click.Obat"
              className="w-9 h-9 sm:w-11 sm:h-11 object-contain rounded-xl group-hover:-translate-y-0.5 transition-transform"
            />
            <div className="text-left">
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight block leading-none">
                Click<span className="text-[#006c4d]">.Obat</span>
              </span>
              <span className="text-[11px] font-bold text-slate-500">
                Apotek Digital & Telefarmasi
              </span>
            </div>
          </button>

          {/* Navigasi Header Kanan */}
          <div className="hidden md:flex flex-wrap items-center justify-end gap-2 lg:gap-2.5">
            {(portal === "guest" || portal === "auth") && !currentUser && (
              <>
                <button
                  onClick={() => setPortal("guest")}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold border-2 transition-all ${
                    portal === "guest"
                      ? "bg-[#52C498] border-[#111111] shadow-[2px_2px_0px_#111111]"
                      : "border-transparent hover:bg-slate-100"
                  }`}
                >
                  Home
                </button>
                <button
                  onClick={() => setPortal("auth")}
                  className={`neo-btn px-4 py-2 text-xs ${
                    portal === "auth" ? "bg-[#FFD166]" : "bg-white"
                  }`}
                >
                  Masuk/Daftar
                </button>
              </>
            )}

            {portal === "guest" && currentUser?.role === "user" && (
              <>
                <button
                  onClick={() => setPortal("guest")}
                  className="px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 bg-[#52C498] border-[#111111] shadow-[2px_2px_0px_#111111]"
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    setUserTab("catalog");
                    setPortal("user");
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 border-transparent hover:bg-slate-100"
                >
                  Menu Utama
                </button>
                <button
                  onClick={() => {
                    setUserTab("cart");
                    setPortal("user");
                  }}
                  className="relative neo-btn px-3.5 py-2 flex items-center gap-1.5 text-xs bg-[#FFD166]"
                >
                  <Icon name="cart" className="w-4 h-4" />
                  <span>Keranjang</span>
                  <span
                    key={cartCount}
                    className="px-1.5 py-0.5 text-[11px] rounded-full bg-[#111111] text-white t-badge-pop"
                  >
                    {cartCount}
                  </span>
                </button>
                <button
                  onClick={() => {
                    setUserTab("profile");
                    setPortal("user");
                  }}
                  className="px-3.5 py-2 rounded-xl border-2 border-[#111111] text-xs font-extrabold flex items-center gap-1.5 bg-[#9CD5E8]"
                >
                  <Icon name="user" className="w-4 h-4 shrink-0" />
                  <span className="max-w-[9rem] truncate">
                    {userProfile.name}
                  </span>
                </button>
                <button
                  onClick={() => handleUserLogout(false)}
                  className="neo-btn px-3.5 py-2 bg-white text-[#EF4444] text-xs"
                >
                  Keluar
                </button>
              </>
            )}

            {portal === "guest" &&
              (currentUser?.role === "apoteker" ||
                currentUser?.role === "superadmin") && (
                <>
                  <button
                    onClick={() => setPortal("guest")}
                    className="px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 bg-[#52C498] border-[#111111] shadow-[2px_2px_0px_#111111]"
                  >
                    Home
                  </button>
                  <button
                    onClick={() => setPortal(currentUser.role)}
                    className="neo-btn px-4 py-2 bg-[#FFD166] text-xs"
                  >
                    {currentUser.role === "apoteker"
                      ? "Panel Apoteker"
                      : "Panel Super Admin"}
                  </button>
                  <button
                    onClick={
                      currentUser.role === "apoteker"
                        ? handleApotekerLogout
                        : handleSuperAdminLogout
                    }
                    className="neo-btn px-3.5 py-2 bg-white text-[#EF4444] text-xs"
                  >
                    Keluar
                  </button>
                </>
              )}

            {portal === "user" && currentUser && (
              <>
                <button
                  onClick={() => setPortal("guest")}
                  className="px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 border-transparent hover:bg-slate-100"
                >
                  Home
                </button>
                <button
                  onClick={() => setUserTab("catalog")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 transition-all ${
                    userTab !== "cart" && userTab !== "profile"
                      ? "bg-[#52C498] border-[#111111] shadow-[2px_2px_0px_#111111]"
                      : "border-transparent hover:bg-slate-100"
                  }`}
                >
                  Menu Utama
                </button>
                <button
                  onClick={() => setUserTab("cart")}
                  className={`relative neo-btn px-3.5 py-2 flex items-center gap-1.5 text-xs ${
                    userTab === "cart" ? "bg-[#52C498]" : "bg-[#FFD166]"
                  }`}
                >
                  <Icon name="cart" className="w-4 h-4" />
                  <span>Keranjang</span>
                  <span
                    key={cartCount}
                    className="px-1.5 py-0.5 text-[11px] rounded-full bg-[#111111] text-white t-badge-pop"
                  >
                    {cartCount}
                  </span>
                </button>
                <button
                  onClick={() => setUserTab("profile")}
                  className={`px-3.5 py-2 rounded-xl border-2 border-[#111111] text-xs font-extrabold flex items-center gap-1.5 ${
                    userTab === "profile"
                      ? "bg-[#52C498] shadow-[2px_2px_0px_#111111]"
                      : "bg-[#9CD5E8]"
                  }`}
                >
                  <Icon name="user" className="w-4 h-4 shrink-0" />
                  <span className="max-w-[9rem] truncate">
                    {userProfile.name}
                  </span>
                </button>
                <button
                  onClick={() => handleUserLogout(false)}
                  className="neo-btn px-3.5 py-2 bg-white text-[#EF4444] text-xs"
                >
                  Keluar
                </button>
              </>
            )}

            {(portal === "apoteker" || portal === "superadmin") &&
              currentUser && (
                <button
                  type="button"
                  onClick={
                    portal === "apoteker"
                      ? handleApotekerLogout
                      : handleSuperAdminLogout
                  }
                  className="neo-btn px-4 py-2 bg-[#EF4444] text-white text-xs inline-flex items-center gap-1.5"
                >
                  <span>Keluar</span>
                </button>
              )}
          </div>

          <button
            onClick={() => setMobileNavOpen((v) => !v)}
            className="md:hidden neo-btn min-w-[2.75rem] min-h-[2.75rem] p-2 bg-white flex items-center justify-center"
            aria-label="Toggle Menu"
          >
            <Icon name={mobileNavOpen ? "x" : "menu"} className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileNavOpen && (
          <div className="md:hidden px-4 pb-4 pt-2 border-t-2 border-[#111111] bg-[#F8FAFC] t-dropdown-in space-y-2">
            {(portal === "guest" || portal === "auth") && !currentUser && (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setPortal("guest");
                    setMobileNavOpen(false);
                  }}
                  className="flex-1 neo-btn py-2 bg-[#52C498] text-xs"
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    setPortal("auth");
                    setMobileNavOpen(false);
                  }}
                  className="flex-1 neo-btn py-2 bg-[#FFD166] text-xs"
                >
                  Masuk/Daftar
                </button>
              </div>
            )}
            {portal === "guest" && currentUser?.role === "user" && (
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setUserTab("catalog");
                    setPortal("user");
                    setMobileNavOpen(false);
                  }}
                  className="flex-1 neo-btn py-2 bg-[#52C498] text-xs"
                >
                  Menu Utama
                </button>
                <button
                  onClick={() => {
                    setUserTab("cart");
                    setPortal("user");
                    setMobileNavOpen(false);
                  }}
                  className="flex-1 neo-btn py-2 bg-[#FFD166] text-xs"
                >
                  Keranjang ({cartCount})
                </button>
                <button
                  onClick={() => {
                    handleUserLogout(false);
                    setMobileNavOpen(false);
                  }}
                  className="neo-btn px-3 py-2 bg-white text-[#EF4444] text-xs"
                >
                  Keluar
                </button>
              </div>
            )}
            {portal === "guest" &&
              (currentUser?.role === "apoteker" ||
                currentUser?.role === "superadmin") && (
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setPortal(currentUser.role);
                      setMobileNavOpen(false);
                    }}
                    className="flex-1 neo-btn py-2 bg-[#FFD166] text-xs"
                  >
                    {currentUser.role === "apoteker"
                      ? "Panel Apoteker"
                      : "Panel Super Admin"}
                  </button>
                  <button
                    onClick={() => {
                      if (currentUser.role === "apoteker")
                        handleApotekerLogout();
                      else handleSuperAdminLogout();
                      setMobileNavOpen(false);
                    }}
                    className="neo-btn px-3 py-2 bg-white text-[#EF4444] text-xs"
                  >
                    Keluar
                  </button>
                </div>
              )}
            {portal === "user" && currentUser && (
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setPortal("guest");
                    setMobileNavOpen(false);
                  }}
                  className="neo-btn px-3 py-2 bg-white text-xs"
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    setUserTab("cart");
                    setMobileNavOpen(false);
                  }}
                  className="neo-btn px-3 py-2 bg-[#FFD166] text-xs"
                >
                  Keranjang ({cartCount})
                </button>
                <button
                  onClick={() => {
                    setUserTab("profile");
                    setMobileNavOpen(false);
                  }}
                  className="neo-btn px-3 py-2 bg-[#9CD5E8] text-xs"
                >
                  Profil
                </button>
                <button
                  onClick={() => {
                    handleUserLogout(false);
                    setMobileNavOpen(false);
                  }}
                  className="neo-btn px-3 py-2 bg-[#EF4444] text-white text-xs"
                >
                  Keluar
                </button>
              </div>
            )}
            {(portal === "apoteker" || portal === "superadmin") &&
              currentUser && (
                <div className="flex justify-end">
                  <button
                    onClick={() => {
                      if (portal === "apoteker") handleApotekerLogout();
                      else handleSuperAdminLogout();
                      setMobileNavOpen(false);
                    }}
                    className="neo-btn px-4 py-2 bg-[#EF4444] text-white text-xs inline-flex items-center gap-1.5"
                  >
                    <span>Keluar</span>
                  </button>
                </div>
              )}
          </div>
        )}
      </header>

      {/* MAIN CONTENT ROUTER */}
      <main
        className={`flex-1 ${portal === "auth" ? "flex items-center justify-center" : ""} ${
          portal === "apoteker" || portal === "superadmin"
            ? "lg:min-h-0 lg:overflow-hidden"
            : portal === "user" && userTab === "consultation"
              ? "min-h-0 overflow-hidden flex flex-col"
              : ""
        }`}
      >
        {portal === "guest" && (
          <GuestView
            medicines={medicines}
            productReviews={productReviews}
            currentUser={currentUser}
            onAddToCart={(medId, qty = 1) => {
              if (!currentUser || currentUser.role !== "user") {
                showToast(
                  "Silakan masuk (login) terlebih dahulu untuk membeli obat.",
                  "error",
                );
                setPortal("auth");
                return;
              }
              addToCart(medId, qty);
            }}
            onDirectBuy={(med, qty = 1) => {
              if (!currentUser || currentUser.role !== "user") {
                showToast(
                  "Silakan masuk terlebih dahulu untuk membeli obat.",
                  "error",
                );
                setPortal("auth");
                return;
              }
              if ((med.stock ?? 0) <= 0) {
                showToast(`Stok ${med.name} sedang habis.`, "error");
                return;
              }
              const safeQty = Math.min(
                Math.max(1, Number(qty) || 1),
                med.stock,
              );
              [
                "clickobat_rx_uploaded",
                "clickobat_rx_sim_status",
                "clickobat_rx_filename",
                "clickobat_active_rx_id",
                "clickobat_payment_verified",
              ].forEach((k) => localStorage.removeItem(k));
              try {
                localStorage.setItem(
                  "clickobat_tx_step_passed",
                  JSON.stringify({
                    cartPassed: true,
                    rxPassed: false,
                    trackingPassed: false,
                  }),
                );
              } catch {}
              setDirectBuyItem({ id: med.id, qty: safeQty });
              setUserTab("prescription");
              setPortal("user");
            }}
            onRequireAuth={(msg) => {
              showToast(msg || "Silakan masuk terlebih dahulu.", "error");
              setPortal("auth");
            }}
            onNavigate={(p, tab) => navigatePortal(p, tab)}
          />
        )}

        {portal === "auth" && (
          <AuthView
            registeredUsers={registeredUsers}
            showToast={showToast}
            onRegisterUser={(newUser) => {
              const userRecord = {
                id: newUser.id || `USR-${Math.floor(10 + Math.random() * 90)}`,
                status: "Aktif",
                role: "user",
                ...newUser,
              };
              setRegisteredUsers((prev) => {
                const exists = prev.some(
                  (u) =>
                    u.email.toLowerCase() === userRecord.email.toLowerCase(),
                );
                return exists
                  ? prev.map((u) =>
                      u.email.toLowerCase() === userRecord.email.toLowerCase()
                        ? userRecord
                        : u,
                    )
                  : [userRecord, ...prev];
              });
              clearTransientCheckoutStorage();
              setCart([]);
              setOrders([]);
              setUserProfile({
                name: userRecord.name,
                email: userRecord.email,
                phone: userRecord.phone || "",
                age: "",
                bloodType: "",
                allergy: "",
                address: "",
              });
              setSecurityLogs((prev) => [
                {
                  id: `LOG-${Math.floor(100 + Math.random() * 900)}`,
                  actor: userRecord.email,
                  activity: `Registrasi akun pasien baru (${userRecord.name})`,
                  ip: "103.45.12.90",
                  time: "Baru saja",
                  status: "Terverifikasi",
                },
                ...prev,
              ]);
              setUserTab("catalog");
              setCurrentUser({
                email: userRecord.email,
                name: userRecord.name,
                role: "user",
              });
              setPortal("user");
              showToast(
                `Registrasi terverifikasi! Selamat datang, ${userRecord.name}.`,
              );
            }}
            onLoginSuccess={(sessionUser) => {
              const isSwitchingUser =
                sessionUser.role === "user" &&
                userProfile?.email?.toLowerCase() !==
                  sessionUser.email?.toLowerCase();
              if (isSwitchingUser) {
                clearTransientCheckoutStorage();
                const isDemoBudi =
                  sessionUser.email.toLowerCase() === "budi.santoso@email.id";
                if (isDemoBudi) {
                  setCart([
                    { id: "OBT-002", qty: 2, selected: true },
                    { id: "OBT-001", qty: 1, selected: true },
                  ]);
                  setOrders(INITIAL_ORDERS);
                  setUserProfile(INITIAL_USER_PROFILE);
                } else {
                  setCart([]);
                  setOrders([]);
                  setUserProfile({
                    name: sessionUser.name,
                    email: sessionUser.email,
                    phone: sessionUser.phone || "",
                    age: "",
                    bloodType: "",
                    allergy: "",
                    address: "",
                  });
                }
              } else if (sessionUser.role === "user") {
                setUserProfile((prev) => ({
                  ...prev,
                  name: sessionUser.name,
                  email: sessionUser.email,
                  phone: sessionUser.phone || prev.phone,
                }));
              }
              setCurrentUser(sessionUser);
              if (sessionUser.role === "apoteker") {
                setApotekerSettings((prev) => ({
                  ...prev,
                  pharmacistName: sessionUser.name || prev.pharmacistName,
                }));
              }
              if (sessionUser.role === "user") setUserTab("catalog");
              setPortal(sessionUser.role);
              showToast(`Berhasil masuk sebagai ${sessionUser.name}!`);
            }}
            onSecurityReject={(emailTried, reason) => {
              setSecurityLogs((prev) => [
                {
                  id: `LOG-${Math.floor(100 + Math.random() * 900)}`,
                  actor: emailTried || "Guest",
                  activity: reason,
                  ip: "127.0.0.1",
                  time: "Baru saja",
                  status: "Diblokir",
                },
                ...prev,
              ]);
            }}
          />
        )}

        {portal === "user" && canAccessPortal("user") && (
          <UserPortalView
            activeTab={userTab}
            productReviews={productReviews}
            setProductReviews={setProductReviews}
            adminSettings={adminSettings}
            setActiveTab={setUserTab}
            medicines={medicines}
            setMedicines={setMedicines}
            cart={cart}
            setCart={setCart}
            directBuyItem={directBuyItem}
            setDirectBuyItem={setDirectBuyItem}
            addToCart={addToCart}
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            orders={orders}
            setOrders={setOrders}
            rxQueue={rxQueue}
            setRxQueue={setRxQueue}
            consultations={consultations}
            setConsultations={setConsultations}
            showToast={showToast}
            onLogout={() => handleUserLogout(false)}
            onDeleteAccount={() => handleUserLogout(true)}
          />
        )}

        {portal === "apoteker" && canAccessPortal("apoteker") && (
          <ApotekerPortal
            activeMenu={apotekerMenu}
            setActiveMenu={setApotekerMenu}
            rxQueue={rxQueue}
            setRxQueue={setRxQueue}
            consultations={consultations}
            setConsultations={setConsultations}
            clinicalHistory={clinicalHistory}
            setClinicalHistory={setClinicalHistory}
            medicines={medicines}
            setMedicines={setMedicines}
            settings={apotekerSettings}
            setSettings={setApotekerSettings}
            showToast={showToast}
            onLogout={handleApotekerLogout}
          />
        )}

        {portal === "superadmin" && canAccessPortal("superadmin") && (
          <SuperAdminPortal
            activeMenu={adminMenu}
            setActiveMenu={setAdminMenu}
            currentUser={currentUser}
            registeredUsers={registeredUsers}
            setRegisteredUsers={setRegisteredUsers}
            setUserProfile={setUserProfile}
            userProfile={userProfile}
            setApotekerSettings={setApotekerSettings}
            setCart={setCart}
            medicines={medicines}
            setMedicines={setMedicines}
            legalities={legalities}
            setLegalities={setLegalities}
            securityLogs={securityLogs}
            setSecurityLogs={setSecurityLogs}
            omnichannels={omnichannels}
            setOmnichannels={setOmnichannels}
            rxQueue={rxQueue}
            orders={orders}
            adminSettings={adminSettings}
            setAdminSettings={setAdminSettings}
            onResetAll={resetAllData}
            showToast={showToast}
            onLogout={handleSuperAdminLogout}
          />
        )}
      </main>

      {/* MODAL INFORMASI FOOTER CLICK.OBAT */}
      <Modal
        open={Boolean(footerModal)}
        onClose={() => setFooterModal(null)}
        title={footerModal?.title || "Informasi Click.Obat"}
        maxWidth="max-w-lg"
      >
        {footerModal && (
          <div className="space-y-4 text-xs sm:text-sm text-slate-700">
            <p className="leading-relaxed text-justify">{footerModal.desc}</p>
            {footerModal.points && (
              <ul className="space-y-2">
                {footerModal.points.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 p-2.5 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] text-xs font-semibold"
                  >
                    <Icon
                      name="check"
                      className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              {footerModal.actionLabel && (
                <button
                  type="button"
                  onClick={() => {
                    const act = footerModal.onAction;
                    setFooterModal(null);
                    act?.();
                  }}
                  className="neo-btn px-4 py-2 bg-[#52C498] text-xs"
                >
                  {footerModal.actionLabel}
                </button>
              )}
              <button
                type="button"
                onClick={() => setFooterModal(null)}
                className="neo-btn px-4 py-2 bg-white text-xs"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* FOOTER ALA ALODOKTER + MEDIA PARTNER CLICK.OBAT */}
      <footer
        className={`shrink-0 bg-white border-t-[3px] border-[#111111] ${
          (portal === "apoteker" ||
            portal === "superadmin" ||
            (portal === "user" && userTab === "consultation")) &&
          !systemErrorPage
            ? "mt-0"
            : portal === "auth"
              ? "mt-2"
              : "mt-10"
        }`}
      >
        {!(
          portal === "guest" ||
          (portal === "user" && userTab !== "consultation")
        ) || systemErrorPage ? (
          <div
            className={`max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs font-semibold text-slate-600 ${
              portal === "user" && userTab === "consultation"
                ? "py-2.5 sm:py-3"
                : "py-4"
            }`}
          >
            <p className="text-center">
              © 2026 Click.Obat — Telefarmasi &amp; Apotek Digital Terverifikasi
              PSEF Kemenkes RI.
            </p>
          </div>
        ) : (
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Bagian 1 (Kiri, Lebih Besar): Deskripsi Platform + Hak Cipta & Enkripsi */}
              <div className="md:col-span-6 lg:col-span-8 space-y-3">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                  Platform telepharmacy resmi yang beroperasi 24 jam untuk
                  menghubungkan pasien dengan apoteker berizin SIPA serta mitra
                  apotek terpercaya. Dilengkapi fitur konsultasi jarak jauh,
                  verifikasi resep digital, pelacakan pengantaran obat via GPS
                  secara real-time, hingga pengingat jadwal minum obat yang
                  seluruh datanya dilindungi enkripsi demi keamanan kesehatan
                  Anda.
                </p>
                <div className="pt-2 space-y-2 text-xs font-semibold text-slate-600">
                  <p className="text-left">
                    © 2026 Click.Obat — Telefarmasi &amp; Apotek Digital
                    Terverifikasi PSEF Kemenkes RI.
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D1FAE5] border-2 border-[#111111] text-[10px] font-extrabold text-[#111111]">
                      Enkripsi Medis AES-256 • 24 Jam
                    </span>
                    <a
                      href="https://wa.me/6283833606649"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-2.5 py-0.5 rounded-full bg-[#DE5556] border-2 border-[#111111] text-[10px] font-extrabold text-[#111111] hover:opacity-90 transition-opacity no-underline hover:no-underline"
                    >
                      Demo Website • by Developer — M🧿
                    </a>
                  </div>
                </div>
              </div>

              {/* Bagian 2 (Tengah): Click.Obat */}
              <div className="md:col-span-3 lg:col-span-2 space-y-2.5">
                <h3 className="font-extrabold text-sm text-[#111111]">
                  Click.Obat
                </h3>
                <ul className="space-y-2 text-xs font-semibold text-slate-600">
                  <li>
                    <a
                      href="#tentang-kami"
                      onClick={(e) => {
                        e.preventDefault();
                        const scrollToAbout = () => {
                          const el = document.getElementById("tentang-kami");
                          if (el)
                            el.scrollIntoView({
                              behavior: "smooth",
                              block: "start",
                            });
                        };
                        if (portal !== "guest") {
                          setPortal("guest");
                          setTimeout(scrollToAbout, 80);
                        } else {
                          scrollToAbout();
                        }
                      }}
                      className="hover:text-[#006c4d] no-underline hover:no-underline text-left transition-colors inline-block"
                    >
                      Tentang Kami
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:minclico@gmail.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#006c4d] no-underline hover:no-underline text-left transition-colors inline-block"
                    >
                      Hubungi Kami
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        setFooterModal({
                          label: "Langganan Obat Rutin",
                          title: "Langganan & Pengingat Obat Rutin",
                          desc: "Atur pengingat minum obat harian (Pagi, Siang, Malam) serta notifikasi beli ulang otomatis untuk terapi kronis agar tidak pernah kehabisan obat.",
                          points: [
                            "Alarm jadwal minum terenkripsi AES-256",
                            "Pengingat beli ulang H-3 sebelum obat habis",
                            "Tebus ulang 1-klik ke keranjang",
                          ],
                        })
                      }
                      className="hover:text-[#006c4d] no-underline hover:no-underline text-left transition-colors"
                    >
                      Langganan Obat Rutin
                    </button>
                  </li>
                </ul>
              </div>

              {/* Bagian 3 (Kanan): Lainnya */}
              <div className="md:col-span-3 lg:col-span-2 space-y-2.5">
                <h3 className="font-extrabold text-sm text-[#111111]">
                  Lainnya
                </h3>
                <ul className="space-y-2 text-xs font-semibold text-slate-600">
                  {[
                    {
                      label: "Syarat & Ketentuan",
                      title: "Syarat & Ketentuan Layanan",
                      desc: "Penggunaan layanan Click.Obat tunduk pada regulasi PSEF Kementerian Kesehatan RI dan pengawasan BPOM terkait peredaran obat bebas maupun obat keras.",
                      points: [
                        "Obat keras (K) wajib menyertakan resep dokter sah",
                        "Verifikasi apoteker dilakukan sebelum pengemasan",
                        "Pembatalan pesanan tersedia sebelum kurir tiba",
                      ],
                    },
                    {
                      label: "Iklan & Kerja Sama",
                      title: "Iklan & Kerja Sama Brand Kesehatan",
                      desc: "Kolaborasi edukasi kesehatan, promosi vitamin resmi berizin BPOM, serta kampanye kesadaran penggunaan antibiotik bijak bersama Click.Obat.",
                      points: [
                        "Hanya produk berizin edar resmi BPOM",
                        "Konten promosi ditinjau oleh tim farmasi",
                        "Hubungi: partnershipclico@gmail.com",
                      ],
                    },
                    {
                      label: "Gabung Tim Apoteker",
                      title: "Gabung Tim Apoteker Click.Obat",
                      desc: "Kami mengundang Apoteker berizin STRA & SIPA aktif untuk bergabung memberikan layanan telekonseling dan verifikasi resep elektronik.",
                      points: [
                        "Memiliki STRA & SIPA yang masih berlaku",
                        "Jadwal shift fleksibel (Online 24 Jam)",
                        "Dukungan sistem SOAP & AI Asisten Apoteker",
                      ],
                    },
                    {
                      label: "Daftarkan Apotek",
                      title: "Daftarkan Apotek Mitra Click.Obat",
                      desc: "Perluas jangkauan apotek resmi Anda melalui jaringan digital Click.Obat dengan integrasi stok real-time dan kurir GPS.",
                      points: [
                        "Memiliki SIA & izin PSEF/terdaftar resmi",
                        "Sinkronisasi master katalog & stok otomatis",
                        "Jangkauan pengiriman hingga skala regional",
                      ],
                    },
                  ].map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => setFooterModal(item)}
                        className="hover:text-[#006c4d] no-underline hover:no-underline text-left transition-colors"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </footer>
    </div>
  );
}

// ============================================================================
// 7. GUEST VIEW (HOME)
// ============================================================================
const getRandomDigitsForTarget = (target) => {
  const digits = Math.max(2, String(Math.max(0, target)).length);
  const min = Math.pow(10, digits - 1);
  const max = Math.pow(10, digits) - 1;
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

function PartnerScrambleStats({ medicines = [], sectionRef = null }) {
  const containerRef = useRef(null);
  const timerRef = useRef(null);
  const hasStartedRef = useRef(false);
  const [settled, setSettled] = useState(false);

  const statsItems = useMemo(() => {
    const pharmacyCount = new Set(
      medicines.map((m) => m.pharmacyLocation).filter(Boolean),
    ).size;
    const skuCount = medicines.length;
    const totalStock = medicines.reduce(
      (sum, m) => sum + (Number(m.stock) || 0),
      0,
    );

    return [
      {
        id: "apotek",
        target: pharmacyCount,
        label: "Apotek Mitra",
        bg: "bg-[#DDF7E3]",
      },
      {
        id: "produk",
        target: skuCount,
        label: "Produk Obat BPOM",
        bg: "bg-[#FFD166]",
      },
      {
        id: "stok",
        target: totalStock,
        label: "Stok Obat Aktif",
        bg: "bg-[#E0F2FE]",
      },
    ];
  }, [medicines]);

  const statsItemsRef = useRef(statsItems);
  statsItemsRef.current = statsItems;

  const [displayValues, setDisplayValues] = useState(() =>
    statsItems.map((item) => getRandomDigitsForTarget(item.target)),
  );

  useEffect(() => {
    if (settled) {
      setDisplayValues(statsItems.map((item) => item.target));
    }
  }, [statsItems, settled]);

  useEffect(() => {
    const targetEl = (sectionRef && sectionRef.current) || containerRef.current;
    if (!targetEl || hasStartedRef.current) return;

    const startScramble = () => {
      if (hasStartedRef.current) return;
      hasStartedRef.current = true;
      const startTime = Date.now();
      const totalDuration = 2500;

      timerRef.current = setInterval(() => {
        const currentStats = statsItemsRef.current;
        const elapsed = Date.now() - startTime;
        if (elapsed >= totalDuration) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          setDisplayValues(currentStats.map((item) => item.target));
          setSettled(true);
          return;
        }

        setDisplayValues(
          currentStats.map((item, idx) => {
            const itemLockTime = 1300 + idx * 550;
            if (elapsed >= itemLockTime) return item.target;
            return getRandomDigitsForTarget(item.target);
          }),
        );
      }, 50);
    };

    if (typeof IntersectionObserver === "undefined") {
      startScramble();
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startScramble();
          observer.disconnect();
        }
      },
      { threshold: 0.35, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(targetEl);
    return () => {
      observer.disconnect();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [sectionRef]);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 sm:gap-3 pt-2 select-none"
    >
      {statsItems.map((item, idx) => (
        <div
          key={item.id}
          className={`${item.bg} rounded-xl border-2 border-[#111111] shadow-[2px_2px_0_#111111] px-2.5 py-2.5 sm:px-3 sm:py-3`}
        >
          <p className="text-lg sm:text-2xl font-extrabold font-mono tabular-nums leading-none text-[#111111]">
            {displayValues[idx]}
          </p>
          <p className="text-[10px] sm:text-[11px] font-bold text-[#111111]/80 mt-1 leading-tight">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}

function GuestView({
  medicines,
  productReviews = [],
  currentUser,
  onAddToCart,
  onDirectBuy,
  onRequireAuth,
  onNavigate,
}) {
  const mediaPartnerSectionRef = useRef(null);
  const [selectedMed, setSelectedMed] = useState(null);
  const [selectedAge, setSelectedAge] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [guestPage, setGuestPage] = useLocalStorageState(
    "clickobat_guest_page",
    1,
  );
  const [guestArticlePage, setGuestArticlePage] = useState(1);
  const catalogSectionRef = useRef(null);

  const scrollToCatalog = () => {
    catalogSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const filtered = medicines.filter((m) => {
    const matchAge = selectedAge === "Semua" || m.ageGroup === selectedAge;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      m.name.toLowerCase().includes(q) ||
      m.shortDesc.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q);
    return matchAge && matchSearch;
  });

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 space-y-10 sm:space-y-14 t-panel-reveal">
      {/* Hero Section */}
      <section className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center bg-[#9CD5E8] border-[3px] border-[#111111] rounded-2xl shadow-[4px_4px_0px_#111111] sm:shadow-[6px_6px_0px_#111111] p-5 sm:p-7 lg:p-10">
        <div className="lg:col-span-7 space-y-5 t-text-reveal">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFD166] border-2 border-[#111111] text-xs font-extrabold">
              <Icon name="shield" className="w-4 h-4" />
              Terverifikasi BPOM & PSEF Kemenkes RI
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#111111] text-[#FFD166] text-[10px] font-mono font-extrabold tracking-widest">
              // TELEFARMASI_24H
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
            Apotek Digital & <br /> Telefarmasi
          </h1>
          <p className="text-sm md:text-base text-[#111111]/85 max-w-xl">
            Era baru beli obat tanpa drama: 100% obat asli yang udah terjamin
            kualitasnya, upload resep dokter sekejap tanpa nunggu lama, plus
            akses konsultasi langsung bareng apoteker berizin SIPA kapan saja
            kamu butuh. Gak pake ribet, gak pake was-was—sekali klik, semuanya
            beres!
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              onClick={scrollToCatalog}
              className="neo-btn px-5 py-3 bg-[#52C498] text-xs sm:text-sm w-full sm:w-auto flex items-center justify-center gap-2"
            >
              Jelajahi Katalog →
            </button>
            <button
              onClick={() =>
                currentUser?.role === "user"
                  ? onNavigate("user", "consultation")
                  : onRequireAuth(
                      "Silakan masuk terlebih dahulu untuk konsultasi dengan Apoteker.",
                    )
              }
              className="neo-btn px-5 py-3 bg-white text-xs sm:text-sm w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <Icon name="chat" className="w-4 h-4" />
              Coba AI Chatbot & Apoteker
            </button>
          </div>
        </div>
        <div className="lg:col-span-5 space-y-3 t-stagger">
          {/* Komponen Visual / GIF di samping teks Hero */}
          <div className="neo-card overflow-hidden bg-[#111111] relative group">
            <img
              src="/background-home.gif"
              alt="Ilustrasi Kota Telefarmasi Click.Obat"
              className="w-full h-44 sm:h-52 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFD166] border-2 border-[#111111] text-[10px] font-extrabold shadow-[2px_2px_0px_#111111] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
              LIVE
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="neo-card p-3.5 bg-white">
              <p className="text-xl font-extrabold text-[#006c4d] t-number-pop">
                24 Jam
              </p>
              <p className="text-[11px] font-bold text-slate-600 mt-0.5">
                Konsultasi Apoteker Aktif
              </p>
            </div>
            <div className="neo-card p-3.5 bg-[#FFD166]">
              <p className="text-xl font-extrabold t-number-pop">100%</p>
              <p className="text-[11px] font-bold mt-0.5">
                Obat Asli Terdaftar BPOM
              </p>
            </div>
          </div>

          <div className="neo-card p-3.5 bg-white flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-extrabold">Unggah Resep Dokter</p>
              <p className="text-xs text-slate-600">
                Verifikasi cepat oleh apoteker SIPA
              </p>
            </div>
            <button
              onClick={() =>
                currentUser?.role === "user"
                  ? onNavigate("user", "prescription")
                  : onRequireAuth(
                      "Silakan masuk terlebih dahulu untuk mengunggah resep dokter.",
                    )
              }
              className="neo-btn px-4 py-2 bg-[#52C498] text-xs shrink-0"
            >
              Unggah
            </button>
          </div>
        </div>
      </section>

      {/* Pilih Sesuai Kebutuhan + Search Bar */}
      <section ref={catalogSectionRef} className="space-y-5 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold">Pilih Sesuai Kebutuhan</h2>
            <p className="text-sm text-slate-600">
              Temukan obat dan suplemen sesuai kelompok usia Remaja, Dewasa,
              hingga Lansia.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "Semua", label: "Semua Usia" },
              { id: "Remaja", label: "Remaja (10–19 thn)" },
              { id: "Dewasa", label: "Dewasa (19–59 thn)" },
              { id: "Lansia", label: "Lansia (60+ thn)" },
            ].map((age) => (
              <button
                key={age.id}
                onClick={() => {
                  setSelectedAge(age.id);
                  setGuestPage(1);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-extrabold border-2 border-[#111111] transition-all ${
                  selectedAge === age.id
                    ? "bg-[#FFD166] shadow-[2px_2px_0px_#111111]"
                    : "bg-white hover:bg-slate-100"
                }`}
              >
                {age.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search Bar Katalog */}
        <div className="relative max-w-xl">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
            <Icon name="search" className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setGuestPage(1);
            }}
            placeholder="Cari nama obat, vitamin, atau keluhan ..."
            className="w-full pl-10 pr-4 py-2.5 text-sm neo-input"
          />
        </div>

        {(() => {
          const itemsPerPage = 6;
          const totalPages = Math.max(
            1,
            Math.ceil(filtered.length / itemsPerPage),
          );
          const currentPage = Math.min(
            Math.max(1, Number(guestPage) || 1),
            totalPages,
          );
          const paginatedMeds = filtered.slice(
            (currentPage - 1) * itemsPerPage,
            currentPage * itemsPerPage,
          );

          return (
            <>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-5 lg:gap-6 t-stagger">
                {paginatedMeds.map((med, idx) => {
                  const globalIdx = (currentPage - 1) * itemsPerPage + idx;
                  const isLockedGuest =
                    !currentUser && globalIdx >= itemsPerPage;
                  if (isLockedGuest) {
                    return (
                      <div
                        key={med.id}
                        onClick={() =>
                          onRequireAuth(
                            "Silakan masuk terlebih dahulu untuk melihat dan membeli produk lainnya.",
                          )
                        }
                        className="relative cursor-pointer group select-none h-full"
                      >
                        <div className="opacity-85 pointer-events-none h-full">
                          <ProductCatalogCard
                            med={med}
                            onOpenDetail={() => {}}
                            onDirectBuy={() => {}}
                            onAddToCart={() => {}}
                          />
                        </div>
                        <div className="absolute inset-0 rounded-2xl bg-[#111111]/20 flex flex-col items-center justify-center p-4 text-center gap-2.5 transition-colors group-hover:bg-[#111111]/30">
                          <div className="w-11 h-11 rounded-2xl bg-[#FFD166] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] flex items-center justify-center">
                            <Icon
                              name="lock"
                              className="w-5 h-5 text-[#111111]"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <ProductCatalogCard
                      key={med.id}
                      med={med}
                      onOpenDetail={setSelectedMed}
                      onDirectBuy={(m, qty = 1) => {
                        if (currentUser?.role === "user" && onDirectBuy) {
                          onDirectBuy(m, qty);
                        } else {
                          onRequireAuth(
                            "Silakan masuk terlebih dahulu untuk membeli obat.",
                          );
                        }
                      }}
                      onAddToCart={(m, qty = 1) => onAddToCart(m.id, qty)}
                    />
                  );
                })}
              </div>

              {filtered.length > itemsPerPage && (
                <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
                  {currentPage > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setGuestPage(currentPage - 1);
                        scrollToCatalog();
                      }}
                      className="neo-btn px-3.5 py-2 bg-white text-xs"
                    >
                      ← Sebelumnya
                    </button>
                  )}
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                    (pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => {
                          setGuestPage(pageNum);
                          scrollToCatalog();
                        }}
                        className={`neo-btn w-9 h-9 text-xs flex items-center justify-center ${
                          currentPage === pageNum ? "bg-[#FFD166]" : "bg-white"
                        }`}
                      >
                        {pageNum}
                      </button>
                    ),
                  )}
                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => {
                      setGuestPage(Math.min(totalPages, currentPage + 1));
                      scrollToCatalog();
                    }}
                    className={`neo-btn px-3.5 py-2 text-xs ${
                      currentPage >= totalPages
                        ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                        : "bg-[#52C498]"
                    }`}
                  >
                    Berikutnya →
                  </button>
                </div>
              )}
            </>
          );
        })()}

        <ProductDetailModal
          med={selectedMed}
          reviews={productReviews}
          onClose={() => setSelectedMed(null)}
          onDirectBuy={() =>
            onRequireAuth("Silakan masuk terlebih dahulu untuk membeli obat.")
          }
          onAddToCart={(m, qty = 1) => onAddToCart(m.id, qty)}
        />
      </section>

      {/* Artikel & Edukasi Kesehatan */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold">
            Artikel & Edukasi Kesehatan
          </h2>
          <button
            onClick={() =>
              currentUser?.role === "user"
                ? onNavigate("user", "education")
                : onRequireAuth(
                    "Silakan masuk untuk membaca panduan edukasi lengkap.",
                  )
            }
            className="text-sm font-extrabold text-[#006c4d] hover:underline"
          >
            Lihat Semua →
          </button>
        </div>
        {(() => {
          const articlesPerPage = 3;
          const totalArticlePages = Math.max(
            1,
            Math.ceil(EDUCATION_ARTICLES.length / articlesPerPage),
          );
          const currentArticlePage = Math.min(
            guestArticlePage,
            totalArticlePages,
          );
          const paginatedArticles = EDUCATION_ARTICLES.slice(
            (currentArticlePage - 1) * articlesPerPage,
            currentArticlePage * articlesPerPage,
          );
          return (
            <>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-5 lg:gap-6 t-stagger">
                {paginatedArticles.map((art) => (
                  <div
                    key={art.id}
                    className="neo-card neo-card-hover p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2.5">
                      <PixelArtArticleIllustration
                        articleId={art.id}
                        className="w-full h-32"
                      />
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#9CD5E8] border-2 border-[#111111] text-[11px] font-extrabold">
                        {art.topic}
                      </span>
                      <h3 className="font-extrabold text-base leading-snug">
                        {art.title}
                      </h3>
                      <p className="text-xs text-slate-600 text-justify">
                        {art.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-500 pt-2">
                      <span>{art.author}</span>
                      <span>{art.readTime}</span>
                    </div>
                  </div>
                ))}
              </div>
              {EDUCATION_ARTICLES.length > articlesPerPage && (
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  <button
                    type="button"
                    disabled={currentArticlePage <= 1}
                    onClick={() =>
                      setGuestArticlePage(Math.max(1, currentArticlePage - 1))
                    }
                    className={`neo-btn px-3.5 py-2 text-xs ${
                      currentArticlePage <= 1
                        ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                        : "bg-white"
                    }`}
                  >
                    ← Sebelumnya
                  </button>
                  {Array.from(
                    { length: totalArticlePages },
                    (_, idx) => idx + 1,
                  ).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setGuestArticlePage(p)}
                      className={`neo-btn min-w-[2.5rem] px-3 py-2 text-xs ${
                        currentArticlePage === p ? "bg-[#FFD166]" : "bg-white"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={currentArticlePage >= totalArticlePages}
                    onClick={() =>
                      setGuestArticlePage(
                        Math.min(totalArticlePages, currentArticlePage + 1),
                      )
                    }
                    className={`neo-btn px-3.5 py-2 text-xs ${
                      currentArticlePage >= totalArticlePages
                        ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                        : "bg-[#52C498]"
                    }`}
                  >
                    Berikutnya →
                  </button>
                </div>
              )}
            </>
          );
        })()}
      </section>

      {/* MEDIA PARTNER & MITRA RESMI (ATAS TENTANG KAMI, TANPA ELEMEN KOTAK) */}
      <section
        ref={mediaPartnerSectionRef}
        className="mx-4 sm:mx-8 lg:mx-12 py-3 sm:py-4 my-2 sm:my-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 py-7 gap-6 lg:gap-8 items-center">
          {/* Kiri: 3 Logo Media Partner & Mitra Resmi Berjejer Rapi & Responsif */}
          <div className="lg:col-span-7 flex flex-wrap items-center justify-center gap-5 sm:gap-7 p-0">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/d/de/Logo_of_the_Ministry_of_Health_of_the_Republic_of_Indonesia.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original"
              alt="Kementerian Kesehatan RI"
              className="h-16 sm:h-20 lg:h-24 w-auto max-w-full object-contain transition-transform duration-200 hover:scale-105"
            />
            <span className="text-lg sm:text-xl font-extrabold text-[#111111] select-none">
              ✗
            </span>
            <img
              src="/media-partner.png"
              alt="Media Partner Click.Obat"
              className="h-20 sm:h-24 lg:h-28 w-auto max-w-full object-contain transition-transform duration-200 hover:scale-105"
            />
            <span className="text-lg sm:text-xl font-extrabold text-[#111111] select-none">
              ✗
            </span>
            <img
              src="https://uinsatu.ac.id/wp-content/uploads/2024/04/logo_uin_satu_standard_resmi_sesuai_statuta_upload_lambang.png"
              alt="UIN Sayyid Ali Rahmatullah Tulungagung"
              className="h-20 sm:h-24 lg:h-28 w-auto max-w-full object-contain transition-transform duration-200 hover:scale-105"
            />
          </div>

          {/* Kanan: Judul & Deskripsi Media Partner */}
          <div className="lg:col-span-5 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight text-[#111111]">
              Media Partner &amp; Mitra Kami
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
              Setiap kolaborasi memperkuat layanan telefarmasi yang aman. Inilah
              mitra resmi serta media partner yang mendukung ekosistem kesehatan
              digital Click.Obat dari sisi regulasi, akademik, hingga layanan
              apotek terpercaya.
            </p>
            <PartnerScrambleStats
              medicines={medicines}
              sectionRef={mediaPartnerSectionRef}
            />
          </div>
        </div>
      </section>

      {/* TENTANG KAMI (SETELAH ARTIKEL & EDUKASI) */}
      <section
        id="tentang-kami"
        className="scroll-mt-24 neo-card p-6 md:p-8 bg-[#FFD166] space-y-6"
      >
        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-white border-2 border-[#111111] text-xs font-extrabold">
              TENTANG CLICK.OBAT
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold leading-tight">
              Telefarmasi Modern
            </h2>
            <p className="text-sm leading-relaxed text-[#111111]/85 indent-6 sm:indent-10">
              Gagasan di balik lahirnya Click.Obat berawal dari diskusi kami,
              mahasiswa Program Studi Akuntansi Syariah UIN Sayyid Ali
              Rahmatullah Tulungagung — Ahmad Baihaqi Abdur Rohman, Eca Elysia
              Renata, Dyah Ayu Pitri Kirani, dan Sayyidah Adibatul Mardhiyyah
              saat menyusun rancangan bisnis untuk tugas mata kuliah Ekonomi
              Bisnis Digital di bawah bimbingan Bapak Choirul Anwar.
            </p>
            <p className="text-sm leading-relaxed text-[#111111]/85 indent-6 sm:indent-10">
              Melihat tingginya kebutuhan masyarakat di era serba cepat akan
              akses kesehatan yang praktis, aman, dan mudah dijangkau, kami
              merancang sebuah ekosistem e-pharmacy dan telepharmacy yang
              memadukan layanan konsultasi apoteker berizin dengan pembelian
              obat resmi dalam satu platform. Beroperasi selama 24 jam untuk
              mendampingi berbagai generasi, mulai dari remaja, dewasa, hingga
              lansia, Click.Obat menghadirkan fitur unggah resep digital,
              pelacakan pengiriman GPS secara real-time, serta pengingat jadwal
              minum obat otomatis agar setiap masyarakat, termasuk di daerah
              terpencil, dapat memperoleh layanan kefarmasian yang cepat dan
              terpercaya.
            </p>
          </div>
          <div className="lg:col-span-5 bg-white border-2 border-[#111111] rounded-2xl p-5 shadow-[4px_4px_0px_#111111] space-y-3">
            <h3 className="font-extrabold text-base">Tim Kami</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-bold">
              {[
                {
                  no: "150",
                  name: "Ahmad Baihaqi Abdur Rohman",
                  bg: "bg-[#F56554]",
                },
                { no: "136", name: "Eca Elysia Renata", bg: "bg-[#FE8145]" },
                {
                  no: "159",
                  name: "Dyah Ayu Pitri Kirani",
                  bg: "bg-[#FCA452]",
                },
                {
                  no: "160",
                  name: "Sayyidah Adibatul Mardhiyyah",
                  bg: "bg-[#457C32]",
                },
              ].map((mhs) => (
                <div
                  key={mhs.no}
                  className="p-2.5 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center gap-2.5"
                >
                  <span
                    className={`px-2 py-1 rounded-lg ${mhs.bg} border-2 border-[#111111] text-[10px] font-extrabold`}
                  >
                    {mhs.no}
                  </span>
                  <span className="leading-snug">{mhs.name}</span>
                </div>
              ))}
            </div>
            <div className="rounded-xl overflow-hidden border-2 border-[#111111] shadow-[3px_3px_0px_#111111] bg-[#F8FAFC]">
              <video
                src="https://public-assets.content-platform.envatousercontent.com/cbf761ac-cfe9-45da-ab8c-c2ead205e552/ccd7eee9-1192-4666-b902-069f0550ebea/downloaded-file20261126-8-i4gwwp.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-36 sm:h-40 object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 8. AUTH VIEW (LOGIN & REGISTER + OTP WHATSAPP + GOOGLE LOGIN)
// ============================================================================
function AuthView({
  registeredUsers,
  onRegisterUser,
  onLoginSuccess,
  onSecurityReject,
  showToast,
}) {
  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // OTP Step state saat register
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("123456");
  const [pendingRegData, setPendingRegData] = useState(null);

  const [errorShake, setErrorShake] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState(0);
  const [lockoutLeft, setLockoutLeft] = useState(0);
  const [otpAttempts, setOtpAttempts] = useState(0);

  useEffect(() => {
    if (!lockoutUntil) {
      setLockoutLeft(0);
      return;
    }
    const tick = () => {
      const diff = Math.max(0, Math.ceil((lockoutUntil - Date.now()) / 1000));
      setLockoutLeft(diff);
      if (diff <= 0) {
        setLockoutUntil(0);
        setLoginAttempts(0);
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [lockoutUntil]);

  const triggerError = (msg, logReason = null) => {
    setErrorMsg("");
    setErrorShake(true);
    setTimeout(() => setErrorShake(false), 450);
    if (showToast) {
      showToast(msg, "error");
    } else {
      setErrorMsg(msg);
    }
    if (logReason && onSecurityReject) {
      onSecurityReject(email.trim().toLowerCase(), logReason);
    }
  };

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (lockoutUntil && Date.now() < lockoutUntil) {
      const secs = Math.max(1, Math.ceil((lockoutUntil - Date.now()) / 1000));
      triggerError(
        `Terlalu banyak percobaan gagal. Coba lagi dalam ${secs} detik.`,
      );
      return;
    }
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !isValidEmail(cleanEmail)) {
      triggerError("Format email tidak valid. Contoh: nama@email.com");
      return;
    }
    if (!password.trim() || password.length < 6) {
      triggerError("Kata sandi wajib diisi minimal 6 karakter (bukan spasi).");
      return;
    }

    const matchedUser = registeredUsers.find(
      (u) => u.email.toLowerCase() === cleanEmail,
    );

    if (matchedUser) {
      if (matchedUser.status === "Nonaktif") {
        triggerError(
          "Akun Anda sedang dinonaktifkan oleh Super Admin.",
          "Percobaan login pada akun berstatus Nonaktif",
        );
        return;
      }
      if (matchedUser.password !== password) {
        const nextAttempts = loginAttempts + 1;
        setLoginAttempts(nextAttempts);
        if (nextAttempts >= 5) {
          setLockoutUntil(Date.now() + 30000);
          triggerError(
            "Terlalu banyak percobaan gagal. Login dikunci sementara 30 detik demi keamanan.",
            "Brute-force: 5x percobaan login gagal beruntun",
          );
        } else {
          triggerError(
            `Kata sandi tidak sesuai. Sisa percobaan sebelum kunci sementara: ${5 - nextAttempts}x.`,
            "Percobaan login dengan kata sandi salah",
          );
        }
        return;
      }
      setLoginAttempts(0);
      setLockoutUntil(0);
      setErrorMsg("");
      onLoginSuccess({
        email: matchedUser.email,
        name: matchedUser.name,
        phone: matchedUser.phone,
        role: matchedUser.role || "user",
      });
      return;
    }

    triggerError(
      "Email belum terdaftar. Silakan daftar akun pasien terlebih dahulu.",
      "Percobaan login dengan email tidak terdaftar",
    );
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();

    if (
      !fullName.trim() ||
      !whatsapp.trim() ||
      !cleanEmail ||
      !isValidEmail(cleanEmail)
    ) {
      triggerError(
        "Nama lengkap, nomor WhatsApp, dan format email valid wajib diisi.",
      );
      return;
    }
    if (!password.trim() || password.length < 6) {
      triggerError("Kata sandi minimal 6 karakter (tidak boleh hanya spasi).");
      return;
    }
    if (!/^[0-9+]{9,15}$/.test(whatsapp.trim())) {
      triggerError("Nomor WhatsApp tidak valid (gunakan 9–15 digit angka).");
      return;
    }
    if (password !== confirmPassword) {
      triggerError("Konfirmasi ulang kata sandi tidak cocok!");
      return;
    }
    if (RESERVED_ACCOUNTS[cleanEmail]) {
      triggerError(
        "Email tersebut dicadangkan untuk sistem internal dan tidak dapat didaftarkan.",
        "Percobaan registrasi menggunakan email khusus sistem",
      );
      return;
    }
    if (registeredUsers.some((u) => u.email.toLowerCase() === cleanEmail)) {
      triggerError(
        "Email ini sudah terdaftar. Silakan masuk melalui tab Login.",
      );
      return;
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    setPendingRegData({
      name: fullName.trim(),
      email: cleanEmail,
      phone: whatsapp.trim(),
      password,
      role: "user",
    });
    setErrorMsg("");
    setOtpStep(true);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (!generatedOtp) {
      triggerError("Kode OTP kedaluwarsa. Silakan klik Kirim Ulang OTP.");
      return;
    }
    if (otpCode.trim() !== generatedOtp) {
      const nextOtpAttempts = otpAttempts + 1;
      setOtpAttempts(nextOtpAttempts);
      if (nextOtpAttempts >= 5) {
        setGeneratedOtp("");
        setOtpAttempts(0);
        triggerError(
          "Terlalu banyak percobaan OTP salah. Kode OTP dibatalkan, silakan kirim ulang OTP.",
          "Percobaan verifikasi OTP gagal beruntun (5x)",
        );
      } else {
        triggerError(
          `Kode OTP tidak sesuai. Sisa percobaan: ${5 - nextOtpAttempts}x.`,
        );
      }
      return;
    }
    setOtpAttempts(0);
    setErrorMsg("");
    onRegisterUser(pendingRegData);
  };

  const handleGoogleLogin = () => {
    const googleEmail = "bimo.santoso@gmail.com";
    const existing = registeredUsers.find(
      (u) => u.email.toLowerCase() === googleEmail,
    );
    if (existing) {
      if (existing.status === "Nonaktif") {
        triggerError(
          "Akun Google ini sedang dinonaktifkan oleh Super Admin.",
          "Percobaan login Google pada akun Nonaktif",
        );
        return;
      }
      onLoginSuccess({
        email: existing.email,
        name: existing.name,
        phone: existing.phone,
        role: existing.role || "user",
      });
      return;
    }
    onRegisterUser({
      id: "USR-GG",
      email: googleEmail,
      name: "Bimo Santoso (Google)",
      phone: "081234567890",
      password: "bimosantoso",
      role: "user",
      status: "Aktif",
    });
  };

  return (
    <div className="w-full max-w-[840px] mx-auto px-3 sm:px-6 py-1 sm:py-2 t-panel-reveal">
      <div className="grid md:grid-cols-2 gap-4 items-stretch">
        {/* SIDEBAR KIRI: UKURAN SAMA PERSIS (md:h-[372px] md:max-h-[calc(100dvh-10rem)]) & VIDEO DI LOGIN MAUPUN REGISTER */}
        {mode === "login" ? (
          <div className="neo-card p-4 bg-[#52C498] flex flex-col justify-between gap-2 md:h-[372px] md:max-h-[calc(100dvh-10rem)] t-panel-reveal">
            <div className="space-y-1 t-text-reveal">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFD166] border-2 border-[#111111] text-[10px] font-extrabold">
                Selamat Datang Kembali!
              </span>
              <h1 className="text-lg font-extrabold leading-snug">
                Sat-Set, Aman, & Terverifikasi Apoteker—Sekali Klik Beres.
              </h1>
              <p className="text-[11px] font-medium text-[#111111]/85 leading-snug">
                Masuk dengan email terdaftar Anda. Sistem mengarahkan otomatis
                sesuai hak akses akun.
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border-2 border-[#111111] shadow-[3px_3px_0px_#111111] bg-white flex-1 min-h-[100px]">
              <video
                src="https://public-assets.content-platform.envatousercontent.com/40d2b72b-55ed-491a-a1d9-f9501af8fb41/cdae7ed1-3cf6-4768-8276-1e7f23711d45/downloaded-file20261126-7-s664f1.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-1.5 text-[10px] font-extrabold text-center shrink-0">
              <div className="p-1 bg-white border-2 border-[#111111] rounded-lg">
                ✓ Resep Digital
              </div>
              <div className="p-1 bg-white border-2 border-[#111111] rounded-lg">
                ✓ Lacak GPS
              </div>
              <div className="p-1 bg-white border-2 border-[#111111] rounded-lg">
                ✓ Terenkripsi
              </div>
            </div>
          </div>
        ) : (
          <div className="neo-card p-4 bg-[#9CD5E8] flex flex-col justify-between gap-2 md:h-[372px] md:max-h-[calc(100dvh-10rem)] t-panel-reveal">
            <div className="space-y-1 t-text-reveal">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFD166] border-2 border-[#111111] text-[10px] font-extrabold">
                Mulai Hidup Sehat Lebih Mudah
              </span>
              <h1 className="text-lg font-extrabold leading-snug">
                Daftar sekali, siap bantu—24 jam.
              </h1>
              <p className="text-[11px] font-medium text-[#111111]/85 leading-snug">
                Verifikasi nomor WhatsApp dengan kode OTP menjaga keamanan resep
                dan data medis Anda.
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border-2 border-[#111111] shadow-[3px_3px_0px_#111111] bg-white flex-1 min-h-[100px]">
              <video
                src="https://public-assets.content-platform.envatousercontent.com/d33c8434-3991-4e0f-a47a-12c27c18a0e3/af50884f-1555-43a1-a878-b9066248c68d/downloaded-file20261126-7-myktwf.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-1.5 text-[10px] font-extrabold text-center shrink-0">
              <div className="p-1 bg-white border-2 border-[#111111] rounded-lg">
                ✓ 24 Jam
              </div>
              <div className="p-1 bg-white border-2 border-[#111111] rounded-lg">
                ✓ Lacak GPS
              </div>
              <div className="p-1 bg-white border-2 border-[#111111] rounded-lg">
                ✓ Asli BPOM
              </div>
            </div>
          </div>
        )}

        {/* PANEL FORM KANAN: UKURAN SAMA PERSIS (md:h-[372px] md:max-h-[calc(100dvh-10rem)]) TANPA TERPOTONG */}
        <div
          className={`neo-card p-4 bg-white flex flex-col justify-between md:h-[372px] md:max-h-[calc(100dvh-10rem)] md:overflow-y-auto internal-scroll ${errorShake ? "t-error-shake" : ""}`}
        >
          <div className="flex gap-2 mb-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setOtpStep(false);
                setErrorMsg("");
              }}
              className={`flex-1 py-1.5 !min-h-[2.15rem] rounded-xl text-xs font-extrabold border-2 border-[#111111] ${
                mode === "login" ? "bg-[#FFD166]" : "bg-slate-100"
              }`}
            >
              Masuk (Login)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setOtpStep(false);
                setErrorMsg("");
              }}
              className={`flex-1 py-1.5 !min-h-[2.15rem] rounded-xl text-xs font-extrabold border-2 border-[#111111] ${
                mode === "register" ? "bg-[#FFD166]" : "bg-slate-100"
              }`}
            >
              Daftar (Register)
            </button>
          </div>

          {mode === "login" && (
            <form
              noValidate
              onSubmit={handleLoginSubmit}
              className="space-y-2 flex-1 flex flex-col justify-center"
            >
              <div>
                <label className="block text-[11px] font-extrabold mb-0.5">
                  Alamat Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-1 text-xs neo-input !min-h-[2.15rem]"
                  placeholder="cihuy@yahoo.co.id"
                />
              </div>
              <div>
                <label className="block text-[11px] font-extrabold mb-0.5">
                  Kata Sandi
                </label>
                <div className="relative">
                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-3 pr-9 py-1 text-xs neo-input !min-h-[2.15rem]"
                    placeholder="Minimal 6 karakter"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={
                      showPassword
                        ? "Sembunyikan kata sandi"
                        : "Lihat kata sandi"
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-600 hover:text-[#111111]"
                  >
                    {showPassword ? (
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full neo-btn !min-h-[2.2rem] py-1.5 bg-[#52C498] text-xs"
              >
                Masuk Sekarang
              </button>

              <div className="relative flex items-center justify-center">
                <span className="border-t-2 border-slate-200 w-full" />
                <span className="px-2 text-[10px] font-bold text-slate-400 bg-white">
                  atau
                </span>
                <span className="border-t-2 border-slate-200 w-full" />
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full neo-btn !min-h-[2.2rem] py-1.5 bg-white text-xs flex items-center justify-center gap-2"
              >
                <span className="font-extrabold text-[#EF4444]">G</span>
                Masuk dengan Google
              </button>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-1 text-[10px]">
                <span className="font-bold text-slate-500">
                  Akun Click.Obat:
                </span>
                <div className="flex flex-wrap gap-1">
                  {[
                    {
                      label: "Pasien",
                      e: "bimo.santoso@gmail.com",
                      p: "bimosantoso",
                    },
                    {
                      label: "Apoteker",
                      e: "apoteker@gmail.com",
                      p: "apoteker",
                    },
                    { label: "Admin", e: "admin@gmail.com", p: "adminco" },
                  ].map((d) => (
                    <button
                      key={d.label}
                      type="button"
                      onClick={() => {
                        setEmail(d.e);
                        setPassword(d.p);
                      }}
                      className="px-2 py-0.5 rounded-md border border-[#111111] bg-[#F8FAFC] hover:bg-[#FFD166] font-extrabold"
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}

          {mode === "register" && !otpStep && (
            <form
              noValidate
              onSubmit={handleRegisterSubmit}
              className="space-y-1.5 flex-1 flex flex-col justify-center"
            >
              <div className="px-2.5 py-1 rounded-lg bg-[#9CD5E8]/40 border-2 border-[#111111] text-[10px] font-extrabold">
                Kamu daftar sebagai pasien
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-extrabold mb-0.5">
                    Nama Lengkap
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-2.5 py-1 text-[11px] neo-input !min-h-[2.1rem]"
                    placeholder="Sato Josjis"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold mb-0.5">
                    Nomor WhatsApp
                  </label>
                  <input
                    required
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full px-2.5 py-1 text-[11px] neo-input !min-h-[2.1rem]"
                    placeholder="0838xxxxxxxx"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-extrabold mb-0.5">
                  Alamat Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-2.5 py-1 text-[11px] neo-input !min-h-[2.1rem]"
                  placeholder="cihuy@yahoo.co.id"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-extrabold mb-0.5">
                    Kata Sandi
                  </label>
                  <div className="relative">
                    <input
                      required
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-2.5 pr-8 py-1 text-[11px] neo-input !min-h-[2.1rem]"
                      placeholder="Minimal 6 karakter"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={
                        showPassword
                          ? "Sembunyikan kata sandi"
                          : "Lihat kata sandi"
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-600 hover:text-[#111111]"
                    >
                      {showPassword ? (
                        <svg
                          className="w-3.5 h-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                      ) : (
                        <svg
                          className="w-3.5 h-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold mb-0.5">
                    Konfirmasi Sandi
                  </label>
                  <div className="relative">
                    <input
                      required
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-2.5 pr-8 py-1 text-[11px] neo-input !min-h-[2.25rem]"
                      placeholder="Ulangi sandi"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      aria-label={
                        showConfirmPassword
                          ? "Sembunyikan konfirmasi sandi"
                          : "Lihat konfirmasi sandi"
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-600 hover:text-[#111111]"
                    >
                      {showConfirmPassword ? (
                        <svg
                          className="w-3.5 h-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                      ) : (
                        <svg
                          className="w-3.5 h-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full neo-btn !min-h-[2.25rem] py-1.5 bg-[#52C498] text-[11px]"
              >
                Kirim Kode OTP WhatsApp
              </button>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full neo-btn !min-h-[2.25rem] py-1.5 bg-white text-[11px] flex items-center justify-center gap-1.5"
              >
                <span className="font-extrabold text-[#EF4444]">G</span>
                Daftar dengan Google
              </button>
            </form>
          )}

          {mode === "register" && otpStep && (
            <form
              noValidate
              onSubmit={handleVerifyOtp}
              className="space-y-2.5 flex-1 flex flex-col justify-center t-panel-reveal"
            >
              <div className="p-2.5 rounded-xl bg-[#FFD166] border-2 border-[#111111] space-y-1">
                <p className="text-xs font-extrabold">
                  Verifikasi OTP WhatsApp
                </p>
                <p className="text-[11px]">
                  Kode OTP 6 digit telah dikirim ke WhatsApp{" "}
                  <strong>{pendingRegData?.phone}</strong>.
                </p>
                <p className="text-[11px] font-mono bg-white px-2 py-0.5 rounded border border-[#111111] inline-block">
                  Simulasi OTP Anda: <strong>{generatedOtp}</strong>
                </p>
              </div>
              <div>
                <label className="block text-[11px] font-extrabold mb-1">
                  Masukkan Kode OTP (6 Digit)
                </label>
                <input
                  required
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full px-3 py-1.5 text-center tracking-[0.4em] font-extrabold text-sm neo-input"
                  placeholder="••••••"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setOtpStep(false)}
                  className="neo-btn !min-h-[2.2rem] px-3 py-1 bg-white text-[11px]"
                >
                  Kembali
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const code = String(
                      Math.floor(100000 + Math.random() * 900000),
                    );
                    setGeneratedOtp(code);
                    setOtpAttempts(0);
                    showToast?.(
                      "Kode OTP baru telah dikirim ke WhatsApp Anda.",
                    );
                  }}
                  className="neo-btn !min-h-[2.2rem] px-3 py-1 bg-[#FFD166] text-[11px]"
                >
                  Kirim Ulang OTP
                </button>
                <button
                  type="submit"
                  className="flex-1 neo-btn !min-h-[2.2rem] py-1 bg-[#52C498] text-[11px]"
                >
                  Verifikasi & Selesaikan Daftar
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 9. USER PORTAL (ALUR TRANSAKSI + KATALOG ADAPTIF BERDASARKAN UMUR PROFIL)
// ============================================================================
function UserPortalView({
  activeTab,
  productReviews = [],
  setProductReviews,
  adminSettings,
  setActiveTab,
  medicines,
  setMedicines,
  cart,
  setCart,
  directBuyItem = null,
  setDirectBuyItem = () => {},
  addToCart,
  userProfile,
  setUserProfile,
  orders,
  setOrders,
  rxQueue = [],
  setRxQueue,
  consultations,
  setConsultations,
  showToast,
  onLogout,
  onDeleteAccount,
}) {
  const [txStepPassed, setTxStepPassed] = useLocalStorageState(
    "clickobat_tx_step_passed",
    {
      cartPassed: false,
      rxPassed: false,
      trackingPassed: false,
    },
  );
  const [trackedOrderId, setTrackedOrderId] = useLocalStorageState(
    "clickobat_tracked_order_id",
    "",
  );
  const [aiTyping, setAiTyping] = useState(false);
  const [isSubNavScrolled, setIsSubNavScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsSubNavScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOrderMenuOpen(false);
  }, [activeTab]);

  const [selectedMed, setSelectedMed] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [catFilter, setCatFilter] = useState("Semua");
  const [userCatalogPage, setUserCatalogPage] = useLocalStorageState(
    "clickobat_user_catalog_page",
    1,
  );
  const [confirmDeleteCartId, setConfirmDeleteCartId] = useState(null);
  const [rxUploaded, setRxUploaded] = useLocalStorageState(
    "clickobat_rx_uploaded",
    false,
  );
  const [rxSimStatus, setRxSimStatus] = useLocalStorageState(
    "clickobat_rx_sim_status",
    "Menunggu",
  );
  const [rxFileName, setRxFileName] = useLocalStorageState(
    "clickobat_rx_filename",
    "",
  );
  const [activeRxId, setActiveRxId] = useLocalStorageState(
    "clickobat_active_rx_id",
    "",
  );

  useEffect(() => {
    if (!activeRxId || !rxQueue?.length) return;
    const matched = rxQueue.find((r) => r.id === activeRxId);
    if (matched && matched.status && matched.status !== rxSimStatus) {
      setRxSimStatus(matched.status);
    }
  }, [rxQueue, activeRxId]);
  const [rxAllergyTag, setRxAllergyTag] = useLocalStorageState(
    "clickobat_rx_allergy",
    "Tidak Ada Alergi",
  );
  const [rxNotes, setRxNotes] = useLocalStorageState("clickobat_rx_notes", "");
  const [shippingOption, setShippingOption] = useLocalStorageState(
    "clickobat_shipping_opt",
    "instant",
  );
  const [promoCode, setPromoCode] = useLocalStorageState(
    "clickobat_promo_code",
    "",
  );
  const [promoDiscount, setPromoDiscount] = useLocalStorageState(
    "clickobat_promo_discount",
    0,
  );
  const [paymentMethod, setPaymentMethod] = useLocalStorageState(
    "clickobat_payment_method",
    "qris",
  );
  const [paymentVerified, setPaymentVerified] = useLocalStorageState(
    "clickobat_payment_verified",
    false,
  );
  const [checkoutAddressInput, setCheckoutAddressInput] = useState(
    userProfile.address || "",
  );
  const [Mode, setMode] = useState("ai");
  const [chatInput, setChatInput] = useState("");
  const [userVoiceRecording, setUserVoiceRecording] = useState(false);
  const [userVoiceSeconds, setUserVoiceSeconds] = useState(0);
  const [chatPhotoZoom, setChatPhotoZoom] = useState(null);
  const userMediaRecorderRef = useRef(null);
  const userVoiceChunksRef = useRef([]);
  const userVoiceTimerRef = useRef(null);
  const userChatScrollRef = useRef(null);

  useEffect(() => {
    return () => {
      if (userVoiceTimerRef.current) clearInterval(userVoiceTimerRef.current);
      if (userMediaRecorderRef.current?.stream) {
        userMediaRecorderRef.current.stream
          .getTracks()
          .forEach((t) => t.stop());
      }
    };
  }, []);
  const patientSession =
    consultations.find(
      (c) =>
        (c.patientEmail &&
          userProfile.email &&
          c.patientEmail.toLowerCase() === userProfile.email.toLowerCase()) ||
        c.patientName.toLowerCase() === (userProfile.name || "").toLowerCase(),
    ) || null;

  useEffect(() => {
    if (!patientSession && userProfile?.name && setConsultations) {
      setConsultations((prev) => [
        {
          id: makeId("KONS"),
          patientName: userProfile.name,
          patientEmail: userProfile.email || "",
          age: Number(userProfile.age) || 30,
          topic: "Konsultasi Telefarmasi Pasien",
          status: "Menunggu Takeover",
          aiSummary: "Sesi baru dibuat otomatis untuk akun pasien.",
          soapNote: "S: Konsultasi baru. O: - A: - P: Menunggu pemeriksaan.",
          alarmSchedule: "07:00, 19:00 WIB",
          messages: [
            {
              sender: "ai",
              text: `Halo ${userProfile.name}! Saya Asisten AI Click.Obat. Ada keluhan kesehatan atau pertanyaan obat yang ingin Anda tanyakan?`,
              time: formatWibDateTime().slice(11, 16),
            },
          ],
        },
        ...prev,
      ]);
    }
  }, [patientSession?.id, userProfile?.email, userProfile?.name]);

  useEffect(() => {
    if (activeTab === "consultation" && userChatScrollRef.current) {
      requestAnimationFrame(() => {
        if (userChatScrollRef.current) {
          userChatScrollRef.current.scrollTop =
            userChatScrollRef.current.scrollHeight;
        }
      });
    }
  }, [activeTab, patientSession?.messages?.length, aiTyping]);

  const handleUserSend = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || !patientSession) return;
    const text = chatInput.trim();
    const nowTime = new Date().toTimeString().slice(0, 5);
    const targetId = patientSession.id;
    const isPharmacistMode =
      patientSession.status === "Aktif" || Mode === "apoteker";

    setConsultations((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              messages: [
                ...(c.messages || []),
                { sender: "patient", text, time: nowTime },
              ],
            }
          : c,
      ),
    );
    setChatInput("");
    setAiTyping(true);

    const res = await sendChatMessage({
      chatInput: text,
      chatHistory: patientSession.messages || [],
      metadata: {
        portal: "user",
        mode: isPharmacistMode ? "apoteker" : "ai",
        patientName: userProfile.name,
      },
    });

    const replyTime = new Date().toTimeString().slice(0, 5);
    setConsultations((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              messages: [
                ...(c.messages || []),
                {
                  sender: isPharmacistMode ? "apoteker" : "ai",
                  text: res.text,
                  time: replyTime,
                },
              ],
            }
          : c,
      ),
    );
    setAiTyping(false);
  };

  const triggerUserMediaReply = async (summaryText, isVoice = false) => {
    if (!patientSession) return;
    const targetId = patientSession.id;
    const isPharmacistMode =
      patientSession.status === "Aktif" || Mode === "apoteker";
    setAiTyping(true);
    await new Promise((r) => setTimeout(r, 700));
    const replyTime = new Date().toTimeString().slice(0, 5);
    const replyText = isVoice
      ? isPharmacistMode
        ? "Terima kasih, pesan suara Anda sudah saya dengarkan. Boleh tuliskan juga nama obat atau suhu badan saat ini agar dosisnya lebih akurat?"
        : "Pesan suara Anda telah diterima oleh Asisten AI Click.Obat. Jika ada pertanyaan lanjutan seputar keluhan atau obat, silakan sampaikan ya."
      : isPharmacistMode
        ? "Terima kasih, foto yang Anda kirimkan sudah saya terima dan periksa. Ada keluhan penyerta lain yang dirasakan?"
        : "Foto lampiran Anda sudah diterima oleh Asisten AI Click.Obat. Anda dapat menambahkan keterangan singkat terkait foto tersebut.";
    setConsultations((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              messages: [
                ...(c.messages || []),
                {
                  sender: isPharmacistMode ? "apoteker" : "ai",
                  text: replyText,
                  time: replyTime,
                },
              ],
            }
          : c,
      ),
    );
    setAiTyping(false);
  };

  const startUserVoiceRecord = async () => {
    if (userVoiceRecording) return;
    setUserVoiceRecording(true);
    setUserVoiceSeconds(1);
    userVoiceChunksRef.current = [];
    userVoiceTimerRef.current = setInterval(() => {
      setUserVoiceSeconds((s) => s + 1);
    }, 1000);
    try {
      if (
        navigator.mediaDevices?.getUserMedia &&
        typeof MediaRecorder !== "undefined"
      ) {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        const rec = new MediaRecorder(stream);
        userMediaRecorderRef.current = { rec, stream };
        rec.ondataavailable = (ev) => {
          if (ev.data?.size > 0) userVoiceChunksRef.current.push(ev.data);
        };
        rec.start();
      }
    } catch {}
  };

  const stopAndSendUserVoice = (sendIt = true) => {
    if (userVoiceTimerRef.current) clearInterval(userVoiceTimerRef.current);
    const dur = Math.max(1, userVoiceSeconds);
    setUserVoiceRecording(false);
    setUserVoiceSeconds(0);
    const recObj = userMediaRecorderRef.current;
    userMediaRecorderRef.current = null;

    const finalize = (audioUrl = null) => {
      if (!sendIt || !patientSession) return;
      const nowTime = new Date().toTimeString().slice(0, 5);
      const targetId = patientSession.id;
      setConsultations((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? {
                ...c,
                messages: [
                  ...(c.messages || []),
                  {
                    sender: "patient",
                    type: "voice",
                    durationSec: dur,
                    audioUrl,
                    text: `Pesan Suara (${dur} dtk)`,
                    time: nowTime,
                  },
                ],
              }
            : c,
        ),
      );
      triggerUserMediaReply("pesan suara", true);
    };

    if (recObj?.rec) {
      try {
        recObj.rec.onstop = () => {
          recObj.stream?.getTracks().forEach((t) => t.stop());
          const blob = new Blob(userVoiceChunksRef.current, {
            type: "audio/webm",
          });
          const url = blob.size > 0 ? URL.createObjectURL(blob) : null;
          finalize(url);
        };
        recObj.rec.stop();
        return;
      } catch {
        recObj.stream?.getTracks().forEach((t) => t.stop());
      }
    }
    finalize(null);
  };

  const handleUserSendSimPhoto = () => {
    if (!patientSession) return;
    const nowTime = new Date().toTimeString().slice(0, 5);
    const targetId = patientSession.id;
    setConsultations((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              messages: [
                ...(c.messages || []),
                {
                  sender: "patient",
                  type: "image",
                  simPhotoKey: "sim-patient-pkg",
                  fileName: "keluhan-pasien.jpg",
                  text: "Mengirim simulasi foto obat",
                  time: nowTime,
                },
              ],
            }
          : c,
      ),
    );
    triggerUserMediaReply("keluhan-pasien.jpg", false);
  };
  const [rating, setRating] = useState(5);
  const [medTaken, setMedTaken] = useState({
    pagi: true,
    siang: false,
    malam: false,
  });
  const [medAlarms, setMedAlarms] = useState({
    pagi: true,
    siang: true,
    malam: false,
  });
  const [mapZoom, setMapZoom] = useState(1);
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 });
  const [isDraggingMap, setIsDraggingMap] = useState(false);
  const mapDragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    panX: 0,
    panY: 0,
  });
  const mapViewportRef = useRef(null);

  const clampMapPan = (x, y, zoom = mapZoom) => {
    const rect = mapViewportRef.current?.getBoundingClientRect();
    const w = rect?.width || 800;
    const h = rect?.height || 440;
    const maxX = Math.max(0, Math.floor((w * (2.0 * zoom - 1)) / 2) - 4);
    const maxY = Math.max(0, Math.floor((h * (2.0 * zoom - 1)) / 2) - 4);
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  };
  const [deliveryStage, setDeliveryStage] = useState("ondelivery");
  const [courierModal, setCourierModal] = useState(null);
  const [courierMessages, setCourierMessages] = useState([
    {
      sender: "kurir",
      text: "Halo! Saya Yusuf Surya, pesanan obat Anda sedang dalam perjalanan menuju alamat Anda.",
      time: "14:18",
    },
  ]);
  const [courierInput, setCourierInput] = useState("");
  const [callSeconds, setCallSeconds] = useState(0);
  const [reviewTags, setReviewTags] = useState(["Pengiriman Cepat"]);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewPhotoName, setReviewPhotoName] = useState("");
  const [reviewPhotoPreview, setReviewPhotoPreview] = useState("");
  const [reviewPhotoZoomOpen, setReviewPhotoZoomOpen] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reorderRoutineDone, setReorderRoutineDone] = useState(false);

  useEffect(() => {
    setCheckoutAddressInput(userProfile.address || "");
  }, [userProfile.address]);

  useEffect(() => {
    if (courierModal !== "call") {
      setCallSeconds(0);
      return;
    }
    const timer = setInterval(() => {
      setCallSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [courierModal]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [eduPage, setEduPage] = useState(1);
  const reviewPhotoInputRef = useRef(null);

  useEffect(() => {
    if (activeTab === "education") {
      window.scrollTo(0, 0);
    }
  }, [selectedArticle]);
  const [deleteAccountStep, setDeleteAccountStep] = useState(0);
  const [orderMenuOpen, setOrderMenuOpen] = useState(false);
  const [detailOrderTarget, setDetailOrderTarget] = useState(null);
  const [cancelOrderTarget, setCancelOrderTarget] = useState(null);
  const [cancelOrderReason, setCancelOrderReason] = useState(
    "Ingin mengubah alamat/item obat",
  );

  const handleConfirmCancelOrder = () => {
    if (!cancelOrderTarget) return;
    const target = cancelOrderTarget;
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === target.id
          ? { ...ord, status: "Dibatalkan", cancelReason: cancelOrderReason }
          : ord,
      ),
    );
    setMedicines((prev) =>
      prev.map((m) => {
        const returned = (target.items || []).find((it) => it.name === m.name);
        return returned
          ? {
              ...m,
              stock: (Number(m.stock) || 0) + (Number(returned.qty) || 1),
            }
          : m;
      }),
    );
    setCancelOrderTarget(null);
    setTxStepPassed({
      cartPassed: false,
      rxPassed: false,
      trackingPassed: false,
    });
    showToast(
      `Pesanan ${target.id} berhasil dibatalkan. Stok obat telah dikembalikan.`,
    );
    if (activeTab === "tracking") {
      setActiveTab("profile");
    }
  };

  // Tentukan mode usia adaptif dari umur yang diisi user di Profil & Riwayat
  const adaptiveAgeCategory = getAgeCategoryFromYears(userProfile.age);
  const isSeniorMode = adaptiveAgeCategory === "Lansia";

  const filteredMeds = medicines.filter((m) => {
    const matchAdaptiveAge =
      adaptiveAgeCategory === "Semua" || m.ageGroup === adaptiveAgeCategory;
    const matchSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.pharmacyLocation.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = catFilter === "Semua" || m.category === catFilter;
    return matchAdaptiveAge && matchSearch && matchCat;
  });

  const cartItemsDetailed = cart
    .map((c) => {
      const med = medicines.find((m) => m.id === c.id);
      return med ? { ...c, med } : null;
    })
    .filter(Boolean);

  const subtotal = cartItemsDetailed.reduce(
    (sum, item) => (item.selected ? sum + item.med.price * item.qty : sum),
    0,
  );

  const directBuyItemDetailed = useMemo(() => {
    if (!directBuyItem?.id) return null;
    const med = medicines.find((m) => m.id === directBuyItem.id);
    if (!med || (med.stock ?? 0) <= 0) return null;
    return {
      id: med.id,
      qty: Math.min(Math.max(1, Number(directBuyItem.qty) || 1), med.stock),
      selected: true,
      med,
      isDirectBuy: true,
    };
  }, [directBuyItem, medicines]);

  // Beli Sekarang / Beli Langsung 1 produk -> isolasi dari keranjang & reset status unggah resep/track
  const handleDirectBuy = (med, qty = 1) => {
    if ((med.stock ?? 0) <= 0) {
      showToast(`Stok ${med.name} sedang habis.`, "error");
      return;
    }
    const safeQty = Math.min(Math.max(1, Number(qty) || 1), med.stock);
    setDirectBuyItem({ id: med.id, qty: safeQty });
    setRxUploaded(false);
    setRxFileName("");
    setActiveRxId("");
    setRxSimStatus("Menunggu");
    setPaymentVerified(false);
    setTxStepPassed({
      cartPassed: true,
      rxPassed: false,
      trackingPassed: false,
    });
    showToast(
      med.requiresRx
        ? `Beli Langsung: ${med.name} (${safeQty}x) membutuhkan resep.`
        : `Beli Langsung: ${med.name} (${safeQty}x) siap dibayar.`,
    );
    setActiveTab("prescription");
  };

  const selectedCartItems = cartItemsDetailed.filter((i) => i.selected);
  const isDirectBuyCheckout = Boolean(directBuyItemDetailed);
  const checkoutItems = isDirectBuyCheckout
    ? [directBuyItemDetailed]
    : selectedCartItems;
  const checkoutSubtotal = checkoutItems.reduce(
    (sum, item) => sum + item.med.price * item.qty,
    0,
  );
  const cartNeedsRx =
    adminSettings?.strictRxLock !== false &&
    checkoutItems.some((i) => i.med.requiresRx);
  const hasProfileAddress = Boolean(
    userProfile.address && userProfile.address.trim().length > 0,
  );
  const shippingCost = shippingOption === "instant" ? 15000 : 8000;
  const pharmacistFee = cartNeedsRx ? 3000 : 0;
  const finalCheckoutTotal = Math.max(
    0,
    checkoutSubtotal + shippingCost + pharmacistFee - promoDiscount,
  );

  const handleCheckoutComplete = () => {
    if (checkoutItems.length === 0) {
      showToast("Pilih minimal 1 item obat untuk dibayar.", "error");
      return;
    }
    if (!hasProfileAddress) {
      showToast(
        "Lengkapi alamat pengiriman di profil Anda terlebih dahulu.",
        "error",
      );
      return;
    }
    if (cartNeedsRx && (!rxUploaded || rxSimStatus !== "Disetujui")) {
      showToast(
        "Obat keras yang dipilih wajib unggah resep dan persetujuan apoteker.",
        "error",
      );
      return;
    }
    if (paymentMethod !== "cod" && !paymentVerified) {
      showToast(
        "Selesaikan simulasi scan QR/konfirmasi pembayaran terlebih dahulu.",
        "payment_fail",
      );
      return;
    }
    const newOrder = {
      id: `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      date: formatWibDateTime(),
      items: checkoutItems.map((i) => ({
        name: i.med.name,
        qty: i.qty,
        price: i.med.price,
        unit: i.med.dosage,
        requiresRx: i.med.requiresRx,
      })),
      subtotal: checkoutSubtotal,
      shippingCost,
      pharmacistFee,
      discount: promoDiscount,
      total: finalCheckoutTotal,
      status: "Dalam Pengiriman",
      courier: "Yusuf Surya",
      eta: shippingOption === "instant" ? "18 Menit" : "2–4 Jam",
      rxFile: rxUploaded ? rxFileName : "-",
      paymentLabel:
        paymentMethod === "qris"
          ? "QRIS (Instan)"
          : paymentMethod === "ewallet"
            ? "E-Wallet (GoPay/OVO/DANA)"
            : paymentMethod === "va"
              ? "Virtual Account"
              : "Bayar di Tempat (COD)",
      address: userProfile.address || "Alamat Profil",
    };
    const outOfStockItem = checkoutItems.find(
      (i) => (i.med.stock ?? 0) < i.qty,
    );
    if (outOfStockItem) {
      showToast(
        `Stok ${outOfStockItem.med.name} tidak mencukupi (tersisa ${outOfStockItem.med.stock}).`,
        "error",
      );
      return;
    }
    setMedicines((prev) =>
      prev.map((m) => {
        const purchased = checkoutItems.find((i) => i.med.id === m.id);
        return purchased
          ? { ...m, stock: Math.max(0, m.stock - purchased.qty) }
          : m;
      }),
    );
    setOrders((prev) => [newOrder, ...prev]);
    setTrackedOrderId(newOrder.id);
    if (isDirectBuyCheckout) {
      setDirectBuyItem(null);
    } else {
      setCart((prev) => prev.filter((i) => !i.selected));
    }
    setDeliveryStage("ondelivery");
    setReviewSubmitted(false);
    setPaymentVerified(false);
    setPromoCode("");
    setPromoDiscount(0);
    setRxUploaded(false);
    setRxFileName("");
    setActiveRxId("");
    setRxSimStatus("Menunggu");
    setTxStepPassed((prev) => ({
      ...prev,
      rxPassed: true,
      trackingPassed: true,
    }));
    showToast(
      `Pembayaran berhasil! Pesanan ${newOrder.id} sedang dikirim ke ${userProfile.address}.`,
      "payment_success",
    );
    setActiveTab("tracking");
  };

  const activeOrder =
    (trackedOrderId ? orders.find((o) => o.id === trackedOrderId) : null) ||
    orders.find((o) => o.status !== "Dibatalkan") ||
    orders[0];

  const centerMapOnStage = (stage, zoom = mapZoom) => {
    const rect = mapViewportRef.current?.getBoundingClientRect();
    const w = rect?.width || 560;
    const h = rect?.height || 260;
    let rawX = 0;
    let rawY = 0;
    if (stage === "packed") {
      rawX = Math.round(0.36 * w * zoom);
      rawY = -Math.round(0.24 * h * zoom);
    } else if (stage === "completed") {
      rawX = -Math.round(0.36 * w * zoom);
      rawY = Math.round(0.24 * h * zoom);
    }
    setMapPan(clampMapPan(rawX, rawY, zoom));
  };

  useEffect(() => {
    if (activeTab === "tracking") {
      const id = requestAnimationFrame(() =>
        centerMapOnStage(deliveryStage, mapZoom),
      );
      return () => cancelAnimationFrame(id);
    }
  }, [activeTab, deliveryStage]);

  const updateDeliveryStage = (stage) => {
    setDeliveryStage(stage);
    centerMapOnStage(stage, mapZoom);
    const nextStatus =
      stage === "packed"
        ? "Sedang Dikemas"
        : stage === "completed"
          ? "Selesai"
          : "Dalam Pengiriman";
    if (activeOrder && activeOrder.status !== "Dibatalkan") {
      setOrders((prev) =>
        prev.map((ord) =>
          ord.id === activeOrder.id
            ? { ...ord, status: nextStatus, deliveryStage: stage }
            : ord,
        ),
      );
    }
  };

  useEffect(() => {
    if (
      activeTab !== "tracking" &&
      txStepPassed.trackingPassed &&
      (!activeOrder ||
        activeOrder.status === "Selesai" ||
        activeOrder.status === "Dibatalkan")
    ) {
      setTxStepPassed({
        cartPassed: false,
        rxPassed: false,
        trackingPassed: false,
      });
    }
  }, [
    activeTab,
    activeOrder?.id,
    activeOrder?.status,
    txStepPassed.trackingPassed,
  ]);

  useEffect(() => {
    if (!activeOrder) return;
    if (
      activeOrder.status === "Sedang Dikemas" ||
      activeOrder.deliveryStage === "packed"
    ) {
      setDeliveryStage("packed");
    } else if (
      activeOrder.status === "Selesai" ||
      activeOrder.deliveryStage === "completed"
    ) {
      setDeliveryStage("completed");
    } else if (activeOrder.status === "Dalam Pengiriman") {
      setDeliveryStage("ondelivery");
    }
  }, [activeOrder?.id, activeOrder?.status]);

  return (
    <div
      className={
        activeTab === "consultation"
          ? "max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex-1 min-h-0 flex flex-col gap-2.5 overflow-hidden"
          : "max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-5 sm:space-y-6"
      }
    >
      {/* Sub-Navbar Utama User (Fixed/Sticky & Transparan saat discroll) */}
      <div
        className={`${
          activeTab === "consultation"
            ? "shrink-0"
            : "sticky top-[62px] sm:top-[74px] z-30"
        } flex flex-nowrap sm:flex-wrap overflow-x-auto gap-1.5 sm:gap-2 p-2 rounded-2xl border-2 transition-all duration-200 ${
          isSubNavScrolled && activeTab !== "consultation"
            ? "bg-white/60 backdrop-blur-md border-[#111111]/85 shadow-[4px_4px_0px_rgba(17,17,17,0.65)]"
            : "bg-white border-[#111111] shadow-[4px_4px_0px_#111111]"
        }`}
      >
        {[
          { id: "catalog", label: "Katalog Adaptif", icon: "pill" },
          { id: "cart", label: "Keranjang", icon: "cart" },
          { id: "prescription", label: "Unggah Resep", icon: "rx" },
          { id: "consultation", label: "Konsultasi 24 Jam", icon: "chat" },
          { id: "education", label: "Edukasi", icon: "book" },
          { id: "profile", label: "Profil & Riwayat Pesanan", icon: "user" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              if (tab.id === "prescription") {
                if (checkoutItems.length === 0) {
                  showToast(
                    "Langkah Unggah Resep & Bayar terkunci. Pilih produk di Keranjang atau klik Beli Langsung!",
                    "error",
                  );
                  return;
                }
              }
              setActiveTab(tab.id);
            }}
            className={`shrink-0 whitespace-nowrap px-3 sm:px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 border-2 transition-all ${
              activeTab === tab.id
                ? "bg-[#52C498] border-[#111111] shadow-[2px_2px_0px_#111111]"
                : "border-transparent hover:bg-slate-100"
            }`}
          >
            <Icon name={tab.icon} className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* GARIS LANGKAH ALUR TRANSAKSI KETAT (TIDAK BOLEH LOMPAT LANGKAH) */}
      {(activeTab === "cart" ||
        activeTab === "prescription" ||
        activeTab === "tracking") && (
        <div className="neo-card p-3.5 sm:p-4 bg-white">
          <div className="flex items-center justify-between gap-2 overflow-x-auto">
            {(() => {
              const isOrderDone = activeOrder?.status === "Selesai";
              const step2Locked = checkoutItems.length === 0;
              const step3Locked = !txStepPassed.trackingPassed;
              const step4Locked = false;
              return [
                {
                  id: "cart",
                  step: 1,
                  label: "Keranjang",
                  done:
                    isDirectBuyCheckout ||
                    txStepPassed.cartPassed ||
                    activeTab === "prescription" ||
                    activeTab === "tracking",
                  locked: false,
                },
                {
                  id: "prescription",
                  step: 2,
                  label: cartNeedsRx
                    ? "Unggah Resep & Bayar"
                    : "Checkout & Bayar",
                  done:
                    txStepPassed.trackingPassed ||
                    (txStepPassed.rxPassed &&
                      (!cartNeedsRx || rxSimStatus === "Disetujui")),
                  locked: step2Locked,
                },
                {
                  id: "tracking",
                  step: 3,
                  label: "Pelacakan GPS",
                  done: txStepPassed.trackingPassed && isOrderDone,
                  locked: step3Locked,
                },
                {
                  id: "profile",
                  step: 4,
                  label: `Riwayat (${orders.length})`,
                  done: isOrderDone,
                  locked: step4Locked,
                },
              ];
            })().map((s, idx, arr) => {
              const isCurrent = activeTab === s.id;
              return (
                <React.Fragment key={s.id}>
                  <button
                    onClick={() => {
                      if (s.locked) {
                        showToast(
                          `Langkah ${s.label} terkunci. Selesaikan langkah sebelumnya terlebih dahulu!`,
                          "error",
                        );
                        return;
                      }
                      setActiveTab(s.id);
                    }}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border-2 text-xs font-extrabold shrink-0 transition-all ${
                      isCurrent
                        ? "bg-[#FFD166] border-[#111111] shadow-[2px_2px_0px_#111111]"
                        : s.locked
                          ? "bg-slate-100 border-slate-300 text-slate-400 cursor-not-allowed"
                          : "bg-[#52C498]/30 border-[#111111]"
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center text-[10px]">
                      {s.locked ? "🔒" : s.done && !isCurrent ? "✓" : s.step}
                    </span>
                    {s.label}
                  </button>
                  {idx < arr.length - 1 && (
                    <div className="h-[3px] flex-1 min-w-[20px] bg-[#111111] rounded-full" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 1: KATALOG ADAPTIF */}
      {activeTab === "catalog" && (
        <div
          className={`space-y-6 t-panel-reveal ${isSeniorMode ? "text-base" : ""}`}
        >
          <div className="neo-card p-5 bg-[#FFD166] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <PixelArtArticleIllustration
                articleId="catalog-pixel"
                className="hidden sm:block w-28 h-16 shrink-0"
              />
              <div>
                <h1 className="text-2xl font-extrabold">
                  Halo, {userProfile.name}! 👋
                </h1>
                <p className="text-sm font-semibold text-[#111111]/85 mt-0.5">
                  {adaptiveAgeCategory === "Semua"
                    ? "Menampilkan semua obat. Isi usia Anda di Profil & Riwayat untuk mengaktifkan filter adaptif otomatis."
                    : `Mode Adaptif Aktif: ${adaptiveAgeCategory} (${userProfile.age} tahun) — Produk disesuaikan otomatis.`}
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab("profile")}
              className="neo-btn px-4 py-2 bg-white text-xs shrink-0"
            >
              Atur Umur di Profil
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                <Icon name="search" className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setUserCatalogPage(1);
                }}
                placeholder="Cari nama obat, lokasi apotek, atau indikasi ..."
                className="w-full pl-10 pr-4 py-2.5 text-sm neo-input"
              />
            </div>
            <select
              value={catFilter}
              onChange={(e) => {
                setCatFilter(e.target.value);
                setUserCatalogPage(1);
              }}
              className="px-4 py-2.5 text-sm font-bold neo-input"
            >
              <option value="Semua">Semua Golongan</option>
              <option value="Obat Bebas">Obat Bebas</option>
              <option value="Obat Bebas Terbatas">Obat Bebas Terbatas</option>
              <option value="Obat Keras (K)">Obat Keras (K)</option>
              <option value="Vitamin & Suplemen">Vitamin & Suplemen</option>
            </select>
          </div>

          {(() => {
            const itemsPerPage = 6;
            const totalPages = Math.max(
              1,
              Math.ceil(filteredMeds.length / itemsPerPage),
            );
            const currentPage = Math.min(
              Math.max(1, Number(userCatalogPage) || 1),
              totalPages,
            );
            const paginatedUserMeds = filteredMeds.slice(
              (currentPage - 1) * itemsPerPage,
              currentPage * itemsPerPage,
            );

            return (
              <>
                <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-5 lg:gap-6 t-stagger">
                  {paginatedUserMeds.map((med) => (
                    <ProductCatalogCard
                      key={med.id}
                      med={med}
                      isSeniorMode={isSeniorMode}
                      onOpenDetail={setSelectedMed}
                      onDirectBuy={handleDirectBuy}
                      onAddToCart={(m, qty = 1) => addToCart(m.id, qty)}
                    />
                  ))}
                </div>

                {filteredMeds.length > itemsPerPage && (
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
                    {currentPage > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setUserCatalogPage(currentPage - 1);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="neo-btn px-3.5 py-2 bg-white text-xs"
                      >
                        ← Sebelumnya
                      </button>
                    )}
                    {Array.from(
                      { length: totalPages },
                      (_, idx) => idx + 1,
                    ).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => {
                          setUserCatalogPage(pageNum);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`neo-btn w-9 h-9 text-xs flex items-center justify-center ${
                          currentPage === pageNum ? "bg-[#FFD166]" : "bg-white"
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                    <button
                      type="button"
                      disabled={currentPage >= totalPages}
                      onClick={() => {
                        setUserCatalogPage(
                          Math.min(totalPages, currentPage + 1),
                        );
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className={`neo-btn px-3.5 py-2 text-xs ${
                        currentPage >= totalPages
                          ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                          : "bg-[#52C498]"
                      }`}
                    >
                      Berikutnya →
                    </button>
                  </div>
                )}
              </>
            );
          })()}
        </div>
      )}

      <ProductDetailModal
        med={selectedMed}
        reviews={productReviews}
        onClose={() => setSelectedMed(null)}
        onDirectBuy={handleDirectBuy}
        onAddToCart={(m, qty = 1) => addToCart(m.id, qty)}
      />

      {/* TAB 2: KERANJANG BELANJA */}
      {activeTab === "cart" && (
        <div className="t-panel-reveal">
          {cartItemsDetailed.length === 0 ? (
            <div className="neo-card p-10 text-center space-y-4">
              <PixelArtArticleIllustration
                articleId="cart-pixel"
                className="w-48 h-24 mx-auto"
              />
              <h2 className="text-2xl font-extrabold">
                Keranjang Belanja Anda Kosong
              </h2>
              <p className="text-sm text-slate-600">
                Jelajahi katalog obat terverifikasi BPOM atau unggah resep
                dokter Anda.
              </p>
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => setActiveTab("catalog")}
                  className="neo-btn px-5 py-2.5 bg-[#52C498] text-sm"
                >
                  Jelajahi Katalog Obat
                </button>
                <button
                  onClick={() => setActiveTab("prescription")}
                  className="neo-btn px-5 py-2.5 bg-[#9CD5E8] text-sm"
                >
                  Unggah Resep Dokter
                </button>
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-3 t-stagger">
                {cartItemsDetailed.map(({ med, qty, selected }) => (
                  <div
                    key={med.id}
                    className="neo-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() =>
                          setCart((prev) =>
                            prev.map((i) =>
                              i.id === med.id
                                ? { ...i, selected: !i.selected }
                                : i,
                            ),
                          )
                        }
                        className="mt-1 w-5 h-5 accent-[#52C498]"
                      />
                      <div>
                        <h3 className="font-extrabold text-sm">{med.name}</h3>
                        <p className="text-xs text-slate-500">
                          {med.pack} • {med.pharmacyLocation}
                        </p>
                        <p className="text-sm font-extrabold text-[#006c4d] mt-1">
                          {formatRupiah(med.price)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setCart((prev) =>
                            prev.map((i) =>
                              i.id === med.id
                                ? { ...i, qty: Math.max(1, i.qty - 1) }
                                : i,
                            ),
                          )
                        }
                        className="w-8 h-8 rounded-lg border-2 border-[#111111] font-extrabold bg-white"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-extrabold text-sm">
                        {qty}
                      </span>
                      <button
                        type="button"
                        disabled={qty >= (med.stock ?? 0)}
                        onClick={() => {
                          if (qty >= (med.stock ?? 0)) {
                            showToast(
                              `Stok maksimal ${med.name} (${med.stock}) tercapai.`,
                              "error",
                            );
                            return;
                          }
                          setCart((prev) =>
                            prev.map((i) =>
                              i.id === med.id
                                ? { ...i, qty: Math.min(med.stock, i.qty + 1) }
                                : i,
                            ),
                          );
                        }}
                        className={`min-w-[2.75rem] min-h-[2.75rem] rounded-lg border-2 border-[#111111] font-extrabold ${
                          qty >= (med.stock ?? 0)
                            ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                            : "bg-white"
                        }`}
                      >
                        +
                      </button>
                      <button
                        onClick={() => setConfirmDeleteCartId(med.id)}
                        className="ml-2 p-2 rounded-lg border-2 border-[#111111] bg-[#FEF2F2] text-[#EF4444]"
                        aria-label="Hapus item"
                      >
                        <Icon name="trash" className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="lg:col-span-4">
                <div className="neo-card p-5 bg-[#F8FAFC] space-y-4">
                  <PixelArtArticleIllustration
                    articleId="cart-pixel"
                    className="w-full h-24"
                  />
                  <h3 className="text-lg font-extrabold">Ringkasan Belanja</h3>
                  <div className="flex justify-between text-sm">
                    <span>Subtotal Obat</span>
                    <span className="font-extrabold">
                      {formatRupiah(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Ongkir Instan GPS</span>
                    <span className="font-extrabold text-[#006c4d]">
                      Gratis
                    </span>
                  </div>
                  <div className="border-t-2 border-[#111111] pt-3 flex justify-between text-base font-extrabold">
                    <span>Total Tagihan</span>
                    <span>{formatRupiah(subtotal)}</span>
                  </div>
                  <button
                    onClick={() => {
                      if (
                        cartItemsDetailed.filter((i) => i.selected).length === 0
                      ) {
                        showToast(
                          "Pilih minimal 1 item obat di keranjang terlebih dahulu.",
                          "error",
                        );
                        return;
                      }
                      setDirectBuyItem(null);
                      setRxUploaded(false);
                      setRxFileName("");
                      setActiveRxId("");
                      setRxSimStatus("Menunggu");
                      setPaymentVerified(false);
                      setTxStepPassed({
                        cartPassed: true,
                        rxPassed: false,
                        trackingPassed: false,
                      });
                      setActiveTab("prescription");
                    }}
                    className="w-full neo-btn py-3 bg-[#52C498] text-sm"
                  >
                    Lanjut ke Unggah Resep & Bayar
                  </button>
                </div>
              </div>
            </div>
          )}
          <ConfirmDeleteModal
            open={Boolean(confirmDeleteCartId)}
            itemName={
              medicines.find((m) => m.id === confirmDeleteCartId)?.name ||
              "Item Keranjang"
            }
            onCancel={() => setConfirmDeleteCartId(null)}
            onConfirm={() => {
              setCart((prev) =>
                prev.filter((i) => i.id !== confirmDeleteCartId),
              );
              setConfirmDeleteCartId(null);
              showToast("Item dihapus dari keranjang.");
            }}
          />
        </div>
      )}

      {/* TAB 3: UNGGAH RESEP & PEMBAYARAN (SESUAI DESAIN ASLI STITCH + KONDISI RESEP + QRIS + ALAMAT) */}
      {activeTab === "prescription" &&
        (() => {
          const rxRecommendedMeds = medicines.filter((m) =>
            ["OBT-001", "OBT-002", "OBT-010"].includes(m.id),
          );
          const canProceedPayment =
            hasProfileAddress &&
            checkoutItems.length > 0 &&
            (!cartNeedsRx || (rxUploaded && rxSimStatus === "Disetujui")) &&
            (paymentMethod === "cod" || paymentVerified);

          return (
            <div className="space-y-6">
              {/* Page Header & Interactive Status Switcher */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9CD5E8] border-2 border-[#111111] text-xs font-extrabold mb-2">
                    <Icon name="rx" className="w-4 h-4" />
                    <span>Layanan Tebus Resep Digital</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
                    Unggah Resep &amp; Pembayaran
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 text-justify">
                    {cartNeedsRx
                      ? "Keranjang Anda berisi obat keras. Wajib unggah foto/PDF resep dokter untuk diverifikasi apoteker resmi sebelum checkout."
                      : "Keranjang Anda hanya berisi obat bebas/vitamin. Anda dapat langsung memilih pembayaran atau mengunggah resep secara opsional."}
                  </p>
                </div>
              </div>

              {/* Banner Kondisi: Tidak Butuh Resep -> Bisa Lewati */}
              {!cartNeedsRx && (
                <div className="neo-card p-4 bg-[#D1FAE5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Icon
                      name="check"
                      className="w-5 h-5 text-[#006c4d] shrink-0 mt-0.5"
                    />
                    <div>
                      <p className="font-extrabold text-sm text-[#111111] text-justify">
                        Tidak Ada Obat Resep Dokter
                      </p>
                      <p className="text-xs text-[#111111]/80 text-justify">
                        Anda bisa melewati langkah unggah resep dan langsung
                        melakukan pembayaran di kolom Ringkasan Pembayaran.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setTxStepPassed((prev) => ({
                        ...prev,
                        cartPassed: true,
                        rxPassed: true,
                      }));
                      document
                        .getElementById("checkout-payment-panel")
                        ?.scrollIntoView({ behavior: "smooth" });
                      showToast(
                        "Langkah unggah resep dilewati. Silakan selesaikan pembayaran.",
                      );
                    }}
                    className="neo-btn px-4 py-2 bg-white text-xs shrink-0 whitespace-nowrap"
                  >
                    Lewati Unggah Resep →
                  </button>
                </div>
              )}

              {/* Banner Cek Alamat Pengiriman dari Profil */}
              {!hasProfileAddress && (
                <div className="neo-card p-4 bg-[#FFD166] space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Icon
                      name="map"
                      className="w-5 h-5 text-[#111111] shrink-0 mt-0.5"
                    />
                    <div>
                      <p className="font-extrabold text-sm text-[#111111] text-justify">
                        Alamat Pengiriman di Profil Belum Diisi
                      </p>
                      <p className="text-xs text-[#111111]/85 text-justify">
                        Lengkapi alamat tujuan pengiriman terlebih dahulu agar
                        kurir GPS dapat mengantar obat Anda.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      rows={2}
                      value={checkoutAddressInput}
                      onChange={(e) => setCheckoutAddressInput(e.target.value)}
                      placeholder="Contoh: Jl. An, Bukan gue ya? No. 3726, RT 20/RW 26, Kota Mojokerto ..."
                      className="neo-input min-w-0 flex-1 px-3 py-2 text-xs resize-y"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!checkoutAddressInput.trim()) {
                          showToast(
                            "Masukkan alamat lengkap terlebih dahulu.",
                            "error",
                          );
                          return;
                        }
                        setUserProfile((prev) => ({
                          ...prev,
                          address: checkoutAddressInput.trim(),
                        }));
                        showToast(
                          "Alamat pengiriman berhasil disimpan ke profil.",
                        );
                      }}
                      className="neo-btn px-4 py-2 bg-[#52C498] text-xs shrink-0"
                    >
                      Simpan Alamat
                    </button>
                  </div>
                </div>
              )}

              {/* 2-Column Asymmetric Layout (7/5 split on lg) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-7">
                {/* KOLOM KIRI: Unggah Resep & Validasi (7 cols) */}
                <section className="lg:col-span-7 space-y-6">
                  {/* 1. Area Drag & Drop Unggah Resep */}
                  <div className="neo-card p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
                        1. Unggah Foto/PDF Resep Dokter{" "}
                        {cartNeedsRx ? "(Wajib)" : "(Opsional)"}
                      </h2>
                      <span className="px-3 py-1 rounded-full bg-[#D1FAE5] border-2 border-[#111111] text-xs font-extrabold">
                        Maks. 5 MB
                      </span>
                    </div>

                    <label className="flex flex-col items-center justify-center text-center p-6 rounded-2xl border-2 border-dashed border-[#111111] bg-[#F8FAFC] hover:bg-[#9CD5E8]/25 cursor-pointer transition-colors">
                      <div className="w-12 h-12 rounded-2xl bg-[#9CD5E8] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center mb-2.5">
                        <Icon
                          name="upload"
                          className="w-6 h-6 text-[#111111]"
                        />
                      </div>
                      <p className="font-extrabold text-sm text-[#111111] text-center">
                        Seret &amp; lepas file resep di sini
                      </p>
                      <p className="text-xs text-slate-600 mt-1 text-center">
                        Atau klik untuk memilih file (JPG, PNG, atau PDF)
                      </p>
                      <span className="mt-3 neo-btn px-4 py-2 bg-[#52C498] text-xs inline-flex items-center gap-2">
                        <Icon name="upload" className="w-4 h-4" />
                        <span>
                          {rxUploaded ? "Ganti File Resep" : "Pilih File Resep"}
                        </span>
                      </span>
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.pdf"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const allowedTypes = [
                            "image/jpeg",
                            "image/png",
                            "application/pdf",
                          ];
                          const hasAllowedExt = /\.(jpe?g|png|pdf)$/i.test(
                            file.name || "",
                          );
                          if (
                            !allowedTypes.includes(file.type) &&
                            !hasAllowedExt
                          ) {
                            e.target.value = "";
                            showToast(
                              "Format file resep harus JPG, PNG, atau PDF.",
                              "error",
                            );
                            return;
                          }
                          if (file.size > 5 * 1024 * 1024) {
                            e.target.value = "";
                            showToast(
                              "Ukuran file resep maksimal 5 MB.",
                              "error",
                            );
                            return;
                          }
                          const newRxId = makeId("RES");
                          setRxUploaded(true);
                          setRxFileName(file.name);
                          setActiveRxId(newRxId);
                          setRxSimStatus("Menunggu");
                          setRxQueue?.((prev) => [
                            {
                              id: newRxId,
                              patientName:
                                userProfile?.name || "Pasien Click.Obat",
                              age: Number(userProfile?.age) || 30,
                              doctor: "Unggahan Pasien (" + file.name + ")",
                              urgency: "Sedang",
                              status: "Menunggu",
                              allergy: rxAllergyTag || "Tidak Ada Alergi",
                              items:
                                checkoutItems
                                  .map((i) => `${i.med.name} (${i.qty}x)`)
                                  .join(", ") || "Obat Resep",
                              interactionNote:
                                "Menunggu verifikasi Apoteker SIPA.",
                              timeAgo: "Baru saja",
                            },
                            ...prev,
                          ]);
                          showToast(
                            `Resep "${file.name}" diunggah & masuk ke antrean verifikasi Apoteker.`,
                          );
                        }}
                      />
                    </label>

                    {!rxUploaded && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            const simRxId = makeId("RES");
                            setRxUploaded(true);
                            setRxFileName("Resep-dr-Hippo-2026.jpg");
                            setActiveRxId(simRxId);
                            setRxSimStatus("Menunggu");
                            setRxQueue?.((prev) => [
                              {
                                id: simRxId,
                                patientName:
                                  userProfile?.name || "Pasien Click.Obat",
                                age: Number(userProfile?.age) || 30,
                                doctor:
                                  "dr. Ryu (Simulasi Resep-dr-Hippo-2026.jpg)",
                                urgency: "Sedang",
                                status: "Menunggu",
                                allergy: rxAllergyTag || "Tidak Ada Alergi",
                                items:
                                  checkoutItems
                                    .map((i) => `${i.med.name} (${i.qty}x)`)
                                    .join(", ") || "Obat Resep",
                                interactionNote:
                                  "Menunggu verifikasi Apoteker SIPA.",
                                timeAgo: "Baru saja",
                              },
                              ...prev,
                            ]);
                            showToast(
                              "Contoh resep digital dimuat & masuk antrean Apoteker.",
                            );
                          }}
                          className="neo-btn px-3.5 py-1.5 bg-[#FFD166] text-xs"
                        >
                          Simulasi Unggah Resep Dokter
                        </button>
                      </div>
                    )}

                    {rxUploaded && (
                      <div className="border-2 border-[#111111] rounded-xl bg-white p-3.5 shadow-[3px_3px_0px_#111111] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <PixelArtArticleIllustration
                            articleId="resep-doc-pixel"
                            className="w-24 h-16 shrink-0 rounded-lg"
                          />
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-extrabold text-xs text-[#111111]">
                                {rxFileName}
                              </span>
                              <span className="bg-[#9CD5E8] border-2 border-[#111111] rounded-full px-2.5 py-0.5 text-[10px] font-extrabold">
                                {rxSimStatus === "Disetujui"
                                  ? "Terverifikasi"
                                  : "Siap Diverifikasi"}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 text-justify">
                              1.2 MB • Terenkripsi AES-256
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setRxUploaded(false);
                            setRxFileName("");
                            setActiveRxId("");
                            setRxSimStatus("Menunggu");
                          }}
                          className="neo-btn px-3 py-1.5 bg-[#FECACA] text-xs shrink-0"
                        >
                          Hapus File
                        </button>
                      </div>
                    )}

                    {/* Catatan Pasien (Alergi / Keluhan) */}
                    <div className="space-y-2.5 pt-1">
                      <label className="block text-xs font-extrabold text-[#111111]">
                        Catatan Pasien (Alergi/Keluhan)
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Tidak Ada Alergi",
                          "Alergi Antibiotik",
                          "Sedang Hamil/Menyusui",
                        ].map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setRxAllergyTag(tag)}
                            className={`border-2 border-[#111111] rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                              rxAllergyTag === tag
                                ? "bg-[#9CD5E8]"
                                : "bg-[#F8FAFC] hover:bg-[#9CD5E8]/40"
                            }`}
                          >
                            {rxAllergyTag === tag ? `✓ ${tag}` : tag}
                          </button>
                        ))}
                      </div>
                      <textarea
                        rows={2}
                        value={rxNotes}
                        onChange={(e) => setRxNotes(e.target.value)}
                        placeholder="Tuliskan riwayat alergi obat, kondisi khusus, atau catatan tambahan untuk apoteker ..."
                        className="neo-input w-full p-3 text-xs resize-none"
                      />
                    </div>
                  </div>

                  {/* 2. Pratinjau & Status Verifikasi */}
                  <div className="neo-card p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
                        2. Pratinjau &amp; Status Verifikasi
                      </h2>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-[#111111] text-xs font-extrabold ${
                          rxSimStatus === "Disetujui"
                            ? "bg-[#52C498]"
                            : "bg-[#FFD166]"
                        }`}
                      >
                        <Icon
                          name={rxSimStatus === "Disetujui" ? "check" : "clock"}
                          className="w-3.5 h-3.5"
                        />
                        <span>
                          {rxSimStatus === "Disetujui"
                            ? "Disetujui Apoteker"
                            : "Menunggu Verifikasi Apoteker"}
                        </span>
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl bg-[#F8FAFC] border-2 border-[#111111]">
                      <div className="w-full sm:w-40 h-28 rounded-xl border-2 border-[#111111] overflow-hidden shrink-0 bg-white flex items-center justify-center">
                        <PixelArtArticleIllustration
                          articleId="resep-doc-pixel"
                          className="w-full h-full border-0 rounded-none"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between space-y-2.5">
                        <div>
                          <p className="font-extrabold text-sm text-[#111111] text-justify">
                            {rxUploaded
                              ? rxFileName
                              : "Belum ada file resep diunggah"}
                          </p>
                          <p
                            className={`text-xs border-2 border-[#111111] rounded-lg p-2.5 mt-2 text-left ${
                              rxSimStatus === "Disetujui"
                                ? "bg-[#D1FAE5]"
                                : "bg-[#FFD166]/60"
                            }`}
                          >
                            {rxSimStatus === "Disetujui" ? (
                              <>
                                Resep telah disetujui oleh{" "}
                                <strong>apt. Ryu Hasan, S.Farm.</strong> Anda
                                dapat melanjutkan pembayaran sekarang.
                              </>
                            ) : (
                              <>
                                Resep Anda akan diperiksa oleh{" "}
                                <strong>apt. Ryu Hasan, S.Farm.</strong>{" "}
                                Estimasi selesai dalam 3–5 menit.
                              </>
                            )}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#006c4d]">
                          <Icon name="shield" className="w-4 h-4" />
                          <span>
                            Dilindungi enkripsi medis &amp; kerahasiaan pasien
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Status Verifikasi Apoteker (Real-time) */}
                  <div className="neo-card p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
                        <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
                          Status Verifikasi Apoteker (Real-time)
                        </h2>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#D1FAE5] border-2 border-[#111111] text-xs font-extrabold">
                          Estimasi: ~2 menit
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveTab("consultation")}
                          className="neo-btn px-3 py-1.5 bg-[#52C498] text-xs inline-flex items-center gap-1.5"
                        >
                          <Icon name="chat" className="w-3.5 h-3.5" />
                          <span>Chat Apoteker</span>
                        </button>
                      </div>
                    </div>
                    {/* Demo State Switcher (Menunggu vs Disetujui) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-[#F8FAFC] border-2 border-[#111111]">
                      <span className="text-[11px] font-extrabold text-slate-600 px-1">
                        Simulasi Status Verifikasi:
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setRxSimStatus("Menunggu");
                            if (activeRxId) {
                              setRxQueue?.((prev) =>
                                prev.map((r) =>
                                  r.id === activeRxId
                                    ? { ...r, status: "Menunggu" }
                                    : r,
                                ),
                              );
                            }
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                            rxSimStatus === "Menunggu"
                              ? "bg-[#FFD166] border-2 border-[#111111]"
                              : "bg-white border-2 border-transparent text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          Simulasi: Menunggu
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!rxUploaded) {
                              setRxUploaded(true);
                              setRxFileName("Resep-dr-Hippo-2026.jpg");
                            }
                            setRxSimStatus("Disetujui");
                            if (activeRxId) {
                              setRxQueue?.((prev) =>
                                prev.map((r) =>
                                  r.id === activeRxId
                                    ? { ...r, status: "Disetujui" }
                                    : r,
                                ),
                              );
                            }
                            showToast(
                              "Resep telah disetujui oleh apt. Ryu Hasan, S.Farm.",
                            );
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                            rxSimStatus === "Disetujui"
                              ? "bg-[#52C498] border-2 border-[#111111]"
                              : "bg-white border-2 border-transparent text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          Simulasi: Disetujui
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F8FAFC] border-2 border-[#111111]">
                        <span className="w-7 h-7 rounded-full bg-[#52C498] border-2 border-[#111111] flex items-center justify-center shrink-0">
                          <Icon name="check" className="w-4 h-4" />
                        </span>
                        <div className="flex-1">
                          <p className="font-extrabold text-xs text-[#111111] text-justify">
                            1. Resep Diterima
                          </p>
                          <p className="text-[11px] text-slate-600 text-justify">
                            {rxUploaded
                              ? "File resep berhasil masuk ke antrean sistem apotek."
                              : "Menunggu unggahan file resep dokter."}
                          </p>
                        </div>
                        <span className="text-[11px] font-extrabold text-[#006c4d]">
                          {rxUploaded ? "Selesai" : "Menunggu"}
                        </span>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded-xl bg-[#D1FAE5]/50 border-2 border-[#111111]">
                        <span className="w-7 h-7 rounded-full bg-[#FFD166] border-2 border-[#111111] flex items-center justify-center shrink-0">
                          <Icon name="shield" className="w-4 h-4" />
                        </span>
                        <div className="flex-1">
                          <p className="font-extrabold text-xs text-[#111111] text-justify">
                            2. Sedang Diperiksa Apoteker
                          </p>
                          <p className="text-[11px] text-slate-600 text-justify">
                            apt. Ryu Hasan, S.Farm. • SIPA 448/2025
                          </p>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#52C498] border border-[#111111] text-[10px] font-extrabold">
                          {rxSimStatus === "Disetujui" ? "Disetujui" : "Aktif"}
                        </span>
                      </div>
                      <div
                        className={`flex items-start gap-3 p-3 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] ${rxSimStatus === "Disetujui" ? "" : "opacity-65"}`}
                      >
                        <span className="w-7 h-7 rounded-full bg-white border-2 border-[#111111] flex items-center justify-center shrink-0">
                          <Icon name="box" className="w-4 h-4" />
                        </span>
                        <div className="flex-1">
                          <p className="font-extrabold text-xs text-[#111111] text-justify">
                            3. Siap Ditebus &amp; Dikemas
                          </p>
                          <p className="text-[11px] text-slate-600 text-justify">
                            Pembayaran aktif otomatis setelah verifikasi
                            selesai.
                          </p>
                        </div>
                        <span className="text-[11px] font-extrabold text-slate-600">
                          {rxSimStatus === "Disetujui" ? "Siap CO" : "Menunggu"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 3. Daftar Obat dari Resep (Muncul setelah Upload Resep untuk langsung di-CO) */}
                  <div className="neo-card p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
                        3. Daftar Obat dari Resep (Siap Checkout)
                      </h2>
                      <span
                        className={`px-3 py-1 rounded-full border-2 border-[#111111] text-xs font-extrabold whitespace-nowrap ${
                          rxUploaded
                            ? "bg-[#52C498]"
                            : "bg-[#EF4444] text-white"
                        }`}
                      >
                        {rxUploaded
                          ? "Terdeteksi dari Resep"
                          : "Unggah Resep Dulu"}
                      </span>
                    </div>

                    {!rxUploaded ? (
                      <p className="text-xs text-slate-600 p-4 rounded-xl bg-[#F8FAFC] border-2 border-dashed border-[#111111] text-justify">
                        Unggah foto/PDF resep dokter pada langkah 1 di atas
                        untuk menampilkan daftar obat hasil pembacaan resep yang
                        dapat langsung Anda tambahkan ke checkout (CO).
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {rxRecommendedMeds.map((med) => {
                          const inCartItem = cart.find((c) => c.id === med.id);
                          const isCoSelected = Boolean(inCartItem?.selected);
                          return (
                            <div
                              key={med.id}
                              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F8FAFC] border-2 border-[#111111]"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-[#9CD5E8] border-2 border-[#111111] flex items-center justify-center shrink-0">
                                  <Icon
                                    name={getMedIllustrationType(med)}
                                    className="w-6 h-6 text-[#111111]"
                                  />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <h3 className="font-extrabold text-sm text-[#111111]">
                                      {med.name}
                                    </h3>
                                    {med.requiresRx && (
                                      <span className="px-2 py-0.5 rounded-full bg-[#EF4444] text-white border border-[#111111] text-[10px] font-extrabold">
                                        Obat Keras
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-600 text-justify">
                                    {med.dosage} • {med.shortDesc}
                                  </p>
                                </div>
                              </div>
                              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                                <span className="font-extrabold text-sm text-[#111111]">
                                  {formatRupiah(med.price)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (inCartItem) {
                                      setCart((prev) =>
                                        prev.map((c) =>
                                          c.id === med.id
                                            ? { ...c, selected: !c.selected }
                                            : c,
                                        ),
                                      );
                                      showToast(
                                        isCoSelected
                                          ? `${med.name} dihapus dari centang CO.`
                                          : `${med.name} dicentang untuk CO.`,
                                      );
                                    } else {
                                      setCart((prev) => [
                                        ...prev,
                                        { id: med.id, qty: 1, selected: true },
                                      ]);
                                      showToast(
                                        `${med.name} ditambahkan ke daftar checkout (CO).`,
                                      );
                                    }
                                  }}
                                  className={`neo-btn px-3 py-1.5 text-xs whitespace-nowrap ${
                                    isCoSelected
                                      ? "bg-[#52C498]"
                                      : "bg-[#FFD166]"
                                  }`}
                                >
                                  {isCoSelected
                                    ? "✓ Siap di CO"
                                    : "+ Tambah ke CO"}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </section>

                {/* KOLOM KANAN: Ringkasan & Pembayaran Non-Tunai Terintegrasi (5 cols) */}
                <aside
                  id="checkout-payment-panel"
                  className="lg:col-span-5 lg:sticky lg:top-36 lg:self-start space-y-6"
                >
                  <div className="neo-card border-[3px] p-5 space-y-5">
                    <div className="flex items-center justify-between border-b-2 border-[#111111] pb-3.5">
                      <h2 className="text-lg font-extrabold text-[#111111]">
                        Ringkasan Pembayaran
                      </h2>
                      <span className="px-3 py-1 rounded-full bg-[#9CD5E8] border-2 border-[#111111] text-xs font-extrabold">
                        {paymentMethod === "cod" ? "Tunai (COD)" : "Non-Tunai"}
                      </span>
                    </div>

                    {/* Rincian Harga */}
                    <div className="space-y-2.5 text-xs">
                      <div className="flex justify-between text-slate-600">
                        <span>
                          Total Harga Obat ({checkoutItems.length} Item)
                        </span>
                        <span className="font-extrabold text-[#111111]">
                          {formatRupiah(checkoutSubtotal)}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Biaya Layanan Apoteker</span>
                        <span className="font-extrabold text-[#111111]">
                          {formatRupiah(pharmacistFee)}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>
                          Ongkos Kirim (
                          {shippingOption === "instant"
                            ? "Instan 1 Jam"
                            : "Same Day"}
                          )
                        </span>
                        <span className="font-extrabold text-[#111111]">
                          {formatRupiah(shippingCost)}
                        </span>
                      </div>
                      {promoDiscount > 0 && (
                        <div className="flex justify-between text-[#006c4d] font-bold">
                          <span>Diskon Promo</span>
                          <span>-{formatRupiah(promoDiscount)}</span>
                        </div>
                      )}
                      <div className="border-t-2 border-[#111111] pt-3 flex justify-between items-center">
                        <span className="text-sm font-extrabold text-[#111111]">
                          Total Tagihan
                        </span>
                        <span className="text-xl font-extrabold text-[#006c4d]">
                          {formatRupiah(finalCheckoutTotal)}
                        </span>
                      </div>
                    </div>

                    {/* Alamat Tujuan Aktif */}
                    <div className="p-3 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] text-xs space-y-1">
                      <p className="font-extrabold text-[#111111] text-justify">
                        Alamat Pengiriman:
                      </p>
                      <p className="text-slate-600 text-justify">
                        {hasProfileAddress
                          ? userProfile.address
                          : "Belum diisi — wajib lengkapi alamat di atas."}
                      </p>
                    </div>

                    {/* Opsi Pengiriman */}
                    <div className="space-y-2.5">
                      <h3 className="text-xs font-extrabold text-[#111111]">
                        Opsi Pengiriman
                      </h3>
                      <label
                        className={`flex items-center justify-between p-3 rounded-xl border-2 border-[#111111] cursor-pointer ${
                          shippingOption === "instant"
                            ? "bg-[#D1FAE5]/60"
                            : "bg-[#F8FAFC]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="shipping_option"
                            checked={shippingOption === "instant"}
                            onChange={() => setShippingOption("instant")}
                            className="w-4 h-4 accent-[#006c4d]"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <p className="text-xs font-extrabold text-[#111111] text-justify">
                                Pengiriman Instan
                              </p>
                              <span className="px-2 py-0.5 rounded-full bg-[#52C498] border border-[#111111] text-[10px] font-extrabold">
                                Tercepat
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 text-justify">
                              apt. Ryu Hasan, S.Farm. • SIPA 448/2025
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold shrink-0">
                          Rp 15.000
                        </span>
                      </label>
                      <label
                        className={`flex items-center justify-between p-3 rounded-xl border-2 border-[#111111] cursor-pointer ${
                          shippingOption === "sameday"
                            ? "bg-[#D1FAE5]/60"
                            : "bg-[#F8FAFC]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="shipping_option"
                            checked={shippingOption === "sameday"}
                            onChange={() => setShippingOption("sameday")}
                            className="w-4 h-4 accent-[#006c4d]"
                          />
                          <div>
                            <p className="text-xs font-extrabold text-[#111111] text-justify">
                              Same Day
                            </p>
                            <p className="text-[11px] text-slate-600 text-justify">
                              Tiba hari ini, maks. 6 jam
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold shrink-0">
                          Rp 8.000
                        </span>
                      </label>
                    </div>

                    {/* Kode Promo */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-extrabold text-[#111111]">
                        Kode Promo/Voucher
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          placeholder="Masukkan kode (cth: CPNS2026)"
                          className="neo-input min-w-0 flex-1 px-3 py-2 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const codeUpper = promoCode.trim().toUpperCase();
                            if (!codeUpper) {
                              setPromoDiscount(0);
                              showToast(
                                "Masukkan kode promo terlebih dahulu (cth: SEHAT20 atau CLICKOBAT).",
                                "error",
                              );
                              return;
                            }
                            if (codeUpper === "SEHAT20") {
                              setPromoDiscount(10000);
                              showToast(
                                "Voucher SEHAT20 berhasil diterapkan! Hemat Rp 10.000.",
                              );
                            } else if (codeUpper === "CLICKOBAT") {
                              setPromoDiscount(5000);
                              showToast(
                                "Voucher CLICKOBAT berhasil diterapkan! Hemat Rp 5.000.",
                              );
                            } else {
                              setPromoDiscount(0);
                              showToast(
                                "Kode promo tidak valid atau sudah kedaluwarsa.",
                                "error",
                              );
                            }
                          }}
                          className="neo-btn px-3.5 py-2 bg-[#52C498] text-xs shrink-0"
                        >
                          Terapkan
                        </button>
                      </div>
                    </div>

                    {/* Metode Pembayaran & Simulasi Scan QRIS / Lainnya */}
                    <div className="space-y-2.5">
                      <h3 className="text-xs font-extrabold text-[#111111]">
                        Metode Pembayaran
                      </h3>
                      <div className="space-y-2">
                        {[
                          {
                            id: "qris",
                            label: "QRIS (Instan)",
                            badge: "Direkomendasikan",
                          },
                          {
                            id: "ewallet",
                            label: "E-Wallet (GoPay, OVO, DANA)",
                          },
                          {
                            id: "va",
                            label: "Virtual Account (BCA, Mandiri, BNI)",
                          },
                          { id: "cod", label: "Bayar di Tempat (COD)" },
                        ].map((pm) => (
                          <label
                            key={pm.id}
                            className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-colors ${
                              paymentMethod === pm.id
                                ? "bg-[#D1FAE5]/50 border-[#111111]"
                                : "bg-[#F8FAFC] border-[#111111]/40"
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <input
                                type="radio"
                                name="payment_method"
                                checked={paymentMethod === pm.id}
                                onChange={() => {
                                  setPaymentMethod(pm.id);
                                  setPaymentVerified(pm.id === "cod");
                                }}
                                className="w-4 h-4 accent-[#006c4d]"
                              />
                              <span className="text-xs font-extrabold text-[#111111]">
                                {pm.label}
                              </span>
                            </div>
                            {pm.badge && (
                              <span className="px-2 py-0.5 rounded-full bg-[#D1FAE5] border border-[#111111] text-[10px] font-extrabold">
                                {pm.badge}
                              </span>
                            )}
                          </label>
                        ))}
                      </div>

                      {/* Panel Simulasi Scan QRIS / Pembayaran */}
                      {paymentMethod === "qris" && (
                        <div className="p-4 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] space-y-3 text-center">
                          <p className="text-xs font-extrabold text-[#111111] text-center">
                            Simulasi Scan QRIS Click.Obat
                          </p>
                          {/* Pixel Art QRIS SVG */}
                          <svg
                            viewBox="0 0 120 120"
                            shapeRendering="crispEdges"
                            className="w-28 h-28 mx-auto border-2 border-[#111111] bg-white p-1.5 rounded-lg"
                          >
                            <rect
                              x="6"
                              y="6"
                              width="30"
                              height="30"
                              fill="#111111"
                            />
                            <rect
                              x="12"
                              y="12"
                              width="18"
                              height="18"
                              fill="#FFFFFF"
                            />
                            <rect
                              x="16"
                              y="16"
                              width="10"
                              height="10"
                              fill="#111111"
                            />
                            <rect
                              x="84"
                              y="6"
                              width="30"
                              height="30"
                              fill="#111111"
                            />
                            <rect
                              x="90"
                              y="12"
                              width="18"
                              height="18"
                              fill="#FFFFFF"
                            />
                            <rect
                              x="94"
                              y="16"
                              width="10"
                              height="10"
                              fill="#111111"
                            />
                            <rect
                              x="6"
                              y="84"
                              width="30"
                              height="30"
                              fill="#111111"
                            />
                            <rect
                              x="12"
                              y="90"
                              width="18"
                              height="18"
                              fill="#FFFFFF"
                            />
                            <rect
                              x="16"
                              y="94"
                              width="10"
                              height="10"
                              fill="#111111"
                            />
                            <rect
                              x="46"
                              y="12"
                              width="10"
                              height="10"
                              fill="#111111"
                            />
                            <rect
                              x="62"
                              y="12"
                              width="12"
                              height="10"
                              fill="#111111"
                            />
                            <rect
                              x="46"
                              y="34"
                              width="28"
                              height="10"
                              fill="#52C498"
                            />
                            <rect
                              x="12"
                              y="48"
                              width="18"
                              height="12"
                              fill="#111111"
                            />
                            <rect
                              x="40"
                              y="52"
                              width="16"
                              height="16"
                              fill="#111111"
                            />
                            <rect
                              x="66"
                              y="48"
                              width="12"
                              height="12"
                              fill="#111111"
                            />
                            <rect
                              x="88"
                              y="48"
                              width="24"
                              height="14"
                              fill="#111111"
                            />
                            <rect
                              x="46"
                              y="76"
                              width="14"
                              height="14"
                              fill="#111111"
                            />
                            <rect
                              x="68"
                              y="72"
                              width="16"
                              height="10"
                              fill="#111111"
                            />
                            <rect
                              x="90"
                              y="80"
                              width="22"
                              height="28"
                              fill="#111111"
                            />
                            <rect
                              x="52"
                              y="98"
                              width="26"
                              height="14"
                              fill="#111111"
                            />
                          </svg>
                          <p className="text-[11px] font-bold text-slate-600 text-center">
                            Total: {formatRupiah(finalCheckoutTotal)} • Berlaku
                            15 menit
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setPaymentVerified(true);
                                showToast(
                                  "Scan QRIS berhasil! Pembayaran terverifikasi.",
                                  "payment_success",
                                );
                              }}
                              className={`neo-btn py-2 text-xs ${
                                paymentVerified
                                  ? "bg-[#10B981]"
                                  : "bg-[#FFD166]"
                              }`}
                            >
                              {paymentVerified
                                ? "✓ QRIS Terverifikasi"
                                : "Simulasi Bayar"}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setPaymentVerified(false);
                                showToast(
                                  "Pembayaran QRIS gagal atau kedaluwarsa. Silakan coba lagi.",
                                  "payment_fail",
                                );
                              }}
                              className="neo-btn py-2 bg-[#FECACA] text-[#111111] text-xs"
                            >
                              Simulasi Gagal
                            </button>
                          </div>
                        </div>
                      )}

                      {(paymentMethod === "ewallet" ||
                        paymentMethod === "va") && (
                        <div className="p-3.5 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] space-y-2.5 text-xs">
                          <p className="font-extrabold text-[#111111] text-justify">
                            {paymentMethod === "va"
                              ? "Nomor Virtual Account: 8808 0812 9842 1100"
                              : "Tagihan E-Wallet: 0812-9842-1100 (Click.Obat)"}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setPaymentVerified(true);
                              showToast(
                                "Pembayaran non-tunai berhasil diverifikasi!",
                                "payment_success",
                              );
                            }}
                            className={`neo-btn w-full py-2 text-xs ${
                              paymentVerified ? "bg-[#10B981]" : "bg-[#FFD166]"
                            }`}
                          >
                            {paymentVerified
                              ? "✓ Pembayaran Terverifikasi"
                              : "Simulasi Konfirmasi Pembayaran"}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Notice & Tombol Bayar Sekarang */}
                    <div className="space-y-3 pt-1">
                      {!canProceedPayment && (
                        <div className="flex items-start gap-2 p-3 rounded-xl bg-[#FFD166] border-2 border-[#111111] text-xs">
                          <Icon
                            name="lock"
                            className="w-4 h-4 shrink-0 mt-0.5"
                          />
                          <p className="text-justify font-semibold">
                            {!hasProfileAddress
                              ? "Isi alamat pengiriman di profil terlebih dahulu."
                              : cartNeedsRx &&
                                  (!rxUploaded || rxSimStatus !== "Disetujui")
                                ? "Menunggu unggah resep dan persetujuan apoteker."
                                : paymentMethod !== "cod" && !paymentVerified
                                  ? "Klik tombol simulasi Scan QR/konfirmasi pembayaran di atas."
                                  : "Pilih minimal 1 item obat."}
                          </p>
                        </div>
                      )}
                      <button
                        type="button"
                        disabled={!canProceedPayment}
                        onClick={handleCheckoutComplete}
                        className={`w-full neo-btn py-3.5 text-sm flex items-center justify-center gap-2 ${
                          canProceedPayment
                            ? "bg-[#52C498]"
                            : "bg-slate-200 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        <Icon
                          name={canProceedPayment ? "check" : "lock"}
                          className="w-4 h-4"
                        />
                        <span>
                          {canProceedPayment
                            ? "Kirim Sekarang"
                            : "Lengkapi Syarat Checkout"}
                        </span>
                      </button>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          );
        })()}

      {/* TAB 4: PELACAKAN GPS & PENGINGAT JADWAL OBAT */}
      {activeTab === "tracking" &&
        (() => {
          if (!activeOrder) {
            return (
              <div className="neo-card p-8 text-center space-y-4 t-panel-reveal">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FFD166] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] flex items-center justify-center">
                  <Icon name="truck" className="w-7 h-7 text-[#111111]" />
                </div>
                <h2 className="text-xl font-extrabold text-[#111111]">
                  Belum Ada Pesanan Aktif untuk Dilacak
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto text-center">
                  Anda belum memiliki pesanan aktif saat ini. Pilih obat di
                  Katalog atau selesaikan checkout di Keranjang untuk memantau
                  pelacakan GPS secara real-time.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab("catalog")}
                    className="neo-btn px-5 py-2.5 bg-[#52C498] text-xs"
                  >
                    Belanja di Katalog
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("cart")}
                    className="neo-btn px-5 py-2.5 bg-white text-xs"
                  >
                    Buka Keranjang
                  </button>
                </div>
              </div>
            );
          }
          const displayOrderId = activeOrder.id;
          const displayItems = activeOrder.items || [];
          const displayTotal =
            activeOrder.total ||
            displayItems.reduce((sum, it) => sum + it.price * it.qty, 0);
          const ratingLabels = {
            1: "1/5 • Kurang Puas",
            2: "2/5 • Cukup",
            3: "3/5 • Baik",
            4: "4/5 • Puas",
            5: "5/5 • Sangat Puas",
          };
          const courierName = activeOrder?.courier || "Yusuf Surya";

          return (
            <div className="space-y-6 t-panel-reveal">
              {/* Page Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#D1FAE5] border-2 border-[#111111] mb-2 gap-1.5 whitespace-nowrap">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
                    <span className="text-[11px] font-extrabold text-[#111111]">
                      GPS Aktif • Pembaruan Real-Time
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
                    Pelacakan GPS &amp; Pengingat Jadwal Obat
                  </h1>
                </div>
                <div className="relative self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setOrderMenuOpen((o) => !o)}
                    aria-expanded={orderMenuOpen}
                    className={`neo-btn px-4 py-2.5 text-xs inline-flex items-center gap-2 whitespace-nowrap ${
                      orderMenuOpen ? "bg-[#FFD166]" : "bg-white"
                    }`}
                  >
                    <Icon name="file" className="w-4 h-4 text-[#006c4d]" />
                    <span>ID Pesanan: {displayOrderId}</span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-150 ${orderMenuOpen ? "rotate-180" : ""}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  {orderMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-20"
                        onClick={() => setOrderMenuOpen(false)}
                      />
                      <div className="absolute left-0 sm:left-auto sm:right-0 mt-2 w-60 bg-white border-2 border-[#111111] rounded-2xl shadow-[6px_6px_0px_#111111] p-2 space-y-1.5 z-30 t-dropdown-in">
                        <button
                          type="button"
                          onClick={() => {
                            setOrderMenuOpen(false);
                            const lines = [
                              "CLICK.OBAT — STRUK/INVOICE TELEFARMASI",
                              `ID Pesanan: ${displayOrderId}`,
                              `Tanggal: ${activeOrder?.date || new Date().toISOString().slice(0, 16).replace("T", " ")}`,
                              `Kurir: ${courierName} (Yamaha Aerox • S 0505 TA)`,
                              "----------------------------------------",
                              ...displayItems.map(
                                (it) =>
                                  `${it.name} x${it.qty} = ${formatRupiah(it.price * it.qty)}`,
                              ),
                              "----------------------------------------",
                              `Ongkir: ${formatRupiah(activeOrder?.shippingCost ?? 15000)}`,
                              ...(activeOrder?.pharmacistFee
                                ? [
                                    `Biaya Verifikasi Apoteker: ${formatRupiah(activeOrder.pharmacistFee)}`,
                                  ]
                                : []),
                              ...(activeOrder?.discount
                                ? [
                                    `Diskon Promo: -${formatRupiah(activeOrder.discount)}`,
                                  ]
                                : []),
                              `Total Pembayaran: ${formatRupiah(displayTotal)}`,
                            ].join("\n");
                            const blob = new Blob([lines], {
                              type: "text/plain;charset=utf-8",
                            });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement("a");
                            a.href = url;
                            a.download = `Struk-${String(displayOrderId).replace(/[^a-zA-Z0-9_-]/g, "")}.txt`;
                            a.click();
                            URL.revokeObjectURL(url);
                            showToast(
                              `Struk ${displayOrderId} berhasil diunduh.`,
                            );
                          }}
                          className="w-full px-3 py-2.5 rounded-xl border-2 border-transparent hover:border-[#111111] hover:bg-[#9CD5E8] text-xs font-extrabold flex items-center gap-2.5 text-left transition-all"
                        >
                          <Icon name="download" className="w-4 h-4 shrink-0" />
                          <span>Unduh Struk/Invoice</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setOrderMenuOpen(false);
                            const matched = displayItems
                              .map((it) => {
                                const found = medicines.find((m) =>
                                  m.name
                                    .toLowerCase()
                                    .includes(
                                      it.name.toLowerCase().split(" ")[0],
                                    ),
                                );
                                return found
                                  ? {
                                      id: found.id,
                                      qty: it.qty || 1,
                                      selected: true,
                                    }
                                  : null;
                              })
                              .filter(Boolean);
                            if (matched.length > 0) {
                              setCart((prev) => {
                                const next = [...prev];
                                matched.forEach((mItem) => {
                                  const medObj = medicines.find(
                                    (m) => m.id === mItem.id,
                                  );
                                  const maxSt = Math.max(
                                    1,
                                    medObj?.stock || 99,
                                  );
                                  const idx = next.findIndex(
                                    (x) => x.id === mItem.id,
                                  );
                                  if (idx >= 0) {
                                    next[idx] = {
                                      ...next[idx],
                                      qty: Math.min(
                                        maxSt,
                                        next[idx].qty + mItem.qty,
                                      ),
                                      selected: true,
                                    };
                                  } else {
                                    next.push({
                                      ...mItem,
                                      qty: Math.min(maxSt, mItem.qty),
                                    });
                                  }
                                });
                                return next;
                              });
                            }
                            showToast(
                              "Item pesanan ditambahkan kembali ke Keranjang.",
                            );
                            setActiveTab("cart");
                          }}
                          className="w-full px-3 py-2.5 rounded-xl border-2 border-transparent hover:border-[#111111] hover:bg-[#52C498] text-xs font-extrabold flex items-center gap-2.5 text-left transition-all"
                        >
                          <Icon name="refresh" className="w-4 h-4 shrink-0" />
                          <span>Pesan Lagi</span>
                        </button>

                        {activeOrder &&
                          activeOrder.status !== "Dibatalkan" &&
                          activeOrder.status !== "Selesai" &&
                          deliveryStage !== "completed" && (
                            <button
                              type="button"
                              onClick={() => {
                                setOrderMenuOpen(false);
                                setCancelOrderTarget(activeOrder);
                              }}
                              className="w-full px-3 py-2.5 rounded-xl border-2 border-transparent hover:border-[#111111] hover:bg-[#FEF2F2] text-[#EF4444] text-xs font-extrabold flex items-center gap-2.5 text-left transition-all"
                            >
                              <Icon name="x" className="w-4 h-4 shrink-0" />
                              <span>Batalkan Pesanan</span>
                            </button>
                          )}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* 1. RINCIAN DAFTAR OBAT YANG DIPESAN (Berdiri Sendiri, Tampilkan Semua Produk) */}
              <section className="neo-card p-4 sm:p-5 space-y-4 w-full">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-8 h-8 rounded-xl bg-[#D1FAE5] border-2 border-[#111111] flex items-center justify-center shrink-0">
                        <Icon name="pill" className="w-4 h-4 text-[#111111]" />
                      </span>
                      <div className="min-w-0">
                        <h2 className="text-sm sm:text-base font-extrabold text-[#111111] truncate">
                          Rincian Daftar Obat yang Dipesan
                        </h2>
                        <p className="text-[11px] font-medium text-slate-600 truncate">
                          Pesanan {displayOrderId} • Apotek Click.Obat Pusat
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#9CD5E8] border-2 border-[#111111] text-[11px] font-extrabold shrink-0">
                      {displayItems.length} Item Obat
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {displayItems.map((item, idx) => {
                      const matchedMed = medicines.find(
                        (m) => m.name === item.name,
                      );
                      const isRx =
                        item.requiresRx ??
                        matchedMed?.requiresRx ??
                        item.name.toLowerCase().includes("amoxicillin");
                      return (
                        <div
                          key={idx}
                          className="p-2.5 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] flex flex-col justify-between gap-1.5"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-1.5">
                              <p className="font-extrabold text-xs text-[#111111] text-justify leading-snug">
                                {item.name}
                              </p>
                              <span className="px-1.5 py-0.5 rounded-full bg-white border-2 border-[#111111] text-[10px] font-extrabold shrink-0">
                                {item.qty}x
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 mt-0.5 text-justify truncate">
                              {item.unit ||
                                matchedMed?.dosage ||
                                "1 Strip • Sesuai Resep"}
                            </p>
                            {isRx && (
                              <span className="inline-block mt-1 px-1.5 py-0.5 rounded-full bg-[#FFD166] border-2 border-[#111111] text-[9px] font-extrabold">
                                Resep Dokter
                              </span>
                            )}
                          </div>
                          <div className="flex items-center justify-between pt-1.5 border-t-2 border-[#111111]/10 text-[11px]">
                            <span className="text-slate-600 font-semibold">
                              Subtotal
                            </span>
                            <span className="font-extrabold text-[#111111]">
                              {formatRupiah(item.price * item.qty)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#D1FAE5]/70 border-2 border-[#111111] flex flex-wrap items-center justify-between gap-2 mt-auto">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#111111]">
                    <Icon
                      name="truck"
                      className="w-4 h-4 text-[#006c4d] shrink-0"
                    />
                    <span>
                      Ongkir:{" "}
                      <span className="text-[#006c4d]">
                        {formatRupiah(activeOrder?.shippingCost ?? 15000)}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-700">
                      Total:
                    </span>
                    <span className="text-base font-extrabold text-[#111111]">
                      {formatRupiah(displayTotal)}
                    </span>
                  </div>
                </div>
              </section>

              {/* 2. PETA PELACAKAN GPS REAL-TIME SEJAJAR MENGIKUTI UKURAN STATUS PENGIRIMAN */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                {/* HALF-WIDTH MAP SECTION: Peta Pelacakan GPS Real-Time */}
                <section className="neo-card p-4 sm:p-5 space-y-3 w-full h-full flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-8 h-8 rounded-xl bg-[#9CD5E8] border-2 border-[#111111] flex items-center justify-center shrink-0">
                        <Icon name="map" className="w-4 h-4 text-[#111111]" />
                      </span>
                      <div className="min-w-0">
                        <h2 className="text-sm sm:text-base font-extrabold text-[#111111] truncate">
                          Peta Pelacakan GPS Real-Time
                        </h2>
                        <p className="text-[11px] text-slate-600 text-justify truncate">
                          Cakupan 500 km • Apotek →{" "}
                          {userProfile.address || "Kec. Sukamaju"}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFD166] border-2 border-[#111111] text-[11px] font-extrabold shrink-0">
                      Rute 50,5 km
                    </span>
                  </div>

                  {/* Map Container Interactive (Ukuran Mengikuti Tinggi Status Pengiriman) */}
                  <div className="relative w-full h-[15rem] sm:h-[17rem] lg:h-auto lg:flex-1">
                    <div
                      ref={mapViewportRef}
                      onMouseDown={(e) => {
                        mapDragRef.current = {
                          active: true,
                          startX: e.clientX,
                          startY: e.clientY,
                          panX: mapPan.x,
                          panY: mapPan.y,
                        };
                        setIsDraggingMap(true);
                      }}
                      onMouseMove={(e) => {
                        if (!mapDragRef.current.active) return;
                        const dx = e.clientX - mapDragRef.current.startX;
                        const dy = e.clientY - mapDragRef.current.startY;
                        setMapPan(
                          clampMapPan(
                            mapDragRef.current.panX + dx,
                            mapDragRef.current.panY + dy,
                          ),
                        );
                      }}
                      onMouseUp={() => {
                        mapDragRef.current.active = false;
                        setIsDraggingMap(false);
                      }}
                      onMouseLeave={() => {
                        mapDragRef.current.active = false;
                        setIsDraggingMap(false);
                      }}
                      onTouchStart={(e) => {
                        const touch = e.touches?.[0];
                        if (!touch) return;
                        mapDragRef.current = {
                          active: true,
                          startX: touch.clientX,
                          startY: touch.clientY,
                          panX: mapPan.x,
                          panY: mapPan.y,
                        };
                        setIsDraggingMap(true);
                      }}
                      onTouchMove={(e) => {
                        if (!mapDragRef.current.active) return;
                        const touch = e.touches?.[0];
                        if (!touch) return;
                        const dx = touch.clientX - mapDragRef.current.startX;
                        const dy = touch.clientY - mapDragRef.current.startY;
                        setMapPan(
                          clampMapPan(
                            mapDragRef.current.panX + dx,
                            mapDragRef.current.panY + dy,
                          ),
                        );
                      }}
                      onTouchEnd={() => {
                        mapDragRef.current.active = false;
                        setIsDraggingMap(false);
                      }}
                      className={`relative w-full h-full lg:absolute lg:inset-0 rounded-2xl border-2 border-[#111111] overflow-hidden bg-[#0F172A] select-none touch-none ${
                        isDraggingMap ? "cursor-grabbing" : "cursor-grab"
                      }`}
                    >
                      <div
                        className={`absolute w-[200%] h-[200%] -left-[50%] -top-[50%] origin-center ${
                          isDraggingMap
                            ? ""
                            : "transition-transform duration-200 ease-out"
                        }`}
                        style={{
                          transform: `translate(${mapPan.x}px, ${mapPan.y}px) scale(${mapZoom})`,
                        }}
                      >
                        <PixelArtArticleIllustration
                          articleId="gta-gps-pixel"
                          stage={deliveryStage}
                          className="w-full h-full rounded-none border-0 pointer-events-none"
                        />
                        {/* Pin 1: Apotek */}
                        <div className="absolute bottom-[34%] left-[30%] flex items-center gap-1.5 bg-white border-2 border-[#111111] rounded-xl px-2.5 py-1 shadow-[3px_3px_0px_#111111] text-[10px] sm:text-xs font-extrabold pointer-events-none">
                          <Icon
                            name="shield"
                            className="w-3.5 h-3.5 text-[#006c4d]"
                          />
                          <span>Apotek Click.Obat</span>
                        </div>
                        {/* Pin 2: Kurir/Posisi Pesanan Dinamis Sesuai Status */}
                        <div
                          className={`absolute flex flex-col items-center pointer-events-none transition-all duration-300 -translate-x-1/2 -translate-y-1/2 ${
                            deliveryStage === "packed"
                              ? "top-[62%] left-[32%]"
                              : deliveryStage === "completed"
                                ? "top-[38%] left-[68%]"
                                : "top-1/2 left-1/2"
                          }`}
                        >
                          <div
                            className={`border-2 border-[#111111] rounded-full p-2.5 shadow-[3px_3px_0px_#111111] ${
                              deliveryStage === "completed"
                                ? "bg-[#10B981]"
                                : deliveryStage === "packed"
                                  ? "bg-[#FFD166]"
                                  : "bg-[#52C498] animate-bounce"
                            }`}
                          >
                            <Icon
                              name={
                                deliveryStage === "completed"
                                  ? "check"
                                  : deliveryStage === "packed"
                                    ? "box"
                                    : "truck"
                              }
                              className="w-5 h-5 text-[#111111]"
                            />
                          </div>
                          <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#111111] text-white text-[10px] font-extrabold">
                            {deliveryStage === "packed"
                              ? "Dikemas di Apotek"
                              : deliveryStage === "completed"
                                ? "Tiba di Tujuan ✓"
                                : "Kurir di Jalan"}
                          </span>
                        </div>
                        {/* Pin 3: Alamat Pasien */}
                        <div className="absolute top-[34%] right-[30%] flex items-center gap-1.5 bg-[#FFD166] border-2 border-[#111111] rounded-xl px-2.5 py-1 shadow-[3px_3px_0px_#111111] text-[10px] sm:text-xs font-extrabold pointer-events-none">
                          <Icon
                            name="map"
                            className="w-3.5 h-3.5 text-[#111111]"
                          />
                          <span>Alamat Anda</span>
                        </div>
                      </div>

                      {/* Hint Geser Peta */}
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 border-2 border-[#111111] text-[10px] font-extrabold pointer-events-none shadow-[2px_2px_0px_#111111]">
                        ✋ Geser &amp; Zoom Peta
                      </div>

                      {/* Info Besaran Batasan Wilayah 500 KM */}
                      <div className="absolute bottom-2.5 left-2.5 max-w-[calc(100%-4.5rem)] px-2.5 py-1 rounded-xl bg-[#111111]/90 text-white border-2 border-[#FFD166] text-[10px] font-extrabold pointer-events-none shadow-[2px_2px_0px_#111111] truncate">
                        Wilayah:{" "}
                        <span className="text-[#FFD166]">500 × 310 km</span>
                      </div>

                      {/* Map Zoom & Recenter Controls (Google Maps Style) */}
                      <div
                        onMouseDown={(e) => e.stopPropagation()}
                        onTouchStart={(e) => e.stopPropagation()}
                        className="absolute bottom-2.5 right-2.5 flex flex-col items-center gap-1.5 z-10"
                      >
                        <span className="px-1.5 py-0.5 rounded-md bg-[#111111] text-[#FFD166] border border-[#FFD166] font-mono text-[9px] font-extrabold shadow-[2px_2px_0px_#111111]">
                          {Math.round(mapZoom * 100)}%
                        </span>
                        <button
                          type="button"
                          aria-label="Pusatkan ke Posisi Pesanan"
                          title="Pusatkan ke Posisi Pesanan"
                          onClick={() => {
                            const targetZoom = 1.2;
                            setMapZoom(targetZoom);
                            centerMapOnStage(deliveryStage, targetZoom);
                          }}
                          className="min-w-[2.15rem] min-h-[2.15rem] rounded-xl bg-[#FFD166] border-2 border-[#111111] flex items-center justify-center neo-btn font-extrabold text-sm"
                        >
                          ⌖
                        </button>
                        <button
                          type="button"
                          aria-label="Perbesar Peta"
                          title="Perbesar Peta (+)"
                          disabled={mapZoom >= 2.4}
                          onClick={() => {
                            const nextZoom = Math.min(
                              2.4,
                              Number((mapZoom + 0.2).toFixed(2)),
                            );
                            setMapZoom(nextZoom);
                            setMapPan((prev) =>
                              clampMapPan(prev.x, prev.y, nextZoom),
                            );
                          }}
                          className={`min-w-[2.15rem] min-h-[2.15rem] rounded-xl border-2 border-[#111111] flex items-center justify-center neo-btn font-extrabold text-sm ${
                            mapZoom >= 2.4
                              ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                              : "bg-white"
                          }`}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          aria-label="Perkecil Peta"
                          title="Perkecil Peta (-)"
                          disabled={mapZoom <= 0.6}
                          onClick={() => {
                            const nextZoom = Math.max(
                              0.6,
                              Number((mapZoom - 0.2).toFixed(2)),
                            );
                            setMapZoom(nextZoom);
                            if (nextZoom <= 0.6) setMapPan({ x: 0, y: 0 });
                            else
                              setMapPan((prev) =>
                                clampMapPan(prev.x, prev.y, nextZoom),
                              );
                          }}
                          className={`min-w-[2.15rem] min-h-[2.15rem] rounded-xl border-2 border-[#111111] flex items-center justify-center neo-btn font-extrabold text-sm ${
                            mapZoom <= 0.6
                              ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                              : "bg-white"
                          }`}
                        >
                          −
                        </button>
                      </div>
                    </div>
                  </div>
                </section>

                {/* LEFT COLUMN: Status Pengiriman & Info Kurir */}
                <section className="flex flex-col">
                  <div className="neo-card p-4 sm:p-5 space-y-4 h-full flex flex-col justify-start">
                    {/* Alamat Profil Check di Pelacakan GPS */}
                    {!hasProfileAddress && (
                      <div className="p-3.5 rounded-xl bg-[#FFD166] border-2 border-[#111111] space-y-2">
                        <p className="text-xs font-extrabold text-[#111111] text-justify">
                          Alamat di profil masih kosong — isi alamat agar titik
                          tujuan GPS akurat:
                        </p>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <textarea
                            rows={2}
                            value={checkoutAddressInput}
                            onChange={(e) =>
                              setCheckoutAddressInput(e.target.value)
                            }
                            placeholder="Masukkan alamat lengkap tujuan pengiriman ..."
                            className="neo-input min-w-0 flex-1 px-3 py-1.5 text-xs resize-y"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!checkoutAddressInput.trim()) return;
                              setUserProfile((prev) => ({
                                ...prev,
                                address: checkoutAddressInput.trim(),
                              }));
                              showToast(
                                "Alamat tujuan GPS diperbarui ke profil.",
                              );
                            }}
                            className="neo-btn px-3 py-1.5 bg-[#52C498] text-xs shrink-0"
                          >
                            Simpan Alamat
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Status Pengiriman Stepper + Simulasi */}
                    <div className="p-4 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-extrabold text-slate-600 text-justify">
                          Status Pengiriman
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              updateDeliveryStage("packed");
                              showToast(
                                "Obat Anda sedang dikemas di Apotek Click.Obat.",
                              );
                            }}
                            className={`px-2.5 py-1 rounded-lg border-2 border-[#111111] text-[10px] font-extrabold ${
                              deliveryStage === "packed"
                                ? "bg-[#FFD166]"
                                : "bg-white"
                            }`}
                          >
                            Simulasi: Dikemas
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              updateDeliveryStage("ondelivery");
                              showToast(
                                "Kurir sedang dalam perjalanan menuju lokasi Anda.",
                              );
                            }}
                            className={`px-2.5 py-1 rounded-lg border-2 border-[#111111] text-[10px] font-extrabold ${
                              deliveryStage === "ondelivery"
                                ? "bg-[#9CD5E8]"
                                : "bg-white"
                            }`}
                          >
                            Simulasi: Di Jalan
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              updateDeliveryStage("completed");
                              showToast(
                                "Pesanan telah tiba di tujuan! Silakan beri rating produk Anda.",
                              );
                            }}
                            className={`px-2.5 py-1 rounded-lg border-2 border-[#111111] text-[10px] font-extrabold ${
                              deliveryStage === "completed"
                                ? "bg-[#52C498]"
                                : "bg-white"
                            }`}
                          >
                            Simulasi: Pesanan Tiba
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 items-center">
                        <div
                          className={`flex items-center gap-2 rounded-xl p-2 ${
                            deliveryStage === "packed"
                              ? "bg-[#FFD166] border-2 border-[#111111] shadow-[3px_3px_0px_#111111]"
                              : ""
                          }`}
                        >
                          <span className="w-8 h-8 rounded-full bg-[#52C498] border-2 border-[#111111] flex items-center justify-center shrink-0">
                            <Icon
                              name={
                                deliveryStage === "packed" ? "box" : "check"
                              }
                              className="w-4 h-4 text-[#111111]"
                            />
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-[#111111] truncate text-justify">
                              Dikemas
                            </p>
                            <p className="text-[11px] text-slate-600 text-justify">
                              {deliveryStage === "packed"
                                ? "Aktif"
                                : "13:45 WIB"}
                            </p>
                          </div>
                        </div>
                        <div
                          className={`flex items-center gap-2 border-2 border-[#111111] rounded-xl p-2 ${
                            deliveryStage === "ondelivery"
                              ? "bg-[#9CD5E8] shadow-[3px_3px_0px_#111111]"
                              : deliveryStage === "packed"
                                ? "bg-white opacity-60"
                                : "bg-[#D1FAE5]"
                          }`}
                        >
                          <span className="w-8 h-8 rounded-full bg-white border-2 border-[#111111] flex items-center justify-center shrink-0">
                            <Icon
                              name="truck"
                              className="w-4 h-4 text-[#006c4d]"
                            />
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-[#111111] truncate text-justify">
                              Kurir Menuju Lokasi
                            </p>
                            <p className="text-[11px] font-bold text-[#111111] text-justify">
                              {deliveryStage === "completed"
                                ? "Selesai"
                                : "Aktif"}
                            </p>
                          </div>
                        </div>
                        <div
                          className={`flex items-center gap-2 rounded-xl p-2 ${
                            deliveryStage === "completed"
                              ? "bg-[#52C498] border-2 border-[#111111] shadow-[3px_3px_0px_#111111]"
                              : "opacity-60"
                          }`}
                        >
                          <span className="w-8 h-8 rounded-full bg-white border-2 border-[#111111] flex items-center justify-center shrink-0">
                            <Icon
                              name="check"
                              className="w-4 h-4 text-[#111111]"
                            />
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-[#111111] truncate text-justify">
                              Tiba/Selesai
                            </p>
                            <p className="text-[11px] text-[#111111] font-bold text-justify">
                              {deliveryStage === "completed"
                                ? "Diterima ✓"
                                : "Menunggu"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Info Kurir & Estimasi Waktu Tiba */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] space-y-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-[#D1FAE5] border-2 border-[#111111] flex items-center justify-center shrink-0 font-extrabold text-sm">
                            {courierName
                              .split(" ")
                              .map((w) => w[0])
                              .join("")
                              .slice(0, 2)}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className="font-extrabold text-sm text-[#111111] text-justify">
                                {courierName}
                              </p>
                              <span className="px-2 py-0.5 rounded-full bg-[#FFD166] border-2 border-[#111111] text-[10px] font-extrabold">
                                4.9 ★
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 text-justify">
                              Yamaha Aerox • S 0505 TA
                            </p>
                            <p className="text-[11px] font-bold text-[#006c4d] mt-0.5 text-justify">
                              Sedang menuju lokasi Anda
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={() => setCourierModal("chat")}
                            className="neo-btn px-3 py-2 bg-[#9CD5E8] text-xs flex items-center justify-center gap-1.5 whitespace-nowrap"
                          >
                            <Icon name="chat" className="w-3.5 h-3.5" />
                            <span>Chat Kurir</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setCourierModal("call")}
                            className="neo-btn px-3 py-2 bg-[#006c4d] text-white text-xs flex items-center justify-center gap-1.5 whitespace-nowrap"
                          >
                            <Icon name="bell" className="w-3.5 h-3.5" />
                            <span>Telepon</span>
                          </button>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#FFD166] border-2 border-[#111111] flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold text-[#111111]/80 text-justify">
                            Estimasi Waktu Tiba
                          </p>
                          <p className="text-xl font-extrabold text-[#111111] text-justify">
                            14:35 WIB
                          </p>
                          <p className="text-xs font-semibold text-[#111111] text-justify">
                            ± {activeOrder?.eta || "18 Menit Lagi"}
                          </p>
                        </div>
                        <span className="w-11 h-11 rounded-xl bg-white border-2 border-[#111111] flex items-center justify-center shrink-0">
                          <Icon
                            name="clock"
                            className="w-5 h-5 text-[#111111]"
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* 3. PENGINGAT JADWAL MINUM & BELI ULANG OBAT (Berdiri Sendiri) */}
              <section className="space-y-5 w-full">
                <div className="neo-card p-4 sm:p-5 space-y-4">
                  <div className="space-y-1.5">
                    <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
                      Pengingat Jadwal Minum &amp; Beli Ulang Obat
                    </h2>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#9CD5E8] border-2 border-[#111111] whitespace-nowrap">
                      <Icon
                        name="lock"
                        className="w-3.5 h-3.5 text-[#111111]"
                      />
                      <span className="text-[11px] font-extrabold text-[#111111]">
                        Basis Data Terenkripsi AES-256
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      {
                        key: "pagi",
                        badge: "Pagi • 07:00 WIB",
                        badgeBg: "bg-[#FFD166]",
                        medName: "Amoxicillin 500mg",
                        dose: "1 Tablet • Sesudah Makan",
                      },
                      {
                        key: "siang",
                        badge: "Siang • 13:00 WIB",
                        badgeBg: "bg-[#9CD5E8]",
                        medName: "Paracetamol 500mg",
                        dose: "1 Tablet • Sesudah Makan",
                      },
                      {
                        key: "malam",
                        badge: "Malam • 20:00 WIB",
                        badgeBg: "bg-[#D1FAE5]",
                        medName: "Vitamin C 1000mg + Zinc",
                        dose: "1 Kaplet • Sebelum Tidur",
                      },
                    ].map((item) => {
                      const isTaken = Boolean(medTaken[item.key]);
                      const isAlarmOn = Boolean(medAlarms[item.key]);
                      return (
                        <div
                          key={item.key}
                          className="p-4 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] space-y-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full ${item.badgeBg} border-2 border-[#111111] text-[11px] font-extrabold whitespace-nowrap`}
                            >
                              {item.badge}
                            </span>
                            <label className="inline-flex items-center gap-2 cursor-pointer">
                              <span className="text-[11px] font-bold text-slate-600">
                                Alarm
                              </span>
                              <input
                                type="checkbox"
                                checked={isAlarmOn}
                                onChange={() => {
                                  setMedAlarms((prev) => ({
                                    ...prev,
                                    [item.key]: !prev[item.key],
                                  }));
                                  showToast(
                                    `Alarm ${item.badge} ${!isAlarmOn ? "diaktifkan" : "dinonaktifkan"}.`,
                                  );
                                }}
                                className="sr-only peer"
                              />
                              <div className="w-10 h-6 bg-slate-200 border-2 border-[#111111] rounded-full peer peer-checked:bg-[#52C498] relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-[#111111] after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
                            </label>
                          </div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                            <div>
                              <p className="font-extrabold text-sm text-[#111111] text-justify">
                                {item.medName}
                              </p>
                              <p className="text-xs text-slate-600 text-justify">
                                {item.dose}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setMedTaken((prev) => ({
                                  ...prev,
                                  [item.key]: !prev[item.key],
                                }))
                              }
                              className={`neo-btn inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs shrink-0 whitespace-nowrap self-start sm:self-auto ${
                                isTaken ? "bg-[#52C498]" : "bg-white"
                              }`}
                            >
                              <Icon name="check" className="w-3.5 h-3.5" />
                              <span>
                                {isTaken
                                  ? "Sudah Diminum"
                                  : "Tandai Sudah Diminum"}
                              </span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Kartu Pengingat Beli Ulang Obat Rutin */}
                <div className="neo-card bg-[#9CD5E8] p-4 sm:p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-9 h-9 rounded-xl bg-white border-2 border-[#111111] flex items-center justify-center shrink-0">
                        <Icon
                          name="refresh"
                          className="w-4 h-4 text-[#111111]"
                        />
                      </span>
                      <h3 className="font-extrabold text-base text-[#111111]">
                        Pengingat Beli Ulang Obat Rutin
                      </h3>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EF4444] text-white border-2 border-[#111111] text-[11px] font-extrabold shrink-0">
                      Sisa 3 Tablet
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-white border-2 border-[#111111] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="font-extrabold text-sm text-[#111111] text-justify">
                        Amlodipine 5mg (30 Tablet)
                      </p>
                      <p className="text-xs text-slate-600 text-justify">
                        Estimasi habis dalam 3 hari • Rp 28.500
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const targetMed =
                          medicines.find((m) =>
                            m.name.toLowerCase().includes("amlodipine"),
                          ) || medicines[0];
                        if (targetMed) {
                          addToCart(targetMed.id);
                        }
                        setReorderRoutineDone(true);
                        setTimeout(() => setReorderRoutineDone(false), 2200);
                      }}
                      className={`neo-btn px-4 py-2 text-xs shrink-0 whitespace-nowrap ${
                        reorderRoutineDone ? "bg-[#FFD166]" : "bg-[#52C498]"
                      }`}
                    >
                      {reorderRoutineDone ? "Ditambahkan" : "Pesan Ulang"}
                    </button>
                  </div>
                </div>
              </section>

              {/* Kartu Rating Kepuasan Pembelian Obat (Aktif Setelah Pengiriman Selesai) */}
              {deliveryStage !== "completed" ? (
                <section className="neo-card p-4 sm:p-5 bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#FFD166] border-2 border-[#111111] flex items-center justify-center shrink-0">
                      <Icon name="lock" className="w-5 h-5 text-[#111111]" />
                    </span>
                    <div>
                      <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
                        Rating Kepuasan Pembelian Obat
                      </h2>
                      <p className="text-xs text-slate-600 text-justify">
                        Rating produk dan ulasan layanan akan terbuka otomatis
                        setelah status pengiriman Tiba/Selesai.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      updateDeliveryStage("completed");
                      showToast(
                        "Pesanan telah tiba di tujuan! Silakan beri rating produk Anda.",
                      );
                    }}
                    className="neo-btn px-4 py-2 bg-[#52C498] text-xs shrink-0 whitespace-nowrap"
                  >
                    Simulasi Pesanan Tiba →
                  </button>
                </section>
              ) : (
                <section className="neo-card p-4 sm:p-5 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#FFD166] border-2 border-[#111111] flex items-center justify-center shrink-0 text-lg">
                        ★
                      </span>
                      <div>
                        <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
                          Rating Kepuasan Pembelian Obat
                        </h2>
                        <p className="text-xs text-slate-600 text-justify">
                          Bagaimana pengalaman Anda dengan layanan pengiriman
                          &amp; apoteker Click.Obat setelah transaksi selesai?
                        </p>
                      </div>
                    </div>
                    <span className="self-start sm:self-center px-3 py-1 rounded-full bg-[#D1FAE5] border-2 border-[#111111] text-xs font-extrabold whitespace-nowrap">
                      Transaksi Selesai • {displayOrderId}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
                    {/* Star Rating & Quick Tags */}
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] space-y-2.5">
                        <p className="text-xs font-extrabold text-[#111111] text-justify">
                          Pilih Rating Bintang (1–5)
                        </p>
                        <div className="flex items-center gap-2 flex-wrap">
                          <div className="flex items-center gap-1.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => {
                                  setRating(star);
                                  showToast(
                                    `Rating dipilih: ${ratingLabels[star]}`,
                                  );
                                }}
                                className={`neo-btn w-10 h-10 flex items-center justify-center text-lg ${
                                  star <= rating
                                    ? "bg-[#FFD166] text-[#111111]"
                                    : "bg-white text-slate-300"
                                }`}
                              >
                                ★
                              </button>
                            ))}
                          </div>
                          <span className="ml-1 px-3 py-1 rounded-full bg-[#FFD166] border-2 border-[#111111] text-xs font-extrabold">
                            {ratingLabels[rating]}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs font-extrabold text-[#111111] text-justify">
                          Tag Ulasan Cepat
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {[
                            "Pengiriman Cepat",
                            "Apoteker Ramah",
                            "Kemasan Aman",
                            "Aplikasi Mudah",
                          ].map((tag) => {
                            const selected = reviewTags.includes(tag);
                            return (
                              <button
                                key={tag}
                                type="button"
                                onClick={() =>
                                  setReviewTags((prev) =>
                                    prev.includes(tag)
                                      ? prev.filter((t) => t !== tag)
                                      : [...prev, tag],
                                  )
                                }
                                className={`neo-btn px-3 py-1.5 rounded-full text-xs ${
                                  selected ? "bg-[#D1FAE5]" : "bg-white"
                                }`}
                              >
                                {selected ? `✓ ${tag}` : tag}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Comment & Submit */}
                    <div className="lg:col-span-6 space-y-4">
                      <div className="space-y-1.5">
                        <label
                          className="block text-xs font-extrabold text-[#111111]"
                          htmlFor="review-comment"
                        >
                          Komentar Singkat
                        </label>
                        <textarea
                          id="review-comment"
                          rows={3}
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          placeholder="Bagikan pengalaman Anda berbelanja obat di Click.Obat (misal: kurir ramah, obat sesuai resep, kemasan rapi) ..."
                          className="neo-input w-full p-3.5 text-xs resize-none"
                        />
                      </div>

                      <div className="border-2 border-dashed border-[#111111] rounded-xl bg-[#F8FAFC] p-4 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            {reviewPhotoPreview ? (
                              <img
                                src={reviewPhotoPreview}
                                alt="Pratinjau foto paket"
                                onClick={() => setReviewPhotoZoomOpen(true)}
                                className="w-12 h-12 rounded-xl border-2 border-[#111111] object-cover cursor-pointer shrink-0"
                              />
                            ) : (
                              <span className="w-10 h-10 rounded-xl bg-white border-2 border-[#111111] flex items-center justify-center shrink-0">
                                <Icon
                                  name="upload"
                                  className="w-4 h-4 text-[#111111]"
                                />
                              </span>
                            )}
                            <div>
                              <p className="text-xs font-extrabold text-[#111111] text-justify">
                                {reviewPhotoPreview
                                  ? "Foto Terpilih"
                                  : "Unggah Foto Paket Diterima (Opsional)"}
                              </p>
                              <p className="text-[11px] text-slate-600 text-justify">
                                Format JPG/PNG, maks. 3 MB
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {reviewPhotoPreview && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => setReviewPhotoZoomOpen(true)}
                                  className="neo-btn px-3 py-1.5 bg-white text-xs"
                                >
                                  Lihat
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setReviewPhotoName("");
                                    setReviewPhotoPreview("");
                                    if (reviewPhotoInputRef.current)
                                      reviewPhotoInputRef.current.value = "";
                                    showToast(
                                      "Lampiran foto ulasan dibatalkan.",
                                    );
                                  }}
                                  className="neo-btn px-3 py-1.5 bg-[#FECACA] text-[#111111] text-xs"
                                >
                                  Batal
                                </button>
                              </>
                            )}
                            <label className="neo-btn px-3 py-1.5 bg-[#9CD5E8] text-xs cursor-pointer inline-flex items-center justify-center">
                              <span>
                                {reviewPhotoPreview ? "Ganti" : "Pilih Foto"}
                              </span>
                              <input
                                ref={reviewPhotoInputRef}
                                type="file"
                                accept="image/jpeg,image/png"
                                className="sr-only"
                                onChange={(e) => {
                                  const inputEl = e.target;
                                  const file = inputEl.files?.[0];
                                  if (!file) return;
                                  const allowedTypes = [
                                    "image/jpeg",
                                    "image/png",
                                  ];
                                  const hasAllowedExt = /\.(jpe?g|png)$/i.test(
                                    file.name || "",
                                  );
                                  if (
                                    !allowedTypes.includes(file.type) &&
                                    !hasAllowedExt
                                  ) {
                                    inputEl.value = "";
                                    showToast(
                                      "Format foto ulasan harus JPG atau PNG.",
                                      "error",
                                    );
                                    return;
                                  }
                                  if (file.size > 3 * 1024 * 1024) {
                                    inputEl.value = "";
                                    showToast(
                                      "Ukuran foto ulasan maksimal 3 MB.",
                                      "error",
                                    );
                                    return;
                                  }
                                  setReviewPhotoName(file.name);
                                  const reader = new FileReader();
                                  reader.onload = () => {
                                    inputEl.value = "";
                                    if (
                                      typeof reader.result === "string" &&
                                      reader.result.startsWith("data:image/")
                                    ) {
                                      setReviewPhotoPreview(reader.result);
                                      showToast(
                                        "Foto ulasan siap dilampirkan.",
                                      );
                                    } else {
                                      showToast(
                                        "Berkas gambar tidak valid.",
                                        "error",
                                      );
                                    }
                                  };
                                  reader.readAsDataURL(file);
                                }}
                              />
                            </label>
                          </div>
                        </div>
                      </div>

                      <Modal
                        open={reviewPhotoZoomOpen}
                        onClose={() => setReviewPhotoZoomOpen(false)}
                        title="Pratinjau Foto Paket Diterima"
                        maxWidth="max-w-lg"
                        footer={
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setReviewPhotoName("");
                                setReviewPhotoPreview("");
                                if (reviewPhotoInputRef.current)
                                  reviewPhotoInputRef.current.value = "";
                                setReviewPhotoZoomOpen(false);
                                showToast("Lampiran foto ulasan dibatalkan.");
                              }}
                              className="neo-btn px-4 py-2 bg-[#FECACA] text-xs"
                            >
                              Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setReviewPhotoZoomOpen(false)}
                              className="neo-btn px-4 py-2 bg-[#52C498] text-xs"
                            >
                              Tutup
                            </button>
                          </div>
                        }
                      >
                        {reviewPhotoPreview && (
                          <img
                            src={reviewPhotoPreview}
                            alt="Pratinjau penuh foto paket"
                            className="w-full max-h-[60dvh] object-contain rounded-xl border-2 border-[#111111] bg-[#F8FAFC]"
                          />
                        )}
                      </Modal>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        {reviewSubmitted && (
                          <p className="text-xs font-extrabold text-[#006c4d] text-justify">
                            Terima kasih! Ulasan &amp; rating Anda berhasil
                            dikirim.
                          </p>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setReviewSubmitted(true);
                            if (setProductReviews) {
                              const todayLabel = new Date().toLocaleDateString(
                                "id-ID",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                },
                              );
                              const newEntries = displayItems.map(
                                (it, idx) => ({
                                  id: `REV-${Date.now()}-${idx}`,
                                  medName: it.name,
                                  buyerName:
                                    userProfile.name || "Pasien Click.Obat",
                                  rating,
                                  tags: reviewTags,
                                  comment:
                                    reviewComment.trim() ||
                                    "Pengiriman cepat, obat terverifikasi resmi dan kemasan aman.",
                                  date: todayLabel,
                                  photo: reviewPhotoName ? "pixel-pkg-1" : "",
                                }),
                              );
                              setProductReviews((prev) => [
                                ...newEntries,
                                ...prev,
                              ]);
                            }
                            showToast(
                              `Terima kasih atas ulasan ${rating} bintang Anda!`,
                            );
                          }}
                          disabled={reviewSubmitted}
                          className={`sm:ml-auto neo-btn px-6 py-2.5 text-xs inline-flex items-center justify-center gap-2 whitespace-nowrap ${
                            reviewSubmitted
                              ? "bg-[#FFD166] cursor-not-allowed opacity-85"
                              : "bg-[#52C498]"
                          }`}
                        >
                          <Icon name="send" className="w-4 h-4" />
                          <span>
                            {reviewSubmitted
                              ? "Ulasan Terkirim ✓"
                              : "Kirim Ulasan & Rating"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Modal Simulasi Hubungi Kurir (Chat / Telepon) */}
              <Modal
                open={Boolean(courierModal)}
                onClose={() => setCourierModal(null)}
                title={
                  courierModal === "chat"
                    ? `Chat Kurir • ${courierName}`
                    : `Panggilan Kurir • ${courierName}`
                }
                maxWidth="max-w-lg"
                footer={
                  courierModal === "chat" ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!courierInput.trim()) return;
                        const now = new Date().toTimeString().slice(0, 5);
                        const userText = courierInput.trim();
                        setCourierMessages((prev) => [
                          ...prev,
                          { sender: "user", text: userText, time: now },
                        ]);
                        setCourierInput("");
                        setTimeout(() => {
                          setCourierMessages((prev) => [
                            ...prev,
                            {
                              sender: "kurir",
                              text: `Siap Kak! Paket obat akan segera saya antar sesuai titik GPS di ${userProfile.address || "lokasi Anda"}.`,
                              time: new Date().toTimeString().slice(0, 5),
                            },
                          ]);
                        }, 500);
                      }}
                      className="flex gap-2"
                    >
                      <input
                        type="text"
                        value={courierInput}
                        onChange={(e) => setCourierInput(e.target.value)}
                        placeholder="Tulis pesan ke kurir ..."
                        className="neo-input flex-1 px-3 py-1.5 text-xs"
                      />
                      <button
                        type="submit"
                        className="neo-btn px-3 py-1.5 bg-[#FFD166] text-xs"
                      >
                        Kirim
                      </button>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setCourierModal(null);
                        showToast("Panggilan dengan kurir diakhiri.");
                      }}
                      className="neo-btn w-full py-2.5 bg-[#EF4444] text-white text-xs"
                    >
                      Tutup Panggilan
                    </button>
                  )
                }
              >
                {courierModal === "chat" ? (
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-bold text-slate-500 text-justify">
                      Yamaha Aerox • S 0505 TA
                    </p>
                    {courierMessages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[82%] p-2.5 rounded-xl border-2 border-[#111111] text-xs ${
                            msg.sender === "user"
                              ? "bg-[#52C498]"
                              : "bg-[#F8FAFC]"
                          }`}
                        >
                          <p className="text-justify">{msg.text}</p>
                          <span className="block text-[10px] text-slate-500 mt-1 text-right">
                            {msg.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-4 text-center space-y-4">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-[#52C498] border-2 border-[#111111] flex items-center justify-center text-xl font-extrabold animate-pulse">
                      {courierName
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-extrabold text-base text-[#111111] text-center">
                        {courierName}
                      </p>
                      <p className="text-xs font-bold text-[#006c4d] mt-1 text-center">
                        Terhubung •{" "}
                        {String(Math.floor(callSeconds / 60)).padStart(2, "0")}:
                        {String(callSeconds % 60).padStart(2, "0")}
                      </p>
                      <p className="text-[11px] text-slate-600 mt-1 text-center">
                        +62 812-4821-0099 (Yamaha Aerox • S 0505 TA)
                      </p>
                    </div>
                  </div>
                )}
              </Modal>
            </div>
          );
        })()}

      {/* TAB 5: KONSULTASI 24 JAM (TAMPILAN CUSTOM NEOBRUTALISM + METODE @/chat) */}
      {activeTab === "consultation" &&
        (() => {
          const isApotekerActive =
            patientSession?.status === "Aktif" || Mode === "apoteker";
          return (
            <div className="w-full max-w-4xl mx-auto neo-card overflow-hidden flex flex-col flex-1 min-h-0 t-panel-reveal">
              <div className="p-3.5 sm:p-4 bg-[#9CD5E8] border-b-2 border-[#111111] flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div>
                  <div className="flex items-center gap-2.5">
                    <PixelArtArticleIllustration
                      articleId="chat-pixel"
                      className="w-14 h-8 shrink-0"
                    />
                    <h2 className="font-extrabold text-base sm:text-lg">
                      Ruang Konsultasi Telefarmasi 24 Jam
                    </h2>
                  </div>
                  <p className="text-xs font-semibold mt-1">
                    {isApotekerActive
                      ? "Konsultasi Langsung dengan Apoteker (apt. Ryu Hasan, S.Farm.) • Terverifikasi SIPA"
                      : "Asisten AI Click.Obat"}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMode("ai");
                      if (patientSession && patientSession.status === "Aktif") {
                        setConsultations((prev) =>
                          prev.map((c) =>
                            c.id === patientSession.id
                              ? { ...c, status: "Menunggu Takeover" }
                              : c,
                          ),
                        );
                      }
                    }}
                    className={`min-h-[2.75rem] px-3.5 py-1.5 rounded-xl text-xs font-extrabold border-2 border-[#111111] ${
                      !isApotekerActive ? "bg-[#52C498]" : "bg-white"
                    }`}
                  >
                    AI
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("apoteker");
                      if (patientSession && patientSession.status !== "Aktif") {
                        setConsultations((prev) =>
                          prev.map((c) =>
                            c.id === patientSession.id
                              ? { ...c, status: "Aktif" }
                              : c,
                          ),
                        );
                      }
                    }}
                    className={`min-h-[2.75rem] px-3.5 py-1.5 rounded-xl text-xs font-extrabold border-2 border-[#111111] ${
                      isApotekerActive ? "bg-[#FFD166]" : "bg-white"
                    }`}
                  >
                    Alihkan ke Apoteker
                  </button>
                </div>
              </div>

              <div
                ref={userChatScrollRef}
                className="internal-scroll flex-1 min-h-0 p-3.5 sm:p-4 space-y-2.5 overflow-y-auto bg-[#F8FAFC]"
              >
                {(patientSession?.messages || []).map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.sender === "patient" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-md px-4 py-2.5 rounded-2xl border-2 border-[#111111] text-xs sm:text-sm ${
                        msg.sender === "patient"
                          ? "bg-[#52C498] font-semibold"
                          : msg.sender === "ai"
                            ? "bg-[#FFD166]"
                            : "bg-white"
                      }`}
                    >
                      <p className="text-[10px] font-extrabold uppercase opacity-70 mb-0.5">
                        {msg.sender === "patient"
                          ? userProfile.name
                          : msg.sender === "ai"
                            ? "AI"
                            : "apt. Ryu Hasan, S.Farm."}{" "}
                        {msg.time ? `• ${msg.time}` : ""}
                      </p>
                      {msg.type === "voice" ? (
                        <PixelArtVoiceBubble
                          durationSec={msg.durationSec}
                          audioUrl={msg.audioUrl}
                          isMine={msg.sender === "patient"}
                        />
                      ) : msg.type === "image" &&
                        (msg.imageUrl || msg.simPhotoKey) ? (
                        <PixelArtChatPhoto
                          imageUrl={msg.imageUrl}
                          simPhotoKey={msg.simPhotoKey}
                          fileName={msg.fileName}
                          onZoom={setChatPhotoZoom}
                        />
                      ) : (
                        msg.text
                      )}
                    </div>
                  </div>
                ))}
                {aiTyping && (
                  <div className="flex justify-start">
                    <div
                      className={`px-3.5 py-2 rounded-2xl border-2 border-[#111111] text-xs font-bold animate-pulse ${
                        isApotekerActive ? "bg-white" : "bg-[#FFD166]/70"
                      }`}
                    >
                      {isApotekerActive
                        ? "Apoteker (apt. Ryu Hasan, S.Farm.) sedang mengetik ..."
                        : "AI sedang mengetik..."}
                    </div>
                  </div>
                )}
              </div>

              {userVoiceRecording ? (
                <div className="p-3 sm:p-4 bg-[#FFD166] border-t-2 border-[#111111] flex flex-wrap items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2 text-xs font-extrabold">
                    <span className="w-3 h-3 rounded-sm bg-[#EF4444] border border-[#111111] animate-pulse" />
                    <span>
                      Merekam Pesan Suara...{" "}
                      {String(Math.floor(userVoiceSeconds / 60)).padStart(
                        2,
                        "0",
                      )}
                      :{String(userVoiceSeconds % 60).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stopAndSendUserVoice(false)}
                      className="neo-btn px-3 py-1.5 bg-white text-xs"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={() => stopAndSendUserVoice(true)}
                      className="neo-btn px-3.5 py-1.5 bg-[#52C498] text-xs"
                    >
                      Kirim Suara →
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleUserSend}
                  className="p-2.5 sm:p-4 bg-white border-t-2 border-[#111111] flex flex-nowrap items-center gap-1.5 sm:gap-2 shrink-0"
                >
                  <button
                    type="button"
                    onClick={handleUserSendSimPhoto}
                    aria-label="Simulasi Foto"
                    title="Simulasi Kirim Foto Pixel Art"
                    className="neo-btn px-2.5 sm:px-3 py-2 bg-[#9CD5E8] text-xs inline-flex items-center justify-center gap-1.5 shrink-0"
                  >
                    <Icon name="camera" className="w-4 h-4 shrink-0" />
                    <span className="hidden sm:inline">Simulasi Foto</span>
                  </button>
                  <button
                    type="button"
                    onClick={startUserVoiceRecord}
                    aria-label="Pesan Suara"
                    title="Kirim Pesan Suara"
                    className="neo-btn px-2.5 sm:px-3 py-2 bg-[#FFD166] text-xs inline-flex items-center justify-center gap-1.5 shrink-0"
                  >
                    <Icon name="mic" className="w-4 h-4 shrink-0" />
                    <span className="hidden sm:inline">Pesan Suara</span>
                  </button>
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={
                      isApotekerActive
                        ? "Tulis pertanyaan kesehatan/obat untuk Apoteker ..."
                        : "Tulis pertanyaan kesehatan atau pertanyaan umum untuk AI ..."
                    }
                    className="flex-1 min-w-0 px-3 sm:px-3.5 py-2 text-xs sm:text-sm neo-input"
                  />
                  <button
                    type="submit"
                    className="neo-btn px-4 sm:px-5 py-2 bg-[#52C498] text-xs sm:text-sm shrink-0"
                  >
                    Kirim
                  </button>
                </form>
              )}
              <Modal
                open={!!chatPhotoZoom}
                onClose={() => setChatPhotoZoom(null)}
                title={chatPhotoZoom?.fileName || "Pratinjau Foto Chat"}
                maxWidth="max-w-lg"
              >
                {chatPhotoZoom?.simPhotoKey ? (
                  <PixelArtChatSimSvg
                    simKey={chatPhotoZoom.simPhotoKey}
                    className="w-full h-64 rounded-xl border-2 border-[#111111]"
                  />
                ) : chatPhotoZoom?.imageUrl ? (
                  <img
                    src={chatPhotoZoom.imageUrl}
                    alt={chatPhotoZoom.fileName}
                    className="w-full max-h-[65dvh] object-contain rounded-xl border-2 border-[#111111] bg-[#F8FAFC]"
                  />
                ) : null}
              </Modal>
            </div>
          );
        })()}

      {/* TAB 6: EDUKASI KESEHATAN */}
      {activeTab === "education" && (
        <div className="space-y-5 t-panel-reveal">
          {selectedArticle ? (
            <div className="neo-card p-6 md:p-8 space-y-4">
              <button
                onClick={() => setSelectedArticle(null)}
                className="neo-btn px-3.5 py-1.5 bg-white text-xs"
              >
                Kembali
              </button>
              <span className="inline-block ml-3 px-3 py-1 rounded-full bg-[#9CD5E8] border-2 border-[#111111] text-xs font-extrabold">
                {selectedArticle.topic}
              </span>
              <PixelArtArticleIllustration
                articleId={selectedArticle.id}
                className="w-full max-w-xl h-44 sm:h-52"
              />
              <h2 className="text-2xl font-extrabold">
                {selectedArticle.title}
              </h2>
              <p className="text-xs font-bold text-slate-500">
                Ditinjau oleh {selectedArticle.author} •{" "}
                {selectedArticle.readTime}
              </p>
              <div className="article-body space-y-3.5 text-sm leading-relaxed pt-2">
                {selectedArticle.body.map((p, i) => (
                  <p key={i} className="text-justify">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          ) : (
            (() => {
              const articlesPerPage = 3;
              const totalEduPages = Math.max(
                1,
                Math.ceil(EDUCATION_ARTICLES.length / articlesPerPage),
              );
              const currentEduPage = Math.min(eduPage, totalEduPages);
              const paginatedEdu = EDUCATION_ARTICLES.slice(
                (currentEduPage - 1) * articlesPerPage,
                currentEduPage * articlesPerPage,
              );
              return (
                <div className="space-y-5">
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-5 t-stagger">
                    {paginatedEdu.map((art) => (
                      <div
                        key={art.id}
                        className="neo-card neo-card-hover p-5 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2.5">
                          <PixelArtArticleIllustration
                            articleId={art.id}
                            className="w-full h-32"
                          />
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFD166] border-2 border-[#111111] text-[11px] font-extrabold">
                            {art.topic}
                          </span>
                          <h3 className="font-extrabold text-base">
                            {art.title}
                          </h3>
                          <p className="text-xs text-slate-600 text-justify">
                            {art.summary}
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedArticle(art)}
                          className="neo-btn py-2 bg-[#52C498] text-xs"
                        >
                          Baca Artikel Lengkap
                        </button>
                      </div>
                    ))}
                  </div>
                  {EDUCATION_ARTICLES.length > articlesPerPage && (
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      <button
                        type="button"
                        disabled={currentEduPage <= 1}
                        onClick={() =>
                          setEduPage(Math.max(1, currentEduPage - 1))
                        }
                        className={`neo-btn px-3.5 py-2 text-xs ${
                          currentEduPage <= 1
                            ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                            : "bg-white"
                        }`}
                      >
                        ← Sebelumnya
                      </button>
                      {Array.from(
                        { length: totalEduPages },
                        (_, idx) => idx + 1,
                      ).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setEduPage(p)}
                          className={`neo-btn min-w-[2.5rem] px-3 py-2 text-xs ${
                            currentEduPage === p ? "bg-[#FFD166]" : "bg-white"
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                      <button
                        type="button"
                        disabled={currentEduPage >= totalEduPages}
                        onClick={() =>
                          setEduPage(
                            Math.min(totalEduPages, currentEduPage + 1),
                          )
                        }
                        className={`neo-btn px-3.5 py-2 text-xs ${
                          currentEduPage >= totalEduPages
                            ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                            : "bg-[#52C498]"
                        }`}
                      >
                        Berikutnya →
                      </button>
                    </div>
                  )}
                </div>
              );
            })()
          )}
        </div>
      )}

      {/* TAB 7: PROFIL, DATA DIRI, UMUR ADAPTIF & RIWAYAT PESANAN */}
      {activeTab === "profile" && (
        <div className="space-y-6 t-panel-reveal">
          <div className="grid md:grid-cols-12 gap-6">
            <div className="md:col-span-7 neo-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <PixelArtArticleIllustration
                  articleId="profile-pixel"
                  className="w-20 h-12 shrink-0"
                />
                <h2 className="text-xl font-extrabold">
                  Data Diri & Alamat Pasien
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="text-xs font-extrabold block mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    value={userProfile.name}
                    onChange={(e) =>
                      setUserProfile({ ...userProfile, name: e.target.value })
                    }
                    className="w-full px-3 py-2 neo-input"
                  />
                </div>
                <div>
                  <label className="text-xs font-extrabold block mb-1">
                    Email
                  </label>
                  <input
                    value={userProfile.email}
                    onChange={(e) =>
                      setUserProfile({ ...userProfile, email: e.target.value })
                    }
                    className="w-full px-3 py-2 neo-input"
                  />
                </div>
                <div>
                  <label className="text-xs font-extrabold block mb-1">
                    Nomor WhatsApp/Telepon
                  </label>
                  <input
                    value={userProfile.phone}
                    onChange={(e) =>
                      setUserProfile({ ...userProfile, phone: e.target.value })
                    }
                    className="w-full px-3 py-2 neo-input"
                  />
                </div>
                <div>
                  <label className="text-xs font-extrabold block mb-1">
                    Usia (Tahun){" "}
                    <span className="text-[11px] font-bold text-[#006c4d] mt-1">
                      Kategori:{" "}
                      {adaptiveAgeCategory === "Semua"
                        ? "Semua Usia"
                        : adaptiveAgeCategory === "Remaja"
                          ? "Remaja (10–19 thn)"
                          : adaptiveAgeCategory === "Dewasa"
                            ? "Dewasa (19–59 thn)"
                            : "Lansia (60+ thn)"}
                    </span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={userProfile.age}
                    onChange={(e) =>
                      setUserProfile({ ...userProfile, age: e.target.value })
                    }
                    placeholder="Kosongkan untuk semua obat"
                    className="w-full px-3 py-2 neo-input"
                  />
                </div>
                <div>
                  <label className="text-xs font-extrabold block mb-1">
                    Golongan Darah
                  </label>
                  <input
                    value={userProfile.bloodType}
                    onChange={(e) =>
                      setUserProfile({
                        ...userProfile,
                        bloodType: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 neo-input"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-extrabold block mb-1">
                    Riwayat Alergi Obat
                  </label>
                  <textarea
                    rows={2}
                    value={userProfile.allergy}
                    onChange={(e) =>
                      setUserProfile({
                        ...userProfile,
                        allergy: e.target.value,
                      })
                    }
                    placeholder="Contoh: Alergi penisilin, sulfa, atau kosongkan jika tidak ada ..."
                    className="w-full px-3 py-2 neo-input resize-y"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-extrabold block mb-1">
                    Alamat Pengiriman Lengkap
                  </label>
                  <textarea
                    rows={3}
                    value={userProfile.address}
                    onChange={(e) =>
                      setUserProfile({
                        ...userProfile,
                        address: e.target.value,
                      })
                    }
                    placeholder="Jalan, RT/RW, Desa/Kelurahan, Kecamatan, Kabupaten/Kota ..."
                    className="w-full px-3 py-2 neo-input resize-y"
                  />
                  <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
                    Wajib diisi lengkap sebelum checkout &amp; pelacakan GPS
                    kurir.
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  if (
                    !userProfile.name?.trim() ||
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                      (userProfile.email || "").trim(),
                    ) ||
                    !userProfile.phone?.trim()
                  ) {
                    showToast(
                      "Nama lengkap, format email valid, dan nomor WhatsApp wajib diisi.",
                      "error",
                    );
                    return;
                  }
                  showToast("Data diri & usia adaptif berhasil disimpan!");
                }}
                className="neo-btn px-5 py-2.5 bg-[#52C498] text-xs"
              >
                Simpan Perubahan
              </button>
            </div>

            <div className="md:col-span-5 space-y-5">
              <div className="neo-card p-6 bg-[#FEF2F2] space-y-4">
                <h3 className="text-lg font-extrabold text-[#EF4444]">
                  Zona Keamanan & Hapus Akun
                </h3>
                <p className="text-xs text-slate-700">
                  Menghapus akun atau keluar akan membersihkan data perubahan
                  lokal pada perangkat ini.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setDeleteAccountStep(1)}
                    className="neo-btn px-4 py-2 bg-[#EF4444] text-white text-xs"
                  >
                    Hapus Akun
                  </button>
                  <button
                    onClick={onLogout}
                    className="neo-btn px-4 py-2 bg-white text-xs"
                  >
                    Keluar
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Riwayat Pesanan Obat */}
          <div className="neo-card p-6 space-y-4">
            <h2 className="text-xl font-extrabold">
              Riwayat Pesanan Obat ({orders.length})
            </h2>
            <div className="space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-4 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm">{ord.id}</span>
                      <span className="text-slate-500">• {ord.date}</span>
                    </div>
                    <p className="font-semibold">
                      {ord.items.map((i) => `${i.name} (${i.qty}x)`).join(", ")}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-extrabold text-sm text-[#006c4d]">
                      {formatRupiah(ord.total)}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full border-2 border-[#111111] font-extrabold ${
                        ord.status === "Selesai"
                          ? "bg-[#10B981]"
                          : ord.status === "Dibatalkan"
                            ? "bg-[#EF4444] text-white"
                            : ord.status === "Sedang Dikemas"
                              ? "bg-[#9CD5E8]"
                              : "bg-[#FFD166]"
                      }`}
                    >
                      {ord.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDetailOrderTarget(ord)}
                      className="neo-btn px-3 py-1 bg-[#9CD5E8] text-[#111111] text-[11px]"
                    >
                      Lihat Detail
                    </button>
                    {ord.status !== "Selesai" &&
                      ord.status !== "Dibatalkan" && (
                        <button
                          type="button"
                          onClick={() => setCancelOrderTarget(ord)}
                          className="neo-btn px-3 py-1 bg-[#FECACA] text-[#111111] text-[11px]"
                        >
                          Batalkan
                        </button>
                      )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Modal
            open={deleteAccountStep === 1}
            onClose={() => setDeleteAccountStep(0)}
            title="Konfirmasi Hapus Akun"
            maxWidth="max-w-md"
          >
            <div className="space-y-4 text-sm">
              <p>
                Apakah Anda yakin ingin menghapus akun{" "}
                <strong>{userProfile.email}</strong>?
              </p>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setDeleteAccountStep(0)}
                  className="neo-btn px-4 py-2 bg-white text-xs"
                >
                  Batal
                </button>
                <button
                  onClick={() => setDeleteAccountStep(2)}
                  className="neo-btn px-4 py-2 bg-[#EF4444] text-white text-xs"
                >
                  Ya, Hapus Akun
                </button>
              </div>
            </div>
          </Modal>

          <Modal
            open={deleteAccountStep === 2}
            onClose={() => {
              setDeleteAccountStep(0);
              onDeleteAccount();
            }}
            title="Akun Berhasil Dihapus"
            maxWidth="max-w-md"
          >
            <div className="text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#10B981] border-2 border-[#111111] flex items-center justify-center t-success-check">
                <Icon name="check" className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold">
                Akun Anda telah berhasil dihapus.
              </p>
              <button
                onClick={() => {
                  setDeleteAccountStep(0);
                  onDeleteAccount();
                }}
                className="neo-btn px-5 py-2.5 bg-[#52C498] text-xs"
              >
                Kembali ke Beranda
              </button>
            </div>
          </Modal>
        </div>
      )}
      <Modal
        open={Boolean(detailOrderTarget)}
        onClose={() => setDetailOrderTarget(null)}
        title={`Detail Alur Transaksi • ${detailOrderTarget?.id || ""}`}
        maxWidth="max-w-lg"
        footer={
          detailOrderTarget && (
            <div className="flex flex-wrap justify-end gap-2">
              {detailOrderTarget.status !== "Dibatalkan" && (
                <button
                  type="button"
                  onClick={() => {
                    setTrackedOrderId(detailOrderTarget.id);
                    setTxStepPassed({
                      cartPassed: true,
                      rxPassed: true,
                      trackingPassed: true,
                    });
                    setDetailOrderTarget(null);
                    setActiveTab("tracking");
                  }}
                  className="neo-btn px-4 py-2 bg-[#FFD166] text-xs"
                >
                  Detail Pesanan
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const matched = (detailOrderTarget.items || [])
                    .map((it) => {
                      const found = medicines.find((m) =>
                        m.name
                          .toLowerCase()
                          .includes(it.name.toLowerCase().split(" ")[0]),
                      );
                      return found
                        ? { id: found.id, qty: it.qty || 1, selected: true }
                        : null;
                    })
                    .filter(Boolean);
                  if (matched.length > 0) {
                    setCart((prev) => {
                      const next = [...prev];
                      matched.forEach((mItem) => {
                        const medObj = medicines.find((m) => m.id === mItem.id);
                        const maxSt = Math.max(1, medObj?.stock || 99);
                        const idx = next.findIndex((x) => x.id === mItem.id);
                        if (idx >= 0) {
                          next[idx] = {
                            ...next[idx],
                            qty: Math.min(maxSt, next[idx].qty + mItem.qty),
                            selected: true,
                          };
                        } else {
                          next.push({
                            ...mItem,
                            qty: Math.min(maxSt, mItem.qty),
                          });
                        }
                      });
                      return next;
                    });
                  }
                  setDetailOrderTarget(null);
                  setActiveTab("cart");
                  showToast("Item pesanan ditambahkan kembali ke Keranjang.");
                }}
                className="neo-btn px-4 py-2 bg-[#52C498] text-xs"
              >
                Pesan Lagi
              </button>
              <button
                type="button"
                onClick={() => setDetailOrderTarget(null)}
                className="neo-btn px-4 py-2 bg-white text-xs"
              >
                Tutup
              </button>
            </div>
          )
        }
      >
        {detailOrderTarget &&
          (() => {
            const isCancelled = detailOrderTarget.status === "Dibatalkan";
            const isDone = detailOrderTarget.status === "Selesai";
            const isPacked = detailOrderTarget.status === "Sedang Dikemas";
            const hasRx = Boolean(
              detailOrderTarget.rxFile && detailOrderTarget.rxFile !== "-",
            );
            return (
              <div className="space-y-4 text-xs">
                {/* Ringkasan Status */}
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-extrabold text-sm text-[#111111] text-justify">
                      {detailOrderTarget.id}
                    </p>
                    <p className="text-[11px] text-slate-500 text-justify">
                      Tanggal Transaksi: {detailOrderTarget.date}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full border-2 border-[#111111] font-extrabold ${
                      isDone
                        ? "bg-[#10B981]"
                        : isCancelled
                          ? "bg-[#EF4444] text-white"
                          : isPacked
                            ? "bg-[#9CD5E8]"
                            : "bg-[#FFD166]"
                    }`}
                  >
                    {detailOrderTarget.status}
                  </span>
                </div>

                {isCancelled && detailOrderTarget.cancelReason && (
                  <div className="p-3 rounded-xl bg-[#FEF2F2] border-2 border-[#EF4444] text-[#111111]">
                    <p className="font-extrabold text-justify">
                      Alasan Pembatalan:
                    </p>
                    <p className="text-justify mt-0.5">
                      {detailOrderTarget.cancelReason}
                    </p>
                  </div>
                )}

                {/* Status Pengiriman Kurir (Sinkron dengan Pelacakan GPS) */}
                {!isCancelled && (
                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] space-y-2.5">
                    <p className="font-extrabold text-xs text-[#111111] text-justify">
                      Status Pengiriman GPS
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                      <div
                        className={`p-2 rounded-xl border-2 border-[#111111] ${isPacked ? "bg-[#FFD166]" : "bg-[#D1FAE5]"}`}
                      >
                        <p className="font-extrabold text-justify">
                          1. Dikemas
                        </p>
                        <p className="text-[10px] text-slate-700 text-justify">
                          {isPacked ? "Aktif" : "Selesai"}
                        </p>
                      </div>
                      <div
                        className={`p-2 rounded-xl border-2 border-[#111111] ${!isPacked && !isDone ? "bg-[#9CD5E8]" : isDone ? "bg-[#D1FAE5]" : "bg-white opacity-60"}`}
                      >
                        <p className="font-extrabold text-justify">
                          2. Di Jalan
                        </p>
                        <p className="text-[10px] text-slate-700 text-justify">
                          {isDone ? "Selesai" : isPacked ? "Menunggu" : "Aktif"}
                        </p>
                      </div>
                      <div
                        className={`p-2 rounded-xl border-2 border-[#111111] ${isDone ? "bg-[#52C498]" : "bg-white opacity-60"}`}
                      >
                        <p className="font-extrabold text-justify">3. Tiba</p>
                        <p className="text-[10px] text-slate-700 text-justify">
                          {isDone ? "Diterima ✓" : "Menunggu"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Timeline Alur Transaksi */}
                <div className="space-y-2.5">
                  <h4 className="font-extrabold text-xs text-[#111111]">
                    Tahapan Alur Transaksi
                  </h4>
                  {(() => {
                    const orderNeedsRx =
                      hasRx ||
                      (detailOrderTarget.items || []).some((it) => {
                        const found = medicines.find((m) => m.name === it.name);
                        return Boolean(it.requiresRx || found?.requiresRx);
                      });
                    return [
                      {
                        step: "1. Keranjang & Pemesanan",
                        desc: `${detailOrderTarget.items?.length || 1} jenis obat dipilih dan pesanan dibuat.`,
                        badge: "Selesai ✓",
                        bg: "bg-[#D1FAE5]",
                      },
                      {
                        step: orderNeedsRx
                          ? "2. Unggah Resep & Verifikasi"
                          : "2. Verifikasi Pesanan (Tanpa Resep)",
                        desc: orderNeedsRx
                          ? hasRx
                            ? `Resep terverifikasi apoteker (${detailOrderTarget.rxFile}).`
                            : "Menunggu unggah resep dokter."
                          : "Tidak ada obat keras — langkah unggah resep dilewati.",
                        badge:
                          orderNeedsRx && !hasRx ? "🔒 Terkunci" : "Selesai ✓",
                        bg:
                          orderNeedsRx && !hasRx
                            ? "bg-slate-200"
                            : "bg-[#D1FAE5]",
                      },
                      {
                        step: "3. Pembayaran",
                        desc: `${detailOrderTarget.paymentLabel || "QRIS/Non-Tunai"} • Total ${formatRupiah(detailOrderTarget.total)}`,
                        badge: isCancelled
                          ? "Dibatalkan"
                          : orderNeedsRx && !hasRx
                            ? "🔒 Terkunci"
                            : "Lunas ✓",
                        bg: isCancelled
                          ? "bg-[#FECACA]"
                          : orderNeedsRx && !hasRx
                            ? "bg-slate-200"
                            : "bg-[#D1FAE5]",
                      },
                      {
                        step: "4. Pelacakan GPS & Kurir",
                        desc: isCancelled
                          ? "Pengiriman terkunci & dibatalkan; stok obat dikembalikan."
                          : orderNeedsRx && !hasRx
                            ? "Terkunci hingga resep & pembayaran selesai."
                            : isPacked
                              ? `Paket sedang dikemas oleh apoteker sebelum diserahkan ke ${detailOrderTarget.courier || "Yusuf Surya"}.`
                              : `Kurir ${detailOrderTarget.courier || "Yusuf Surya"} (${detailOrderTarget.eta || "18 Menit"}) → ${detailOrderTarget.address || userProfile.address || "Alamat Profil"}`,
                        badge: isDone
                          ? "Tiba ✓"
                          : isCancelled || (orderNeedsRx && !hasRx)
                            ? "🔒 Terkunci"
                            : isPacked
                              ? "Dikemas"
                              : "Di Jalan",
                        bg: isDone
                          ? "bg-[#52C498]"
                          : isCancelled || (orderNeedsRx && !hasRx)
                            ? "bg-[#FECACA]"
                            : isPacked
                              ? "bg-[#9CD5E8]"
                              : "bg-[#FFD166]",
                      },
                    ];
                  })().map((st) => (
                    <div
                      key={st.step}
                      className="p-3 rounded-xl bg-white border-2 border-[#111111] flex items-start justify-between gap-3"
                    >
                      <div>
                        <p className="font-extrabold text-[#111111] text-justify">
                          {st.step}
                        </p>
                        <p className="text-[11px] text-slate-600 text-justify mt-0.5">
                          {st.desc}
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full border border-[#111111] text-[10px] font-extrabold shrink-0 ${st.bg}`}
                      >
                        {st.badge}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Rincian Item Obat */}
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] space-y-2">
                  <h4 className="font-extrabold text-xs text-[#111111]">
                    Rincian Item Obat
                  </h4>
                  <div className="divide-y divide-slate-200">
                    {(detailOrderTarget.items || []).map((it, idx) => (
                      <div
                        key={idx}
                        className="py-1.5 flex justify-between gap-2"
                      >
                        <span className="font-semibold text-slate-700">
                          {it.name} × {it.qty}
                        </span>
                        <span className="font-extrabold text-[#111111]">
                          {formatRupiah((it.price || 0) * (it.qty || 1))}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 border-t-2 border-[#111111] flex justify-between font-extrabold text-sm">
                    <span>Total Pembayaran</span>
                    <span className="text-[#006c4d]">
                      {formatRupiah(detailOrderTarget.total)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })()}
      </Modal>

      <Modal
        open={Boolean(cancelOrderTarget)}
        onClose={() => setCancelOrderTarget(null)}
        title="Konfirmasi Batalkan Pesanan"
        maxWidth="max-w-lg"
        footer={
          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setCancelOrderTarget(null)}
              className="neo-btn px-4 py-2 bg-white text-xs"
            >
              Kembali
            </button>
            <button
              type="button"
              onClick={handleConfirmCancelOrder}
              className="neo-btn px-4 py-2 bg-[#EF4444] text-white text-xs"
            >
              Ya, Batalkan Pesanan
            </button>
          </div>
        }
      >
        {cancelOrderTarget && (
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-[#FEF2F2] border-2 border-[#111111] space-y-1">
              <p className="font-extrabold text-sm text-[#111111] text-justify">
                Pesanan {cancelOrderTarget.id}
              </p>
              <p className="text-slate-600 text-justify">
                {cancelOrderTarget.items
                  .map((i) => `${i.name} (${i.qty}x)`)
                  .join(", ")}
              </p>
              <p className="font-extrabold text-[#006c4d] text-justify">
                Total: {formatRupiah(cancelOrderTarget.total)}
              </p>
            </div>
            <div className="space-y-1.5">
              <label className="block font-extrabold text-[#111111]">
                Alasan Pembatalan
              </label>
              <select
                value={cancelOrderReason}
                onChange={(e) => setCancelOrderReason(e.target.value)}
                className="neo-input w-full px-3 py-2 text-xs font-bold"
              >
                <option value="Ingin mengubah alamat/item obat">
                  Ingin mengubah alamat/item obat
                </option>
                <option value="Salah pilih dosis atau jumlah">
                  Salah pilih dosis atau jumlah
                </option>
                <option value="Kurir/pengiriman terlalu lama">
                  Kurir/pengiriman terlalu lama
                </option>
                <option value="Alasan lainnya">Alasan lainnya</option>
              </select>
            </div>
            <p className="text-[11px] text-slate-600 text-justify">
              Setelah dibatalkan, status pesanan berubah menjadi{" "}
              <strong>Dibatalkan</strong> dan stok obat otomatis dikembalikan ke
              katalog.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}

// ============================================================================
// 10. PANEL APOTEKER (ROOM CHAT PASIEN RESPONSIF + FULL CRUD LOCALSTORAGE)
// ============================================================================
function ApotekerPortal({
  activeMenu,
  setActiveMenu,
  rxQueue,
  setRxQueue,
  consultations,
  setConsultations,
  clinicalHistory,
  setClinicalHistory,
  medicines = [],
  setMedicines,
  settings,
  setSettings,
  showToast,
  onLogout,
}) {
  const [medSearch, setMedSearch] = useState("");
  const [medCatFilter, setMedCatFilter] = useState("Semua");
  const [medTablePage, setMedTablePage] = useState(1);
  const [medModalOpen, setMedModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState(null);
  const [medForm, setMedForm] = useState({
    sku: "",
    name: "",
    pack: "Strip 10 Tablet",
    category: "Obat Bebas",
    bpom: "DBL2601010110A1",
    price: 15000,
    stock: 30,
    pharmacyLocation: "Apotek Click.Obat Pusat",
    requiresRx: false,
    locked: false,
    ageGroup: "Dewasa",
    shortDesc: "",
    indication: "",
    dosage: "",
    warning: "",
  });
  const [rxSearch, setRxSearch] = useState("");
  const [rxStatusFilter, setRxStatusFilter] = useState("Semua");
  const [rxModalOpen, setRxModalOpen] = useState(false);
  const [editingRx, setEditingRx] = useState(null);
  const [rxForm, setRxForm] = useState({
    patientName: "",
    age: 30,
    doctor: "",
    urgency: "Sedang",
    status: "Menunggu",
    allergy: "Tidak Ada Alergi",
    items: "",
    interactionNote: "",
  });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [apoFormError, setApoFormError] = useState("");

  // Room Chat Pasien & Takeover AI
  const [consSearch, setConsSearch] = useState("");
  const [replyText, setReplyText] = useState("");
  const pharmChatScrollRef = useRef(null);
  const [patientAiTyping, setPatientAiTyping] = useState(false);
  const [aiSuggestLoading, setAiSuggestLoading] = useState(false);
  const [pharmVoiceRecording, setPharmVoiceRecording] = useState(false);
  const [pharmVoiceSeconds, setPharmVoiceSeconds] = useState(0);
  const [pharmPhotoZoom, setPharmPhotoZoom] = useState(null);
  const pharmMediaRecorderRef = useRef(null);
  const pharmVoiceChunksRef = useRef([]);
  const pharmVoiceTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (pharmVoiceTimerRef.current) clearInterval(pharmVoiceTimerRef.current);
      if (pharmMediaRecorderRef.current?.stream) {
        pharmMediaRecorderRef.current.stream
          .getTracks()
          .forEach((t) => t.stop());
      }
    };
  }, []);
  const [consFilter, setConsFilter] = useState("Semua");
  const [activeConsId, setActiveConsId] = useState(
    consultations[0]?.id || null,
  );
  const [consModalOpen, setConsModalOpen] = useState(false);
  const [editingCons, setEditingCons] = useState(null);
  const [consForm, setConsForm] = useState({
    patientName: "",
    age: 30,
    topic: "",
    status: "Menunggu Takeover",
    aiSummary: "",
    soapNote: "",
    alarmSchedule: "07:00, 19:00 WIB",
  });

  // Riwayat Klinis CRUD
  const [clinSearch, setClinSearch] = useState("");
  const [clinTablePage, setClinTablePage] = useState(1);
  const [clinModalOpen, setClinModalOpen] = useState(false);
  const [editingClin, setEditingClin] = useState(null);
  const [clinForm, setClinForm] = useState({
    patientName: "",
    age: 35,
    bloodType: "O+",
    allergies: "",
    diagnosis: "",
    lastMed: "",
  });

  const filteredRx = rxQueue.filter((r) => {
    const q = rxSearch.toLowerCase();
    const matchText =
      r.patientName.toLowerCase().includes(q) ||
      r.id.toLowerCase().includes(q) ||
      r.items.toLowerCase().includes(q);
    const matchStatus =
      rxStatusFilter === "Semua" || r.status === rxStatusFilter;
    return matchText && matchStatus;
  });

  const filteredCons = consultations.filter((c) => {
    const q = consSearch.toLowerCase();
    const matchText =
      c.patientName.toLowerCase().includes(q) ||
      c.topic.toLowerCase().includes(q);
    const matchStatus = consFilter === "Semua" || c.status === consFilter;
    return matchText && matchStatus;
  });

  const selectedCons =
    consultations.find((c) => c.id === activeConsId) || filteredCons[0] || null;

  useEffect(() => {
    if (activeMenu === "takeover" && pharmChatScrollRef.current) {
      requestAnimationFrame(() => {
        if (pharmChatScrollRef.current) {
          pharmChatScrollRef.current.scrollTop =
            pharmChatScrollRef.current.scrollHeight;
        }
      });
    }
  }, [
    activeMenu,
    selectedCons?.id,
    selectedCons?.messages?.length,
    patientAiTyping,
  ]);

  const filteredClin = clinicalHistory.filter((c) => {
    const q = clinSearch.toLowerCase();
    return (
      c.patientName.toLowerCase().includes(q) ||
      c.diagnosis.toLowerCase().includes(q) ||
      c.allergies.toLowerCase().includes(q)
    );
  });

  const saveRx = (e) => {
    e.preventDefault();
    if (!rxForm.patientName.trim() || !rxForm.items.trim()) {
      setApoFormError(
        "Nama Pasien dan Daftar Obat pada Resep wajib diisi sebelum menyimpan.",
      );
      return;
    }
    setApoFormError("");
    if (editingRx) {
      setRxQueue((prev) =>
        prev.map((r) => (r.id === editingRx.id ? { ...r, ...rxForm } : r)),
      );
      showToast(`Resep ${editingRx.id} berhasil diperbarui!`);
    } else {
      const newRx = {
        ...rxForm,
        id: `RX-2025-${Math.floor(1000 + Math.random() * 9000)}`,
        timeAgo: "Baru saja",
      };
      setRxQueue((prev) => [newRx, ...prev]);
      showToast(`Resep baru ${newRx.id} ditambahkan ke antrean!`);
    }
    setRxModalOpen(false);
  };

  const handleSendPharmacistReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedCons) return;
    const msgOut = replyText.trim();
    const targetId = selectedCons.id;
    const nowTime = new Date().toTimeString().slice(0, 5);

    setConsultations((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              status: c.status === "Menunggu Takeover" ? "Aktif" : c.status,
              messages: [
                ...(c.messages || []),
                { sender: "apoteker", text: msgOut, time: nowTime },
              ],
            }
          : c,
      ),
    );
    setReplyText("");
    setPatientAiTyping(true);

    const res = await sendChatMessage({
      chatInput: msgOut,
      chatHistory: selectedCons.messages || [],
      metadata: {
        portal: "apoteker",
        patientName: selectedCons.patientName,
        topic: selectedCons.topic,
      },
    });

    const pTime = new Date().toTimeString().slice(0, 5);
    setConsultations((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              messages: [
                ...(c.messages || []),
                { sender: "patient", text: res.text, time: pTime },
              ],
            }
          : c,
      ),
    );
    setPatientAiTyping(false);
  };

  const triggerPharmMediaPatientReply = async (msgType) => {
    if (!selectedCons) return;
    const targetId = selectedCons.id;
    setPatientAiTyping(true);
    const res = await sendChatMessage({
      chatInput: msgType,
      chatHistory: selectedCons.messages || [],
      metadata: {
        portal: "apoteker",
        msgType,
        patientName: selectedCons.patientName,
        topic: selectedCons.topic,
      },
    });
    const pTime = new Date().toTimeString().slice(0, 5);
    setConsultations((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              messages: [
                ...(c.messages || []),
                { sender: "patient", text: res.text, time: pTime },
              ],
            }
          : c,
      ),
    );
    setPatientAiTyping(false);
  };

  const startPharmVoiceRecord = async () => {
    if (pharmVoiceRecording) return;
    setPharmVoiceRecording(true);
    setPharmVoiceSeconds(1);
    pharmVoiceChunksRef.current = [];
    pharmVoiceTimerRef.current = setInterval(() => {
      setPharmVoiceSeconds((s) => s + 1);
    }, 1000);
    try {
      if (
        navigator.mediaDevices?.getUserMedia &&
        typeof MediaRecorder !== "undefined"
      ) {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        const rec = new MediaRecorder(stream);
        pharmMediaRecorderRef.current = { rec, stream };
        rec.ondataavailable = (ev) => {
          if (ev.data?.size > 0) pharmVoiceChunksRef.current.push(ev.data);
        };
        rec.start();
      }
    } catch {}
  };

  const stopAndSendPharmVoice = (sendIt = true) => {
    if (pharmVoiceTimerRef.current) clearInterval(pharmVoiceTimerRef.current);
    const dur = Math.max(1, pharmVoiceSeconds);
    setPharmVoiceRecording(false);
    setPharmVoiceSeconds(0);
    const recObj = pharmMediaRecorderRef.current;
    pharmMediaRecorderRef.current = null;

    const finalize = (audioUrl = null) => {
      if (!sendIt || !selectedCons) return;
      const nowTime = new Date().toTimeString().slice(0, 5);
      const targetId = selectedCons.id;
      setConsultations((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? {
                ...c,
                status: c.status === "Menunggu Takeover" ? "Aktif" : c.status,
                messages: [
                  ...(c.messages || []),
                  {
                    sender: "apoteker",
                    type: "voice",
                    durationSec: dur,
                    audioUrl,
                    text: `Pesan Suara (${dur} dtk)`,
                    time: nowTime,
                  },
                ],
              }
            : c,
        ),
      );
      triggerPharmMediaPatientReply("voice");
    };

    if (recObj?.rec) {
      try {
        recObj.rec.onstop = () => {
          recObj.stream?.getTracks().forEach((t) => t.stop());
          const blob = new Blob(pharmVoiceChunksRef.current, {
            type: "audio/webm",
          });
          const url = blob.size > 0 ? URL.createObjectURL(blob) : null;
          finalize(url);
        };
        recObj.rec.stop();
        return;
      } catch {
        recObj.stream?.getTracks().forEach((t) => t.stop());
      }
    }
    finalize(null);
  };

  const handlePharmSendSimPhoto = () => {
    if (!selectedCons) return;
    const nowTime = new Date().toTimeString().slice(0, 5);
    const targetId = selectedCons.id;
    setConsultations((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              status: c.status === "Menunggu Takeover" ? "Aktif" : c.status,
              messages: [
                ...(c.messages || []),
                {
                  sender: "apoteker",
                  type: "image",
                  simPhotoKey: "sim-med-guide",
                  fileName: "keluhan-pasien.jpg",
                  text: "Mengirim simulasi foto panduan obat",
                  time: nowTime,
                },
              ],
            }
          : c,
      ),
    );
    triggerPharmMediaPatientReply("image");
  };

  const saveCons = (e) => {
    e.preventDefault();
    if (!consForm.patientName.trim() || !consForm.topic.trim()) {
      setApoFormError(
        "Nama Pasien dan Topik/Keluhan Utama wajib diisi sebelum menyimpan.",
      );
      return;
    }
    setApoFormError("");
    if (editingCons) {
      setConsultations((prev) =>
        prev.map((c) => (c.id === editingCons.id ? { ...c, ...consForm } : c)),
      );
      showToast(`Catatan konsultasi ${consForm.patientName} diperbarui!`);
    } else {
      const newCons = {
        ...consForm,
        id: `KONS-${Math.floor(10 + Math.random() * 90)}`,
        messages: [
          {
            sender: "patient",
            text: `Halo apoteker, saya ingin konsultasi tentang ${consForm.topic}.`,
            time: "Baru saja",
          },
        ],
      };
      setConsultations((prev) => [newCons, ...prev]);
      setActiveConsId(newCons.id);
      showToast(`Sesi konsultasi baru untuk ${newCons.patientName} dibuat!`);
    }
    setConsModalOpen(false);
  };

  const saveClin = (e) => {
    e.preventDefault();
    if (!clinForm.patientName.trim() || !clinForm.diagnosis.trim()) {
      setApoFormError(
        "Nama Pasien dan Diagnosis Klinis wajib diisi sebelum menyimpan.",
      );
      return;
    }
    setApoFormError("");
    const today = new Date().toISOString().slice(0, 10);
    if (editingClin) {
      setClinicalHistory((prev) =>
        prev.map((c) =>
          c.id === editingClin.id ? { ...c, ...clinForm, updatedAt: today } : c,
        ),
      );
      showToast(`Rekam klinis ${clinForm.patientName} diperbarui!`);
    } else {
      const newClin = {
        ...clinForm,
        id: `RM-${Math.floor(100 + Math.random() * 900)}`,
        updatedAt: today,
      };
      setClinicalHistory((prev) => [newClin, ...prev]);
      showToast(`Rekam klinis baru ${newClin.patientName} tersimpan!`);
    }
    setClinModalOpen(false);
  };

  const filteredMeds = medicines.filter((m) => {
    const q = medSearch.toLowerCase();
    const matchText =
      (m.name || "").toLowerCase().includes(q) ||
      (m.sku || "").toLowerCase().includes(q) ||
      (m.bpom || "").toLowerCase().includes(q);
    const matchCat = medCatFilter === "Semua" || m.category === medCatFilter;
    return matchText && matchCat;
  });

  const saveMedicine = (e) => {
    e.preventDefault();
    const cleaned = {
      ...medForm,
      name: (medForm.name || "").trim(),
      sku: (medForm.sku || "").trim(),
      pack: (medForm.pack || "").trim() || "Strip 10 Tablet",
      bpom: (medForm.bpom || "").trim() || "DBL2601010110A1",
      pharmacyLocation:
        (medForm.pharmacyLocation || "").trim() || "Apotek Click.Obat Pusat",
      shortDesc: (medForm.shortDesc || "").trim() || "Obat terverifikasi BPOM.",
      indication:
        (medForm.indication || "").trim() ||
        "Membantu meringankan gejala ringan.",
      dosage:
        (medForm.dosage || "").trim() || "Sesuai aturan pakai pada kemasan.",
      warning: (medForm.warning || "").trim() || "Simpan di tempat sejuk.",
      price: Math.max(0, Number(medForm.price) || 0),
      stock: Math.max(0, Math.floor(Number(medForm.stock) || 0)),
      requiresRx: Boolean(medForm.locked || medForm.requiresRx),
    };
    if (!cleaned.name || !cleaned.sku) {
      setApoFormError("Nama Obat dan SKU wajib diisi sebelum menyimpan.");
      return;
    }
    if (editingMed) {
      setMedicines?.((prev) =>
        prev.map((m) => (m.id === editingMed.id ? { ...m, ...cleaned } : m)),
      );
      showToast(`Produk obat ${cleaned.name} berhasil diperbarui!`);
    } else {
      const newMed = {
        ...cleaned,
        id: `OBT-${Math.floor(100 + Math.random() * 900)}`,
      };
      setMedicines?.((prev) => [newMed, ...prev]);
      showToast(`Produk obat baru ${newMed.name} ditambahkan ke katalog!`);
    }
    setEditingMed(null);
    setApoFormError("");
    setMedModalOpen(false);
  };

  useEffect(() => {
    const maxMedPages = Math.max(1, Math.ceil(filteredMeds.length / 6));
    if (medTablePage > maxMedPages) setMedTablePage(maxMedPages);
  }, [filteredMeds.length, medTablePage]);

  useEffect(() => {
    const maxClinPages = Math.max(1, Math.ceil(filteredClin.length / 6));
    if (clinTablePage > maxClinPages) setClinTablePage(maxClinPages);
  }, [filteredClin.length, clinTablePage]);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === "rx") {
      setRxQueue((prev) => prev.filter((r) => r.id !== deleteTarget.id));
    } else if (deleteTarget.type === "cons") {
      setConsultations((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    } else if (deleteTarget.type === "clin") {
      setClinicalHistory((prev) =>
        prev.filter((c) => c.id !== deleteTarget.id),
      );
    } else if (deleteTarget.type === "med") {
      setMedicines?.((prev) => prev.filter((m) => m.id !== deleteTarget.id));
    }
    showToast(`Data "${deleteTarget.label}" berhasil dihapus.`);
    setDeleteTarget(null);
  };

  const sidebarItems = [
    {
      id: "rx-queue",
      label: "Antrean Verifikasi Resep",
      icon: "rx",
      count: rxQueue.length,
    },
    {
      id: "takeover",
      label: "Room Chat & Takeover AI",
      icon: "chat",
      count: consultations.length,
    },
    {
      id: "catalog-master",
      label: "Stok & Katalog Obat",
      icon: "box",
      count: medicines.length,
    },
    {
      id: "clinical-history",
      label: "Riwayat Klinis Pasien",
      icon: "book",
      count: clinicalHistory.length,
    },
    { id: "apoteker-settings", label: "Pengaturan Apoteker", icon: "settings" },
  ];

  return (
    <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:h-full flex flex-col lg:flex-row gap-5 lg:gap-6">
      <aside className="w-full lg:w-[276px] xl:w-[296px] lg:shrink-0 lg:h-full flex flex-col gap-3.5 lg:pb-4">
        {/* Kolom 1 Sidebar: Fixed Identitas Level */}
        <div className="neo-card p-4 bg-[#9CD5E8] shrink-0">
          <p className="text-[11px] font-extrabold uppercase tracking-wider">
            Level APOTEKER
          </p>
          <p className="font-extrabold text-sm mt-1">
            {settings.pharmacistName}
          </p>
          <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-[#10B981] border-2 border-[#111111] text-[11px] font-extrabold">
            {settings.shiftStatus}
          </span>
        </div>

        {/* Kolom 2 Sidebar: Adaptif (baris horizontal di mobile, daftar vertikal scrollable di desktop) */}
        <nav className="neo-card py-3 px-2.5 sm:py-3.5 sm:px-3 mb-2 lg:mb-2 flex flex-nowrap lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto lg:flex-1 lg:min-h-0">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`shrink-0 lg:shrink lg:w-full px-3 py-2 lg:py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-between gap-2 border-2 transition-all whitespace-nowrap lg:whitespace-normal ${
                activeMenu === item.id
                  ? "bg-[#52C498] border-[#111111] shadow-[2px_2px_0px_#111111]"
                  : "border-transparent hover:bg-slate-100"
              }`}
            >
              <span className="flex items-center gap-2 text-left">
                <Icon name={item.icon} className="w-4 h-4 shrink-0" />
                {item.label}
              </span>
              {typeof item.count === "number" && (
                <span className="px-2 py-0.5 rounded-full bg-[#111111] text-white text-[10px] shrink-0">
                  {item.count}
                </span>
              )}
            </button>
          ))}
          <button
            onClick={onLogout}
            className="shrink-0 lg:shrink lg:w-full px-3 py-2 lg:py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 text-[#EF4444] hover:bg-[#FEF2F2] whitespace-nowrap"
          >
            Keluar
          </button>
        </nav>
      </aside>

      <section className="w-full flex-1 min-w-0 lg:h-full lg:overflow-y-auto lg:pr-1 space-y-5 pb-4">
        {/* MENU 1: ANTREAN VERIFIKASI RESEP */}
        {activeMenu === "rx-queue" && (
          <div className="space-y-4 t-panel-reveal">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold">
                  Konsol Verifikasi Resep Elektronik
                </h1>
                <p className="text-xs text-slate-600">
                  Kelola antrean resep masuk dan verifikasi interaksi obat
                  secara real-time.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingRx(null);
                  setRxForm({
                    patientName: "",
                    age: 30,
                    doctor: "dr. Hendra Kusuma, Sp.PD",
                    urgency: "Sedang",
                    status: "Menunggu",
                    allergy: "Tidak Ada Alergi",
                    items: "",
                    interactionNote: "Aman: Tidak ditemukan interaksi mayor.",
                  });
                  setApoFormError("");
                  setRxModalOpen(true);
                }}
                className="neo-btn px-4 py-2.5 bg-[#52C498] text-xs flex items-center gap-1.5 shrink-0"
              >
                <Icon name="plus" className="w-4 h-4" />
                Tambah Resep Manual
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <Icon name="search" className="w-4 h-4" />
                </span>
                <input
                  value={rxSearch}
                  onChange={(e) => setRxSearch(e.target.value)}
                  placeholder="Cari nama pasien, ID resep, atau nama obat ..."
                  className="w-full pl-10 pr-4 py-2 text-sm neo-input"
                />
              </div>
              <select
                value={rxStatusFilter}
                onChange={(e) => setRxStatusFilter(e.target.value)}
                className="px-3.5 py-2 text-sm font-bold neo-input"
              >
                <option value="Semua">Semua Status</option>
                <option value="Menunggu">Menunggu</option>
                <option value="Disetujui">Disetujui</option>
                <option value="Ditolak">Ditolak</option>
              </select>
            </div>

            <div className="space-y-3 t-stagger">
              {filteredRx.map((rx) => (
                <div key={rx.id} className="neo-card p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-sm">{rx.id}</span>
                      <span className="text-xs font-bold text-slate-500">
                        • {rx.timeAgo}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border-2 border-[#111111] ${
                          rx.urgency === "Tinggi"
                            ? "bg-[#EF4444] text-white"
                            : rx.urgency === "Sedang"
                              ? "bg-[#FFD166]"
                              : "bg-[#10B981]"
                        }`}
                      >
                        Urgensi: {rx.urgency}
                      </span>
                    </div>
                    <span
                      className={`px-3 py-0.5 rounded-full text-xs font-extrabold border-2 border-[#111111] ${
                        rx.status === "Disetujui"
                          ? "bg-[#10B981]"
                          : rx.status === "Ditolak"
                            ? "bg-[#EF4444] text-white"
                            : "bg-[#F59E0B]"
                      }`}
                    >
                      {rx.status}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 text-xs bg-[#F8FAFC] p-3.5 rounded-xl border-2 border-[#111111]">
                    <div>
                      <p className="font-extrabold text-sm">
                        {rx.patientName} ({rx.age} thn)
                      </p>
                      <p className="text-slate-600 mt-0.5">
                        Dokter: {rx.doctor}
                      </p>
                      <p className="text-slate-600">Alergi: {rx.allergy}</p>
                    </div>
                    <div>
                      <p className="font-extrabold">Daftar Obat:</p>
                      <p className="text-slate-700">{rx.items}</p>
                      <p className="text-[#006c4d] font-bold mt-1">
                        {rx.interactionNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => {
                          setRxQueue((prev) =>
                            prev.map((item) =>
                              item.id === rx.id
                                ? { ...item, status: "Disetujui" }
                                : item,
                            ),
                          );
                          showToast(`Resep ${rx.id} disetujui!`);
                        }}
                        className="neo-btn px-3 py-1.5 bg-[#10B981] text-xs"
                      >
                        ✓ Setujui
                      </button>
                      <button
                        onClick={() => {
                          setRxQueue((prev) =>
                            prev.map((item) =>
                              item.id === rx.id
                                ? { ...item, status: "Ditolak" }
                                : item,
                            ),
                          );
                          showToast(`Resep ${rx.id} ditandai ditolak.`);
                        }}
                        className="neo-btn px-3 py-1.5 bg-white text-xs"
                      >
                        Tolak
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingRx(rx);
                          setRxForm({ ...rx });
                          setApoFormError("");
                          setRxModalOpen(true);
                        }}
                        className="neo-btn px-3 py-1.5 bg-[#FFD166] text-xs flex items-center gap-1"
                      >
                        <Icon name="edit" className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        onClick={() =>
                          setDeleteTarget({
                            type: "rx",
                            id: rx.id,
                            label: `${rx.id} (${rx.patientName})`,
                          })
                        }
                        className="neo-btn px-3 py-1.5 bg-[#EF4444] text-white text-xs flex items-center gap-1"
                      >
                        <Icon name="trash" className="w-3.5 h-3.5" />
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MENU 2: ROOM CHAT PASIEN & TAKEOVER AI (SPLIT-VIEW RESPONSIF) */}
        {activeMenu === "takeover" && (
          <div className="space-y-4 t-panel-reveal">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold">
                  Room Chat Pasien & Takeover AI
                </h1>
                <p className="text-xs text-slate-600">
                  Pilih antrean pasien di kiri untuk membalas chat, ambil alih
                  dari AI, atau edit catatan SOAP.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingCons(null);
                  setConsForm({
                    patientName: "",
                    age: 30,
                    topic: "",
                    status: "Menunggu Takeover",
                    aiSummary: "",
                    soapNote: "",
                    alarmSchedule: "07:00, 19:00 WIB",
                  });
                  setApoFormError("");
                  setConsModalOpen(true);
                }}
                className="neo-btn px-4 py-2.5 bg-[#52C498] text-xs flex items-center gap-1.5 shrink-0"
              >
                <Icon name="plus" className="w-4 h-4" />
                Tambah Sesi Pasien
              </button>
            </div>

            <div className="grid lg:grid-cols-12 gap-4 items-stretch w-full lg:min-h-[calc(100dvh-14rem)]">
              {/* Kiri: Antrean Pasien */}
              <div className="lg:col-span-4 neo-card p-4 flex flex-col gap-3 min-h-0">
                <div className="relative shrink-0">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                    <Icon name="search" className="w-4 h-4" />
                  </span>
                  <input
                    value={consSearch}
                    onChange={(e) => setConsSearch(e.target.value)}
                    placeholder="Cari pasien ..."
                    className="w-full pl-9 pr-3 py-2 text-xs neo-input"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5 shrink-0">
                  {["Semua", "Menunggu Takeover", "Aktif", "Selesai"].map(
                    (st) => (
                      <button
                        key={st}
                        onClick={() => setConsFilter(st)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border-2 border-[#111111] ${
                          consFilter === st ? "bg-[#FFD166]" : "bg-white"
                        }`}
                      >
                        {st}
                      </button>
                    ),
                  )}
                </div>
                <div className="space-y-2 flex-1 min-h-[200px] lg:min-h-0 overflow-y-auto pr-1">
                  {filteredCons.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => setActiveConsId(c.id)}
                      className={`p-3 rounded-xl border-2 border-[#111111] cursor-pointer transition-all ${
                        selectedCons?.id === c.id
                          ? "bg-[#9CD5E8] shadow-[2px_2px_0px_#111111]"
                          : "bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-extrabold text-xs">
                          {c.patientName}
                        </p>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border border-[#111111] ${
                            c.status === "Menunggu Takeover"
                              ? "bg-[#FFD166]"
                              : c.status === "Aktif"
                                ? "bg-[#52C498]"
                                : "bg-slate-200"
                          }`}
                        >
                          {c.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-700 mt-1 line-clamp-1">
                        {c.topic}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Kanan: Room Chat Aktif + SOAP Notes */}
              <div className="lg:col-span-8 neo-card overflow-hidden flex flex-col min-h-0">
                {selectedCons ? (
                  <div className="flex flex-col flex-1 min-h-0">
                    <div className="p-3.5 bg-[#FFD166] border-b-2 border-[#111111] flex flex-wrap items-center justify-between gap-2 shrink-0">
                      <div>
                        <h3 className="font-extrabold text-base">
                          {selectedCons.patientName} ({selectedCons.age || 30}{" "}
                          thn)
                        </h3>
                        <p className="text-xs font-bold text-slate-700">
                          {selectedCons.topic}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedCons.status === "Menunggu Takeover" && (
                          <button
                            onClick={() => {
                              setConsultations((prev) =>
                                prev.map((item) =>
                                  item.id === selectedCons.id
                                    ? { ...item, status: "Aktif" }
                                    : item,
                                ),
                              );
                              showToast(
                                `Anda mengambil alih chat ${selectedCons.patientName} dari AI!`,
                              );
                            }}
                            className="neo-btn px-3 py-1.5 bg-[#52C498] text-[11px]"
                          >
                            Ambil Alih dari AI
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setEditingCons(selectedCons);
                            setConsForm({ ...selectedCons });
                            setApoFormError("");
                            setConsModalOpen(true);
                          }}
                          className="neo-btn px-3 py-1.5 bg-white text-[11px]"
                        >
                          Edit SOAP
                        </button>
                        <button
                          onClick={() =>
                            setDeleteTarget({
                              type: "cons",
                              id: selectedCons.id,
                              label: selectedCons.patientName,
                            })
                          }
                          className="neo-btn px-3 py-1.5 bg-[#EF4444] text-white text-[11px]"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>

                    {/* Area Pesan Chat Custom Neobrutalism + Vercel AI SDK */}
                    <div
                      ref={pharmChatScrollRef}
                      className="internal-scroll p-3.5 sm:p-4 space-y-2.5 h-[240px] sm:h-[270px] lg:h-[290px] overflow-y-auto bg-[#F8FAFC]"
                    >
                      {(selectedCons.messages || []).map((m, idx) => (
                        <div
                          key={idx}
                          className={`flex ${m.sender === "apoteker" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-sm px-3.5 py-2 rounded-2xl border-2 border-[#111111] text-xs ${
                              m.sender === "apoteker"
                                ? "bg-[#52C498]"
                                : m.sender === "ai"
                                  ? "bg-[#FFD166]"
                                  : "bg-white"
                            }`}
                          >
                            <p className="text-[10px] font-extrabold uppercase opacity-75 mb-0.5">
                              {m.sender === "apoteker"
                                ? "Apoteker"
                                : m.sender === "ai"
                                  ? "AI Chatbot"
                                  : selectedCons.patientName}{" "}
                              • {m.time}
                            </p>
                            {m.type === "voice" ? (
                              <PixelArtVoiceBubble
                                durationSec={m.durationSec}
                                audioUrl={m.audioUrl}
                                isMine={m.sender === "apoteker"}
                              />
                            ) : m.type === "image" &&
                              (m.imageUrl || m.simPhotoKey) ? (
                              <PixelArtChatPhoto
                                imageUrl={m.imageUrl}
                                simPhotoKey={m.simPhotoKey}
                                fileName={m.fileName}
                                onZoom={setPharmPhotoZoom}
                              />
                            ) : (
                              m.text
                            )}
                          </div>
                        </div>
                      ))}
                      {patientAiTyping && (
                        <div className="flex justify-start">
                          <span className="inline-block px-3 py-1.5 rounded-2xl border-2 border-[#111111] bg-white text-[11px] font-bold animate-pulse">
                            {selectedCons.patientName} sedang mengetik ...
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-3 sm:p-3.5 bg-white border-t-2 border-[#111111] space-y-2.5 shrink-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          aria-label="Pilih Template Jawaban Apoteker"
                          value=""
                          onChange={(e) => {
                            if (e.target.value) setReplyText(e.target.value);
                          }}
                          className="flex-1 min-w-[200px] px-3 py-2 text-xs neo-input bg-[#9CD5E8]"
                        >
                          <option value="">Pilih Template Jawaban</option>
                          <option value="Untuk demam dan nyeri tenggorokan, silakan minum Paracetamol 500mg 3x1 tablet sesudah makan serta perbanyak minum air putih hangat.">
                            Demam &amp; Nyeri (Paracetamol)
                          </option>
                          <option value="Untuk batuk dan gejala alergi, gunakan Cetirizine 10mg 1x1 malam hari sebelum tidur agar tidak mengganggu aktivitas.">
                            Batuk &amp; Alergi (Cetirizine)
                          </option>
                          <option value="Untuk keluhan maag atau asam lambung, minum Antasida/Omeprazole 30 menit sebelum makan dan hindari makanan pedas atau asam.">
                            Maag &amp; Asam Lambung
                          </option>
                          <option value="Jika mendapat resep antibiotik seperti Amoxicillin, pastikan diminum teratur sesuai jadwal dan dihabiskan meskipun gejala sudah membaik.">
                            Edukasi Antibiotik (Tuntas)
                          </option>
                          <option value="Boleh informasikan sudah berapa hari keluhan dirasakan, suhu tubuh terakhir, serta apakah ada riwayat alergi obat?">
                            Tanya Riwayat &amp; Alergi Pasien
                          </option>
                          <option value="Jangan lupa aktifkan alarm jadwal minum obat Anda pada pukul 07:00, 13:00, dan 19:00 WIB serta istirahat yang cukup.">
                            Pengingat Jadwal &amp; Hidrasi
                          </option>
                        </select>
                        <button
                          type="button"
                          onClick={async () => {
                            const lastPatientMsg =
                              [...(selectedCons.messages || [])]
                                .reverse()
                                .find((m) => m.sender === "patient")?.text ||
                              selectedCons.topic;
                            const lastApotekerMsg =
                              [...(selectedCons.messages || [])]
                                .reverse()
                                .find((m) => m.sender === "apoteker")?.text ||
                              "";
                            const hasHealthContext = isHealthOrPharmacyQuestion(
                              `${selectedCons.topic || ""} ${selectedCons.soapNote || ""} ${lastPatientMsg}`,
                            );
                            if (!hasHealthContext) {
                              setReplyText(APOTEKER_REFUSAL_MSG);
                              return;
                            }
                            const clinicalPrompt = `Pasien ${selectedCons.patientName} (${selectedCons.age || 30} thn), keluhan utama: ${selectedCons.topic}. Catatan SOAP: ${selectedCons.soapNote || "-"}. Pesan terakhir pasien: "${lastPatientMsg}". Berikan saran jawaban apoteker yang nyambung dengan percakapan, akurat, empatik, dan seputar kesehatan/obat terkini dalam 2-3 kalimat.`;
                            setAiSuggestLoading(true);
                            try {
                              const res = await sendChatMessage({
                                chatInput: clinicalPrompt,
                                chatHistory: selectedCons.messages || [],
                                sessionId: `clickobat-saran-${selectedCons.id}`,
                                metadata: {
                                  portal: "apoteker-saran",
                                  patientName: selectedCons.patientName,
                                  age: selectedCons.age,
                                  topic: selectedCons.topic,
                                  soapNote: selectedCons.soapNote,
                                  lastPatientMsg,
                                  excludeTexts: [replyText, lastApotekerMsg],
                                },
                              });
                              setReplyText(res.text);
                            } finally {
                              setAiSuggestLoading(false);
                            }
                          }}
                          disabled={aiSuggestLoading}
                          className={`neo-btn px-3.5 py-1.5 bg-[#FFD166] text-xs font-extrabold shrink-0 ${aiSuggestLoading ? "opacity-70 cursor-wait" : ""}`}
                        >
                          {aiSuggestLoading
                            ? "Menyusun Saran ..."
                            : "🤖 Saran AI"}
                        </button>
                      </div>
                      {pharmVoiceRecording ? (
                        <div className="p-2.5 rounded-xl bg-[#FFD166] border-2 border-[#111111] flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs font-extrabold">
                            <span className="w-3 h-3 rounded-sm bg-[#EF4444] border border-[#111111] animate-pulse" />
                            <span>
                              Merekam Pesan Suara ...{" "}
                              {String(
                                Math.floor(pharmVoiceSeconds / 60),
                              ).padStart(2, "0")}
                              :{String(pharmVoiceSeconds % 60).padStart(2, "0")}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => stopAndSendPharmVoice(false)}
                              className="neo-btn px-3 py-1 bg-white text-xs"
                            >
                              Batal
                            </button>
                            <button
                              type="button"
                              onClick={() => stopAndSendPharmVoice(true)}
                              className="neo-btn px-3 py-1 bg-[#52C498] text-xs"
                            >
                              Kirim Suara
                            </button>
                          </div>
                        </div>
                      ) : (
                        <form
                          onSubmit={handleSendPharmacistReply}
                          className="space-y-2.5"
                        >
                          <textarea
                            rows={3}
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleSendPharmacistReply(e);
                              }
                            }}
                            placeholder="Balas chat pasien ..."
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm neo-input resize-y"
                          />
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={handlePharmSendSimPhoto}
                                title="Simulasi Kirim Foto Pixel Art"
                                className="neo-btn px-3.5 py-2 bg-[#9CD5E8] text-xs inline-flex items-center gap-1.5 shrink-0"
                              >
                                <Icon
                                  name="camera"
                                  className="w-4 h-4 shrink-0"
                                />
                                <span>Simulasi Foto</span>
                              </button>
                              <button
                                type="button"
                                onClick={startPharmVoiceRecord}
                                title="Kirim Pesan Suara"
                                className="neo-btn px-3.5 py-2 bg-[#FFD166] text-xs inline-flex items-center gap-1.5 shrink-0"
                              >
                                <Icon name="mic" className="w-4 h-4 shrink-0" />
                                <span>Pesan Suara</span>
                              </button>
                            </div>
                            <button
                              type="submit"
                              disabled={aiSuggestLoading || !replyText.trim()}
                              className={`neo-btn px-5 py-2 text-xs font-extrabold shrink-0 ${
                                aiSuggestLoading || !replyText.trim()
                                  ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                                  : "bg-[#52C498]"
                              }`}
                            >
                              Kirim
                            </button>
                          </div>
                        </form>
                      )}
                      <Modal
                        open={!!pharmPhotoZoom}
                        onClose={() => setPharmPhotoZoom(null)}
                        title={
                          pharmPhotoZoom?.fileName || "Pratinjau Foto Chat"
                        }
                        maxWidth="max-w-lg"
                      >
                        {pharmPhotoZoom?.simPhotoKey ? (
                          <PixelArtChatSimSvg
                            simKey={pharmPhotoZoom.simPhotoKey}
                            className="w-full h-64 rounded-xl border-2 border-[#111111]"
                          />
                        ) : pharmPhotoZoom?.imageUrl ? (
                          <img
                            src={pharmPhotoZoom.imageUrl}
                            alt={pharmPhotoZoom.fileName}
                            className="w-full max-h-[65dvh] object-contain rounded-xl border-2 border-[#111111] bg-[#F8FAFC]"
                          />
                        ) : null}
                      </Modal>
                      <div className="p-3 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] text-xs space-y-1.5 leading-relaxed break-words">
                        <p className="text-justify">
                          <strong>SOAP Notes:</strong> {selectedCons.soapNote}
                        </p>
                        <p className="text-justify">
                          <strong>Alarm Pasien:</strong>{" "}
                          {selectedCons.alarmSchedule}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center text-sm text-slate-500">
                    Pilih pasien dari daftar di sebelah kiri.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* MENU 3: RIWAYAT KLINIS PASIEN */}
        {activeMenu === "clinical-history" && (
          <div className="space-y-4 t-panel-reveal">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold">
                  Riwayat Klinis Pasien
                </h1>
                <p className="text-xs text-slate-600">
                  Catatan alergi, riwayat diagnosis, dan terapi obat terakhir
                  pasien.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingClin(null);
                  setClinForm({
                    patientName: "",
                    age: 35,
                    bloodType: "O+",
                    allergies: "Tidak Ada Alergi",
                    diagnosis: "",
                    lastMed: "",
                  });
                  setApoFormError("");
                  setClinModalOpen(true);
                }}
                className="neo-btn px-4 py-2.5 bg-[#52C498] text-xs flex items-center gap-1.5"
              >
                <Icon name="plus" className="w-4 h-4" />
                Tambah Rekam Klinis
              </button>
            </div>

            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                <Icon name="search" className="w-4 h-4" />
              </span>
              <input
                value={clinSearch}
                onChange={(e) => {
                  setClinSearch(e.target.value);
                  setClinTablePage(1);
                }}
                placeholder="Cari nama pasien, diagnosis, atau riwayat alergi ..."
                className="w-full pl-10 pr-4 py-2 text-sm neo-input"
              />
            </div>

            <div className="neo-card overflow-x-auto">
              <table className="w-max min-w-full text-left text-xs">
                <thead className="bg-[#FFD166] border-b-2 border-[#111111]">
                  <tr>
                    <th className="p-4 font-extrabold whitespace-nowrap">
                      Pasien
                    </th>
                    <th className="p-4 font-extrabold whitespace-nowrap">
                      Alergi
                    </th>
                    <th className="p-4 font-extrabold whitespace-nowrap">
                      Diagnosis
                    </th>
                    <th className="p-4 font-extrabold whitespace-nowrap">
                      Terapi Terakhir
                    </th>
                    <th className="p-4 font-extrabold text-right whitespace-nowrap">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-slate-200">
                  {filteredClin.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="p-6 text-center text-xs font-bold text-slate-500"
                      >
                        Tidak ada data riwayat klinis yang cocok.
                      </td>
                    </tr>
                  ) : (
                    filteredClin
                      .slice((clinTablePage - 1) * 6, clinTablePage * 6)
                      .map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50">
                          <td className="p-4 font-bold align-middle whitespace-nowrap">
                            <span>
                              {c.patientName} ({c.age} thn, {c.bloodType})
                            </span>
                            <span className="ml-2 text-[11px] text-slate-500">
                              {c.id} • {c.updatedAt}
                            </span>
                          </td>
                          <td className="p-4 align-middle whitespace-nowrap">
                            <span className="inline-block whitespace-nowrap px-3 py-1 rounded-full bg-[#FEF2F2] border-2 border-[#111111] font-extrabold text-[11px]">
                              {c.allergies || "Tidak Ada Alergi"}
                            </span>
                          </td>
                          <td className="p-4 font-semibold align-middle whitespace-nowrap">
                            {c.diagnosis}
                          </td>
                          <td className="p-4 text-slate-600 align-middle whitespace-nowrap">
                            {c.lastMed}
                          </td>
                          <td className="p-3.5 text-right whitespace-nowrap space-x-2">
                            <button
                              onClick={() => {
                                setEditingClin(c);
                                setClinForm({ ...c });
                                setApoFormError("");
                                setClinModalOpen(true);
                              }}
                              className="px-2.5 py-1 rounded-lg border-2 border-[#111111] bg-[#FFD166] font-extrabold"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() =>
                                setDeleteTarget({
                                  type: "clin",
                                  id: c.id,
                                  label: c.patientName,
                                })
                              }
                              className="px-2.5 py-1 rounded-lg border-2 border-[#111111] bg-[#EF4444] text-white font-extrabold"
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))
                  )}
                </tbody>
              </table>
            </div>
            <TablePagination
              totalItems={filteredClin.length}
              itemsPerPage={6}
              currentPage={clinTablePage}
              onPageChange={setClinTablePage}
            />
          </div>
        )}

        {/* MENU: STOK & KATALOG OBAT (CRUD DATA PRODUK APOTEKER) */}
        {activeMenu === "catalog-master" && (
          <div className="space-y-4 t-panel-reveal">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold">
                  Stok &amp; Katalog Produk Obat
                </h1>
                <p className="text-xs text-slate-600">
                  Tambah, perbarui stok, harga, dan informasi klinis obat agar
                  tersinkron ke katalog pasien.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingMed(null);
                  setMedForm({
                    sku: `OBT-${Math.floor(1000 + Math.random() * 9000)}`,
                    name: "",
                    pack: "Strip 10 Tablet",
                    category: "Obat Bebas",
                    bpom: "DBL2601010110A1",
                    price: 15000,
                    stock: 30,
                    pharmacyLocation: "Apotek Click.Obat Pusat",
                    requiresRx: false,
                    locked: false,
                    ageGroup: "Dewasa",
                    shortDesc: "Obat terverifikasi BPOM.",
                    indication: "Membantu meringankan gejala ringan.",
                    dosage: "Sesuai aturan pakai pada kemasan.",
                    warning: "Simpan di tempat sejuk.",
                  });
                  setApoFormError("");
                  setMedModalOpen(true);
                }}
                className="neo-btn px-4 py-2.5 bg-[#52C498] text-xs flex items-center gap-1.5 shrink-0"
              >
                <Icon name="plus" className="w-4 h-4" />
                Tambah Obat Baru
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <Icon name="search" className="w-4 h-4" />
                </span>
                <input
                  value={medSearch}
                  onChange={(e) => {
                    setMedSearch(e.target.value);
                    setMedTablePage(1);
                  }}
                  placeholder="Cari nama obat, SKU, atau nomor izin BPOM ..."
                  className="w-full pl-10 pr-4 py-2 text-sm neo-input"
                />
              </div>
              <select
                value={medCatFilter}
                onChange={(e) => {
                  setMedCatFilter(e.target.value);
                  setMedTablePage(1);
                }}
                className="px-3.5 py-2 text-sm font-bold neo-input"
              >
                <option value="Semua">Semua Golongan</option>
                <option value="Obat Bebas">Obat Bebas</option>
                <option value="Obat Bebas Terbatas">Obat Bebas Terbatas</option>
                <option value="Obat Keras (K)">Obat Keras (K)</option>
                <option value="Vitamin & Suplemen">
                  Vitamin &amp; Suplemen
                </option>
              </select>
            </div>

            <div className="neo-card overflow-x-auto">
              <table className="w-max min-w-full text-left text-xs">
                <thead className="bg-[#9CD5E8] border-b-2 border-[#111111]">
                  <tr>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Nama Obat &amp; SKU
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Golongan
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      No. BPOM
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Harga &amp; Stok
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Penguncian
                    </th>
                    <th className="p-3.5 font-extrabold text-right whitespace-nowrap">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-slate-200">
                  {filteredMeds.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="p-6 text-center text-xs font-bold text-slate-500"
                      >
                        Tidak ada produk obat yang cocok dengan filter atau
                        pencarian.
                      </td>
                    </tr>
                  ) : (
                    filteredMeds
                      .slice((medTablePage - 1) * 6, medTablePage * 6)
                      .map((m) => (
                        <tr key={m.id} className="hover:bg-slate-50">
                          <td className="p-3.5 whitespace-nowrap">
                            <span className="font-extrabold">{m.name}</span>
                            <span className="ml-2 text-[11px] text-slate-500">
                              (SKU: {m.sku} • {m.pack})
                            </span>
                          </td>
                          <td className="p-3.5 font-bold whitespace-nowrap">
                            {m.category}
                          </td>
                          <td className="p-3.5 font-mono whitespace-nowrap">
                            {m.bpom}
                          </td>
                          <td className="p-3.5 whitespace-nowrap">
                            <span className="font-extrabold text-[#006c4d]">
                              {formatRupiah(m.price)}
                            </span>
                            <span
                              className={`ml-2 text-[11px] font-bold ${m.stock <= 15 ? "text-[#EF4444]" : "text-slate-500"}`}
                            >
                              • Stok: {m.stock}
                            </span>
                          </td>
                          <td className="p-3.5 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border border-[#111111] whitespace-nowrap ${
                                m.locked
                                  ? "bg-[#EF4444] text-white"
                                  : "bg-[#10B981]"
                              }`}
                            >
                              {m.locked ? "Terkunci (Resep)" : "Bebas Jual"}
                            </span>
                          </td>
                          <td className="p-3.5 text-right whitespace-nowrap space-x-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingMed(m);
                                setMedForm({ ...m });
                                setApoFormError("");
                                setMedModalOpen(true);
                              }}
                              className="px-2.5 py-1 rounded-lg border-2 border-[#111111] bg-[#FFD166] font-extrabold"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setDeleteTarget({
                                  type: "med",
                                  id: m.id,
                                  label: m.name,
                                })
                              }
                              className="px-2.5 py-1 rounded-lg border-2 border-[#111111] bg-[#EF4444] text-white font-extrabold"
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))
                  )}
                </tbody>
              </table>
            </div>
            <TablePagination
              totalItems={filteredMeds.length}
              itemsPerPage={6}
              currentPage={medTablePage}
              onPageChange={setMedTablePage}
            />
          </div>
        )}

        {/* MENU 4: PENGATURAN APOTEKER */}
        {activeMenu === "apoteker-settings" && (
          <div className="neo-card p-6 space-y-4 t-panel-reveal">
            <h1 className="text-2xl font-extrabold">
              Pengaturan Konsol Apoteker
            </h1>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-extrabold mb-1">
                  Nama & Gelar Apoteker
                </label>
                <input
                  value={settings.pharmacistName}
                  onChange={(e) =>
                    setSettings({ ...settings, pharmacistName: e.target.value })
                  }
                  className="w-full px-3.5 py-2 neo-input"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold mb-1">
                  Nomor SIPA
                </label>
                <input
                  value={settings.sipa}
                  onChange={(e) =>
                    setSettings({ ...settings, sipa: e.target.value })
                  }
                  className="w-full px-3.5 py-2 neo-input"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold mb-1">
                  Status Ketersediaan
                </label>
                <select
                  value={settings.shiftStatus}
                  onChange={(e) =>
                    setSettings({ ...settings, shiftStatus: e.target.value })
                  }
                  className="w-full px-3.5 py-2 neo-input font-bold"
                >
                  <option value="Online 24 Jam">Online 24 Jam</option>
                  <option value="Shift Pagi (07:00 - 15:00)">
                    Shift Pagi (07:00 - 15:00)
                  </option>
                  <option value="Istirahat Sementara">
                    Istirahat Sementara
                  </option>
                </select>
              </div>
            </div>
            <button
              onClick={() => showToast("Pengaturan apoteker tersimpan!")}
              className="neo-btn px-5 py-2.5 bg-[#52C498] text-xs"
            >
              Simpan Pengaturan
            </button>
          </div>
        )}
      </section>

      {/* MODALS APOTEKER */}
      <Modal
        open={medModalOpen}
        onClose={() => setMedModalOpen(false)}
        title={
          editingMed
            ? `Edit Obat: ${editingMed.name}`
            : "Tambah Obat Baru ke Katalog"
        }
      >
        <form noValidate onSubmit={saveMedicine} className="space-y-3 text-sm">
          {apoFormError && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] border-2 border-[#EF4444] text-xs font-bold text-[#EF4444]">
              {apoFormError}
            </div>
          )}
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Nama Obat
              </label>
              <input
                required
                value={medForm.name}
                onChange={(e) =>
                  setMedForm({ ...medForm, name: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
              <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
                Wajib diisi nama produk obat.
              </p>
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">SKU</label>
              <input
                required
                value={medForm.sku}
                onChange={(e) =>
                  setMedForm({ ...medForm, sku: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
              <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
                Wajib diisi kode SKU unik.
              </p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Golongan Obat
              </label>
              <select
                value={medForm.category}
                onChange={(e) => {
                  const cat = e.target.value;
                  const isHard = cat === "Obat Keras (K)";
                  setMedForm({
                    ...medForm,
                    category: cat,
                    locked: isHard,
                    requiresRx: isHard,
                  });
                }}
                className="w-full px-3 py-2 neo-input font-bold"
              >
                <option value="Obat Bebas">Obat Bebas</option>
                <option value="Obat Bebas Terbatas">Obat Bebas Terbatas</option>
                <option value="Obat Keras (K)">Obat Keras (K)</option>
                <option value="Vitamin & Suplemen">
                  Vitamin &amp; Suplemen
                </option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                No. Izin Edar BPOM
              </label>
              <input
                required
                value={medForm.bpom}
                onChange={(e) =>
                  setMedForm({ ...medForm, bpom: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Harga (Rp)
              </label>
              <input
                required
                min={0}
                type="number"
                value={medForm.price}
                onChange={(e) =>
                  setMedForm({
                    ...medForm,
                    price:
                      e.target.value === ""
                        ? ""
                        : Math.max(0, Number(e.target.value)),
                  })
                }
                className="w-full px-3 py-2 neo-input"
              />
              <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
                Wajib angka ≥ 0.
              </p>
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">Stok</label>
              <input
                required
                min={0}
                type="number"
                value={medForm.stock}
                onChange={(e) =>
                  setMedForm({
                    ...medForm,
                    stock:
                      e.target.value === ""
                        ? ""
                        : Math.max(0, Number(e.target.value)),
                  })
                }
                className="w-full px-3 py-2 neo-input"
              />
              <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
                Wajib angka ≥ 0.
              </p>
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Target Usia
              </label>
              <select
                value={medForm.ageGroup}
                onChange={(e) =>
                  setMedForm({ ...medForm, ageGroup: e.target.value })
                }
                className="w-full px-3 py-2 neo-input font-bold"
              >
                <option value="Remaja">Remaja</option>
                <option value="Dewasa">Dewasa</option>
                <option value="Lansia">Lansia</option>
              </select>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Kemasan (Pack)
              </label>
              <input
                required
                value={medForm.pack}
                onChange={(e) =>
                  setMedForm({ ...medForm, pack: e.target.value })
                }
                placeholder="Strip 10 Tablet"
                className="w-full px-3 py-2 neo-input"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Lokasi Apotek
              </label>
              <input
                required
                value={medForm.pharmacyLocation}
                onChange={(e) =>
                  setMedForm({ ...medForm, pharmacyLocation: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Deskripsi Singkat
            </label>
            <textarea
              rows={3}
              value={medForm.shortDesc}
              onChange={(e) =>
                setMedForm({ ...medForm, shortDesc: e.target.value })
              }
              placeholder="Tuliskan deskripsi lengkap manfaat dan kegunaan obat ..."
              className="w-full px-3 py-2 neo-input resize-y"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Indikasi &amp; Manfaat
              </label>
              <textarea
                rows={2}
                value={medForm.indication || ""}
                onChange={(e) =>
                  setMedForm({ ...medForm, indication: e.target.value })
                }
                className="w-full px-3 py-2 neo-input resize-y"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Komposisi &amp; Dosis
              </label>
              <textarea
                rows={2}
                value={medForm.dosage || ""}
                onChange={(e) =>
                  setMedForm({ ...medForm, dosage: e.target.value })
                }
                className="w-full px-3 py-2 neo-input resize-y"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FEF2F2] border-2 border-[#111111] text-xs font-extrabold cursor-pointer">
            <input
              type="checkbox"
              checked={medForm.locked}
              onChange={(e) =>
                setMedForm({
                  ...medForm,
                  locked: e.target.checked,
                  requiresRx: e.target.checked,
                })
              }
              className="w-4 h-4 accent-[#EF4444]"
            />
            Kunci Obat Ini (Wajib Unggah &amp; Verifikasi Resep Dokter)
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setMedModalOpen(false)}
              className="neo-btn px-4 py-2 bg-white text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="neo-btn px-5 py-2 bg-[#52C498] text-xs"
            >
              Simpan Produk Obat
            </button>
          </div>
        </form>
      </Modal>
      <Modal
        open={rxModalOpen}
        onClose={() => setRxModalOpen(false)}
        title={
          editingRx
            ? `Edit Resep ${editingRx.id}`
            : "Tambah Resep Elektronik Baru"
        }
      >
        <form noValidate onSubmit={saveRx} className="space-y-3.5 text-sm">
          {apoFormError && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] border-2 border-[#EF4444] text-xs font-bold text-[#EF4444]">
              {apoFormError}
            </div>
          )}
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Nama Pasien
              </label>
              <input
                required
                value={rxForm.patientName}
                onChange={(e) =>
                  setRxForm({ ...rxForm, patientName: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Usia (Tahun)
              </label>
              <input
                type="number"
                value={rxForm.age}
                onChange={(e) =>
                  setRxForm({
                    ...rxForm,
                    age:
                      e.target.value === ""
                        ? ""
                        : Math.max(0, Number(e.target.value)),
                  })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Dokter Penulis Resep
              </label>
              <input
                value={rxForm.doctor}
                onChange={(e) =>
                  setRxForm({ ...rxForm, doctor: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Tingkat Urgensi
              </label>
              <select
                value={rxForm.urgency}
                onChange={(e) =>
                  setRxForm({ ...rxForm, urgency: e.target.value })
                }
                className="w-full px-3 py-2 neo-input font-bold"
              >
                <option value="Aman">Aman</option>
                <option value="Sedang">Sedang</option>
                <option value="Tinggi">Tinggi</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Daftar Obat pada Resep
            </label>
            <textarea
              required
              rows={2}
              value={rxForm.items}
              onChange={(e) => setRxForm({ ...rxForm, items: e.target.value })}
              className="w-full px-3 py-2 neo-input"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Catatan Interaksi Obat
            </label>
            <textarea
              rows={2}
              value={rxForm.interactionNote}
              onChange={(e) =>
                setRxForm({ ...rxForm, interactionNote: e.target.value })
              }
              className="w-full px-3 py-2 neo-input resize-y"
              placeholder="Tuliskan catatan interaksi obat atau instruksi apoteker ..."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setRxModalOpen(false)}
              className="neo-btn px-4 py-2 bg-white text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="neo-btn px-5 py-2 bg-[#52C498] text-xs"
            >
              Simpan Resep
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={consModalOpen}
        onClose={() => setConsModalOpen(false)}
        title={
          editingCons
            ? `Edit SOAP: ${editingCons.patientName}`
            : "Tambah Sesi Konsultasi Baru"
        }
      >
        <form noValidate onSubmit={saveCons} className="space-y-3.5 text-sm">
          {apoFormError && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] border-2 border-[#EF4444] text-xs font-bold text-[#EF4444]">
              {apoFormError}
            </div>
          )}
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Nama Pasien
              </label>
              <input
                required
                value={consForm.patientName}
                onChange={(e) =>
                  setConsForm({ ...consForm, patientName: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Status Sesi
              </label>
              <select
                value={consForm.status}
                onChange={(e) =>
                  setConsForm({ ...consForm, status: e.target.value })
                }
                className="w-full px-3 py-2 neo-input font-bold"
              >
                <option value="Menunggu Takeover">Menunggu Takeover</option>
                <option value="Aktif">Aktif</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Topik/Keluhan Utama
            </label>
            <textarea
              required
              rows={2}
              value={consForm.topic}
              onChange={(e) =>
                setConsForm({ ...consForm, topic: e.target.value })
              }
              className="w-full px-3 py-2 neo-input resize-y"
              placeholder="Jelaskan keluhan utama pasien ..."
            />
            <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
              Wajib diisi sebagai ringkasan keluhan pasien.
            </p>
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Catatan Klinis (SOAP Notes)
            </label>
            <textarea
              rows={2}
              value={consForm.soapNote}
              onChange={(e) =>
                setConsForm({ ...consForm, soapNote: e.target.value })
              }
              className="w-full px-3 py-2 neo-input"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Sinkronisasi Alarm Obat Pasien
            </label>
            <input
              value={consForm.alarmSchedule}
              onChange={(e) =>
                setConsForm({ ...consForm, alarmSchedule: e.target.value })
              }
              className="w-full px-3 py-2 neo-input"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setConsModalOpen(false)}
              className="neo-btn px-4 py-2 bg-white text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="neo-btn px-5 py-2 bg-[#52C498] text-xs"
            >
              Simpan Sesi
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={clinModalOpen}
        onClose={() => setClinModalOpen(false)}
        title={
          editingClin
            ? `Edit Rekam Klinis: ${editingClin.patientName}`
            : "Tambah Rekam Klinis Pasien"
        }
      >
        <form noValidate onSubmit={saveClin} className="space-y-3.5 text-sm">
          {apoFormError && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] border-2 border-[#EF4444] text-xs font-bold text-[#EF4444]">
              {apoFormError}
            </div>
          )}
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-extrabold mb-1">
                Nama Pasien
              </label>
              <input
                required
                value={clinForm.patientName}
                onChange={(e) =>
                  setClinForm({ ...clinForm, patientName: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Gol. Darah
              </label>
              <select
                value={clinForm.bloodType}
                onChange={(e) =>
                  setClinForm({ ...clinForm, bloodType: e.target.value })
                }
                className="w-full px-3 py-2 neo-input font-bold"
              >
                <option value="O+">O+</option>
                <option value="A+">A+</option>
                <option value="B+">B+</option>
                <option value="AB+">AB+</option>
              </select>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">Usia</label>
              <input
                type="number"
                value={clinForm.age}
                onChange={(e) =>
                  setClinForm({
                    ...clinForm,
                    age:
                      e.target.value === ""
                        ? ""
                        : Math.max(0, Number(e.target.value)),
                  })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Riwayat Alergi
              </label>
              <input
                value={clinForm.allergies}
                onChange={(e) =>
                  setClinForm({ ...clinForm, allergies: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Diagnosis Klinis
            </label>
            <textarea
              required
              rows={2}
              value={clinForm.diagnosis}
              onChange={(e) =>
                setClinForm({ ...clinForm, diagnosis: e.target.value })
              }
              className="w-full px-3 py-2 neo-input resize-y"
              placeholder="Tuliskan diagnosis klinis pasien ..."
            />
            <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
              Wajib diisi sesuai catatan medis pasien.
            </p>
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Terapi Obat Terakhir
            </label>
            <textarea
              rows={2}
              value={clinForm.lastMed}
              onChange={(e) =>
                setClinForm({ ...clinForm, lastMed: e.target.value })
              }
              className="w-full px-3 py-2 neo-input resize-y"
              placeholder="Daftar obat atau terapi terakhir yang dikonsumsi ..."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setClinModalOpen(false)}
              className="neo-btn px-4 py-2 bg-white text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="neo-btn px-5 py-2 bg-[#52C498] text-xs"
            >
              Simpan Rekam Klinis
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        itemName={deleteTarget?.label || ""}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

// ============================================================================
// 11. PANEL SUPER ADMIN (FULL CRUD LOCALSTORAGE + RESPONSIF)
// ============================================================================
function SuperAdminPortal({
  activeMenu,
  setActiveMenu,
  currentUser,
  registeredUsers = [],
  setRegisteredUsers,
  userProfile,
  setUserProfile,
  setApotekerSettings,
  setCart,
  medicines,
  setMedicines,
  legalities,
  setLegalities,
  securityLogs,
  setSecurityLogs,
  omnichannels,
  setOmnichannels,
  rxQueue,
  orders = [],
  adminSettings,
  setAdminSettings,
  onResetAll,
  showToast,
  onLogout,
}) {
  const [period, setPeriod] = useState("Mingguan");
  const [activeKpiDetail, setActiveKpiDetail] = useState(null);
  const [selectedBarIdx, setSelectedBarIdx] = useState(null);
  const [showBarOrders, setShowBarOrders] = useState(true);
  const [showBarRx, setShowBarRx] = useState(true);
  const [selectedDonutCat, setSelectedDonutCat] = useState(null);
  const [selectedLineIdx, setSelectedLineIdx] = useState(null);
  const [showLineComp, setShowLineComp] = useState(true);
  const [showLineSla, setShowLineSla] = useState(true);
  const [chartFilter, setChartFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [adminFormError, setAdminFormError] = useState("");

  const [userSearch, setUserSearch] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("Semua");
  const [userTablePage, setUserTablePage] = useState(1);
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "user",
    status: "Aktif",
    password: "",
  });

  const [legSearch, setLegSearch] = useState("");
  const [legFilter, setLegFilter] = useState("Semua");
  const [legModalOpen, setLegModalOpen] = useState(false);
  const [editingLeg, setEditingLeg] = useState(null);
  const [legForm, setLegForm] = useState({
    name: "",
    role: "Apoteker Penanggung Jawab",
    credentialNo: "",
    psefStatus: "Terintegrasi Kemenkes RI",
    status: "Menunggu",
    expiry: "2028-12-31",
  });

  const [medSearch, setMedSearch] = useState("");
  const [medTablePage, setMedTablePage] = useState(1);
  const [medCatFilter, setMedCatFilter] = useState("Semua");
  const [medModalOpen, setMedModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState(null);
  const [medForm, setMedForm] = useState({
    sku: "",
    name: "",
    pack: "Strip 10 Tablet",
    category: "Obat Bebas",
    bpom: "",
    price: 10000,
    stock: 25,
    pharmacyLocation: "Apotek Click.Obat Gubeng, Surabaya",
    requiresRx: false,
    locked: false,
    ageGroup: "Dewasa",
    shortDesc: "",
    indication: "",
    dosage: "",
    warning: "",
  });

  const [logSearch, setLogSearch] = useState("");
  const [logTablePage, setLogTablePage] = useState(1);
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [editingLog, setEditingLog] = useState(null);
  const [logForm, setLogForm] = useState({
    actor: "",
    activity: "",
    ip: "103.45.12.88",
    status: "Berhasil",
  });

  const [omniSearch, setOmniSearch] = useState("");
  const [omniModalOpen, setOmniModalOpen] = useState(false);
  const [editingOmni, setEditingOmni] = useState(null);
  const [omniForm, setOmniForm] = useState({
    channelName: "",
    platform: "",
    endpoint: "",
    status: "Aktif",
    syncCount: "0/hari",
  });

  const sanitizeCsvCell = (val) => {
    const str = String(val ?? "");
    const safeFormula = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
    return `"${safeFormula.replace(/"/g, '""')}"`;
  };

  const exportCatalogCSV = () => {
    const header = "ID,SKU,Nama Obat,Kemasan,Golongan,BPOM,Harga,Stok,Status\n";
    const rows = medicines
      .map((m) => {
        const statusText = m.locked ? "Terkunci (Resep)" : "Bebas Jual";
        return [
          sanitizeCsvCell(m.id),
          sanitizeCsvCell(m.sku),
          sanitizeCsvCell(m.name),
          sanitizeCsvCell(m.pack),
          sanitizeCsvCell(m.category),
          sanitizeCsvCell(m.bpom),
          sanitizeCsvCell(m.price),
          sanitizeCsvCell(m.stock),
          sanitizeCsvCell(statusText),
        ].join(",");
      })
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data-clickobat.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Master katalog berhasil diekspor ke CSV!");
  };

  const filteredUsers = registeredUsers.filter((u) => {
    const q = userSearch.toLowerCase();
    const matchText =
      (u.name || "").toLowerCase().includes(q) ||
      (u.email || "").toLowerCase().includes(q) ||
      (u.phone || "").toLowerCase().includes(q);
    const matchRole = userRoleFilter === "Semua" || u.role === userRoleFilter;
    return matchText && matchRole;
  });

  const saveUser = (e) => {
    e.preventDefault();
    const cleanName = userForm.name.trim();
    const cleanEmail = userForm.email.trim().toLowerCase();
    const cleanPhone = userForm.phone.trim();
    if (
      !cleanName ||
      !cleanEmail ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
      setAdminFormError("Nama lengkap dan format email aktif wajib diisi.");
      return;
    }
    if (
      !editingUser &&
      (!userForm.password.trim() || userForm.password.length < 6)
    ) {
      setAdminFormError("Kata sandi pengguna baru wajib minimal 6 karakter.");
      return;
    }
    if (
      registeredUsers.some(
        (u) =>
          u.email.toLowerCase() === cleanEmail &&
          (!editingUser ||
            u.email.toLowerCase() !== editingUser.email.toLowerCase()),
      )
    ) {
      setAdminFormError(
        "Email sudah digunakan oleh akun lain. Gunakan email berbeda.",
      );
      return;
    }

    if (editingUser) {
      if (
        currentUser?.email &&
        editingUser.email.toLowerCase() === currentUser.email.toLowerCase() &&
        (userForm.status === "Nonaktif" || userForm.role !== "superadmin")
      ) {
        setAdminFormError(
          "Demi keamanan, akun Super Admin yang sedang aktif tidak dapat dinonaktifkan atau diturunkan perannya.",
        );
        return;
      }
      const updatedUser = {
        ...editingUser,
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone || editingUser.phone,
        role: userForm.role,
        status: userForm.status,
        password: userForm.password.trim()
          ? userForm.password
          : editingUser.password,
      };
      setRegisteredUsers((prev) =>
        prev.map((u) =>
          u.email.toLowerCase() === editingUser.email.toLowerCase()
            ? updatedUser
            : u,
        ),
      );
      // Sinkronkan perubahan ke sistem Apoteker & Pasien
      if (updatedUser.role === "apoteker") {
        setApotekerSettings?.((prev) => ({
          ...prev,
          pharmacistName: cleanName,
        }));
      }
      if (
        updatedUser.role === "user" &&
        userProfile?.email?.toLowerCase() === editingUser.email.toLowerCase()
      ) {
        setUserProfile?.((prev) => ({
          ...prev,
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone || prev.phone,
        }));
      }
      setSecurityLogs((prev) => [
        {
          id: `LOG-${Math.floor(100 + Math.random() * 900)}`,
          actor: currentUser?.email || "admin@gmail.com",
          activity: `Memperbarui akun ${cleanEmail} (${updatedUser.role} • ${updatedUser.status})`,
          ip: "103.45.12.88",
          time: "Baru saja",
          status: "Berhasil",
        },
        ...prev,
      ]);
      showToast(`Data pengguna ${cleanName} diperbarui & disinkronkan!`);
    } else {
      const newUser = {
        id: `USR-${Math.floor(10 + Math.random() * 90)}`,
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone || "081200000000",
        role: userForm.role,
        status: userForm.status,
        password: userForm.password,
      };
      setRegisteredUsers((prev) => [newUser, ...prev]);
      setSecurityLogs((prev) => [
        {
          id: `LOG-${Math.floor(100 + Math.random() * 900)}`,
          actor: currentUser?.email || "admin@gmail.com",
          activity: `Menambahkan akun baru ${cleanEmail} (${newUser.role})`,
          ip: "103.45.12.88",
          time: "Baru saja",
          status: "Berhasil",
        },
        ...prev,
      ]);
      showToast(`Pengguna baru ${cleanName} berhasil ditambahkan!`);
    }
    setEditingUser(null);
    setAdminFormError("");
    setUserModalOpen(false);
  };

  const filteredLeg = legalities.filter((l) => {
    const q = legSearch.toLowerCase();
    const matchText =
      l.name.toLowerCase().includes(q) ||
      l.credentialNo.toLowerCase().includes(q);
    const matchStatus = legFilter === "Semua" || l.status === legFilter;
    return matchText && matchStatus;
  });

  const filteredMeds = medicines.filter((m) => {
    const q = medSearch.toLowerCase();
    const matchText =
      m.name.toLowerCase().includes(q) ||
      m.sku.toLowerCase().includes(q) ||
      m.bpom.toLowerCase().includes(q);
    const matchCat = medCatFilter === "Semua" || m.category === medCatFilter;
    return matchText && matchCat;
  });

  const filteredLogs = securityLogs.filter(
    (l) =>
      l.actor.toLowerCase().includes(logSearch.toLowerCase()) ||
      l.activity.toLowerCase().includes(logSearch.toLowerCase()) ||
      l.status.toLowerCase().includes(logSearch.toLowerCase()),
  );

  const filteredOmni = omnichannels.filter(
    (o) =>
      o.channelName.toLowerCase().includes(omniSearch.toLowerCase()) ||
      o.platform.toLowerCase().includes(omniSearch.toLowerCase()),
  );

  const saveLegality = (e) => {
    e.preventDefault();
    const cleaned = {
      ...legForm,
      name: legForm.name.trim(),
      role: legForm.role.trim() || "Apoteker Penanggung Jawab",
      credentialNo: legForm.credentialNo.trim(),
      psefStatus: legForm.psefStatus.trim() || "Terintegrasi Kemenkes RI",
    };
    if (!cleaned.name || !cleaned.credentialNo) {
      setAdminFormError(
        "Nama Apoteker/Mitra dan Nomor SIPA/STRA/SIA wajib diisi.",
      );
      return;
    }
    if (editingLeg) {
      setLegalities((prev) =>
        prev.map((l) => (l.id === editingLeg.id ? { ...l, ...cleaned } : l)),
      );
      showToast(`Legalitas ${cleaned.name} berhasil diperbarui!`);
    } else {
      const newLeg = {
        ...cleaned,
        id: `LEG-${Math.floor(10 + Math.random() * 90)}`,
      };
      setLegalities((prev) => [newLeg, ...prev]);
      showToast(`Pengajuan legalitas ${newLeg.name} ditambahkan!`);
    }
    setEditingLeg(null);
    setAdminFormError("");
    setLegModalOpen(false);
  };

  const saveMedicine = (e) => {
    e.preventDefault();
    const cleaned = {
      ...medForm,
      name: medForm.name.trim(),
      sku: medForm.sku.trim(),
      pack: medForm.pack.trim() || "Strip 10 Tablet",
      bpom: medForm.bpom.trim() || "DBL2601010110A1",
      pharmacyLocation:
        medForm.pharmacyLocation.trim() || "Apotek Click.Obat Pusat",
      shortDesc: medForm.shortDesc.trim() || "Obat terverifikasi BPOM.",
      price: Math.max(0, Number(medForm.price) || 0),
      stock: Math.max(0, Math.floor(Number(medForm.stock) || 0)),
      requiresRx: Boolean(medForm.locked || medForm.requiresRx),
    };
    if (!cleaned.name || !cleaned.sku) {
      setAdminFormError("Nama Obat dan SKU wajib diisi.");
      return;
    }
    if (editingMed) {
      setMedicines((prev) =>
        prev.map((m) => (m.id === editingMed.id ? { ...m, ...cleaned } : m)),
      );
      showToast(`Obat ${cleaned.name} berhasil diperbarui!`);
    } else {
      const newMed = {
        ...cleaned,
        id: `OBT-${Math.floor(100 + Math.random() * 900)}`,
      };
      setMedicines((prev) => [newMed, ...prev]);
      showToast(`Obat baru ${newMed.name} ditambahkan ke master katalog!`);
    }
    setEditingMed(null);
    setAdminFormError("");
    setMedModalOpen(false);
  };

  const saveLog = (e) => {
    e.preventDefault();
    const cleaned = {
      ...logForm,
      actor: logForm.actor.trim(),
      activity: logForm.activity.trim(),
      ip: logForm.ip.trim() || "127.0.0.1",
    };
    if (!cleaned.actor || !cleaned.activity) {
      setAdminFormError("Nama Pengguna dan Aktivitas/Kejadian wajib diisi.");
      return;
    }
    if (editingLog) {
      setSecurityLogs((prev) =>
        prev.map((l) => (l.id === editingLog.id ? { ...l, ...cleaned } : l)),
      );
      showToast(`Log keamanan ${editingLog.id} diperbarui!`);
    } else {
      const newLog = {
        ...cleaned,
        id: `LOG-${Math.floor(100 + Math.random() * 900)}`,
        time: "Baru saja",
      };
      setSecurityLogs((prev) => [newLog, ...prev]);
      showToast("Log aktivitas keamanan baru dicatat!");
    }
    setEditingLog(null);
    setAdminFormError("");
    setLogModalOpen(false);
  };

  const saveOmni = (e) => {
    e.preventDefault();
    const cleaned = {
      ...omniForm,
      channelName: omniForm.channelName.trim(),
      platform: omniForm.platform.trim() || "API Gateway",
      endpoint: omniForm.endpoint.trim(),
      syncCount: omniForm.syncCount.trim() || "0/hari",
    };
    if (!cleaned.channelName || !cleaned.endpoint) {
      setAdminFormError("Nama Channel dan Endpoint URL wajib diisi.");
      return;
    }
    if (editingOmni) {
      setOmnichannels((prev) =>
        prev.map((o) => (o.id === editingOmni.id ? { ...o, ...cleaned } : o)),
      );
      showToast(`Channel ${cleaned.channelName} diperbarui!`);
    } else {
      const newOmni = {
        ...cleaned,
        id: `OMN-${Math.floor(10 + Math.random() * 90)}`,
      };
      setOmnichannels((prev) => [newOmni, ...prev]);
      showToast(`Integrasi ${newOmni.channelName} berhasil ditambahkan!`);
    }
    setEditingOmni(null);
    setAdminFormError("");
    setOmniModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === "user") {
      if (
        currentUser?.email &&
        deleteTarget.id.toLowerCase() === currentUser.email.toLowerCase()
      ) {
        showToast(
          "Akun Super Admin yang sedang aktif tidak dapat dihapus.",
          "error",
        );
        setDeleteTarget(null);
        return;
      }
      setRegisteredUsers((prev) =>
        prev.filter(
          (u) => u.email.toLowerCase() !== deleteTarget.id.toLowerCase(),
        ),
      );
      setSecurityLogs((prev) => [
        {
          id: `LOG-${Math.floor(100 + Math.random() * 900)}`,
          actor: currentUser?.email || "admin@gmail.com",
          activity: `Menghapus akun pengguna ${deleteTarget.id}`,
          ip: "103.45.12.88",
          time: "Baru saja",
          status: "Berhasil",
        },
        ...prev,
      ]);
    } else if (deleteTarget.type === "leg") {
      setLegalities((prev) => prev.filter((l) => l.id !== deleteTarget.id));
    } else if (deleteTarget.type === "med") {
      setMedicines((prev) => prev.filter((m) => m.id !== deleteTarget.id));
      setCart?.((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    } else if (deleteTarget.type === "log") {
      setSecurityLogs((prev) => prev.filter((l) => l.id !== deleteTarget.id));
    } else if (deleteTarget.type === "omni") {
      setOmnichannels((prev) => prev.filter((o) => o.id !== deleteTarget.id));
    }
    showToast(`Data "${deleteTarget.label}" berhasil dihapus.`);
    setDeleteTarget(null);
  };

  const sidebarItems = [
    { id: "metrics", label: "Ringkasan Metrik", icon: "chart" },
    {
      id: "users",
      label: "Data Pengguna",
      icon: "user",
      count: registeredUsers.length,
    },
    {
      id: "legality",
      label: "Legalitas & PSEF",
      icon: "shield",
      count: legalities.length,
    },
    {
      id: "catalog-master",
      label: "Stok & Katalog",
      icon: "box",
      count: medicines.length,
    },
    {
      id: "security-logs",
      label: "Log Keamanan",
      icon: "lock",
      count: securityLogs.length,
    },
    {
      id: "omnichannel",
      label: "Omnichannel",
      icon: "hub",
      count: omnichannels.length,
    },
    { id: "admin-settings", label: "Pengaturan", icon: "settings" },
  ];

  useEffect(() => {
    const maxU = Math.max(1, Math.ceil(filteredUsers.length / 6));
    if (userTablePage > maxU) setUserTablePage(maxU);
  }, [filteredUsers.length, userTablePage]);

  useEffect(() => {
    const maxM = Math.max(1, Math.ceil(filteredMeds.length / 6));
    if (medTablePage > maxM) setMedTablePage(maxM);
  }, [filteredMeds.length, medTablePage]);

  useEffect(() => {
    const maxL = Math.max(1, Math.ceil(securityLogs.length / 6));
    if (logTablePage > maxL) setLogTablePage(maxL);
  }, [securityLogs.length, logTablePage]);

  const criticalStocks = medicines.filter((m) => m.stock <= 15);

  return (
    <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:h-full flex flex-col lg:flex-row gap-5 lg:gap-6">
      <aside className="w-full lg:w-[276px] xl:w-[296px] lg:shrink-0 lg:h-full flex flex-col gap-3.5 lg:pb-4">
        {/* Kolom 1 Sidebar: Fixed Identitas Level */}
        <div className="neo-card p-4 bg-[#FFD166] shrink-0">
          <p className="text-[11px] font-extrabold uppercase tracking-wider">
            Level SUPER ADMIN
          </p>
          <p className="font-extrabold text-sm mt-1">
            Manajemen Pusat Click.Obat
          </p>
          <p className="text-xs font-semibold text-[#111111]/75">Si Admin</p>
        </div>

        {/* Kolom 2 Sidebar: Adaptif (baris horizontal di mobile, daftar vertikal scrollable di desktop) */}
        <nav className="neo-card py-3 px-2.5 sm:py-3.5 sm:px-3 mb-2 lg:mb-2 flex flex-nowrap lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto lg:flex-1 lg:min-h-0">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`shrink-0 lg:shrink lg:w-full px-3 py-2 lg:py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-between gap-2 border-2 transition-all whitespace-nowrap lg:whitespace-normal ${
                activeMenu === item.id
                  ? "bg-[#52C498] border-[#111111] shadow-[2px_2px_0px_#111111]"
                  : "border-transparent hover:bg-slate-100"
              }`}
            >
              <span className="flex items-center gap-2 text-left">
                <Icon name={item.icon} className="w-4 h-4 shrink-0" />
                {item.label}
              </span>
              {typeof item.count === "number" && (
                <span className="px-2 py-0.5 rounded-full bg-[#111111] text-white text-[10px] shrink-0">
                  {item.count}
                </span>
              )}
            </button>
          ))}
          <button
            onClick={onLogout}
            className="shrink-0 lg:shrink lg:w-full px-3 py-2 lg:py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 text-[#EF4444] hover:bg-[#FEF2F2] whitespace-nowrap"
          >
            Keluar
          </button>
        </nav>
      </aside>

      <section className="w-full flex-1 min-w-0 lg:h-full lg:overflow-y-auto lg:pr-1 space-y-5 pb-4">
        {activeMenu === "metrics" && (
          <div className="space-y-5 t-panel-reveal">
            <div className="flex flex-col gap-3">
              <div>
                <h1 className="text-2xl font-extrabold">
                  Dashboard Manajemen Pusat
                </h1>
                <p className="text-xs text-slate-600">
                  Pemantauan metrik operasional, kepatuhan PSEF Kemenkes RI, dan
                  peringatan stok kritis secara interaktif.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Harian", "Mingguan", "Bulanan"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setPeriod(p);
                      setSelectedBarIdx(null);
                      setSelectedLineIdx(null);
                    }}
                    className={`neo-btn px-3.5 py-1.5 text-xs ${
                      period === p ? "bg-[#FFD166]" : "bg-white"
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={exportCatalogCSV}
                  className="neo-btn px-3.5 py-1.5 bg-[#9CD5E8] text-xs inline-flex items-center gap-1.5"
                >
                  <Icon name="download" className="w-3.5 h-3.5" />
                  <span>Ekspor CSV</span>
                </button>
              </div>
            </div>

            {(() => {
              const validOrders = orders.filter(
                (o) => o.status !== "Dibatalkan",
              );
              const totalRevenue = validOrders.reduce(
                (sum, o) => sum + (Number(o.total) || 0),
                0,
              );
              const pendingRx = rxQueue.filter(
                (r) => r.status === "Menunggu",
              ).length;
              const approvedRx = rxQueue.filter(
                (r) => r.status === "Disetujui",
              ).length;
              const rejectedRx = rxQueue.filter(
                (r) => r.status === "Ditolak",
              ).length;
              return (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 sm:gap-4 t-stagger">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveKpiDetail((prev) =>
                          prev === "sku" ? null : "sku",
                        )
                      }
                      className={`neo-card neo-card-hover active:scale-[0.98] p-3.5 sm:p-4 text-left flex flex-col justify-between gap-1 cursor-pointer transition-transform ${
                        activeKpiDetail === "sku"
                          ? "bg-[#34D399] ring-2 ring-[#111111]"
                          : "bg-[#52C498]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <p className="text-xs font-extrabold">
                          Total SKU Master
                        </p>
                        <span className="px-2 py-0.5 rounded-full bg-white/90 border border-[#111111] text-[10px] font-extrabold">
                          {activeKpiDetail === "sku" ? "Tutup" : "Detail"}
                        </span>
                      </div>
                      <p
                        key={medicines.length}
                        className="text-2xl sm:text-3xl font-extrabold mt-1 t-number-pop"
                      >
                        {medicines.length}
                      </p>
                      <p className="text-[11px] font-bold text-[#111111]/75">
                        Klik untuk ringkasan SKU &amp; katalog
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveKpiDetail((prev) =>
                          prev === "orders" ? null : "orders",
                        )
                      }
                      className={`neo-card neo-card-hover active:scale-[0.98] p-3.5 sm:p-4 text-left flex flex-col justify-between gap-1 cursor-pointer transition-transform ${
                        activeKpiDetail === "orders"
                          ? "bg-[#D1FAE5] ring-2 ring-[#111111]"
                          : "bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <p className="text-xs font-extrabold text-slate-600">
                          Pesanan Nyata ({period})
                        </p>
                        <span className="px-2 py-0.5 rounded-full bg-[#9CD5E8] border border-[#111111] text-[10px] font-extrabold">
                          {activeKpiDetail === "orders" ? "Tutup" : "Detail"}
                        </span>
                      </div>
                      <p className="text-2xl sm:text-3xl font-extrabold mt-1 t-number-pop">
                        {validOrders.length}
                      </p>
                      <p className="text-[11px] font-bold text-[#006c4d] mt-0.5">
                        Omzet: {formatRupiah(totalRevenue)}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveKpiDetail((prev) =>
                          prev === "rx" ? null : "rx",
                        )
                      }
                      className={`neo-card neo-card-hover active:scale-[0.98] p-3.5 sm:p-4 text-left flex flex-col justify-between gap-1 cursor-pointer transition-transform ${
                        activeKpiDetail === "rx"
                          ? "bg-[#FDE68A] ring-2 ring-[#111111]"
                          : "bg-[#FFD166]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <p className="text-xs font-extrabold">
                          Antrean Resep Aktif
                        </p>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#111111] text-[10px] font-extrabold">
                          {activeKpiDetail === "rx" ? "Tutup" : "Rincian"}
                        </span>
                      </div>
                      <p className="text-2xl sm:text-3xl font-extrabold mt-1 t-number-pop">
                        {rxQueue.length}
                      </p>
                      <p className="text-[11px] font-bold text-[#111111]/75 mt-0.5">
                        Menunggu: {pendingRx} • Disetujui: {approvedRx}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveKpiDetail((prev) =>
                          prev === "critical" ? null : "critical",
                        )
                      }
                      className={`neo-card neo-card-hover active:scale-[0.98] p-3.5 sm:p-4 text-left flex flex-col justify-between gap-1 cursor-pointer transition-transform ${
                        activeKpiDetail === "critical"
                          ? "bg-[#FECACA] ring-2 ring-[#111111]"
                          : "bg-[#9CD5E8]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <p className="text-xs font-extrabold">
                          Stok Kritis (≤15)
                        </p>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#111111] text-[10px] font-extrabold">
                          {activeKpiDetail === "critical" ? "Tutup" : "Cek"}
                        </span>
                      </div>
                      <p className="text-2xl sm:text-3xl font-extrabold mt-1 t-number-pop">
                        {criticalStocks.length}
                      </p>
                      <p className="text-[11px] font-bold text-[#111111]/75 mt-0.5">
                        Klik untuk lihat &amp; restok cepat
                      </p>
                    </button>
                  </div>

                  {/* PANEL DETAIL KPI INTERAKTIF */}
                  {activeKpiDetail === "sku" && (
                    <div className="neo-card p-4 bg-[#ECFDF5] space-y-3 t-panel-reveal">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-extrabold">
                          Ringkasan Master SKU ({medicines.length} Produk)
                        </h3>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveMenu("catalog-master")}
                            className="neo-btn px-3 py-1 bg-[#52C498] text-[11px]"
                          >
                            Kelola Katalog
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveKpiDetail(null)}
                            className="neo-btn px-2.5 py-1 bg-white text-[11px]"
                          >
                            Tutup
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                        {[
                          "Obat Bebas",
                          "Obat Bebas Terbatas",
                          "Obat Keras (K)",
                          "Vitamin & Suplemen",
                        ].map((cat) => {
                          const catItems = medicines.filter(
                            (m) => m.category === cat,
                          );
                          return (
                            <div
                              key={cat}
                              className="p-2.5 rounded-xl bg-white border-2 border-[#111111]"
                            >
                              <p className="font-bold text-[11px] text-slate-600 truncate">
                                {cat}
                              </p>
                              <p className="text-lg font-extrabold text-[#111111]">
                                {catItems.length} SKU
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeKpiDetail === "orders" && (
                    <div className="neo-card p-4 bg-[#F8FAFC] space-y-3 t-panel-reveal">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-extrabold">
                          Rincian Pesanan Nyata ({validOrders.length} Transaksi)
                        </h3>
                        <button
                          type="button"
                          onClick={() => setActiveKpiDetail(null)}
                          className="neo-btn px-2.5 py-1 bg-white text-[11px]"
                        >
                          Tutup
                        </button>
                      </div>
                      {validOrders.length === 0 ? (
                        <p className="text-xs text-slate-600">
                          Belum ada pesanan aktif yang tercatat saat ini.
                        </p>
                      ) : (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                          {validOrders.slice(0, 6).map((ord) => (
                            <div
                              key={ord.id}
                              className="p-3 rounded-xl bg-white border-2 border-[#111111] text-xs space-y-1"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-extrabold">{ord.id}</span>
                                <span className="px-2 py-0.5 rounded-full bg-[#D1FAE5] border border-[#111111] text-[10px] font-extrabold">
                                  {ord.status}
                                </span>
                              </div>
                              <p className="font-bold text-[#006c4d]">
                                {formatRupiah(ord.total)}
                              </p>
                              <p className="text-[11px] text-slate-500 truncate">
                                {ord.address || "Alamat Pasien"}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {activeKpiDetail === "rx" && (
                    <div className="neo-card p-4 bg-[#F8FAFC] space-y-3 t-panel-reveal">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-extrabold">
                          Ringkasan Antrean Resep ({rxQueue.length} Total)
                        </h3>
                        <button
                          type="button"
                          onClick={() => setActiveKpiDetail(null)}
                          className="neo-btn px-2.5 py-1 bg-white text-[11px]"
                        >
                          Tutup
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center text-xs">
                        <div className="p-3 rounded-xl bg-[#FFD166] border-2 border-[#111111]">
                          <p className="font-bold text-center">Menunggu</p>
                          <p className="text-xl font-extrabold text-center">
                            {pendingRx}
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#52C498] border-2 border-[#111111]">
                          <p className="font-bold text-center">Disetujui</p>
                          <p className="text-xl font-extrabold text-center">
                            {approvedRx}
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#FECACA] border-2 border-[#111111]">
                          <p className="font-bold text-center">Ditolak</p>
                          <p className="text-xl font-extrabold text-center">
                            {rejectedRx}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeKpiDetail === "critical" && (
                    <div className="neo-card p-4 bg-[#FEF2F2] space-y-3 t-panel-reveal">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-extrabold">
                          Aksi Cepat Stok Kritis ({criticalStocks.length}{" "}
                          Produk)
                        </h3>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveMenu("catalog-master")}
                            className="neo-btn px-3 py-1 bg-[#52C498] text-[11px]"
                          >
                            Buka Katalog →
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveKpiDetail(null)}
                            className="neo-btn px-2.5 py-1 bg-white text-[11px]"
                          >
                            Tutup
                          </button>
                        </div>
                      </div>
                      {criticalStocks.length === 0 ? (
                        <p className="text-xs font-bold text-[#006c4d]">
                          Semua stok obat berada di atas batas kritis.
                        </p>
                      ) : (
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {criticalStocks.map((m) => (
                            <div
                              key={m.id}
                              className="p-3 rounded-xl bg-white border-2 border-[#111111] flex items-center justify-between gap-2 text-xs"
                            >
                              <div className="min-w-0">
                                <p className="font-extrabold truncate">
                                  {m.name}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  Sisa: {m.stock} unit
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setMedicines((prev) =>
                                    prev.map((item) =>
                                      item.id === m.id
                                        ? {
                                            ...item,
                                            stock:
                                              (Number(item.stock) || 0) + 10,
                                          }
                                        : item,
                                    ),
                                  );
                                  showToast(
                                    `Stok ${m.name} ditambah +10 unit.`,
                                  );
                                }}
                                className="neo-btn px-2.5 py-1 bg-[#FFD166] text-[11px] shrink-0"
                              >
                                +10 Stok
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* 3 GRAFIK DATA VARIATIF NEOBRUTALISM INTERAKTIF: BAR CHART, DONUT CHART, & LINE CHART */}
            {(() => {
              const validOrderCount = orders.filter(
                (o) => o.status !== "Dibatalkan",
              ).length;
              const barSeriesMap = {
                Harian: [
                  {
                    label: "04:00",
                    orders: 14,
                    rx: 6,
                    compliance: 98.5,
                    sla: 92,
                  },
                  {
                    label: "08:00",
                    orders: 32,
                    rx: 14,
                    compliance: 99.1,
                    sla: 95,
                  },
                  {
                    label: "12:00",
                    orders: 48,
                    rx: 22,
                    compliance: 99.4,
                    sla: 96,
                  },
                  {
                    label: "16:00",
                    orders: 42,
                    rx: 19,
                    compliance: 99.2,
                    sla: 94,
                  },
                  {
                    label: "20:00",
                    orders: 56,
                    rx: 28,
                    compliance: 99.6,
                    sla: 98,
                  },
                  {
                    label: "Kini",
                    orders: Math.max(12, validOrderCount * 4),
                    rx: Math.max(4, rxQueue.length * 2),
                    compliance: 99.5,
                    sla: 97,
                  },
                ],
                Mingguan: [
                  {
                    label: "Sen",
                    orders: 64,
                    rx: 28,
                    compliance: 98.9,
                    sla: 93,
                  },
                  {
                    label: "Sel",
                    orders: 72,
                    rx: 34,
                    compliance: 99.2,
                    sla: 95,
                  },
                  {
                    label: "Rab",
                    orders: 58,
                    rx: 24,
                    compliance: 99.0,
                    sla: 94,
                  },
                  {
                    label: "Kam",
                    orders: 86,
                    rx: 41,
                    compliance: 99.5,
                    sla: 97,
                  },
                  {
                    label: "Jum",
                    orders: 94,
                    rx: 46,
                    compliance: 99.7,
                    sla: 98,
                  },
                  {
                    label: "Sab",
                    orders: 82,
                    rx: 38,
                    compliance: 99.4,
                    sla: 96,
                  },
                  {
                    label: "Min",
                    orders: Math.max(20, 60 + validOrderCount * 3),
                    rx: Math.max(10, 22 + rxQueue.length * 2),
                    compliance: 99.5,
                    sla: 97,
                  },
                ],
                Bulanan: [
                  {
                    label: "Mg 1",
                    orders: 210,
                    rx: 92,
                    compliance: 98.8,
                    sla: 92,
                  },
                  {
                    label: "Mg 2",
                    orders: 245,
                    rx: 110,
                    compliance: 99.2,
                    sla: 95,
                  },
                  {
                    label: "Mg 3",
                    orders: 280,
                    rx: 128,
                    compliance: 99.5,
                    sla: 97,
                  },
                  {
                    label: "Mg 4",
                    orders: Math.max(250, 295 + validOrderCount * 5),
                    rx: Math.max(110, 130 + rxQueue.length * 3),
                    compliance: 99.8,
                    sla: 99,
                  },
                ],
              };
              const bars = barSeriesMap[period] || barSeriesMap.Mingguan;
              const maxBarVal = Math.max(
                ...bars.map((b) =>
                  Math.max(showBarOrders ? b.orders : 0, showBarRx ? b.rx : 0),
                ),
                1,
              );
              const stepW = Math.floor(380 / bars.length);
              const activeBar =
                selectedBarIdx !== null && bars[selectedBarIdx]
                  ? bars[selectedBarIdx]
                  : null;

              const catDefs = [
                { name: "Obat Bebas", color: "#52C498" },
                { name: "Obat Bebas Terbatas", color: "#9CD5E8" },
                { name: "Obat Keras (K)", color: "#EF4444" },
                { name: "Vitamin & Suplemen", color: "#FFD166" },
              ];
              const catStats = catDefs.map((c) => {
                const items = medicines.filter((m) => m.category === c.name);
                const totalStock = items.reduce(
                  (sum, m) => sum + (Number(m.stock) || 0),
                  0,
                );
                return { ...c, skuCount: items.length, totalStock };
              });
              const totalAllUnits = Math.max(
                1,
                catStats.reduce((sum, s) => sum + s.totalStock, 0),
              );

              const radius = 52;
              const circumference = 2 * Math.PI * radius;
              let cumulativeRatio = 0;
              const donutSegments = catStats.map((st) => {
                const ratio = st.totalStock / totalAllUnits;
                const dashLen = ratio * circumference;
                const offset = -cumulativeRatio * circumference;
                cumulativeRatio += ratio;
                return {
                  ...st,
                  ratio,
                  pct: Math.round(ratio * 100),
                  dashLen,
                  offset,
                };
              });
              const activeDonutSeg = selectedDonutCat
                ? donutSegments.find((s) => s.name === selectedDonutCat)
                : null;

              const lineStepX = Math.floor(500 / Math.max(1, bars.length - 1));
              const slaPoints = bars.map((b, i) => ({
                x: 46 + i * lineStepX,
                y: Math.round(135 - ((b.sla - 85) / 15) * 95),
                val: b.sla,
                label: b.label,
              }));
              const compPoints = bars.map((b, i) => ({
                x: 46 + i * lineStepX,
                y: Math.round(135 - ((b.compliance - 97) / 3) * 95),
                val: b.compliance,
                label: b.label,
              }));
              const activeLinePoint =
                selectedLineIdx !== null && bars[selectedLineIdx]
                  ? bars[selectedLineIdx]
                  : null;

              return (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-2xl bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111]">
                    <span className="text-xs font-extrabold text-[#111111] px-1">
                      Fokus Visualisasi Metrik:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { id: "all", label: "Semua Grafik" },
                        { id: "bar", label: "Transaksi & Resep" },
                        { id: "donut", label: "Proporsi Stok" },
                        { id: "line", label: "Tren PSEF & SLA" },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setChartFilter(tab.id)}
                          className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold border-2 transition-all ${
                            chartFilter === tab.id
                              ? "bg-[#52C498] border-[#111111] shadow-[2px_2px_0px_#111111]"
                              : "bg-[#F8FAFC] border-transparent hover:border-[#111111]"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {(chartFilter === "all" ||
                    chartFilter === "bar" ||
                    chartFilter === "donut") && (
                    <div className="grid lg:grid-cols-12 gap-5">
                      {(chartFilter === "all" || chartFilter === "bar") && (
                        <div
                          className={`${chartFilter === "bar" ? "lg:col-span-12" : "lg:col-span-7"} neo-card p-5 space-y-3.5 flex flex-col justify-between`}
                        >
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <span className="inline-block px-2 py-0.5 rounded-full bg-[#D1FAE5] border border-[#111111] text-[10px] font-extrabold mb-1">
                                  Grafik Batang Interaktif
                                </span>
                                <h2 className="text-base sm:text-lg font-extrabold">
                                  Transaksi &amp; Verifikasi Resep ({period})
                                </h2>
                              </div>
                              <div className="flex items-center gap-2 text-[11px] font-extrabold">
                                <button
                                  type="button"
                                  onClick={() => setShowBarOrders((v) => !v)}
                                  className={`px-2.5 py-1 rounded-lg border-2 border-[#111111] inline-flex items-center gap-1.5 transition-all ${
                                    showBarOrders
                                      ? "bg-[#52C498]"
                                      : "bg-slate-100 opacity-55"
                                  }`}
                                >
                                  <span className="w-2.5 h-2.5 bg-white border border-[#111111] inline-block" />
                                  Order
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setShowBarRx((v) => !v)}
                                  className={`px-2.5 py-1 rounded-lg border-2 border-[#111111] inline-flex items-center gap-1.5 transition-all ${
                                    showBarRx
                                      ? "bg-[#FFD166]"
                                      : "bg-slate-100 opacity-55"
                                  }`}
                                >
                                  <span className="w-2.5 h-2.5 bg-white border border-[#111111] inline-block" />
                                  Resep
                                </button>
                              </div>
                            </div>

                            <svg
                              viewBox="0 0 430 190"
                              shapeRendering="crispEdges"
                              className="w-full aspect-[430/190] h-auto min-h-[11rem] rounded-xl border-2 border-[#111111] bg-[#F8FAFC] touch-manipulation"
                              fill="none"
                            >
                              {[35, 70, 105, 140].map((y) => (
                                <line
                                  key={y}
                                  x1="28"
                                  y1={y}
                                  x2="416"
                                  y2={y}
                                  stroke="#CBD5E1"
                                  strokeWidth="2"
                                  strokeDasharray="4 4"
                                />
                              ))}
                              <rect
                                x="26"
                                y="18"
                                width="3"
                                height="138"
                                fill="#111111"
                              />
                              <rect
                                x="26"
                                y="153"
                                width="390"
                                height="3"
                                fill="#111111"
                              />
                              {bars.map((b, i) => {
                                const xBase = 40 + i * stepW;
                                const barW = Math.min(
                                  22,
                                  Math.floor(stepW * 0.36),
                                );
                                const hOrder = Math.max(
                                  10,
                                  Math.round((b.orders / maxBarVal) * 114),
                                );
                                const hRx = Math.max(
                                  8,
                                  Math.round((b.rx / maxBarVal) * 114),
                                );
                                const isSelected = selectedBarIdx === i;
                                return (
                                  <g
                                    key={b.label}
                                    role="button"
                                    tabIndex={0}
                                    onClick={() =>
                                      setSelectedBarIdx((prev) =>
                                        prev === i ? null : i,
                                      )
                                    }
                                    onMouseEnter={() => setSelectedBarIdx(i)}
                                    onFocus={() => setSelectedBarIdx(i)}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        setSelectedBarIdx((prev) =>
                                          prev === i ? null : i,
                                        );
                                      }
                                    }}
                                    className="cursor-pointer focus:outline-none"
                                  >
                                    <rect
                                      x={xBase - 4}
                                      y="20"
                                      width={barW * 2 + 12}
                                      height="133"
                                      fill={
                                        isSelected
                                          ? "rgba(156, 213, 232, 0.28)"
                                          : "transparent"
                                      }
                                    />
                                    {showBarOrders && (
                                      <>
                                        <rect
                                          x={xBase}
                                          y={153 - hOrder}
                                          width={barW}
                                          height={hOrder}
                                          fill={
                                            isSelected ? "#10B981" : "#52C498"
                                          }
                                          stroke="#111111"
                                          strokeWidth={
                                            isSelected ? "3.5" : "2.5"
                                          }
                                        />
                                        <rect
                                          x={xBase + 3}
                                          y={153 - hOrder + 3}
                                          width={4}
                                          height={Math.max(4, hOrder - 8)}
                                          fill="#A7F3D0"
                                        />
                                        <text
                                          x={xBase + 1}
                                          y={148 - hOrder}
                                          fontSize="8"
                                          fontWeight="900"
                                          fontFamily="monospace"
                                          fill="#111111"
                                        >
                                          {b.orders}
                                        </text>
                                      </>
                                    )}
                                    {showBarRx && (
                                      <rect
                                        x={
                                          showBarOrders
                                            ? xBase + barW + 3
                                            : xBase + Math.floor(barW / 2)
                                        }
                                        y={153 - hRx}
                                        width={barW}
                                        height={hRx}
                                        fill={
                                          isSelected ? "#F59E0B" : "#FFD166"
                                        }
                                        stroke="#111111"
                                        strokeWidth={isSelected ? "3.5" : "2.5"}
                                      />
                                    )}
                                    <text
                                      x={xBase + 2}
                                      y="172"
                                      fontSize="9"
                                      fontWeight="900"
                                      fontFamily="monospace"
                                      fill={isSelected ? "#006c4d" : "#111111"}
                                    >
                                      {b.label}
                                    </text>
                                  </g>
                                );
                              })}
                            </svg>
                          </div>

                          <div className="p-3 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] flex flex-wrap items-center justify-between gap-2 text-xs">
                            {activeBar ? (
                              <>
                                <span className="font-extrabold text-[#111111]">
                                  Titik {activeBar.label}: {activeBar.orders}{" "}
                                  Order • {activeBar.rx} Resep
                                </span>
                                <span className="font-bold text-[#006c4d]">
                                  PSEF {activeBar.compliance}% • SLA{" "}
                                  {activeBar.sla}%
                                </span>
                              </>
                            ) : (
                              <span className="text-slate-600 font-semibold">
                                Arahkan kursor atau klik batang grafik untuk
                                melihat detail transaksi &amp; resep.
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {(chartFilter === "all" || chartFilter === "donut") && (
                        <div
                          className={`${chartFilter === "donut" ? "lg:col-span-12" : "lg:col-span-5"} neo-card p-5 sm:p-6 flex flex-col justify-between gap-4`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="space-y-1">
                              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFD166] border border-[#111111] text-[10px] font-extrabold">
                                Grafik Donat Interaktif
                              </span>
                              <h2 className="text-base sm:text-lg font-extrabold">
                                Proporsi Stok &amp; Kategori Obat
                              </h2>
                            </div>
                            {selectedDonutCat && (
                              <button
                                type="button"
                                onClick={() => setSelectedDonutCat(null)}
                                className="neo-btn px-2.5 py-1 bg-white text-[11px] shrink-0"
                              >
                                Reset
                              </button>
                            )}
                          </div>

                          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center gap-4">
                            <div className="relative w-36 h-36 sm:w-40 sm:h-40 shrink-0 my-1">
                              <svg
                                viewBox="0 0 140 140"
                                className="w-full h-full -rotate-90"
                              >
                                <circle
                                  cx="70"
                                  cy="70"
                                  r={radius}
                                  fill="#F8FAFC"
                                  stroke="#111111"
                                  strokeWidth="24"
                                />
                                {donutSegments.map((seg) => {
                                  const isActive =
                                    selectedDonutCat === seg.name;
                                  const isDimmed = Boolean(
                                    selectedDonutCat && !isActive,
                                  );
                                  return (
                                    <circle
                                      key={seg.name}
                                      cx="70"
                                      cy="70"
                                      r={radius}
                                      fill="none"
                                      stroke={seg.color}
                                      strokeWidth={isActive ? "24" : "20"}
                                      strokeDasharray={`${seg.dashLen} ${circumference}`}
                                      strokeDashoffset={seg.offset}
                                      opacity={isDimmed ? 0.35 : 1}
                                      onClick={() =>
                                        setSelectedDonutCat((prev) =>
                                          prev === seg.name ? null : seg.name,
                                        )
                                      }
                                      className="cursor-pointer transition-all duration-150"
                                    />
                                  );
                                })}
                                <circle
                                  cx="70"
                                  cy="70"
                                  r="41"
                                  fill="#FFFFFF"
                                  stroke="#111111"
                                  strokeWidth="3"
                                />
                                <circle
                                  cx="70"
                                  cy="70"
                                  r="63"
                                  fill="none"
                                  stroke="#111111"
                                  strokeWidth="3"
                                />
                              </svg>
                              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-2">
                                <span className="text-xl font-extrabold text-[#111111] leading-none">
                                  {activeDonutSeg
                                    ? activeDonutSeg.totalStock
                                    : totalAllUnits}
                                </span>
                                <span className="text-[10px] font-bold text-slate-500 mt-1 leading-tight">
                                  {activeDonutSeg
                                    ? `${activeDonutSeg.pct}% • ${activeDonutSeg.skuCount} SKU`
                                    : "Total Unit"}
                                </span>
                              </div>
                            </div>

                            <div className="w-full flex-1 min-w-0 space-y-2 text-xs font-extrabold">
                              {donutSegments.map((seg) => {
                                const isActive = selectedDonutCat === seg.name;
                                return (
                                  <button
                                    key={seg.name}
                                    type="button"
                                    onClick={() =>
                                      setSelectedDonutCat((prev) =>
                                        prev === seg.name ? null : seg.name,
                                      )
                                    }
                                    className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl border-2 border-[#111111] transition-all text-left ${
                                      isActive
                                        ? "bg-[#FFD166] shadow-[2px_2px_0px_#111111]"
                                        : "bg-[#F8FAFC] hover:bg-white"
                                    }`}
                                  >
                                    <span className="flex items-center gap-2 min-w-0">
                                      <span
                                        className="w-3.5 h-3.5 border border-[#111111] shrink-0"
                                        style={{ backgroundColor: seg.color }}
                                      />
                                      <span className="truncate">
                                        {seg.name}
                                      </span>
                                    </span>
                                    <span className="shrink-0 text-[#006c4d]">
                                      {seg.totalStock} unit ({seg.pct}%)
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                          {activeDonutSeg && (
                            <div className="p-3 rounded-xl bg-[#FFD166]/35 border-2 border-[#111111] flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="font-extrabold">
                                {activeDonutSeg.name}: {activeDonutSeg.skuCount}{" "}
                                SKU ({activeDonutSeg.totalStock} unit)
                              </span>
                              <button
                                type="button"
                                onClick={() => setActiveMenu("catalog-master")}
                                className="neo-btn px-2.5 py-1 bg-white text-[11px]"
                              >
                                Lihat Katalog →
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* 3. GRAFIK GARIS INTERAKTIF */}
                  {(chartFilter === "all" || chartFilter === "line") && (
                    <div className="neo-card p-5 space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="inline-block px-2 py-0.5 rounded-full bg-[#9CD5E8] border border-[#111111] text-[10px] font-extrabold mb-1">
                            Grafik Garis Interaktif
                          </span>
                          <h2 className="text-base sm:text-lg font-extrabold">
                            Tren Kepatuhan PSEF &amp; Kecepatan Layanan (
                            {period})
                          </h2>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
                          <button
                            type="button"
                            onClick={() => setShowLineComp((v) => !v)}
                            className={`px-2.5 py-1 rounded-lg border-2 border-[#111111] inline-flex items-center gap-1.5 transition-all ${
                              showLineComp
                                ? "bg-[#D1FAE5]"
                                : "bg-slate-100 opacity-55"
                            }`}
                          >
                            <span className="w-3 h-1.5 bg-[#006c4d] border border-[#111111] inline-block" />
                            Kepatuhan PSEF (%)
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowLineSla((v) => !v)}
                            className={`px-2.5 py-1 rounded-lg border-2 border-[#111111] inline-flex items-center gap-1.5 transition-all ${
                              showLineSla
                                ? "bg-[#FCE7F3]"
                                : "bg-slate-100 opacity-55"
                            }`}
                          >
                            <span className="w-3 h-1.5 bg-[#EC4899] border border-[#111111] inline-block" />
                            Kecepatan SLA (%)
                          </button>
                        </div>
                      </div>

                      <svg
                        viewBox="0 0 600 175"
                        shapeRendering="crispEdges"
                        className="w-full aspect-[600/175] h-auto min-h-[10rem] rounded-xl border-2 border-[#111111] bg-[#F8FAFC] touch-manipulation"
                        fill="none"
                      >
                        {[35, 68, 102, 135].map((y) => (
                          <line
                            key={y}
                            x1="34"
                            y1={y}
                            x2="576"
                            y2={y}
                            stroke="#CBD5E1"
                            strokeWidth="2"
                            strokeDasharray="4 4"
                          />
                        ))}
                        <rect
                          x="32"
                          y="18"
                          width="3"
                          height="120"
                          fill="#111111"
                        />
                        <rect
                          x="32"
                          y="135"
                          width="546"
                          height="3"
                          fill="#111111"
                        />

                        {showLineComp && (
                          <polyline
                            fill="none"
                            stroke="#006c4d"
                            strokeWidth="4"
                            points={compPoints
                              .map((pt) => `${pt.x},${pt.y}`)
                              .join(" ")}
                          />
                        )}
                        {showLineSla && (
                          <polyline
                            fill="none"
                            stroke="#EC4899"
                            strokeWidth="4"
                            points={slaPoints
                              .map((pt) => `${pt.x},${pt.y}`)
                              .join(" ")}
                          />
                        )}

                        {bars.map((b, i) => {
                          const cPt = compPoints[i];
                          const sPt = slaPoints[i];
                          const isSelected = selectedLineIdx === i;
                          return (
                            <g
                              key={`node-${b.label}`}
                              role="button"
                              tabIndex={0}
                              onClick={() =>
                                setSelectedLineIdx((prev) =>
                                  prev === i ? null : i,
                                )
                              }
                              onMouseEnter={() => setSelectedLineIdx(i)}
                              onFocus={() => setSelectedLineIdx(i)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  setSelectedLineIdx((prev) =>
                                    prev === i ? null : i,
                                  );
                                }
                              }}
                              className="cursor-pointer focus:outline-none"
                            >
                              <line
                                x1={cPt.x}
                                y1="20"
                                x2={cPt.x}
                                y2="135"
                                stroke={isSelected ? "#111111" : "transparent"}
                                strokeWidth="2"
                                strokeDasharray="3 3"
                              />
                              <rect
                                x={cPt.x - 16}
                                y="20"
                                width="32"
                                height="135"
                                fill="transparent"
                              />
                              {showLineComp && (
                                <>
                                  <rect
                                    x={cPt.x - (isSelected ? 7 : 5)}
                                    y={cPt.y - (isSelected ? 7 : 5)}
                                    width={isSelected ? 14 : 10}
                                    height={isSelected ? 14 : 10}
                                    fill="#52C498"
                                    stroke="#111111"
                                    strokeWidth="2"
                                  />
                                  <text
                                    x={cPt.x - 10}
                                    y={cPt.y - 10}
                                    fontSize="8"
                                    fontWeight="900"
                                    fontFamily="monospace"
                                    fill="#006c4d"
                                  >
                                    {cPt.val}%
                                  </text>
                                </>
                              )}
                              {showLineSla && (
                                <rect
                                  x={sPt.x - (isSelected ? 6 : 4)}
                                  y={sPt.y - (isSelected ? 6 : 4)}
                                  width={isSelected ? 12 : 8}
                                  height={isSelected ? 12 : 8}
                                  fill="#FFD166"
                                  stroke="#111111"
                                  strokeWidth="2"
                                />
                              )}
                              <text
                                x={sPt.x - 10}
                                y="156"
                                fontSize="9"
                                fontWeight="900"
                                fontFamily="monospace"
                                fill={isSelected ? "#006c4d" : "#111111"}
                              >
                                {sPt.label}
                              </text>
                            </g>
                          );
                        })}
                      </svg>

                      <div className="p-3 rounded-xl bg-[#F8FAFC] border-2 border-[#111111] flex flex-wrap items-center justify-between gap-2 text-xs">
                        {activeLinePoint ? (
                          <>
                            <span className="font-extrabold text-[#111111]">
                              Periode {activeLinePoint.label}: Kepatuhan PSEF{" "}
                              {activeLinePoint.compliance}%
                            </span>
                            <span className="font-bold text-[#EC4899]">
                              Kecepatan Layanan SLA: {activeLinePoint.sla}%
                            </span>
                          </>
                        ) : (
                          <span className="text-slate-600 font-semibold">
                            Klik atau arahkan kursor ke titik grafik garis untuk
                            melihat detail persentase PSEF dan SLA.
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            <div className="neo-card p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold">
                  Peringatan Stok Kritis &amp; Kedaluwarsa
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveMenu("catalog-master")}
                  className="neo-btn px-3 py-1.5 bg-[#FFD166] text-xs"
                >
                  Kelola Semua Stok
                </button>
              </div>
              {criticalStocks.length === 0 ? (
                <p className="text-sm text-[#006c4d] font-bold">
                  Semua stok obat dalam kondisi aman.
                </p>
              ) : (
                <div className="grid sm:grid-cols-2 gap-3">
                  {criticalStocks.map((m) => (
                    <div
                      key={m.id}
                      className="p-3.5 rounded-xl bg-[#FEF2F2] border-2 border-[#111111] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="font-extrabold text-sm truncate">
                          {m.name}
                        </p>
                        <p className="text-xs text-slate-600">
                          SKU: {m.sku} • Sisa {m.stock} unit
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setMedicines((prev) =>
                            prev.map((item) =>
                              item.id === m.id
                                ? {
                                    ...item,
                                    stock: (Number(item.stock) || 0) + 10,
                                  }
                                : item,
                            ),
                          );
                          showToast(`Stok ${m.name} ditambah +10 unit.`);
                        }}
                        className="neo-btn px-3 py-1.5 bg-[#52C498] text-xs shrink-0"
                      >
                        +10 Stok
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeMenu === "users" && (
          <div className="space-y-4 t-panel-reveal">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold">
                  Manajemen Data Pengguna
                </h1>
                <p className="text-xs text-slate-600">
                  Kelola akun Super Admin, Apoteker, dan Pasien. Perubahan
                  otomatis tersinkron ke login dan portal peran.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingUser(null);
                  setUserForm({
                    name: "",
                    email: "",
                    phone: "",
                    role: "user",
                    status: "Aktif",
                    password: "",
                  });
                  setAdminFormError("");
                  setUserModalOpen(true);
                }}
                className="neo-btn px-4 py-2.5 bg-[#52C498] text-xs flex items-center gap-1.5 shrink-0"
              >
                <Icon name="plus" className="w-4 h-4" />
                Tambah Pengguna
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <Icon name="search" className="w-4 h-4" />
                </span>
                <input
                  value={userSearch}
                  onChange={(e) => {
                    setUserSearch(e.target.value);
                    setUserTablePage(1);
                  }}
                  placeholder="Cari nama, email, atau nomor HP pengguna ..."
                  className="w-full pl-10 pr-4 py-2 text-sm neo-input"
                />
              </div>
              <select
                value={userRoleFilter}
                onChange={(e) => {
                  setUserRoleFilter(e.target.value);
                  setUserTablePage(1);
                }}
                className="px-3.5 py-2 text-sm font-bold neo-input"
              >
                <option value="Semua">Semua Peran</option>
                <option value="user">Pasien</option>
                <option value="apoteker">Apoteker</option>
                <option value="superadmin">Super Admin</option>
              </select>
            </div>

            <div className="neo-card overflow-x-auto">
              <table className="w-max min-w-full text-left text-xs">
                <thead className="bg-[#9CD5E8] border-b-2 border-[#111111]">
                  <tr>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Nama Pengguna
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Email
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      No. WhatsApp
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Peran
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Status
                    </th>
                    <th className="p-3.5 font-extrabold text-right whitespace-nowrap">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-slate-200">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="p-6 text-center text-xs font-bold text-slate-500"
                      >
                        Tidak ada akun pengguna yang cocok dengan pencarian
                        Anda.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers
                      .slice((userTablePage - 1) * 6, userTablePage * 6)
                      .map((u) => {
                        const roleBadge =
                          u.role === "superadmin"
                            ? { label: "Super Admin", cls: "bg-[#FFD166]" }
                            : u.role === "apoteker"
                              ? { label: "Apoteker", cls: "bg-[#9CD5E8]" }
                              : { label: "Pasien", cls: "bg-[#D1FAE5]" };
                        const isSelf =
                          currentUser?.email?.toLowerCase() ===
                          u.email.toLowerCase();
                        return (
                          <tr key={u.email} className="hover:bg-slate-50">
                            <td className="p-3.5 font-extrabold whitespace-nowrap">
                              {u.name}
                              {isSelf && (
                                <span className="ml-2 px-2 py-0.5 rounded-full bg-[#111111] text-white text-[10px]">
                                  Aktif Anda
                                </span>
                              )}
                            </td>
                            <td className="p-3.5 font-mono whitespace-nowrap">
                              {u.email}
                            </td>
                            <td className="p-3.5 whitespace-nowrap">
                              {u.phone || "-"}
                            </td>
                            <td className="p-3.5 whitespace-nowrap">
                              <span
                                className={`px-2.5 py-0.5 rounded-full border border-[#111111] text-[11px] font-extrabold ${roleBadge.cls}`}
                              >
                                {roleBadge.label}
                              </span>
                            </td>
                            <td className="p-3.5 whitespace-nowrap">
                              <span
                                className={`px-2.5 py-0.5 rounded-full border border-[#111111] text-[11px] font-extrabold ${
                                  u.status === "Nonaktif"
                                    ? "bg-[#EF4444] text-white"
                                    : "bg-[#10B981]"
                                }`}
                              >
                                {u.status || "Aktif"}
                              </span>
                            </td>
                            <td className="p-3.5 text-right whitespace-nowrap space-x-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingUser(u);
                                  setUserForm({
                                    name: u.name || "",
                                    email: u.email || "",
                                    phone: u.phone || "",
                                    role: u.role || "user",
                                    status: u.status || "Aktif",
                                    password: "",
                                  });
                                  setAdminFormError("");
                                  setUserModalOpen(true);
                                }}
                                className="px-2.5 py-1 rounded-lg border-2 border-[#111111] bg-[#FFD166] font-extrabold"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                disabled={isSelf}
                                onClick={() =>
                                  setDeleteTarget({
                                    type: "user",
                                    id: u.email,
                                    label: `${u.name} (${u.email})`,
                                  })
                                }
                                className={`px-2.5 py-1 rounded-lg border-2 border-[#111111] font-extrabold ${
                                  isSelf
                                    ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                                    : "bg-[#EF4444] text-white"
                                }`}
                              >
                                Hapus
                              </button>
                            </td>
                          </tr>
                        );
                      })
                  )}
                </tbody>
              </table>
            </div>
            <TablePagination
              totalItems={filteredUsers.length}
              itemsPerPage={6}
              currentPage={userTablePage}
              onPageChange={setUserTablePage}
            />
          </div>
        )}

        {activeMenu === "legality" && (
          <div className="space-y-4 t-panel-reveal">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold">
                  Verifikasi Legalitas Kredensial & PSEF
                </h1>
                <p className="text-xs text-slate-600">
                  Kelola izin SIPA, STRA, SIA Apotek Mitra, dan pelaporan PSEF
                  Kemenkes RI.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingLeg(null);
                  setLegForm({
                    name: "",
                    role: "Apoteker Penanggung Jawab",
                    credentialNo: "",
                    psefStatus: "Terintegrasi Kemenkes RI",
                    status: "Menunggu",
                    expiry: "2028-12-31",
                  });
                  setAdminFormError("");
                  setLegModalOpen(true);
                }}
                className="neo-btn px-4 py-2.5 bg-[#52C498] text-xs flex items-center gap-1.5"
              >
                <Icon name="plus" className="w-4 h-4" />
                Tambah Kredensial
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <Icon name="search" className="w-4 h-4" />
                </span>
                <input
                  value={legSearch}
                  onChange={(e) => setLegSearch(e.target.value)}
                  placeholder="Cari nama apoteker, mitra, atau nomor SIPA/SIA ..."
                  className="w-full pl-10 pr-4 py-2 text-sm neo-input"
                />
              </div>
              <select
                value={legFilter}
                onChange={(e) => setLegFilter(e.target.value)}
                className="px-3.5 py-2 text-sm font-bold neo-input"
              >
                <option value="Semua">Semua Status</option>
                <option value="Menunggu">Menunggu</option>
                <option value="Terverifikasi">Terverifikasi</option>
                <option value="Ditolak">Ditolak</option>
              </select>
            </div>

            <div className="space-y-3 t-stagger">
              {filteredLeg.length === 0 ? (
                <div className="neo-card p-6 text-center text-xs font-bold text-slate-500">
                  Tidak ada kredensial legalitas yang cocok dengan pencarian
                  Anda.
                </div>
              ) : (
                filteredLeg.map((l) => (
                  <div
                    key={l.id}
                    className="neo-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-extrabold text-sm">{l.name}</h3>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border-2 border-[#111111] ${
                            l.status === "Terverifikasi"
                              ? "bg-[#10B981]"
                              : l.status === "Ditolak"
                                ? "bg-[#EF4444] text-white"
                                : "bg-[#FFD166]"
                          }`}
                        >
                          {l.status}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-slate-600">
                        {l.role} • {l.credentialNo}
                      </p>
                      <p className="text-xs text-[#006c4d] font-bold">
                        {l.psefStatus} • Berlaku s/d {l.expiry}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {l.status !== "Terverifikasi" && (
                        <button
                          onClick={() => {
                            setLegalities((prev) =>
                              prev.map((item) =>
                                item.id === l.id
                                  ? { ...item, status: "Terverifikasi" }
                                  : item,
                              ),
                            );
                            showToast(`${l.name} berhasil diverifikasi!`);
                          }}
                          className="neo-btn px-3 py-1.5 bg-[#10B981] text-xs"
                        >
                          ✓ Setujui
                        </button>
                      )}
                      <button
                        onClick={() => {
                          setEditingLeg(l);
                          setLegForm({ ...l });
                          setAdminFormError("");
                          setLegModalOpen(true);
                        }}
                        className="neo-btn px-3 py-1.5 bg-[#FFD166] text-xs"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() =>
                          setDeleteTarget({
                            type: "leg",
                            id: l.id,
                            label: l.name,
                          })
                        }
                        className="neo-btn px-3 py-1.5 bg-[#EF4444] text-white text-xs"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeMenu === "catalog-master" && (
          <div className="space-y-4 t-panel-reveal">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold">
                  Kontrol Master Katalog Obat & Stok
                </h1>
                <p className="text-xs text-slate-600">
                  Tambah, edit harga/stok, atur penguncian resep obat keras,
                  atau hapus item katalog.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingMed(null);
                  setMedForm({
                    sku: `OBT-${Math.floor(1000 + Math.random() * 9000)}`,
                    name: "",
                    pack: "Strip 10 Tablet",
                    category: "Obat Bebas",
                    bpom: "DBL2601010110A1",
                    price: 15000,
                    stock: 30,
                    pharmacyLocation: "Apotek Click.Obat Gubeng, Surabaya",
                    requiresRx: false,
                    locked: false,
                    ageGroup: "Dewasa",
                    shortDesc: "Obat terverifikasi BPOM.",
                    indication: "Membantu meringankan gejala ringan.",
                    dosage: "Sesuai aturan pakai pada kemasan.",
                    warning: "Simpan di tempat sejuk.",
                  });
                  setAdminFormError("");
                  setMedModalOpen(true);
                }}
                className="neo-btn px-4 py-2.5 bg-[#52C498] text-xs flex items-center gap-1.5"
              >
                <Icon name="plus" className="w-4 h-4" />
                Tambah Obat Baru
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <Icon name="search" className="w-4 h-4" />
                </span>
                <input
                  value={medSearch}
                  onChange={(e) => {
                    setMedSearch(e.target.value);
                    setMedTablePage(1);
                  }}
                  placeholder="Cari nama obat, SKU, atau nomor izin BPOM ..."
                  className="w-full pl-10 pr-4 py-2 text-sm neo-input"
                />
              </div>
              <select
                value={medCatFilter}
                onChange={(e) => {
                  setMedCatFilter(e.target.value);
                  setMedTablePage(1);
                }}
                className="px-3.5 py-2 text-sm font-bold neo-input"
              >
                <option value="Semua">Semua Golongan</option>
                <option value="Obat Bebas">Obat Bebas</option>
                <option value="Obat Bebas Terbatas">Obat Bebas Terbatas</option>
                <option value="Obat Keras (K)">Obat Keras (K)</option>
                <option value="Vitamin & Suplemen">Vitamin & Suplemen</option>
              </select>
            </div>

            <div className="neo-card overflow-x-auto">
              <table className="w-max min-w-full text-left text-xs">
                <thead className="bg-[#9CD5E8] border-b-2 border-[#111111]">
                  <tr>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Nama Obat &amp; SKU
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Golongan
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      No. BPOM
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Harga &amp; Stok
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Penguncian
                    </th>
                    <th className="p-3.5 font-extrabold text-right whitespace-nowrap">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-slate-200">
                  {filteredMeds.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="p-6 text-center text-xs font-bold text-slate-500"
                      >
                        Tidak ada produk obat yang cocok dengan filter atau
                        pencarian.
                      </td>
                    </tr>
                  ) : (
                    filteredMeds
                      .slice((medTablePage - 1) * 6, medTablePage * 6)
                      .map((m) => (
                        <tr key={m.id} className="hover:bg-slate-50">
                          <td className="p-3.5 whitespace-nowrap">
                            <span className="font-extrabold">{m.name}</span>
                            <span className="ml-2 text-[11px] text-slate-500">
                              (SKU: {m.sku} • {m.pack})
                            </span>
                          </td>
                          <td className="p-3.5 font-bold whitespace-nowrap">
                            {m.category}
                          </td>
                          <td className="p-3.5 font-mono whitespace-nowrap">
                            {m.bpom}
                          </td>
                          <td className="p-3.5 whitespace-nowrap">
                            <span className="font-extrabold text-[#006c4d]">
                              {formatRupiah(m.price)}
                            </span>
                            <span
                              className={`ml-2 text-[11px] font-bold ${m.stock <= 15 ? "text-[#EF4444]" : "text-slate-500"}`}
                            >
                              • Stok: {m.stock}
                            </span>
                          </td>
                          <td className="p-3.5 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border border-[#111111] whitespace-nowrap ${
                                m.locked
                                  ? "bg-[#EF4444] text-white"
                                  : "bg-[#10B981]"
                              }`}
                            >
                              {m.locked ? "Terkunci (Resep)" : "Bebas Jual"}
                            </span>
                          </td>
                          <td className="p-3.5 text-right whitespace-nowrap space-x-2">
                            <button
                              onClick={() => {
                                setEditingMed(m);
                                setMedForm({ ...m });
                                setAdminFormError("");
                                setMedModalOpen(true);
                              }}
                              className="px-2.5 py-1 rounded-lg border-2 border-[#111111] bg-[#FFD166] font-extrabold"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() =>
                                setDeleteTarget({
                                  type: "med",
                                  id: m.id,
                                  label: m.name,
                                })
                              }
                              className="px-2.5 py-1 rounded-lg border-2 border-[#111111] bg-[#EF4444] text-white font-extrabold"
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))
                  )}
                </tbody>
              </table>
            </div>
            <TablePagination
              totalItems={filteredMeds.length}
              itemsPerPage={6}
              currentPage={medTablePage}
              onPageChange={setMedTablePage}
            />
          </div>
        )}

        {activeMenu === "security-logs" && (
          <div className="space-y-4 t-panel-reveal">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold">
                  Log Aktivitas & Keamanan Admin
                </h1>
                <p className="text-xs text-slate-600">
                  Audit perubahan harga, persetujuan resep, dan deteksi akses
                  tidak sah.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingLog(null);
                  setLogForm({
                    actor: "Super Admin (admin@gmail.com)",
                    activity: "",
                    ip: "103.45.12.88",
                    status: "Berhasil",
                  });
                  setAdminFormError("");
                  setLogModalOpen(true);
                }}
                className="neo-btn px-4 py-2.5 bg-[#52C498] text-xs flex items-center gap-1.5"
              >
                <Icon name="plus" className="w-4 h-4" />
                Log Manual
              </button>
            </div>

            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                <Icon name="search" className="w-4 h-4" />
              </span>
              <input
                value={logSearch}
                onChange={(e) => {
                  setLogSearch(e.target.value);
                  setLogTablePage(1);
                }}
                placeholder="Cari pengguna, aktivitas, atau status log ..."
                className="w-full pl-10 pr-4 py-2 text-sm neo-input"
              />
            </div>

            <div className="neo-card overflow-x-auto">
              <table className="w-max min-w-full text-left text-xs">
                <thead className="bg-[#FFD166] border-b-2 border-[#111111]">
                  <tr>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Pengguna
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Aktivitas
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Alamat IP
                    </th>
                    <th className="p-3.5 font-extrabold whitespace-nowrap">
                      Status
                    </th>
                    <th className="p-3.5 font-extrabold text-right whitespace-nowrap">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-slate-200">
                  {filteredLogs.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="p-6 text-center text-xs font-bold text-slate-500"
                      >
                        Tidak ada log keamanan yang cocok dengan pencarian Anda.
                      </td>
                    </tr>
                  ) : (
                    filteredLogs
                      .slice((logTablePage - 1) * 6, logTablePage * 6)
                      .map((l) => (
                        <tr key={l.id} className="hover:bg-slate-50">
                          <td className="p-3.5 font-bold whitespace-nowrap">
                            <span>{l.actor}</span>
                            <span className="ml-2 text-[11px] text-slate-500">
                              ({l.time})
                            </span>
                          </td>
                          <td className="p-3.5 whitespace-nowrap">
                            {l.activity}
                          </td>
                          <td className="p-3.5 font-mono whitespace-nowrap">
                            {l.ip}
                          </td>
                          <td className="p-3.5 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border border-[#111111] whitespace-nowrap ${
                                l.status === "Diblokir"
                                  ? "bg-[#EF4444] text-white"
                                  : "bg-[#10B981]"
                              }`}
                            >
                              {l.status}
                            </span>
                          </td>
                          <td className="p-3.5 text-right whitespace-nowrap space-x-2">
                            <button
                              onClick={() => {
                                setEditingLog(l);
                                setLogForm({ ...l });
                                setAdminFormError("");
                                setLogModalOpen(true);
                              }}
                              className="px-2.5 py-1 rounded-lg border-2 border-[#111111] bg-[#FFD166] font-extrabold"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() =>
                                setDeleteTarget({
                                  type: "log",
                                  id: l.id,
                                  label: l.activity,
                                })
                              }
                              className="px-2.5 py-1 rounded-lg border-2 border-[#111111] bg-[#EF4444] text-white font-extrabold"
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))
                  )}
                </tbody>
              </table>
            </div>
            <TablePagination
              totalItems={filteredLogs.length}
              itemsPerPage={6}
              currentPage={logTablePage}
              onPageChange={setLogTablePage}
            />
          </div>
        )}

        {activeMenu === "omnichannel" && (
          <div className="space-y-4 t-panel-reveal">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold">
                  Integrasi Omnichannel & Edukasi
                </h1>
                <p className="text-xs text-slate-600">
                  Kelola endpoint WhatsApp Telefarmasi, SatuSehat Kemenkes, dan
                  CMS Edukasi.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingOmni(null);
                  setOmniForm({
                    channelName: "",
                    platform: "",
                    endpoint: "https://api.clickobat.id/...",
                    status: "Aktif",
                    syncCount: "0/hari",
                  });
                  setAdminFormError("");
                  setOmniModalOpen(true);
                }}
                className="neo-btn px-4 py-2.5 bg-[#52C498] text-xs flex items-center gap-1.5"
              >
                <Icon name="plus" className="w-4 h-4" />
                Tambah Channel Integrasi
              </button>
            </div>

            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                <Icon name="search" className="w-4 h-4" />
              </span>
              <input
                value={omniSearch}
                onChange={(e) => setOmniSearch(e.target.value)}
                placeholder="Cari nama channel atau platform ..."
                className="w-full pl-10 pr-4 py-2 text-sm neo-input"
              />
            </div>

            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-4 sm:gap-5 t-stagger">
              {filteredOmni.length === 0 ? (
                <div className="sm:col-span-2 neo-card p-6 text-center text-xs font-bold text-slate-500">
                  Tidak ada channel omnichannel yang cocok dengan pencarian
                  Anda.
                </div>
              ) : (
                filteredOmni.map((o) => (
                  <div
                    key={o.id}
                    className="neo-card p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <h3 className="font-extrabold text-sm">
                          {o.channelName}
                        </h3>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border-2 border-[#111111] ${
                            o.status === "Aktif"
                              ? "bg-[#10B981]"
                              : "bg-slate-200"
                          }`}
                        >
                          {o.status}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-[#006c4d]">
                        {o.platform}
                      </p>
                      <p className="text-xs font-mono text-slate-500 break-all">
                        {o.endpoint}
                      </p>
                      <p className="text-xs font-semibold">
                        Trafik: {o.syncCount}
                      </p>
                    </div>
                    <div className="flex justify-end gap-2 pt-2 border-t-2 border-slate-100">
                      <button
                        onClick={() => {
                          setEditingOmni(o);
                          setOmniForm({ ...o });
                          setAdminFormError("");
                          setOmniModalOpen(true);
                        }}
                        className="neo-btn px-3 py-1.5 bg-[#FFD166] text-xs"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() =>
                          setDeleteTarget({
                            type: "omni",
                            id: o.id,
                            label: o.channelName,
                          })
                        }
                        className="neo-btn px-3 py-1.5 bg-[#EF4444] text-white text-xs"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeMenu === "admin-settings" && (
          <div className="neo-card p-6 space-y-5 t-panel-reveal">
            <h1 className="text-2xl font-extrabold">
              Pengaturan Sistem Super Admin
            </h1>
            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-extrabold mb-1">
                  Nama Platform
                </label>
                <input
                  value={adminSettings.platformName}
                  onChange={(e) =>
                    setAdminSettings({
                      ...adminSettings,
                      platformName: e.target.value,
                    })
                  }
                  className="w-full max-w-md px-3.5 py-2 neo-input"
                />
              </div>
              <label className="flex items-center gap-2.5 font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={adminSettings.psefAutoReport}
                  onChange={(e) =>
                    setAdminSettings({
                      ...adminSettings,
                      psefAutoReport: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-[#52C498]"
                />
                Pelaporan Otomatis Distribusi PSEF Kemenkes RI
              </label>
              <label className="flex items-center gap-2.5 font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={adminSettings.strictRxLock}
                  onChange={(e) =>
                    setAdminSettings({
                      ...adminSettings,
                      strictRxLock: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-[#52C498]"
                />
                Kunci Checkout Obat Keras Sebelum Verifikasi Apoteker
              </label>
            </div>

            <div className="pt-4 border-t-2 border-slate-200 flex flex-wrap gap-3">
              <button
                onClick={() => showToast("Pengaturan pusat berhasil disimpan!")}
                className="neo-btn px-5 py-2.5 bg-[#52C498] text-xs"
              >
                Simpan Pengaturan
              </button>
              <button
                onClick={onResetAll}
                className="neo-btn px-5 py-2.5 bg-[#FFD166] text-xs"
              >
                Reset Semua Data ke Default
              </button>
            </div>
          </div>
        )}
      </section>

      {/* MODALS SUPER ADMIN */}
      <Modal
        open={userModalOpen}
        onClose={() => setUserModalOpen(false)}
        title={
          editingUser
            ? `Edit Pengguna: ${editingUser.name}`
            : "Tambah Pengguna Baru"
        }
      >
        <form noValidate onSubmit={saveUser} className="space-y-3 text-sm">
          {adminFormError && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] border-2 border-[#EF4444] text-xs font-bold text-[#EF4444]">
              {adminFormError}
            </div>
          )}
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Nama Lengkap
            </label>
            <input
              required
              value={userForm.name}
              onChange={(e) =>
                setUserForm({ ...userForm, name: e.target.value })
              }
              className="w-full px-3 py-2 neo-input"
              placeholder="apt. Ryu Hasan, S.Farm."
            />
            <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
              Wajib diisi nama lengkap pengguna.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">Email</label>
              <input
                required
                type="email"
                value={userForm.email}
                onChange={(e) =>
                  setUserForm({ ...userForm, email: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
                placeholder="cihuy@yahoo.co.id"
              />
              <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
                Wajib format email aktif &amp; unik.
              </p>
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                No. WhatsApp/HP
              </label>
              <input
                value={userForm.phone}
                onChange={(e) =>
                  setUserForm({ ...userForm, phone: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
                placeholder="0838xxxxxxxx"
              />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Peran (Role)
              </label>
              <select
                value={userForm.role}
                onChange={(e) =>
                  setUserForm({ ...userForm, role: e.target.value })
                }
                className="w-full px-3 py-2 neo-input font-bold"
              >
                <option value="user">Pasien (User)</option>
                <option value="apoteker">Apoteker</option>
                <option value="superadmin">Super Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Status Akun
              </label>
              <select
                value={userForm.status}
                onChange={(e) =>
                  setUserForm({ ...userForm, status: e.target.value })
                }
                className="w-full px-3 py-2 neo-input font-bold"
              >
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">Nonaktif</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              {editingUser
                ? "Kata Sandi Baru (Kosongkan jika tetap)"
                : "Kata Sandi"}
            </label>
            <input
              required={!editingUser}
              type="password"
              value={userForm.password}
              onChange={(e) =>
                setUserForm({ ...userForm, password: e.target.value })
              }
              className="w-full px-3 py-2 neo-input"
              placeholder="Minimal 6 karakter"
            />
            <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
              {editingUser
                ? "Kosongkan jika sandi tetap; minimal 6 karakter bila diubah."
                : "Wajib diisi minimal 6 karakter."}
            </p>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setUserModalOpen(false)}
              className="neo-btn px-4 py-2 bg-white text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="neo-btn px-5 py-2 bg-[#52C498] text-xs"
            >
              Simpan Pengguna
            </button>
          </div>
        </form>
      </Modal>
      <Modal
        open={legModalOpen}
        onClose={() => setLegModalOpen(false)}
        title={
          editingLeg
            ? "Edit Kredensial Legalitas"
            : "Tambah Kredensial Legalitas"
        }
      >
        <form
          noValidate
          onSubmit={saveLegality}
          className="space-y-3.5 text-sm"
        >
          {adminFormError && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] border-2 border-[#EF4444] text-xs font-bold text-[#EF4444]">
              {adminFormError}
            </div>
          )}
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Nama Apoteker/Apotek Mitra
            </label>
            <input
              required
              value={legForm.name}
              onChange={(e) => setLegForm({ ...legForm, name: e.target.value })}
              className="w-full px-3 py-2 neo-input"
            />
            <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
              Wajib diisi nama apoteker atau apotek mitra.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Peran/Jenis Fasilitas
              </label>
              <input
                value={legForm.role}
                onChange={(e) =>
                  setLegForm({ ...legForm, role: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Status Verifikasi
              </label>
              <select
                value={legForm.status}
                onChange={(e) =>
                  setLegForm({ ...legForm, status: e.target.value })
                }
                className="w-full px-3 py-2 neo-input font-bold"
              >
                <option value="Menunggu">Menunggu</option>
                <option value="Terverifikasi">Terverifikasi</option>
                <option value="Ditolak">Ditolak</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Nomor SIPA/STRA/SIA
            </label>
            <input
              required
              value={legForm.credentialNo}
              onChange={(e) =>
                setLegForm({ ...legForm, credentialNo: e.target.value })
              }
              className="w-full px-3 py-2 neo-input"
            />
            <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
              Wajib diisi nomor SIPA, STRA, atau SIA.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Status PSEF Kemenkes
              </label>
              <input
                value={legForm.psefStatus}
                onChange={(e) =>
                  setLegForm({ ...legForm, psefStatus: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Masa Berlaku
              </label>
              <input
                type="date"
                value={legForm.expiry}
                onChange={(e) =>
                  setLegForm({ ...legForm, expiry: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setLegModalOpen(false)}
              className="neo-btn px-4 py-2 bg-white text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="neo-btn px-5 py-2 bg-[#52C498] text-xs"
            >
              Simpan Kredensial
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={medModalOpen}
        onClose={() => setMedModalOpen(false)}
        title={
          editingMed
            ? `Edit Obat: ${editingMed.name}`
            : "Tambah Obat Baru ke Master Katalog"
        }
      >
        <form noValidate onSubmit={saveMedicine} className="space-y-3 text-sm">
          {adminFormError && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] border-2 border-[#EF4444] text-xs font-bold text-[#EF4444]">
              {adminFormError}
            </div>
          )}
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Nama Obat
              </label>
              <input
                required
                value={medForm.name}
                onChange={(e) =>
                  setMedForm({ ...medForm, name: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
              <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
                Wajib diisi nama produk obat.
              </p>
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">SKU</label>
              <input
                required
                value={medForm.sku}
                onChange={(e) =>
                  setMedForm({ ...medForm, sku: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
              <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
                Wajib diisi kode SKU unik.
              </p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Golongan Obat
              </label>
              <select
                value={medForm.category}
                onChange={(e) => {
                  const cat = e.target.value;
                  const isHard = cat === "Obat Keras (K)";
                  setMedForm({
                    ...medForm,
                    category: cat,
                    locked: isHard,
                    requiresRx: isHard,
                  });
                }}
                className="w-full px-3 py-2 neo-input font-bold"
              >
                <option value="Obat Bebas">Obat Bebas</option>
                <option value="Obat Bebas Terbatas">Obat Bebas Terbatas</option>
                <option value="Obat Keras (K)">Obat Keras (K)</option>
                <option value="Vitamin & Suplemen">Vitamin & Suplemen</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                No. Izin Edar BPOM
              </label>
              <input
                required
                value={medForm.bpom}
                onChange={(e) =>
                  setMedForm({ ...medForm, bpom: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Harga (Rp)
              </label>
              <input
                required
                min={0}
                type="number"
                value={medForm.price}
                onChange={(e) =>
                  setMedForm({
                    ...medForm,
                    price:
                      e.target.value === ""
                        ? ""
                        : Math.max(0, Number(e.target.value)),
                  })
                }
                className="w-full px-3 py-2 neo-input"
              />
              <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
                Wajib angka ≥ 0.
              </p>
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">Stok</label>
              <input
                required
                min={0}
                type="number"
                value={medForm.stock}
                onChange={(e) =>
                  setMedForm({
                    ...medForm,
                    stock:
                      e.target.value === ""
                        ? ""
                        : Math.max(0, Number(e.target.value)),
                  })
                }
                className="w-full px-3 py-2 neo-input"
              />
              <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
                Wajib angka ≥ 0.
              </p>
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Target Usia
              </label>
              <select
                value={medForm.ageGroup}
                onChange={(e) =>
                  setMedForm({ ...medForm, ageGroup: e.target.value })
                }
                className="w-full px-3 py-2 neo-input font-bold"
              >
                <option value="Remaja">Remaja</option>
                <option value="Dewasa">Dewasa</option>
                <option value="Lansia">Lansia</option>
              </select>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Kemasan (Pack)
              </label>
              <input
                required
                value={medForm.pack}
                onChange={(e) =>
                  setMedForm({ ...medForm, pack: e.target.value })
                }
                placeholder="Strip 10 Tablet"
                className="w-full px-3 py-2 neo-input"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Lokasi Apotek
              </label>
              <input
                required
                value={medForm.pharmacyLocation}
                onChange={(e) =>
                  setMedForm({ ...medForm, pharmacyLocation: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Deskripsi Singkat
            </label>
            <textarea
              rows={3}
              value={medForm.shortDesc}
              onChange={(e) =>
                setMedForm({ ...medForm, shortDesc: e.target.value })
              }
              placeholder="Tuliskan deskripsi lengkap manfaat dan kegunaan obat ..."
              className="w-full px-3 py-2 neo-input resize-y"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Indikasi &amp; Manfaat
              </label>
              <textarea
                rows={2}
                value={medForm.indication || ""}
                onChange={(e) =>
                  setMedForm({ ...medForm, indication: e.target.value })
                }
                className="w-full px-3 py-2 neo-input resize-y"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Komposisi &amp; Dosis
              </label>
              <textarea
                rows={2}
                value={medForm.dosage || ""}
                onChange={(e) =>
                  setMedForm({ ...medForm, dosage: e.target.value })
                }
                className="w-full px-3 py-2 neo-input resize-y"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Peringatan Pemakaian
            </label>
            <textarea
              rows={2}
              value={medForm.warning || ""}
              onChange={(e) =>
                setMedForm({ ...medForm, warning: e.target.value })
              }
              className="w-full px-3 py-2 neo-input resize-y"
            />
          </div>
          <label className="flex items-center gap-2 font-bold text-xs cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={medForm.locked}
              onChange={(e) =>
                setMedForm({
                  ...medForm,
                  locked: e.target.checked,
                  requiresRx: e.target.checked,
                })
              }
              className="w-4 h-4 accent-[#EF4444]"
            />
            Kunci Obat (Wajib Resep & Persetujuan Apoteker)
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setMedModalOpen(false)}
              className="neo-btn px-4 py-2 bg-white text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="neo-btn px-5 py-2 bg-[#52C498] text-xs"
            >
              Simpan Obat
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={logModalOpen}
        onClose={() => setLogModalOpen(false)}
        title={editingLog ? "Edit Log Keamanan" : "Catat Log Keamanan Baru"}
      >
        <form noValidate onSubmit={saveLog} className="space-y-3 text-sm">
          {adminFormError && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] border-2 border-[#EF4444] text-xs font-bold text-[#EF4444]">
              {adminFormError}
            </div>
          )}
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Pengguna
            </label>
            <input
              required
              value={logForm.actor}
              onChange={(e) =>
                setLogForm({ ...logForm, actor: e.target.value })
              }
              className="w-full px-3 py-2 neo-input"
            />
            <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
              Wajib diisi nama atau email pengguna.
            </p>
          </div>
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Aktivitas/Kejadian
            </label>
            <textarea
              required
              rows={3}
              value={logForm.activity}
              onChange={(e) =>
                setLogForm({ ...logForm, activity: e.target.value })
              }
              className="w-full px-3 py-2 neo-input resize-y"
              placeholder="Jelaskan detail aktivitas atau kejadian keamanan ..."
            />
            <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
              Wajib diisi untuk pencatatan log audit keamanan.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Alamat IP
              </label>
              <input
                value={logForm.ip}
                onChange={(e) => setLogForm({ ...logForm, ip: e.target.value })}
                className="w-full px-3 py-2 neo-input"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Status
              </label>
              <select
                value={logForm.status}
                onChange={(e) =>
                  setLogForm({ ...logForm, status: e.target.value })
                }
                className="w-full px-3 py-2 neo-input font-bold"
              >
                <option value="Berhasil">Berhasil</option>
                <option value="Terverifikasi">Terverifikasi</option>
                <option value="Diblokir">Diblokir</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setLogModalOpen(false)}
              className="neo-btn px-4 py-2 bg-white text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="neo-btn px-5 py-2 bg-[#52C498] text-xs"
            >
              Simpan Log
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={omniModalOpen}
        onClose={() => setOmniModalOpen(false)}
        title={
          editingOmni
            ? "Edit Integrasi Omnichannel"
            : "Tambah Integrasi Omnichannel"
        }
      >
        <form noValidate onSubmit={saveOmni} className="space-y-3 text-sm">
          {adminFormError && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] border-2 border-[#EF4444] text-xs font-bold text-[#EF4444]">
              {adminFormError}
            </div>
          )}
          <div>
            <label className="block text-xs font-extrabold mb-1">
              Nama Channel
            </label>
            <input
              required
              value={omniForm.channelName}
              onChange={(e) =>
                setOmniForm({ ...omniForm, channelName: e.target.value })
              }
              className="w-full px-3 py-2 neo-input"
            />
            <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
              Wajib diisi nama kanal integrasi.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Platform
              </label>
              <input
                required
                value={omniForm.platform}
                onChange={(e) =>
                  setOmniForm({ ...omniForm, platform: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Status
              </label>
              <select
                value={omniForm.status}
                onChange={(e) =>
                  setOmniForm({ ...omniForm, status: e.target.value })
                }
                className="w-full px-3 py-2 neo-input font-bold"
              >
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">Nonaktif</option>
              </select>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Endpoint URL
              </label>
              <input
                required
                value={omniForm.endpoint}
                onChange={(e) =>
                  setOmniForm({ ...omniForm, endpoint: e.target.value })
                }
                className="w-full px-3 py-2 neo-input"
              />
              <p className="text-[11px] font-semibold text-slate-500 mt-1 text-justify">
                Wajib URL endpoint valid (https://...).
              </p>
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Trafik/Sinkronisasi
              </label>
              <input
                value={omniForm.syncCount}
                onChange={(e) =>
                  setOmniForm({ ...omniForm, syncCount: e.target.value })
                }
                placeholder="Cth: 120/hari"
                className="w-full px-3 py-2 neo-input"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOmniModalOpen(false)}
              className="neo-btn px-4 py-2 bg-white text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="neo-btn px-5 py-2 bg-[#52C498] text-xs"
            >
              Simpan Channel
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        itemName={deleteTarget?.label || ""}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
