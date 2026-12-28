/**
 * XESTUS | Citizen Reading Suite: Audio Reader ("শুনুন"), Reading Progress, A-/A+ Font & Saved Document Checklists
 * 100% Client-Side, Zero External Dependencies, AdSense & Privacy Safe.
 */
(function () {
    "use strict";

    function initReadingProgressAndFont(isGuidePage) {
        if (!isGuidePage) return;

        // 1. Slim Top Reading Progress Bar (GPU scaleX, 0 CLS)
        if (!document.getElementById("xestusReadingProgress")) {
            const prog = document.createElement("div");
            prog.id = "xestusReadingProgress";
            prog.setAttribute("aria-hidden", "true");
            prog.style.cssText = "position:fixed;top:0;left:0;width:100%;height:3px;z-index:99998;transform-origin:left center;transform:scaleX(0);background:linear-gradient(90deg,#10b981,#06b6d4);pointer-events:none;transition:transform 0.08s linear;";
            document.body.appendChild(prog);

            const updateProg = () => {
                const docH = document.documentElement.scrollHeight - window.innerHeight;
                const ratio = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
                prog.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
            };
            window.addEventListener("scroll", updateProg, { passive: true });
            updateProg();
        }

        // 2. Saved Font Scale Control
        const FONT_KEY = "xestus_reader_font_pct";
        const mainEl = document.querySelector("main") || document.querySelector("article") || document.body;
        function applyFontScale(pct) {
            const clamped = Math.max(90, Math.min(125, Number(pct) || 100));
            mainEl.style.fontSize = clamped + "%";
            try { localStorage.setItem(FONT_KEY, String(clamped)); } catch (_) {}
            return clamped;
        }
        try {
            const savedPct = localStorage.getItem(FONT_KEY);
            if (savedPct) applyFontScale(savedPct);
        } catch (_) {}

        window.__xestusReaderFont = {
            get: () => { try { return Number(localStorage.getItem(FONT_KEY) || 100); } catch (_) { return 100; } },
            step: (delta) => applyFontScale(window.__xestusReaderFont.get() + delta)
        };
    }

    function initCitizenChecklists() {
        const path = (window.location.pathname || "").toLowerCase();
        if (!path.includes("/digital-seva/")) return;

        const SCHEME_CHECKLISTS = {
            "lakshmir-bhandar": {
                title: "Lakshmir Bhandar Document Checklist",
                items: [
                    "Swasthya Sathi Card copy (or eligible applicant household ID)",
                    "Aadhaar Card linked with mobile number & bank NPCI DBT",
                    "Single-holder Bank Passbook (IFSC & Account No. clearly visible)",
                    "SC / ST Caste Certificate (if applying for enhanced ₹1,200/month tier)",
                    "2 recent colour passport-size photographs + self-declaration"
                ]
            },
            "krishak-bandhu": {
                title: "Krishak Bandhu Application Document Checklist",
                items: [
                    "Latest digitally signed Land RoR / Parcha (BanglarBhumi Khatian)",
                    "Aadhaar Card (with NPCI DBT seeding active in bank)",
                    "Voter ID Card (mandatory for WB beneficiary verification)",
                    "Active Bank Passbook front page copy (IFSC & Account clear)",
                    "Active Aadhaar-linked mobile number for OTP verification"
                ]
            },
            "svmcm-scholarship": {
                title: "SVMCM Scholarship Submission Checklist",
                items: [
                    "Last Qualifying Exam Marksheet (both sides scanned PDF)",
                    "Current Course Admission Receipt / Bonafide Certificate",
                    "Family Income Certificate (BDO / SDO / Municipality ≤ ₹2.5L/yr)",
                    "Aadhaar Card + Domicile Certificate / Ration / Voter ID",
                    "Bank Passbook copy (Student's own NPCI-seeded account)"
                ]
            },
            "banglarbhumi": {
                title: "BanglarBhumi Khatian / Mutation Verification Checklist",
                items: [
                    "Exact District, Block & Mouza (J.L. No.) details",
                    "Khatian Number and/or Dag (Plot) Number from deed/old parcha",
                    "Registered Sale Deed / Gift Deed scan (for Mutation / Conversion)",
                    "Up-to-date Khajna (Land Revenue) e-Receipt",
                    "Mobile OTP login ready for banglarbhumi.gov.in citizen portal"
                ]
            },
            "wb-bharosa-prakalpa": {
                title: "WB Yuva / Bharosa Scheme Document Checklist",
                items: [
                    "Madhyamik / Class 10 Admit Card or Certificate (Age proof)",
                    "Aadhaar Card + Bank Passbook seeded with DBT",
                    "Highest Educational Qualification Marksheet / Certificate",
                    "Passport Photo (20–50KB) & White Paper Signature (10–20KB)",
                    "Verify official portal ends with .gov.in before submission"
                ]
            }
        };

        const slug = Object.keys(SCHEME_CHECKLISTS).find((k) => path.includes("/" + k));
        if (!slug) return;
        const spec = SCHEME_CHECKLISTS[slug];
        const anchor = document.querySelector("main") || document.querySelector("article");
        if (!anchor) return;
        const containerTarget = anchor.querySelector(":scope > div[style*='max-width']") || anchor;
        const voiceBar = document.getElementById("xestusVoiceBar");
        const insertTarget = (voiceBar && voiceBar.parentNode) ? voiceBar : (containerTarget.querySelector(".alert-box, h1, h2") || containerTarget.firstElementChild);

        const STORE_KEY = "xestus_chk_" + slug;
        let checkedSet = {};
        try { checkedSet = JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {}; } catch (_) {}

        let box = document.getElementById("xestusCitizenChecklist");
        if (box && box.dataset.xchkInit === "1") return;

        if (!box) {
            box = document.createElement("section");
            box.id = "xestusCitizenChecklist";
            box.setAttribute("aria-label", spec.title);
            box.style.cssText = "margin:16px 0 22px;padding:16px 18px;border-radius:14px;border:1px solid rgba(16,185,129,0.32);background:rgba(16,185,129,0.06);";

            box.innerHTML = [
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px;">',
                '  <strong style="font-size:15px;color:var(--text-primary,#f8fafc);">✅ ' + spec.title + '</strong>',
                '  <div style="display:flex;align-items:center;gap:8px;">',
                '    <span id="xestusChkProgress" style="font-size:12px;font-weight:800;padding:3px 10px;border-radius:999px;background:rgba(16,185,129,0.16);color:#34d399;border:1px solid rgba(16,185,129,0.35);">0 / ' + spec.items.length + ' Ready</span>',
                '    <button type="button" id="xestusChkPrintBtn" style="padding:4px 10px;border-radius:8px;border:1px solid rgba(56,189,248,0.4);background:rgba(56,189,248,0.1);color:var(--cyan-bright,#38bdf8);font-size:12px;font-weight:700;cursor:pointer;">🖨 Print / Save PDF</button>',
                '  </div>',
                '</div>',
                '<div id="xestusChkList" style="display:grid;grid-template-columns:1fr;gap:8px;">' +
                spec.items.map((txt, idx) => {
                    const isCh = !!checkedSet[idx];
                    return '<label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;font-size:13.5px;line-height:1.45;color:var(--text-secondary,#cbd5e1);"><input type="checkbox" data-chk-idx="' + idx + '" ' + (isCh ? 'checked' : '') + ' style="margin-top:3px;accent-color:#10b981;width:16px;height:16px;flex-shrink:0;"><span>' + txt + '</span></label>';
                }).join("") +
                '</div>'
            ].join("");

            if (voiceBar && voiceBar.parentNode) {
                voiceBar.parentNode.insertBefore(box, voiceBar.nextSibling);
            } else if (insertTarget && insertTarget.parentNode) {
                insertTarget.parentNode.insertBefore(box, insertTarget);
            } else {
                containerTarget.insertBefore(box, containerTarget.firstChild);
            }
        } else {
            box.querySelectorAll('input[type="checkbox"][data-chk-idx]').forEach((cb) => {
                cb.checked = !!checkedSet[cb.getAttribute("data-chk-idx")];
            });
        }
        box.dataset.xchkInit = "1";

        function refreshBadge() {
            const count = box.querySelectorAll('input[type="checkbox"]:checked').length;
            const prog = document.getElementById("xestusChkProgress");
            if (prog) prog.textContent = count + " / " + spec.items.length + " Ready";
        }
        refreshBadge();

        box.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
            cb.addEventListener("change", () => {
                const i = cb.getAttribute("data-chk-idx");
                checkedSet[i] = cb.checked;
                try { localStorage.setItem(STORE_KEY, JSON.stringify(checkedSet)); } catch (_) {}
                refreshBadge();
            });
        });

        document.getElementById("xestusChkPrintBtn")?.addEventListener("click", () => {
            try { window.print(); } catch (_) {}
        });
    }

    function initVoiceReader() {
        const path = window.location.pathname || "";
        // Activate on individual Digital Seva guide pages & Blog article pages (exclude root hub indexes if short)
        const isGuidePage = /\/(digital-seva|blog)\/[^/]+/.test(path) && !/\/(digital-seva|blog)\/?$/.test(path);
        initReadingProgressAndFont(isGuidePage);

        if (!isGuidePage) return;
        let bar = document.getElementById("xestusVoiceBar");
        if (bar && bar.dataset.xvrInit === "1") return;
        {
            const hasSpeech = typeof window !== "undefined" && ("speechSynthesis" in window) && typeof SpeechSynthesisUtterance !== "undefined";
            const mainEl = document.querySelector("main") || document.querySelector("article") || document.body;
            const innerContainer = mainEl.querySelector(":scope > div[style*='max-width']") || mainEl;
            const heroEnd = mainEl.querySelector(".article-meta, .meta-pills, h1");

            if (!bar) {
                bar = document.createElement("div");
                bar.id = "xestusVoiceBar";
                bar.setAttribute("aria-label", "Reading Tools and Audio Guide");
                bar.style.cssText = [
                    "display:flex",
                    "flex-wrap:wrap",
                    "align-items:center",
                    "justify-content:space-between",
                    "gap:10px",
                    "margin:14px 0 18px",
                    "padding:10px 14px",
                    "border-radius:12px",
                    "background:rgba(6, 182, 212, 0.08)",
                    "border:1px solid rgba(6, 182, 212, 0.3)",
                    "font-size:13px",
                    "color:var(--text-primary, #e2e8f0)"
                ].join(";");

                bar.innerHTML = [
                    '<div style="display:flex;align-items:center;gap:8px;font-weight:600;">',
                    '  <span style="font-size:16px;" aria-hidden="true">🔊</span>',
                    '  <span id="xvrLabel">Reader Tools (বাংলা / EN Audio &amp; Text Size)</span>',
                    '</div>',
                    '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">',
                    '  <button type="button" id="xvrFontDecBtn" aria-label="Decrease Font Size" style="padding:4px 9px;border-radius:7px;border:1px solid rgba(148,163,184,0.35);background:transparent;color:inherit;font-weight:700;font-size:12px;cursor:pointer;">A-</button>',
                    '  <button type="button" id="xvrFontIncBtn" aria-label="Increase Font Size" style="padding:4px 9px;border-radius:7px;border:1px solid rgba(148,163,184,0.35);background:transparent;color:inherit;font-weight:700;font-size:12px;cursor:pointer;">A+</button>',
                    (hasSpeech ? '  <span id="xvrStatus" style="font-size:12px;color:#94a3b8;">Ready</span>' : ''),
                    (hasSpeech ? '  <button type="button" id="xvrPlayBtn" style="padding:6px 12px;border-radius:8px;border:none;background:#06b6d4;color:#04111c;font-weight:700;font-size:12px;cursor:pointer;">▶ শুনুন / Play</button>' : ''),
                    (hasSpeech ? '  <button type="button" id="xvrPauseBtn" style="display:none;padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);background:transparent;color:inherit;font-weight:600;font-size:12px;cursor:pointer;">⏸ Pause</button>' : ''),
                    (hasSpeech ? '  <button type="button" id="xvrStopBtn" style="display:none;padding:6px 10px;border-radius:8px;border:1px solid rgba(239,68,68,0.4);background:rgba(239,68,68,0.1);color:#f87171;font-weight:600;font-size:12px;cursor:pointer;">■ Stop</button>' : ''),
                    '</div>'
                ].join("");

                if (heroEnd && heroEnd.parentNode) {
                    heroEnd.parentNode.insertBefore(bar, heroEnd.nextSibling);
                } else {
                    innerContainer.insertBefore(bar, innerContainer.firstChild);
                }
            }
            bar.dataset.xvrInit = "1";

            document.getElementById("xvrFontDecBtn")?.addEventListener("click", () => window.__xestusReaderFont?.step(-8));
            document.getElementById("xvrFontIncBtn")?.addEventListener("click", () => window.__xestusReaderFont?.step(8));

            initCitizenChecklists();
            if (!hasSpeech) {
                const sb = document.getElementById("xvrStatus");
                const pb = document.getElementById("xvrPlayBtn");
                if (sb) sb.style.display = "none";
                if (pb) pb.style.display = "none";
                return;
            }

        // Collect readable text blocks from the main guide
        const rawBlocks = Array.from(mainEl.querySelectorAll("h1, h2, h3, p, li"))
            .filter((el) => {
                if (el.closest("header.site-header, footer, nav, .related-box, .checklist-container, .faq-accordion, #xestusCitizenChecklist")) return false;
                const txt = (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
                return txt.length >= 18;
            })
            .map((el) => (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim());

        const blocks = [];
        const seen = new Set();
        for (const t of rawBlocks) {
            if (!seen.has(t)) { seen.add(t); blocks.push(t); }
        }
        const playBtn = document.getElementById("xvrPlayBtn");
        const pauseBtn = document.getElementById("xvrPauseBtn");
        const stopBtn = document.getElementById("xvrStopBtn");
        const statusEl = document.getElementById("xvrStatus");
        if (blocks.length < 3 && playBtn) {
            playBtn.style.display = "none";
            if (statusEl) statusEl.style.display = "none";
            return;
        }

        let index = 0;
        let active = false;
        let paused = false;

        function resetUI(msg) {
            active = false;
            paused = false;
            index = 0;
            playBtn.style.display = "inline-block";
            playBtn.textContent = "▶ শুনুন / Play";
            pauseBtn.style.display = "none";
            stopBtn.style.display = "none";
            statusEl.textContent = msg || "Ready";
        }

        function speakNext() {
            if (!active || paused) return;
            if (index >= blocks.length) {
                resetUI("Finished");
                return;
            }
            const text = blocks[index];
            const utt = new SpeechSynthesisUtterance(text);
            const hasBengali = /[\u0980-\u09FF]/.test(text);
            utt.lang = hasBengali ? "bn-IN" : "en-IN";
            utt.rate = 0.96;

            statusEl.textContent = "Reading section " + (index + 1) + " of " + blocks.length + "...";
            utt.onend = function () {
                if (!active || paused) return;
                index++;
                speakNext();
            };
            utt.onerror = function () {
                resetUI("Voice unavailable on device");
            };
            window.speechSynthesis.speak(utt);
        }

        playBtn.addEventListener("click", function () {
            if (paused) {
                window.speechSynthesis.resume();
                paused = false;
                playBtn.style.display = "none";
                pauseBtn.style.display = "inline-block";
                return;
            }
            window.speechSynthesis.cancel();
            active = true;
            paused = false;
            index = 0;
            playBtn.style.display = "none";
            pauseBtn.style.display = "inline-block";
            stopBtn.style.display = "inline-block";
            speakNext();
        });

        pauseBtn.addEventListener("click", function () {
            if (!active) return;
            window.speechSynthesis.pause();
            paused = true;
            playBtn.style.display = "inline-block";
            playBtn.textContent = "▶ Resume";
            pauseBtn.style.display = "none";
            statusEl.textContent = "Paused";
        });

        stopBtn.addEventListener("click", function () {
            window.speechSynthesis.cancel();
            resetUI("Stopped");
        });

        window.addEventListener("beforeunload", function () {
            try { window.speechSynthesis.cancel(); } catch (_) {}
        });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initVoiceReader);
    } else {
        initVoiceReader();
    }
})();
