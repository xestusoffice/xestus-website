/**
 * XESTUS AI Assistant & Floating Follow Widget
 * Version: 1.0.0
 * 
 * Features:
 * - Unified floating widget container (.xestus-floating-assistant) anchored in bottom-right viewport.
 * - Follow button permanently attached directly ABOVE the AI assistant launcher.
 * - Grounded knowledge base covering all XESTUS services, Digital Seva, projects, products, lab, FAQ, contact.
 * - Actionable responses with deep-link navigation buttons to page sections (#digital-services, #services, #portfolio, etc.).
 * - Chat history, typing indicator, auto-expanding textarea, Enter to send, Shift+Enter for newline.
 * - Provider abstraction for future remote LLM backend connectivity without UI rewrite.
 * - 100% Trilingual & 3-Theme compatible (Day, Night, Eye Protection).
 */

"use strict";

(function () {
    // =========================================================================
    // 1. KNOWLEDGE BASE & INTENT RETRIEVAL MESH
    // =========================================================================
    const xestusKnowledgeBase = {
        about: {
            keywords: ["about", "what is xestus", "who is xestus", "portal", "overview", "who are you", "mission", "vision", "origin", "company"],
            title: "About XESTUS",
            summary: "XESTUS (xestus.in) is an independent citizen informational portal and browser utility hub created by Sudip Khatua in West Bengal, India. It combines 100% client-side tools (no server uploads) with verified step-by-step West Bengal & Indian government scheme guides.",
            actions: [
                { label: "Read About Page →", route: "/about.html" },
                { label: "Open Digital Seva Hub →", target: "#digital-services" }
            ]
        },
        digitalSeva: {
            keywords: ["digital seva", "digital help", "services", "what do you do", "government portal", "citizen", "scheme", "ration", "aadhaar", "pan", "passport", "edistrict", "banglarbhumi", "svmcm", "lakshmir bhandar", "krishak bandhu", "bharsha", "yuva shakti", "farmer id"],
            title: "XESTUS Digital Seva & Citizen Guides",
            summary: "Our Digital Seva hub documents official eligibility rules, required documents, anti-scam warnings, and direct .gov.in links for:\n• **Farmer & Land Records**: BanglarBhumi Khatian/Dag lookup, AgriStack Farmer ID, Krishak Bandhu\n• **Welfare & Student Schemes**: Lakshmir Bhandar, Annapurna fact-check, SVMCM Scholarship, Yuvasree (Employment Bank) & Unverified BHARSHA notice\n• **Govt Jobs & Exams**: WBPSC Clerkship, WB Police, Railway RRB, WBSETCL, and SSC OTR portal directories.",
            actions: [
                { label: "Open Digital Seva Directory →", route: "/digital-seva/" },
                { label: "Check Eligibility Matcher →", route: "/tools/student/eligibility-matcher/" }
            ]
        },
        tools: {
            keywords: ["tools", "xestus tools", "free tools", "photo resizer", "pdf compressor", "json formatter", "jwt", "base64", "hash generator", "password generator", "uuid", "image tools", "pdf tools", "calculator", "emi", "gst", "salary", "omr", "resume"],
            title: "Free 100% Client-Side Browser Tools",
            summary: "All 30+ utilities on XESTUS execute completely inside your browser memory with zero file uploads:\n• **Exam & Document Prep**: 20–50KB Photo/Signature Resizer, PDF Compressor (<100KB/200KB), PDF Merge, Image to PDF, Digital OMR Mock Sheet\n• **Finance & Student Calculators**: Exam Age Cutoff Calculator, In-Hand Salary Calculator, GST Calculator, WB Student Credit Card EMI, CGPA Converter\n• **Office & Developer**: Resume Builder, GST Invoice Generator, Code Studio & Compiler, JSON Formatter.",
            actions: [
                { label: "Browse All Free Tools →", route: "/tools/" },
                { label: "Exam Photo Resizer →", route: "/tools/image/image-resizer/" }
            ]
        },
        compiler: {
            keywords: ["compiler", "code", "python", "javascript", "c++", "html", "code visualizer", "study", "programming"],
            title: "Interactive Online Code Compiler",
            summary: "Practice Python, JavaScript, C, C++, and HTML/CSS right in your browser using the XESTUS Online Code Compiler & Step-by-Step Code Visualizer—zero sign-up or local setup required.",
            actions: [
                { label: "Open Code Compiler →", route: "/compiler/" },
                { label: "Open Code Visualizer →", route: "/tools/developer/code-visualizer/" }
            ]
        },
        bharsha: {
            keywords: ["bharsha scheme", "wb bharsha", "bharsha", "bharosa", "bhorsha", "1277/dys", "bharsha.wb.gov.in", "youth allowance", "bekar bhata"],
            title: "WB BHARSHA / Bharosa Claims — Unverified Status Notice",
            summary: "Circulated claims citing Notification **1277/DYS/1S-03/2026**, portal `bharsha.wb.gov.in`, `1 Jan 2027` dates, `Dec 5 BDO camps`, or `₹1,500/₹2,000` tiers remain **UNVERIFIED** because no primary government-hosted PDF on `.gov.in` / `wb.gov.in` confirms them.\n• **Verified Official Youth Scheme**: For active West Bengal unemployment assistance (`₹1,500/month`, Class 8th pass+, age `18–45`), consult official Department of Labour portal **employmentbankwb.gov.in** (**Yuvasree**).\n• **Cyber Safety**: Never share Aadhaar, bank details, or OTPs on third-party `.co.in`/`.com` blogs.",
            actions: [
                { label: "Read BHARSHA Verification Notice →", route: "/digital-seva/wb-bharosa-prakalpa/" },
                { label: "Verified Yuvasree Guide →", route: "/digital-seva/wb-yuva-shakti/" },
                { label: "Read Verification Checklist →", route: "/blog/wb-bharsha-prakalpa-gazette-verification-guide/" }
            ]
        },
        scamSafety: {
            keywords: ["scam", "fraud", "fake website", "apk", "official", "gov.in", "verify website", "dbt", "npci"],
            title: "Official Portal Verification & Cyber Safety",
            summary: "Authentic Government of India and West Bengal portals end in **.gov.in** or **.nic.in**. Never install forwarded .apk files from WhatsApp/Telegram, never pay UPI processing fees to receive scheme payouts, and never share bank OTPs or UPI PINs. Report cyber fraud immediately via **1930** or cybercrime.gov.in.",
            actions: [
                { label: "Read Anti-Scam Defense Guide →", route: "/blog/fake-govt-scheme-website-scam-prevention/" },
                { label: "Fix NPCI Aadhaar DBT Mapping →", route: "/blog/npci-aadhaar-dbt-seeding-status-fix-guide/" }
            ]
        },
        founder: {
            keywords: ["founder", "sudip", "sudip khatua", "who made xestus", "author", "owner", "publisher"],
            title: "Founder & Independent Publisher",
            summary: "XESTUS is independently created and maintained by **Sudip Khatua** (West Bengal, India), focused on transparent .gov.in scheme documentation, anti-scam literacy, and fast zero-upload web tools.",
            actions: [
                { label: "About XESTUS & Editorial Policy →", route: "/about.html" },
                { label: "Connect on LinkedIn ↗", url: "https://www.linkedin.com/in/sudip-khatua-16bb07354" }
            ]
        },
        contact: {
            keywords: ["contact", "email", "touch", "feedback", "correction", "report", "support", "help", "inquiry"],
            title: "Contact & Editorial Correction Desk",
            summary: "Found an outdated circular date, broken official portal link, or want to request a new browser tool?\n• **Email**: xestus.office@gmail.com\n• **Contact Form**: Submit feedback or correction requests directly on our Contact page.",
            actions: [
                { label: "Open Contact Page →", route: "/contact.html" },
                { label: "Go to Contact Form →", target: "#contact" }
            ]
        },
        faq: {
            keywords: ["faq", "questions", "frequently asked questions", "free", "privacy", "safe", "cost"],
            title: "Frequently Asked Questions",
            summary: "• **Is XESTUS free?** Yes—100% free with zero sign-up.\n• **Are uploaded photos or PDFs stored?** Never. All image resizing, PDF merging/compression, and calculators run locally inside your browser.\n• **Are you a government website?** No—XESTUS is an independent informational directory linking to official .gov.in portals.",
            actions: [
                { label: "View Full FAQ Section →", target: "#faq" },
                { label: "Read Disclaimer →", route: "/disclaimer.html" }
            ]
        }
    };

    // =========================================================================
    // 2. CONVERSATION INTENT MATCHER
    // =========================================================================
    function matchIntent(query) {
        const cleanQuery = (query || "").toLowerCase().trim();
        if (!cleanQuery) return null;

        // Greetings
        if (/^(hi|hello|hey|namaste|good morning|good afternoon|good evening|holla|hii|helo)\b/i.test(cleanQuery)) {
            return {
                title: "Hello!",
                summary: "Welcome to XESTUS! I can help you find verified West Bengal & Indian Digital Seva guides, official .gov.in portals, and 100% private browser utilities (photo resizer, PDF compressor, calculators, or code compiler).",
                actions: [
                    { label: "Open Digital Seva Hub →", route: "/digital-seva/" },
                    { label: "Explore 30+ Free Tools →", route: "/tools/" },
                    { label: "Contact Us →", target: "#contact" }
                ]
            };
        }

        // Thanks
        if (/^(thanks|thank you|dhanyawad|shukriya|great|awesome|helpful)\b/i.test(cleanQuery)) {
            return {
                title: "You're very welcome!",
                summary: "Happy to help! Let me know if you need any government scheme checklists, document prep tools, or calculators.",
                actions: [
                    { label: "Browse All Articles →", route: "/blog/" },
                    { label: "Send Feedback →", target: "#contact" }
                ]
            };
        }

        let bestMatch = null;
        let highestScore = 0;

        for (const [key, item] of Object.entries(xestusKnowledgeBase)) {
            let score = 0;
            for (const kw of item.keywords) {
                if (cleanQuery === kw) {
                    score += 15;
                } else if (cleanQuery.includes(kw)) {
                    score += kw.length > 4 ? 6 : 3;
                }
            }
            if (score > highestScore) {
                highestScore = score;
                bestMatch = item;
            }
        }

        if (highestScore >= 6 && bestMatch) {
            return bestMatch;
        }

        // Check if query is about official portal verification or safety
        if (/official\b|gov\.in|genuine|fake website|scam|verify website|হ্যাক|প্রতারণা/i.test(cleanQuery)) {
            return {
                title: "Official Portal Verification & Safety",
                summary: "All genuine Government of India and West Bengal citizen portals end in **.gov.in** or **.nic.in** with cryptographic HTTPS encryption. Never enter OTPs, bank passwords, or PINs on third-party websites or unofficial forms. For cyber fraud, call **1930** immediately.",
                actions: [
                    { label: "Open Scam Defense Hub ↗", target: "#digital-services" },
                    { label: "Explore Verified Gateways →", target: "#digital-services" }
                ]
            };
        }

        // Search Grounded Digital Seva Data Store
        if (window.XESTUS_DIGITAL_SEVA_DATA) {
            const services = window.XESTUS_DIGITAL_SEVA_DATA.getServices();
            let matchedService = null;
            let topSevaScore = 0;

            const qTokens = cleanQuery.split(/\s+/).filter(t => t.length > 1);

            for (const s of services) {
                let sScore = 0;
                const nameEn = (s.service_name.en || "").toLowerCase();
                const nameBn = (s.service_name.bn || "").toLowerCase();
                const intentTags = (s.intent_tags || []).map(t => t.toLowerCase());

                if (nameEn.includes(cleanQuery) || nameBn.includes(cleanQuery)) sScore += 50;
                if (intentTags.some(t => t.includes(cleanQuery) || cleanQuery.includes(t))) sScore += 40;

                for (const tok of qTokens) {
                    if (nameEn.includes(tok) || nameBn.includes(tok)) sScore += 15;
                    if (intentTags.some(t => t.includes(tok))) sScore += 12;
                }

                if (sScore > topSevaScore) {
                    topSevaScore = sScore;
                    matchedService = s;
                }
            }

            if (topSevaScore >= 12 && matchedService) {
                const sName = matchedService.service_name.en;
                const sAuth = matchedService.authority;
                const sUrl = matchedService.official_apply_url || matchedService.official_homepage || "";
                const fee = matchedService.application_fee?.en || "Free / Standard Government Fee";
                const docs = matchedService.required_documents?.en ? matchedService.required_documents.en.slice(0, 3).join("; ") : "Identity & address proof";

                return {
                    title: `${sName} (${matchedService.government_level})`,
                    summary: `**Authority**: ${sAuth}\n**Official Fee**: ${fee}\n**Documents usually needed**: ${docs}.\n\n*Safety Advisory*: XESTUS is an independent informational portal. Always verify the latest official circular and submit forms directly on the .gov.in gateway.`,
                    actions: [
                        { label: `Open Digital Seva Hub →`, target: "#digital-services" },
                        ...(sUrl ? [{ label: `Open Official Portal ↗`, url: sUrl }] : []),
                        { label: `Report Outdated Info →`, target: "#contact" }
                    ]
                };
            }
        }

        if (highestScore >= 3 && bestMatch) {
            return bestMatch;
        }

        // Default Fallback
        return {
            title: "XESTUS Guidance",
            summary: "I don't have verified information about that specific query yet. You can browse our Digital Seva directory, open our free browser tools, or write to us if a scheme guide is missing.",
            actions: [
                { label: "Open Digital Seva Hub →", route: "/digital-seva/" },
                { label: "Explore Free Tools →", route: "/tools/" },
                { label: "Contact Desk →", target: "#contact" }
            ]
        };
    }

    // =========================================================================
    // 3. FLOATING ASSISTANT UI CONTROLLER
    // =========================================================================
    let isChatOpen = false;
    let messageHistory = [];

    const STORAGE_KEY_FOLLOW = "xestus_following";
    const STORAGE_KEY_CHAT = "xestus_ai_chat_history";

    function initFloatingAssistant() {
        const floatingContainer = document.querySelector(".xestus-floating-assistant");
        const followBtn = document.getElementById("floatingFollowBtn");
        const launcherBtn = document.getElementById("aiLauncherBtn");
        const chatPanel = document.getElementById("aiChatPanel");
        const closeBtn = document.getElementById("aiChatCloseBtn");
        const clearBtn = document.getElementById("aiChatClearBtn");
        const messagesContainer = document.getElementById("aiChatMessages");
        const inputField = document.getElementById("aiChatInput");
        const sendBtn = document.getElementById("aiChatSendBtn");
        const communityModal = document.getElementById("communityModal");
        const communityModalClose = document.getElementById("communityModalCloseBtn");
        const communityModalBackdrop = document.getElementById("communityModalBackdrop");

        if (!floatingContainer || !launcherBtn || !chatPanel) {
            return;
        }

        // ---------------------------------------------------------------------
        // A. Follow Button Handler (Directly Above AI Launcher)
        // ---------------------------------------------------------------------
        function isFollowingState() {
            if (localStorage.getItem(STORAGE_KEY_FOLLOW) === "true") return true;
            try {
                const raw = localStorage.getItem("xestus_following_subscriber");
                if (raw) {
                    const p = JSON.parse(raw);
                    return !!(p && (p.following || p.email));
                }
            } catch (_) {}
            return false;
        }

        function updateFollowBtnState() {
            if (!followBtn) return;
            const isFollowing = isFollowingState();
            const fNum = (typeof window.__xestusFollowersCount === "number" && window.__xestusFollowersCount >= 0)
                ? " (" + Number(window.__xestusFollowersCount).toLocaleString("en-IN") + ")"
                : "";
            if (isFollowing) {
                followBtn.classList.add("following");
                followBtn.setAttribute("aria-pressed", "true");
                followBtn.innerHTML = `
                    <i data-lucide="check" class="follow-icon"></i>
                    <span>Following ✓${fNum}</span>
                `;
            } else {
                followBtn.classList.remove("following");
                followBtn.setAttribute("aria-pressed", "false");
                followBtn.innerHTML = `
                    <i data-lucide="user-plus" class="follow-icon"></i>
                    <span>Follow XESTUS${fNum}</span>
                `;
            }
            if (window.lucide && typeof window.lucide.createIcons === "function") {
                try { window.lucide.createIcons(); } catch (e) {}
            }
        }

        window.addEventListener("xestus:follow-changed", updateFollowBtnState);
        window.addEventListener("xestus:stats-updated", updateFollowBtnState);

        if (followBtn) {
            updateFollowBtnState();
            followBtn.addEventListener("click", (e) => {
                e.preventDefault();
                const isCurrentlyFollowing = isFollowingState();
                if (!isCurrentlyFollowing) {
                    localStorage.setItem(STORAGE_KEY_FOLLOW, "true");
                    try {
                        localStorage.setItem("xestus_following_subscriber", JSON.stringify({ following: true, followedAt: new Date().toISOString() }));
                    } catch (_) {}
                    if (typeof window.xestusSendFollowAction === "function") {
                        window.xestusSendFollowAction("follow");
                    }
                    window.dispatchEvent(new CustomEvent("xestus:follow-changed", { detail: { following: true } }));
                    updateFollowBtnState();
                    // Open Community Modal Dialog
                    if (communityModal) {
                        communityModal.removeAttribute("inert");
                        communityModal.classList.add("is-open");
                        communityModal.setAttribute("aria-hidden", "false");
                        document.body.classList.add("modal-open");
                    }
                } else {
                    // Open Community channels
                    if (communityModal) {
                        communityModal.removeAttribute("inert");
                        communityModal.classList.add("is-open");
                        communityModal.setAttribute("aria-hidden", "false");
                        document.body.classList.add("modal-open");
                    }
                }
            });
        }

        function closeCommunityModal() {
            if (!communityModal) return;
            communityModal.setAttribute("inert", "");
            communityModal.classList.remove("is-open");
            communityModal.setAttribute("aria-hidden", "true");
            document.body.classList.remove("modal-open");
        }

        if (communityModalClose) communityModalClose.addEventListener("click", closeCommunityModal);
        if (communityModalBackdrop) communityModalBackdrop.addEventListener("click", closeCommunityModal);

        // ---------------------------------------------------------------------
        // B. Chat Open / Close / Toggle
        // ---------------------------------------------------------------------
        function openChat() {
            if (typeof window.XESTUS_LOAD_DIGITAL_SEVA === "function") {
                window.XESTUS_LOAD_DIGITAL_SEVA();
            }
            isChatOpen = true;
            chatPanel.removeAttribute("inert");
            chatPanel.classList.add("is-open");
            chatPanel.setAttribute("aria-hidden", "false");
            launcherBtn.classList.add("is-active");
            launcherBtn.setAttribute("aria-expanded", "true");

            if (messageHistory.length === 0) {
                renderGreeting();
            }

            setTimeout(() => {
                if (inputField) inputField.focus();
                scrollToBottom();
            }, 100);
        }

        function closeChat() {
            isChatOpen = false;
            chatPanel.setAttribute("inert", "");
            chatPanel.classList.remove("is-open");
            chatPanel.setAttribute("aria-hidden", "true");
            launcherBtn.classList.remove("is-active");
            launcherBtn.setAttribute("aria-expanded", "false");
            launcherBtn.focus();
        }

        launcherBtn.addEventListener("click", () => {
            if (isChatOpen) {
                closeChat();
            } else {
                openChat();
            }
        });

        if (closeBtn) {
            closeBtn.addEventListener("click", closeChat);
        }

        // Global ESC key listener for floating assistant & community modal
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                if (isChatOpen) {
                    closeChat();
                }
                if (communityModal && communityModal.classList.contains("is-open")) {
                    closeCommunityModal();
                }
            }
        });

        // ---------------------------------------------------------------------
        // C. Chat Rendering & Messages
        // ---------------------------------------------------------------------
        function scrollToBottom() {
            if (messagesContainer) {
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }
        }

        function renderGreeting() {
            if (!messagesContainer) return;
            messagesContainer.innerHTML = "";

            const greetingHtml = `
                <div class="ai-message ai-message-bot">
                    <div class="ai-avatar">
                        <i data-lucide="bot"></i>
                    </div>
                    <div class="ai-bubble">
                        <div class="ai-bubble-text">
                            <strong>Hi! I'm XESTUS Portal Assistant 👋</strong><br>
                            How can I help you today? Ask about any West Bengal scheme, .gov.in safety check, or choose a quick topic below:
                        </div>
                        <div class="ai-quick-actions">
                            <button type="button" class="ai-chip-btn" data-query="Digital Seva">🏛️ Digital Seva</button>
                            <button type="button" class="ai-chip-btn" data-query="Free Tools">🛠️ Free Tools</button>
                            <button type="button" class="ai-chip-btn" data-query="Code Compiler">💻 Code Compiler</button>
                            <button type="button" class="ai-chip-btn" data-query="BHARSHA Scheme">📋 WB BHARSHA Notice</button>
                            <button type="button" class="ai-chip-btn" data-query="Scam Safety">🛡️ Scam Safety</button>
                            <button type="button" class="ai-chip-btn" data-query="Founder">👤 About</button>
                            <button type="button" class="ai-chip-btn" data-query="FAQ">❓ FAQ</button>
                            <button type="button" class="ai-chip-btn" data-query="Contact">📩 Contact</button>
                        </div>
                    </div>
                </div>
            `;

            messagesContainer.innerHTML = greetingHtml;
            wireQuickActionButtons();
            if (window.lucide && typeof window.lucide.createIcons === "function") {
                try { window.lucide.createIcons(); } catch (e) {}
            }
        }

        function appendUserMessage(text) {
            if (!messagesContainer || !text) return;
            const msgEl = document.createElement("div");
            msgEl.className = "ai-message ai-message-user";
            msgEl.innerHTML = `
                <div class="ai-bubble">
                    <div class="ai-bubble-text">${escapeHtml(text)}</div>
                </div>
            `;
            messagesContainer.appendChild(msgEl);
            scrollToBottom();
        }

        function appendTypingIndicator() {
            if (!messagesContainer) return null;
            const typingEl = document.createElement("div");
            typingEl.className = "ai-message ai-message-bot ai-typing-indicator-row";
            typingEl.id = "aiTypingIndicator";
            typingEl.innerHTML = `
                <div class="ai-avatar"><i data-lucide="bot"></i></div>
                <div class="ai-bubble ai-typing-bubble">
                    <span class="ai-typing-dot"></span>
                    <span class="ai-typing-dot"></span>
                    <span class="ai-typing-dot"></span>
                </div>
            `;
            messagesContainer.appendChild(typingEl);
            if (window.lucide && typeof window.lucide.createIcons === "function") {
                try { window.lucide.createIcons(); } catch (e) {}
            }
            scrollToBottom();
            return typingEl;
        }

        function removeTypingIndicator() {
            const typingEl = document.getElementById("aiTypingIndicator");
            if (typingEl) typingEl.remove();
        }

        function appendBotResponse(intentResult) {
            removeTypingIndicator();
            if (!messagesContainer || !intentResult) return;

            const msgEl = document.createElement("div");
            msgEl.className = "ai-message ai-message-bot";

            let actionsHtml = "";
            if (intentResult.actions && intentResult.actions.length > 0) {
                actionsHtml = `
                    <div class="ai-response-actions">
                        ${intentResult.actions.map(act => {
                            if (act.target) {
                                return `<button type="button" class="ai-nav-btn" data-nav-target="${act.target}"><span>${act.label}</span></button>`;
                            } else if (act.route) {
                                return `<a href="${act.route}" class="ai-nav-link"><span>${act.label}</span></a>`;
                            } else if (act.url) {
                                return `<a href="${act.url}" target="_blank" rel="noopener noreferrer" class="ai-nav-link"><span>${act.label}</span></a>`;
                            }
                            return "";
                        }).join("")}
                    </div>
                `;
            }

            // Convert simple markdown bold/bullets
            let formattedText = intentResult.summary
                .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                .replace(/\n• /g, "<br>• ")
                .replace(/\n\d+\. /g, "<br>• ")
                .replace(/\n/g, "<br>");

            msgEl.innerHTML = `
                <div class="ai-avatar"><i data-lucide="bot"></i></div>
                <div class="ai-bubble">
                    <div class="ai-bubble-title">${intentResult.title}</div>
                    <div class="ai-bubble-text">${formattedText}</div>
                    ${actionsHtml}
                </div>
            `;

            messagesContainer.appendChild(msgEl);
            if (window.lucide && typeof window.lucide.createIcons === "function") {
                try { window.lucide.createIcons(); } catch (e) {}
            }

            // Wire action navigation buttons
            msgEl.querySelectorAll(".ai-nav-btn").forEach(btn => {
                btn.addEventListener("click", () => {
                    const target = btn.getAttribute("data-nav-target");
                    if (target) {
                        const targetEl = document.querySelector(target);
                        if (targetEl) {
                            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
                            if (window.innerWidth <= 768) {
                                closeChat();
                            }
                        }
                    }
                });
            });

            scrollToBottom();
        }

        function handleUserSubmit(queryText) {
            const clean = (queryText || (inputField ? inputField.value : "")).trim();
            if (!clean) return;

            if (inputField) {
                inputField.value = "";
                inputField.style.height = "auto";
            }
            if (sendBtn) sendBtn.disabled = true;

            appendUserMessage(clean);
            messageHistory.push({ role: "user", text: clean });

            appendTypingIndicator();

            // Simulate natural AI thinking delay (350-600ms)
            setTimeout(() => {
                const response = matchIntent(clean);
                appendBotResponse(response);
                messageHistory.push({ role: "bot", response });
            }, 450);
        }

        function wireQuickActionButtons() {
            if (!messagesContainer) return;
            messagesContainer.querySelectorAll(".ai-chip-btn").forEach(chip => {
                chip.addEventListener("click", () => {
                    const query = chip.getAttribute("data-query");
                    if (query) {
                        handleUserSubmit(query);
                    }
                });
            });
        }

        // Input field events
        if (inputField) {
            inputField.addEventListener("input", () => {
                inputField.style.height = "auto";
                inputField.style.height = Math.min(inputField.scrollHeight, 100) + "px";
                if (sendBtn) {
                    sendBtn.disabled = inputField.value.trim().length === 0;
                }
            });

            inputField.addEventListener("keydown", (e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleUserSubmit();
                }
            });
        }

        if (sendBtn) {
            sendBtn.addEventListener("click", (e) => {
                e.preventDefault();
                handleUserSubmit();
            });
        }

        if (clearBtn) {
            clearBtn.addEventListener("click", () => {
                messageHistory = [];
                renderGreeting();
            });
        }
    }

    function escapeHtml(str) {
        if (!str) return "";
        return str
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // Initialize once DOM is ready
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initFloatingAssistant);
    } else {
        initFloatingAssistant();
    }
})();
