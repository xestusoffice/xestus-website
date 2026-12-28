/**
 * XESTUS | Universal Header & Responsive Navigation Engine
 * Citizen Digital Seva Guides & Free Web Tools
 * Version: 5.9.0
 * Handles Mobile Menu Drawer, Theme Switcher (Night / Day / Eye Protect), Dropdowns & Smooth Anchor Navigation
 */

(function () {
    "use strict";

    const THEME_STORAGE_KEY = "xestus_theme";

    // 1. Initialize Theme (Day / Night / Eye Protect)
    function applyStoredTheme() {
        try {
            const saved = localStorage.getItem(THEME_STORAGE_KEY) || "night";
            setTheme(saved);
        } catch (_) {
            setTheme("night");
        }
    }

    function updateThemeUI(theme) {
        const themeLabels = {
            "night": "Night",
            "day": "Day",
            "eye-protect": "Eye Protect"
        };
        const themeIcons = {
            "night": "moon",
            "day": "sun",
            "eye-protect": "glasses"
        };

        const currentLabel = document.querySelector(".theme-current-label");
        if (currentLabel) {
            currentLabel.textContent = themeLabels[theme] || "Night";
        }

        const activeIcon = document.querySelector(".theme-active-icon");
        if (activeIcon) {
            activeIcon.setAttribute("data-lucide", themeIcons[theme] || "moon");
        }

        const themeOpts = document.querySelectorAll(".theme-opt, .mobile-theme-btn");
        themeOpts.forEach((opt) => {
            const optTheme = opt.getAttribute("data-theme");
            opt.classList.toggle("active", optTheme === theme);
        });

        // Update single-button toggle icon if present
        const singleToggle = document.getElementById("themeToggle");
        if (singleToggle) {
            const icon = singleToggle.querySelector("[data-lucide]");
            if (icon) {
                icon.setAttribute("data-lucide", theme === "night" ? "sun" : "moon");
            }
        }

        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    }

    function setTheme(theme) {
        if (!["night", "day", "eye-protect"].includes(theme)) return;
        document.documentElement.setAttribute("data-theme", theme);
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (_) {}
        updateThemeUI(theme);
        window.dispatchEvent(new CustomEvent("xestus:theme-changed", { detail: { theme } }));
    }

    // 2. Initialize Navigation Drawer & Dropdowns
    function initNavigation() {
        const menuToggle = document.getElementById("menuToggle") || document.querySelector(".menu-toggle");
        const navLinks = document.getElementById("primaryNav") || document.querySelector(".nav-links");
        const mobileDrawer = document.getElementById("mobileDrawer");
        const drawerClose = document.getElementById("drawerClose");
        const themeBtn = document.getElementById("themeBtn");
        const themeSwitcher = document.getElementById("themeSwitcher");
        const themeOpts = document.querySelectorAll(".theme-opt, .mobile-theme-btn");
        const singleThemeToggle = document.getElementById("themeToggle");
        const navMoreDropdown = document.getElementById("navMoreDropdown");
        const navMoreBtn = document.getElementById("navMoreBtn");
        const navMoreMenu = document.getElementById("navMoreMenu");

        let isNavOpen = false;

        function closeDropdowns() {
            if (navMoreDropdown) {
                navMoreDropdown.classList.remove("is-open");
                navMoreDropdown.classList.add("dropdown-dismissed");
                if (navMoreBtn) navMoreBtn.setAttribute("aria-expanded", "false");
            }
            if (themeSwitcher) {
                themeSwitcher.classList.remove("is-open");
                if (themeBtn) themeBtn.setAttribute("aria-expanded", "false");
            }
        }

        function setNavState(open) {
            isNavOpen = open;
            if (menuToggle) {
                menuToggle.classList.toggle("active", isNavOpen);
                menuToggle.setAttribute("aria-expanded", isNavOpen ? "true" : "false");
            }
            if (navLinks) {
                navLinks.classList.toggle("active", isNavOpen);
            }
            if (mobileDrawer) {
                mobileDrawer.classList.toggle("open", isNavOpen);
                mobileDrawer.setAttribute("aria-hidden", isNavOpen ? "false" : "true");
            }
            if (!isNavOpen) {
                closeDropdowns();
            }
            document.body.classList.toggle("nav-open", isNavOpen);
        }

        if (menuToggle) {
            menuToggle.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                setNavState(!isNavOpen);
            });
        }

        if (drawerClose) {
            drawerClose.addEventListener("click", (e) => {
                e.preventDefault();
                setNavState(false);
            });
        }

        // More Dropdown Controller
        if (navMoreBtn && navMoreDropdown) {
            navMoreBtn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (navMoreDropdown.classList.contains("dropdown-dismissed")) {
                    navMoreDropdown.classList.remove("dropdown-dismissed");
                    navMoreDropdown.classList.add("is-open");
                    navMoreBtn.setAttribute("aria-expanded", "true");
                } else {
                    const isOpen = navMoreDropdown.classList.toggle("is-open");
                    navMoreBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
                }
            });

            navMoreDropdown.addEventListener("mouseleave", () => {
                navMoreDropdown.classList.remove("dropdown-dismissed");
            });
        }

        if (navMoreMenu) {
            navMoreMenu.addEventListener("click", () => {
                closeDropdowns();
            });
        }

        // Handle navigation link clicks
        // If script.js is active on this page (index.html), let script.js manage in-page smooth navigation to prevent conflicting listeners
        const isMainAppActive = typeof window !== "undefined" && !!window.__XESTUS_MAIN_APP_ACTIVE__;
        if (!isMainAppActive) {
            const allNavLinks = document.querySelectorAll("#primaryNav a, .nav-links a, #mobileDrawer a");
            allNavLinks.forEach((link) => {
                link.addEventListener("click", (e) => {
                    closeDropdowns();
                    const href = link.getAttribute("href");
                    if (href && href.startsWith("#") && href.length > 1) {
                        const targetEl = document.querySelector(href) || document.getElementById(href.substring(1));
                        if (targetEl) {
                            e.preventDefault();
                            setNavState(false);
                            const header = document.querySelector(".site-header") || document.querySelector(".nav-container");
                            const headerOffset = header ? (header.offsetHeight || 75) + 15 : 85;
                            const targetY = targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                            window.scrollTo({
                                top: Math.max(0, targetY),
                                behavior: "smooth"
                            });
                            if (window.history && window.history.pushState) {
                                window.history.pushState(null, "", href);
                            }
                        } else {
                            setNavState(false);
                        }
                    } else {
                        setNavState(false);
                    }
                });
            });
        }

        // Close on Escape
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                if (isNavOpen) setNavState(false);
                closeDropdowns();
            }
        });

        // Close on click outside
        document.addEventListener("click", (e) => {
            if (isNavOpen) {
                const clickedInsideNav = (navLinks && navLinks.contains(e.target)) || (mobileDrawer && mobileDrawer.contains(e.target));
                const clickedToggle = menuToggle && menuToggle.contains(e.target);
                if (!clickedInsideNav && !clickedToggle) {
                    setNavState(false);
                }
            }
            if (navMoreDropdown && !navMoreDropdown.contains(e.target)) {
                navMoreDropdown.classList.remove("is-open");
                navMoreDropdown.classList.remove("dropdown-dismissed");
                if (navMoreBtn) navMoreBtn.setAttribute("aria-expanded", "false");
            }
            if (themeSwitcher && !themeSwitcher.contains(e.target)) {
                themeSwitcher.classList.remove("is-open");
                if (themeBtn) themeBtn.setAttribute("aria-expanded", "false");
            }
        });

        // Theme Switcher Dropdown
        if (themeBtn && themeSwitcher) {
            themeBtn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                const isOpen = themeSwitcher.classList.toggle("is-open");
                themeBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
            });
        }

        themeOpts.forEach((opt) => {
            opt.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                const t = opt.getAttribute("data-theme");
                if (t) {
                    setTheme(t);
                    if (themeSwitcher) {
                        themeSwitcher.classList.remove("is-open");
                        if (themeBtn) themeBtn.setAttribute("aria-expanded", "false");
                    }
                }
            });
        });

        // Single Theme Toggle Button (cycle between night and day)
        if (singleThemeToggle) {
            singleThemeToggle.addEventListener("click", (e) => {
                e.preventDefault();
                const current = document.documentElement.getAttribute("data-theme") || "night";
                const next = current === "night" ? "day" : "night";
                setTheme(next);
            });
        }

        // Current saved theme UI update
        const currentTheme = document.documentElement.getAttribute("data-theme") || "night";
        updateThemeUI(currentTheme);

        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    }


    // 3. Universal PWA Installation & Toast Notification Controller
    function initPwaEngine() {
        if ("serviceWorker" in navigator) {
            navigator.serviceWorker.register("/sw.js").catch(() => {});
        }

        let deferredPrompt = window.__xestusDeferredPrompt || null;
        const installBtns = document.querySelectorAll(".btn-install-pwa");
        const bookmarkBtns = document.querySelectorAll(".btn-bookmark-site");

        function showToast(msg) {
            let toast = document.getElementById("xestusGlobalToast");
            if (!toast) {
                toast = document.createElement("div");
                toast.id = "xestusGlobalToast";
                toast.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(100px);z-index:999999;background:rgba(15,23,42,0.96);backdrop-filter:blur(12px);border:1.5px solid #00ff88;color:#ffffff;padding:12px 22px;border-radius:12px;font-size:13.5px;font-weight:600;box-shadow:0 10px 30px rgba(0,0,0,0.5);display:flex;align-items:center;gap:10px;transition:transform 0.3s cubic-bezier(0.16,1,0.3,1),opacity 0.3s ease;opacity:0;pointer-events:none;max-width:90vw;text-align:center;";
                document.body.appendChild(toast);
            }
            toast.textContent = msg;
            toast.style.opacity = "1";
            toast.style.transform = "translateX(-50%) translateY(0)";
            clearTimeout(toast.__timeout);
            toast.__timeout = setTimeout(() => {
                toast.style.opacity = "0";
                toast.style.transform = "translateX(-50%) translateY(100px)";
            }, 3800);
        }
        window.showToastMessage = window.showToastMessage || showToast;

        function showMobileInstallPrompt() {
            if (document.getElementById("xestusMobilePwaPrompt")) return;
            const dismissed = localStorage.getItem("xestus_pwa_dismissed");
            if (dismissed && (Date.now() - parseInt(dismissed, 10) < 5 * 24 * 60 * 60 * 1000)) return;

            const banner = document.createElement("div");
            banner.id = "xestusMobilePwaPrompt";
            banner.style.cssText = "position:fixed;bottom:16px;left:14px;right:14px;max-width:440px;margin:0 auto;z-index:99998;background:rgba(7,12,24,0.95);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1.5px solid rgba(0,255,136,0.5);box-shadow:0 12px 36px rgba(0,0,0,0.6);border-radius:16px;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;";
            
            banner.innerHTML = `
                <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;">
                    <img src="/assets/images/xestus-logo.png" alt="XESTUS" style="width:36px;height:36px;border-radius:8px;flex-shrink:0;">
                    <div style="min-width:0;">
                        <div style="font-weight:700;font-size:13px;color:#ffffff;line-height:1.2;">Install XESTUS App</div>
                        <div style="font-size:11.5px;color:#94a3b8;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Instant offline tools &amp; seva portal</div>
                    </div>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                    <button type="button" id="btnPwaPromptInstall" style="background:#00ff88;color:#070c18;font-weight:800;font-size:12px;padding:7px 14px;border-radius:10px;border:none;cursor:pointer;">Install</button>
                    <button type="button" id="btnPwaPromptClose" style="background:transparent;color:#94a3b8;border:none;font-size:18px;cursor:pointer;padding:4px 6px;line-height:1;">&times;</button>
                </div>
            `;
            document.body.appendChild(banner);

            document.getElementById("btnPwaPromptInstall")?.addEventListener("click", () => {
                triggerInstall();
                banner.remove();
            });

            document.getElementById("btnPwaPromptClose")?.addEventListener("click", () => {
                localStorage.setItem("xestus_pwa_dismissed", Date.now().toString());
                banner.remove();
            });
        }

        async function triggerInstall() {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                if (outcome === "accepted") {
                    showToast("✓ XESTUS Web App installed to home screen!");
                }
                deferredPrompt = null;
                window.__xestusDeferredPrompt = null;
            } else {
                const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
                if (isIOS) {
                    showToast("📲 Tap Share (⎋) in Safari, then tap 'Add to Home Screen'");
                } else {
                    showToast("📲 Tap browser menu (⋮) -> 'Install App' or 'Add to Home screen'");
                }
            }
        }

        window.addEventListener("beforeinstallprompt", (e) => {
            e.preventDefault();
            deferredPrompt = e;
            window.__xestusDeferredPrompt = e;
            installBtns.forEach(btn => btn.classList.add("ready-to-install"));
            if (window.innerWidth <= 768) {
                setTimeout(showMobileInstallPrompt, 1500);
            }
        });

        installBtns.forEach((btn) => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                triggerInstall();
            });
        });

        window.addEventListener("appinstalled", () => {
            deferredPrompt = null;
            window.__xestusDeferredPrompt = null;
            showToast("✓ Welcome to XESTUS App!");
            const banner = document.getElementById("xestusMobilePwaPrompt");
            if (banner) banner.remove();
        });

        bookmarkBtns.forEach((btn) => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                showToast("⭐ Press Ctrl + D (or Cmd + D) to bookmark XESTUS!");
            });
        });
    }

    // 4. Universal FAQ Accordion Fallback (only when page has no inline FAQ or script.js handler)
    function initFaqAccordions() {
        if (document.querySelector('script[src*="script.min.js"]')) return;
        const hasInlineFaq = Array.from(document.scripts).some(
            (s) => !s.src && s.textContent && s.textContent.indexOf("faq-question") !== -1
        );
        if (hasInlineFaq) return;

        document.querySelectorAll(".faq-question").forEach((btn) => {
            if (btn.getAttribute("data-faq-bound")) return;
            btn.setAttribute("data-faq-bound", "1");
            btn.addEventListener("click", () => {
                const item = btn.closest(".faq-item");
                const ans = btn.nextElementSibling;
                const isExpanded = btn.getAttribute("aria-expanded") === "true";
                btn.setAttribute("aria-expanded", isExpanded ? "false" : "true");
                if (item) item.classList.toggle("is-open", !isExpanded);
                if (ans && ans.classList && ans.classList.contains("faq-answer")) {
                    ans.style.display = isExpanded ? "none" : "block";
                }
            });
        });
    }

    // 5. Privacy-First Live Platform Stats & Realtime Counter (Cloudflare D1)
    function initLiveStatsTelemetry() {
        const ENDPOINT = "https://xestus-stats.xestus-office.workers.dev/";
        const SID_KEY = "xestus_ephemeral_sid";
        const CACHE_KEY = "xestus_d1_stats_v1";

        function getSid() {
            try {
                let s = sessionStorage.getItem(SID_KEY);
                if (!s) {
                    s = (window.crypto && typeof window.crypto.randomUUID === "function")
                        ? window.crypto.randomUUID().replace(/-/g, "").slice(0, 16)
                        : (Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
                    sessionStorage.setItem(SID_KEY, s);
                }
                return s;
            } catch (_) {
                return "anon" + Math.random().toString(36).slice(2, 10);
            }
        }

        function getFid() {
            const FID_KEY = "xestus_follower_id";
            try {
                let f = localStorage.getItem(FID_KEY);
                if (!f) {
                    f = (window.crypto && typeof window.crypto.randomUUID === "function")
                        ? window.crypto.randomUUID().replace(/-/g, "").slice(0, 20)
                        : ("f" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
                    localStorage.setItem(FID_KEY, f);
                }
                return f;
            } catch (_) {
                return "anon_" + Math.random().toString(36).slice(2, 10);
            }
        }

        function fmt(n) {
            return Number(n || 0).toLocaleString("en-IN");
        }

        function renderStats(data) {
            if (!data || data.status !== "ok") return;
            const live = Number(data.realtimeOnline || 0);
            const tViews = Number((data.today && data.today.views) || 0);
            const tUsers = Number((data.today && data.today.users) || 0);
            const totViews = Number((data.total && data.total.views) || 0);
            const totUsers = Number((data.total && data.total.users) || 0);
            const followers = (typeof data.followers === "number" && data.followers >= 0) ? Number(data.followers) : null;

            window.__xestusFollowersCount = followers;

            // Populate Hero KPI Total Visitors card if present
            const heroKpiUsers = document.getElementById("xestusHeroKpiUsers");
            if (heroKpiUsers && totUsers > 0) {
                heroKpiUsers.textContent = fmt(totUsers) + "+";
            }

            // Populate real Followers badge if Worker returns followers count
            const followBadge = document.getElementById("xestusFollowCountBadge");
            const followBadgeNum = document.getElementById("xestusFollowCountNum");
            if (followBadge && followBadgeNum && followers !== null) {
                followBadgeNum.textContent = fmt(followers);
                followBadge.style.display = "inline-flex";
            }

            // Populate About page dedicated transparency report if present
            const setTxt = (id, v) => {
                const el = document.getElementById(id);
                if (el) el.textContent = v;
            };
            setTxt("xestusAboutLive", fmt(live));
            setTxt("xestusAboutTodayViews", fmt(tViews));
            setTxt("xestusAboutTodayUsers", fmt(tUsers));
            setTxt("xestusAboutTotalViews", fmt(totViews));
            setTxt("xestusAboutTotalUsers", fmt(totUsers));
            if (followers !== null) setTxt("xestusAboutFollowers", fmt(followers));
            const upd = document.getElementById("xestusAboutUpdated");
            if (upd && data.todayDate) upd.textContent = "Updated IST: " + data.todayDate;

            window.dispatchEvent(new CustomEvent("xestus:stats-updated", { detail: { followers, totUsers, totViews, live } }));

            const depth = Math.max(0, (window.location.pathname || "/").replace(/\/$/, "").split("/").filter(Boolean).length - (window.location.pathname.endsWith(".html") ? 1 : 0));
            const aboutHref = (depth > 0 ? "../".repeat(depth) : "") + "about.html#live-usage";

            // 1. Populate Above-the-Fold Hero Live Counter on Homepage
            const heroLive = document.getElementById("xestusHeroLiveStats");
            const heroText = document.getElementById("xestusHeroLiveText");
            if (heroLive && heroText) {
                heroText.textContent = fmt(live) + " Live Now • Today: " + fmt(tUsers) + " users (" + fmt(tViews) + " views) • Total: " + fmt(totUsers) + " users";
                heroLive.style.display = "inline-flex";
                heroLive.style.visibility = "visible";
            }

            // 2. Populate Above-the-Fold Top Live Strip on Subpages (without scrolling!)
            const mainEl = document.querySelector("main") || document.querySelector(".tools-app-container");
            if (mainEl && !heroLive) {
                let topBar = document.getElementById("xestusTopLiveStats");
                if (!topBar) {
                    topBar = document.createElement("a");
                    topBar.id = "xestusTopLiveStats";
                    topBar.href = aboutHref;
                    topBar.style.cssText = [
                        "display:inline-flex",
                        "flex-wrap:wrap",
                        "align-items:center",
                        "gap:8px",
                        "margin:8px 0 14px",
                        "padding:6px 13px",
                        "border-radius:999px",
                        "border:1px solid rgba(16, 185, 129, 0.32)",
                        "background:rgba(16, 185, 129, 0.08)",
                        "color:var(--text-primary, #e2e8f0)",
                        "font-size:12px",
                        "font-weight:600",
                        "text-decoration:none"
                    ].join(";");
                    const anchorEl = mainEl.querySelector(".tools-breadcrumbs, .breadcrumb, .breadcrumbs, .container > nav");
                    if (anchorEl && anchorEl.parentNode) {
                        anchorEl.parentNode.insertBefore(topBar, anchorEl.nextSibling);
                    } else {
                        mainEl.insertBefore(topBar, mainEl.firstChild);
                    }
                } else {
                    topBar.href = aboutHref;
                }
                const liveHtml = '<span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:#34d399;white-space:nowrap;">' +
                    '<span style="width:7px;height:7px;border-radius:50%;background:#10b981;box-shadow:0 0 6px #10b981;display:inline-block;flex-shrink:0;"></span>' +
                    '<span>' + fmt(live) + ' Live Now</span>' +
                    '</span>';
                const statsSpans = '<span aria-hidden="true">•</span>' +
                    '<span style="white-space:nowrap;">Today: <strong>' + fmt(tUsers) + '</strong> users (' + fmt(tViews) + ' views)</span>' +
                    '<span aria-hidden="true">•</span>' +
                    '<span style="white-space:nowrap;">Total Served: <strong>' + fmt(totUsers) + '</strong> users (' + fmt(totViews) + ' visits)</span>';
                topBar.innerHTML = liveHtml + statsSpans;
            }

            // 3. Populate subtle footer bar across every page cleanly
            const footer = document.querySelector("footer");
            if (!footer) return;
            let bar = document.getElementById("xestusLiveFooterBar");
            if (!bar) {
                bar = document.createElement("div");
                bar.id = "xestusLiveFooterBar";
                bar.style.cssText = [
                    "margin:14px auto 0",
                    "padding:8px 14px",
                    "border-radius:999px",
                    "border:1px solid rgba(16, 185, 129, 0.28)",
                    "background:rgba(16, 185, 129, 0.08)",
                    "display:inline-flex",
                    "flex-wrap:wrap",
                    "align-items:center",
                    "justify-content:center",
                    "gap:10px",
                    "font-size:12px",
                    "color:var(--text-secondary, #cbd5e1)"
                ].join(";");
                const wrap = document.createElement("div");
                wrap.style.cssText = "text-align:center;margin-top:8px;";
                wrap.appendChild(bar);
                const bottom = footer.querySelector(".footer-bottom, .footer-bottom-bar, .footer-container") || footer;
                bottom.appendChild(wrap);
            }
            bar.innerHTML = [
                '<span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:#34d399;">',
                '  <span style="width:8px;height:8px;border-radius:50%;background:#10b981;display:inline-block;"></span>',
                '  <span>' + fmt(live) + ' Live Now</span>',
                '</span>',
                '<span aria-hidden="true">•</span>',
                '<span>Today: <strong>' + fmt(tUsers) + '</strong> users (' + fmt(tViews) + ' views)</span>',
                '<span aria-hidden="true">•</span>',
                '<span>Total: <strong>' + fmt(totUsers) + '</strong> users (' + fmt(totViews) + ' visits)</span>',
                '<a href="' + aboutHref + '" style="color:var(--cyan-bright,#38bdf8);text-decoration:none;font-weight:600;margin-left:4px;">Live Report ↗</a>'
            ].join("");
        }

        // Render cached stats immediately if < 30s old, then record genuine page hit
        try {
            const raw = sessionStorage.getItem(CACHE_KEY);
            if (raw) {
                const c = JSON.parse(raw);
                if (c && c.data && (Date.now() - c.ts) < 30000) {
                    renderStats(c.data);
                }
            }
        } catch (_) {}

        window.xestusSendFollowAction = function(action) {
            if (action !== "follow" && action !== "unfollow") return Promise.resolve(null);
            return fetch(ENDPOINT, {
                method: "POST",
                mode: "cors",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: action, fid: getFid() })
            })
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => {
                if (data && data.status === "ok") {
                    try {
                        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: data }));
                    } catch (_) {}
                    renderStats(data);
                    return data;
                }
                return null;
            })
            .catch(() => null);
        };

        const sid = getSid();
        fetch(ENDPOINT, {
            method: "POST",
            mode: "cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sid: sid, path: window.location.pathname || "/" }),
            keepalive: true
        })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
            if (data && data.status === "ok") {
                try {
                    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: data }));
                } catch (_) {}
                renderStats(data);
            }
        })
        .catch(() => {});
    }

    // 6. Release Updates Feed ("What's New") & Safe Opt-in Follower Alert
    function initReleaseUpdatesEngine() {
        const SEEN_KEY = "xestus_seen_release_ver";
        const NOTIFIED_KEY = "xestus_notified_release_ver";
        const depth = Math.max(0, (window.location.pathname || "/").replace(/\/$/, "").split("/").filter(Boolean).length - (window.location.pathname.endsWith(".html") ? 1 : 0));
        const feedUrl = (depth > 0 ? "../".repeat(depth) : "") + "data/updates-feed.json";

        function isFollower() {
            try {
                if (localStorage.getItem("xestus_following") === "true") return true;
                const raw = localStorage.getItem("xestus_following_subscriber");
                if (raw) {
                    const p = JSON.parse(raw);
                    return !!(p && (p.following || p.email));
                }
            } catch (_) {}
            return false;
        }

        function escHtml(s) {
            return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
        }

        function openUpdatesModal(releases, latestVer) {
            try { localStorage.setItem(SEEN_KEY, latestVer); } catch (_) {}
            const dot = document.getElementById("xestusWhatsNewDot");
            if (dot) dot.style.display = "none";

            let modal = document.getElementById("xestusReleaseModal");
            if (!modal) {
                modal = document.createElement("div");
                modal.id = "xestusReleaseModal";
                modal.setAttribute("role", "dialog");
                modal.setAttribute("aria-modal", "true");
                modal.setAttribute("aria-label", "XESTUS What's New");
                modal.style.cssText = "position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(2,6,23,0.78);backdrop-filter:blur(6px);";
                modal.innerHTML = [
                    '<div style="width:100%;max-width:560px;max-height:82vh;overflow-y:auto;background:var(--bg-card,#0f172a);color:var(--text-primary,#f8fafc);border:1px solid rgba(56,189,248,0.3);border-radius:16px;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,0.6);">',
                    '  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;">',
                    '    <div>',
                    '      <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;color:#34d399;text-transform:uppercase;">Live Changelog &amp; Release Feed</div>',
                    '      <h3 style="margin:4px 0 0;font-size:1.2rem;">What&apos;s New on XESTUS</h3>',
                    '    </div>',
                    '    <button type="button" id="xestusCloseReleaseModal" aria-label="Close Updates" style="border:1px solid rgba(148,163,184,0.3);background:transparent;color:inherit;border-radius:8px;width:32px;height:32px;font-size:18px;cursor:pointer;line-height:1;">&times;</button>',
                    '  </div>',
                    '  <div id="xestusReleaseList" style="display:flex;flex-direction:column;gap:12px;"></div>',
                    '</div>'
                ].join("");
                document.body.appendChild(modal);
                modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
                document.getElementById("xestusCloseReleaseModal")?.addEventListener("click", () => { modal.style.display = "none"; });
            }

            const list = document.getElementById("xestusReleaseList");
            if (list) {
                list.innerHTML = releases.map((rel) => {
                    const tagColor = rel.tag === "ADDED" ? "#10b981" : (rel.tag === "FIXED" ? "#f59e0b" : "#38bdf8");
                    return [
                        '<div style="padding:14px;border-radius:12px;border:1px solid rgba(148,163,184,0.2);background:rgba(255,255,255,0.03);">',
                        '  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">',
                        '    <span style="font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;background:rgba(56,189,248,0.12);color:' + tagColor + ';border:1px solid ' + tagColor + ';">' + escHtml(rel.tag || "UPDATE") + ' v' + escHtml(rel.version) + '</span>',
                        '    <span style="font-size:11.5px;color:var(--text-muted,#94a3b8);">' + escHtml(rel.date) + '</span>',
                        '  </div>',
                        '  <div style="font-weight:700;font-size:14.5px;margin-bottom:4px;">' + escHtml(rel.title) + '</div>',
                        '  <p style="margin:0 0 8px;font-size:13px;line-height:1.55;color:var(--text-secondary,#cbd5e1);">' + escHtml(rel.summary) + '</p>',
                        (rel.url ? '<a href="' + escHtml(rel.url) + '" style="font-size:12.5px;font-weight:700;color:var(--cyan-bright,#38bdf8);text-decoration:none;">Open Feature &rarr;</a>' : ''),
                        '</div>'
                    ].join("");
                }).join("");
            }
            modal.style.display = "flex";
        }

        fetch(feedUrl, { cache: "no-cache" })
            .then((r) => (r.ok ? r.json() : null))
            .then((feed) => {
                if (!feed || !Array.isArray(feed.releases) || !feed.releases.length) return;
                const latest = feed.releases[0];
                const latestVer = String(feed.latestVersion || latest.version || "");
                const seenVer = (() => { try { return localStorage.getItem(SEEN_KEY) || ""; } catch (_) { return ""; } })();
                const hasUnseen = latestVer && seenVer !== latestVer;

                const followBox = document.querySelector(".follow-action-box");
                if (followBox && !document.getElementById("xestusWhatsNewBtn")) {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.id = "xestusWhatsNewBtn";
                    btn.style.cssText = "display:inline-flex;align-items:center;gap:6px;margin-top:8px;padding:6px 12px;border-radius:999px;border:1px solid rgba(56,189,248,0.35);background:rgba(56,189,248,0.08);color:var(--cyan-bright,#38bdf8);font-size:12px;font-weight:700;cursor:pointer;";
                    btn.innerHTML = '<span>&#128276; What&apos;s New (v' + escHtml(latestVer) + ')</span><span id="xestusWhatsNewDot" style="display:' + (hasUnseen ? "inline-block" : "none") + ';width:7px;height:7px;border-radius:50%;background:#10b981;"></span>';
                    btn.addEventListener("click", () => openUpdatesModal(feed.releases, latestVer));
                    followBox.appendChild(btn);
                }

                // Opt-in notification ONLY if already following AND Notification permission already granted
                if (hasUnseen && isFollower() && typeof Notification !== "undefined" && Notification.permission === "granted") {
                    try {
                        if (localStorage.getItem(NOTIFIED_KEY) !== latestVer) {
                            localStorage.setItem(NOTIFIED_KEY, latestVer);
                            const title = "XESTUS Update (v" + latestVer + "): " + latest.title;
                            const opts = { body: latest.summary, icon: "/assets/images/xestus-logo.png", data: { url: latest.url || "/" } };
                            if (navigator.serviceWorker && navigator.serviceWorker.ready) {
                                navigator.serviceWorker.ready.then((reg) => {
                                    if (reg && typeof reg.showNotification === "function") {
                                        reg.showNotification(title, opts).catch(() => {});
                                    }
                                }).catch(() => {});
                            } else {
                                new Notification(title, opts);
                            }
                        }
                    } catch (_) {}
                }
            })
            .catch(() => {});
    }

    // Run on DOM ready
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            applyStoredTheme();
            initNavigation();
            initPwaEngine();
            initFaqAccordions();
            initLiveStatsTelemetry();
            initReleaseUpdatesEngine();
        });
    } else {
        applyStoredTheme();
        initNavigation();
        initPwaEngine();
        initFaqAccordions();
        initLiveStatsTelemetry();
        initReleaseUpdatesEngine();
    }

    // Auto-load Spotlight Command Search Engine & Citizen Voice Reader
    try {
        if (!window.XestusSpotlight && !document.querySelector('script[src*="spotlight-search"]')) {
            const spotlightScript = document.createElement('script');
            spotlightScript.src = (window.location.origin || '') + '/js/spotlight-search.min.js?v=5.7.0';
            spotlightScript.defer = true;
            document.head.appendChild(spotlightScript);
        }
        if (/\/(digital-seva|blog)\/[^/]+/.test(window.location.pathname || '') && !document.querySelector('script[src*="voice-reader"]')) {
            const vrScript = document.createElement('script');
            vrScript.src = (window.location.origin || '') + '/js/voice-reader.min.js?v=5.7.0';
            vrScript.defer = true;
            document.head.appendChild(vrScript);
        }
    } catch (_) {}
})();
