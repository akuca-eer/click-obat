import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// ATUR TANGGAL & JAM KEDALUWARSA DI SINI (Format: YYYY-MM-DDTHH:MM:SS)
const EXPIRE_DATE = new Date("2026-01-01T00:00:00+07:00");

function RootWrapper() {
  const isExpired = new Date() > EXPIRE_DATE;

  if (isExpired) {
    return (
      <div className="min-h-[100dvh] w-full flex items-center justify-center bg-[#F8FAFC] text-[#111111] p-4 sm:p-6 font-sans">
        <div className="max-w-md w-full bg-white border-2 border-[#111111] rounded-2xl shadow-[6px_6px_0px_#111111] p-6 sm:p-8 text-center space-y-5">
          {/* Badge Status */}
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFD166] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] text-xs font-extrabold tracking-wide uppercase">
              <span className="w-2.5 h-2.5 rounded-full bg-[#DE5556] border border-[#111111]" />
              Akses Demo Ditutup Bosq!
            </span>
          </div>

          {/* Ikon Neobrutalism */}
          <div className="w-20 h-20 mx-auto rounded-2xl bg-[#DE5556] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] flex items-center justify-center">
            <svg
              className="w-10 h-10 text-[#111111]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>

          {/* Judul & Pesan */}
          <div className="space-y-2">
            <p className="text-sm text-[#334155] font-medium leading-relaxed">
              Waktu akses pratinjau link ini udah habis nih. Gas chat Developer
              aja kalau masih butuh akses atau info lanjutannya!
            </p>
          </div>
          {/* Footer Info */}
          <div className="pt-2">
            {/* <div className="inline-block px-4 py-2 rounded-xl bg-[#52C498] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] text-xs font-bold text-[#111111]">
              Stitch • Google Gemini • GitHub • Vercel
            </div> */}
            <a
              href="https://wa.me/6283833606649"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 rounded-xl bg-[#52C498] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] text-xs font-bold no-underline hover:no-underline text-[#111111]"
            >
              Chat Developer
            </a>
          </div>
        </div>
      </div>
    );
  }

  return <App />;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RootWrapper />
  </StrictMode>,
);
