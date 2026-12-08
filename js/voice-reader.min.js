/**
 * XESTUS | 1-Click Bengali & English Citizen Voice Reader ("শুনুন")
 * 100% Client-Side Web Speech API reader for citizen scheme & troubleshooting guides.
 * Gracefully hides itself when browser SpeechSynthesis is unavailable.
 */
(function () {
    "use strict";

    if (typeof window === "undefined" || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
        return;
    }

    function initVoiceReader() {
        const path = window.location.pathname || "";
        // Activate on individual Digital Seva guide pages & Blog article pages (exclude root hub indexes if short)
        const isGuidePage = /\/(digital-seva|blog)\/[^/]+/.test(path) && !/\/(digital-seva|blog)\/?$/.test(path);
        if (!isGuidePage) return;
        if (document.getElementById("xestusVoiceBar")) return;

        const mainEl = document.querySelector("main") || document.querySelector("article") || document.body;
        const heroEnd = mainEl.querySelector(".article-meta, .meta-pills, .seva-hero-section, header, h1");
        if (!heroEnd) return;

        // Collect readable text blocks from the main guide
        const rawBlocks = Array.from(mainEl.querySelectorAll("h1, h2, h3, p, li"))
            .filter((el) => {
                if (el.closest("header.site-header, footer, nav, .related-box, .checklist-container, .faq-accordion")) return false;
                const txt = (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
                return txt.length >= 18;
            })
            .map((el) => (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim());

        // Deduplicate nested p inside li, keep manageable queue
        const blocks = [];
        const seen = new Set();
        for (const t of rawBlocks) {
            if (!seen.has(t)) {
                seen.add(t);
                blocks.push(t);
            }
        }
        if (blocks.length < 3) return;

        const bar = document.createElement("div");
        bar.id = "xestusVoiceBar";
        bar.setAttribute("aria-label", "Audio Guide Reader");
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
            '  <span id="xvrLabel">Listen to This Guide (বাংলা / English Audio)</span>',
            '</div>',
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">',
            '  <span id="xvrStatus" style="font-size:12px;color:#94a3b8;">Ready</span>',
            '  <button type="button" id="xvrPlayBtn" style="padding:6px 12px;border-radius:8px;border:none;background:#06b6d4;color:#04111c;font-weight:700;font-size:12px;cursor:pointer;">▶ শুনুন / Play</button>',
            '  <button type="button" id="xvrPauseBtn" style="display:none;padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);background:transparent;color:inherit;font-weight:600;font-size:12px;cursor:pointer;">⏸ Pause</button>',
            '  <button type="button" id="xvrStopBtn" style="display:none;padding:6px 10px;border-radius:8px;border:1px solid rgba(239,68,68,0.4);background:rgba(239,68,68,0.1);color:#f87171;font-weight:600;font-size:12px;cursor:pointer;">■ Stop</button>',
            '</div>'
        ].join("");

        heroEnd.parentNode.insertBefore(bar, heroEnd.nextSibling);

        const playBtn = document.getElementById("xvrPlayBtn");
        const pauseBtn = document.getElementById("xvrPauseBtn");
        const stopBtn = document.getElementById("xvrStopBtn");
        const statusEl = document.getElementById("xvrStatus");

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

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initVoiceReader);
    } else {
        initVoiceReader();
    }
})();
