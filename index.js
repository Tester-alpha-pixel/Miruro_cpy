const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/Home-BdLp9agE.js", "assets/vendor-B-nOnrZp.js", "assets/icons-DEOZXmsf.js", "assets/ui-widgets-CQrx_YHg.js", "assets/media-DWKSO9K9.js", "assets/ui-widgets-CARdaiG5.css", "assets/EpisodeCard-DgAvb_gy.js", "assets/no_image_banner-B29JuK5D.js", "assets/router-BrRom4bY.js", "assets/EpisodeCard-CnN9ZFZD.css", "assets/mediaQuery-BjpXzuE6.js", "assets/react-content-loader.es-Dvi7MAL5.js", "assets/card-grid-DDfSUW3L.js", "assets/card-anichart-KNoQrvl9.js", "assets/SkeletonCard-ChZHXjkS.js", "assets/SkeletonCard-8HkdwNh1.css", "assets/list-editor-BNd423M9.js", "assets/SelectBox-DDpYOBE5.js", "assets/list-editor-NKUb_jPh.css", "assets/viewTransitions-DB_3Czn-.js", "assets/viewTransitions-qopu99mw.css", "assets/card-anichart-Dbyb6jh3.css", "assets/card-item-BHD3piHS.js", "assets/card-item-DYA5FSDH.css", "assets/card-grid-DXl5SfhJ.css", "assets/pagination-Dhbz-KpD.js", "assets/pagination-3vQgBz3_.css", "assets/schedule-B5BHNn_1.js", "assets/react-query-CO52l9Al.js", "assets/side-list-htDGW7GI.js", "assets/side-list-D-LKOblC.css", "assets/utils-BSLNeZeH.js", "assets/Home-oHtG2Ghl.css", "assets/Search-Dnsiuw-4.js", "assets/Search-DUcyaEO0.css", "assets/Info-BeAYduBr.js", "assets/CommentsSection-DbPBFlBz.js", "assets/CommentsSection-BiJP7zOF.css", "assets/Info-Bf5A_hvS.css", "assets/Watch-BIJWtPJW.js", "assets/Watch-BayG2T_8.css", "assets/Trending-CJxdobDX.js", "assets/Trending-BHrO6K3K.css", "assets/History-C33MbKm8.js", "assets/prompt-C7nOdtb0.js", "assets/prompt-DF__yVyC.css", "assets/History-DYp0ws81.css", "assets/AiringSchedule-Cg7S3J1-.js", "assets/AiringSchedule-Blzjb6r_.css", "assets/Profile-Cm_iiHpF.js", "assets/Profile-DszWCshL.css", "assets/Donate-BOcYDn6s.js", "assets/Donate-CCwEzNSE.css", "assets/Callback-DRmUQns3.js", "assets/Callback-BG3rwnz6.css", "assets/404-DZX33361.js", "assets/404-C9NK8RA6.css"]))) => i.map(i => d[i]);
import {
    aU as e,
    aV as t,
    aW as r,
    aX as a,
    aY as n,
    aZ as s,
    a_ as i,
    a$ as o,
    b0 as l,
    b1 as c,
    b2 as d,
    b3 as u,
    b4 as h,
    b5 as p,
    b6 as m,
    b7 as g,
    b8 as f,
    b9 as y,
    ba as b,
    bb as w,
    bc as v,
    bd as E,
    be as A,
    bf as _,
    bg as S,
    bh as x,
    bi as I,
    bj as T,
    bk as C,
    bl as k,
    bm as O,
    bn as R,
    bo as N,
    bp as L,
    bq as P,
    br as D,
    bs as j,
    _ as M
} from "./icons-DEOZXmsf.js";
import {
    r as U,
    R as H,
    j as $,
    c as B,
    d as K
} from "./vendor-B-nOnrZp.js";
import {
    u as z,
    a as F,
    b as W,
    L as G,
    N as V,
    S as q,
    O as Y,
    c as J,
    i as Z,
    d as Q,
    R as X,
    e as ee
} from "./router-BrRom4bY.js";
import {
    u as te,
    a as re,
    b as ae,
    c as ne,
    Q as se,
    d as ie,
    P as oe,
    e as le
} from "./react-query-CO52l9Al.js";
import {
    a as ce,
    v as de,
    f as ue
} from "./utils-BSLNeZeH.js";
import {
    s as he,
    r as pe
} from "./ui-widgets-CQrx_YHg.js";
import "./media-DWKSO9K9.js";
! function() {
    const e = document.createElement("link").relList;
    if (!(e && e.supports && e.supports("modulepreload"))) {
        for (const e of document.querySelectorAll('link[rel="modulepreload"]')) t(e);
        new MutationObserver(e => {
            for (const r of e)
                if ("childList" === r.type)
                    for (const e of r.addedNodes) "LINK" === e.tagName && "modulepreload" === e.rel && t(e)
        }).observe(document, {
            childList: !0,
            subtree: !0
        })
    }

    function t(e) {
        if (e.ep) return;
        e.ep = !0;
        const t = function(e) {
            const t = {};
            return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), "use-credentials" === e.crossOrigin ? t.credentials = "include" : "anonymous" === e.crossOrigin ? t.credentials = "omit" : t.credentials = "same-origin", t
        }(e);
        fetch(e.href, t)
    }
}();
const me = {
    id: "",
    number: 0,
    title: "",
    url: "",
    image: "",
    airDate: "",
    duration: 0,
    description: "",
    filler: !1,
    uncensored: !1
};
var ge = (e => (e.Zoro = "zoro", e.AnimePahe = "animepahe", e.Animekai = "animekai", e.Animez = "animez", e.Kickassanime = "kickassanime", e.Anixl = "anixl", e.Megaplay = "megaplay", e.Bun = "bunnies", e.Kruss = "krussdomi", e.Kwik = "kwik", e))(ge || {});
const fe = ["zoro", "animepahe", "animekai", "animez", "kickassanime", "anixl", "megaplay"],
    ye = U.createContext(void 0);

function be() {
    const e = U.useContext(ye);
    if (void 0 === e) throw new Error("useSettings must be used within a SettingsProvider");
    return e
}
const we = {
        langDefault: "sub",
        langTitle: "English",
        langCharacter: "Romaji",
        ratingSource: "Anilist",
        watchOnHome: "Show",
        qualityFix: !1,
        hideSpoiler: !1,
        syncThreshold: 80,
        autoSync: !0,
        autoSkip: !1,
        autoPlay: !1,
        autoNext: !1,
        defaultProvider: ge.AnimePahe,
        watchOrInfo: "watch",
        accentColor: "#b5a8ff",
        borderRadius: .5,
        cardLayout: "classic",
        cardSize: "medium",
        listLayout: "auto",
        comments: !0
    },
    ve = {
        SETTINGS: "miruro:settings",
        AUTH: "miruro:auth",
        WATCHING: "miruro:watching",
        UI: "miruro:ui",
        NAVIGATION: "miruro:navigation",
        FILTERS: "miruro:filters",
        CACHE: "miruro:cache",
        ANIME_SPECIFIC: "miruro:anime"
    },
    Ee = {
        USER_SETTINGS: `${ve.SETTINGS}:user`,
        THEME: `${ve.SETTINGS}:theme`,
        ACCESS_TOKEN: `${ve.AUTH}:token`,
        WATCH_HISTORY: `${ve.WATCHING}:history`,
        EPISODE_PLAYBACK: `${ve.WATCHING}:playback`,
        RECENT_ANIME_VISITS: `${ve.WATCHING}:recent-visits`,
        THEATER_MODE: `${ve.UI}:theater`,
        PLAYER_LAYOUT: `${ve.UI}:player-layout`,
        SELECTED_SUBTITLE: `${ve.UI}:subtitle`,
        SELECTED_AUDIO: `${ve.UI}:audio`,
        LAST_REPORT_TIME: `${ve.UI}:last-report-time`,
        INFO_SECTION: `${ve.NAVIGATION}:info-section`,
        SELECTED_STATUS: `${ve.FILTERS}:status`,
        ORDER_MODE: `${ve.FILTERS}:order`,
        DATA_SOURCE: `${ve.FILTERS}:source`,
        TRENDING_SELECTION: `${ve.CACHE}:trending`,
        HOME_TAB_STATE: `${ve.CACHE}:home-tab`,
        ANILIST_QUERY_CACHE: `${ve.CACHE}:anilist-query`,
        APP_VERSION: `${ve.CACHE}:app-version`
    },
    Ae = e => `${ve.ANIME_SPECIFIC}:source:${e}`,
    _e = e => `${ve.ANIME_SPECIFIC}:language:${e}`;
class Se {
    static instance;
    cache = new Map;
    listeners = new Map;
    debounceTimers = new Map;
    performanceMetrics = {
        hits: 0,
        misses: 0,
        writes: 0,
        errors: 0
    };
    static getInstance() {
        return Se.instance || (Se.instance = new Se), Se.instance
    }
    constructor() {
        "undefined" != typeof window && this.initializeTheme()
    }
    isStorageQuotaExceeded(e) {
        try {
            const t = this.getStorageSize();
            return t + new Blob([e]).size > 4194304
        } catch {
            return !1
        }
    }
    getStorageSize() {
        let e = 0;
        try {
            for (let t in localStorage) localStorage.hasOwnProperty(t) && (e += localStorage[t].length + t.length)
        } catch (t) {}
        return e
    }
    performStorageCleanup() {
        try {
            const e = Date.now(),
                t = 2592e6,
                r = this.get(Ee.TRENDING_SELECTION);
            r?.expiry && e > r.expiry && this.remove(Ee.TRENDING_SELECTION);
            const a = this.get(Ee.HOME_TAB_STATE);
            a?.timestamp && e - a.timestamp > t && this.remove(Ee.HOME_TAB_STATE);
            const n = this.get(Ee.EPISODE_PLAYBACK) || {},
                s = Object.entries(n);
            if (s.length > 100) {
                const e = s.sort(([, e], [, t]) => t.lastUpdated - e.lastUpdated),
                    t = Object.fromEntries(e.slice(0, 100));
                this.set(Ee.EPISODE_PLAYBACK, t)
            }
            this.cache.clear()
        } catch (e) {}
    }
    debounceNotifyListeners(e, t) {
        this.debounceTimers.has(e) && clearTimeout(this.debounceTimers.get(e));
        const r = e.includes("times") || e.includes("playback") ? 1e3 : 100,
            a = setTimeout(() => {
                this.listeners.has(e) && this.listeners.get(e).forEach(e => {
                    try {
                        e(t)
                    } catch (r) {}
                }), this.debounceTimers.delete(e)
            }, r);
        this.debounceTimers.set(e, a)
    }
    getItem(e) {
        try {
            if (this.cache.has(e)) return this.performanceMetrics.hits++, this.cache.get(e);
            this.performanceMetrics.misses++;
            const t = localStorage.getItem(e);
            if (null === t) return null;
            const r = JSON.parse(t);
            if (this.cache.size > 1e3) {
                const e = this.cache.keys().next().value;
                void 0 !== e && this.cache.delete(e)
            }
            return this.cache.set(e, r), r
        } catch (t) {
            return this.performanceMetrics.errors++, null
        }
    }
    setItem(e, t) {
        let r;
        try {
            return r = JSON.stringify(t), this.isStorageQuotaExceeded(r) && this.performStorageCleanup(), localStorage.setItem(e, r), this.cache.set(e, t), this.debounceNotifyListeners(e, t), !0
        } catch (a) {
            if (a instanceof DOMException && a.code === DOMException.QUOTA_EXCEEDED_ERR) {
                this.performStorageCleanup();
                try {
                    const r = JSON.stringify(t);
                    return localStorage.setItem(e, r), this.cache.set(e, t), this.debounceNotifyListeners(e, t), !0
                } catch (n) {
                    return !1
                }
            }
            return !1
        }
    }
    removeItem(e) {
        try {
            return localStorage.removeItem(e), this.cache.delete(e), this.listeners.has(e) && this.listeners.get(e).forEach(e => e(null)), !0
        } catch (t) {
            return !1
        }
    }
    get(e) {
        return this.getItem(e)
    }
    set(e, t) {
        return this.setItem(e, t)
    }
    remove(e) {
        return this.removeItem(e)
    }
    getDynamic(e) {
        return this.getItem(e)
    }
    setDynamic(e, t) {
        return this.setItem(e, t)
    }
    removeDynamic(e) {
        return this.removeItem(e)
    }
    getAnimeSource(e) {
        return this.getDynamic(Ae(e))
    }
    setAnimeSource(e, t) {
        return this.setDynamic(Ae(e), t)
    }
    getAnimeLanguage(e) {
        return this.getDynamic(_e(e))
    }
    setAnimeLanguage(e, t) {
        return this.setDynamic(_e(e), t)
    }
    getPlaybackInfo(e) {
        return (this.get(Ee.EPISODE_PLAYBACK) || {})[e] || null
    }
    setPlaybackInfo(e, t) {
        const r = this.get(Ee.EPISODE_PLAYBACK) || {},
            a = {
                ...t,
                lastUpdated: Date.now()
            };
        return r[e] = a, this.performanceMetrics.writes++, this.set(Ee.EPISODE_PLAYBACK, r)
    }
    getAllPlaybackInfo() {
        return this.get(Ee.EPISODE_PLAYBACK) || {}
    }
    getWatchedEpisodes(e) {
        return (this.get(Ee.WATCH_HISTORY) || {})[e] || []
    }
    setWatchedEpisodes(e, t) {
        const r = this.get(Ee.WATCH_HISTORY) || {};
        r[e] = t, this.set(Ee.WATCH_HISTORY, r)
    }
    clear() {
        try {
            Object.values(ve).forEach(e => {
                Object.keys(localStorage).forEach(t => {
                    t.startsWith(e) && localStorage.removeItem(t)
                })
            }), this.cache.clear(), this.listeners.clear(), this.debounceTimers.forEach(e => clearTimeout(e)), this.debounceTimers.clear(), this.clearPerformanceMetrics()
        } catch (e) {}
    }
    subscribe(e, t) {
        return this.listeners.has(e) || this.listeners.set(e, new Set), this.listeners.get(e).add(t), () => {
            const r = this.listeners.get(e);
            r && (r.delete(t), 0 === r.size && this.listeners.delete(e)), this.debounceTimers.has(e) && (clearTimeout(this.debounceTimers.get(e)), this.debounceTimers.delete(e))
        }
    }
    subscribeDynamic(e, t) {
        return this.listeners.has(e) || this.listeners.set(e, new Set), this.listeners.get(e).add(t), () => {
            this.listeners.get(e)?.delete(t)
        }
    }
    getTheme() {
        const e = this.get(Ee.THEME);
        return e || "dark"
    }
    setTheme(e) {
        const t = this.set(Ee.THEME, e);
        if (t && "undefined" != typeof document) {
            const t = document.documentElement;
            t.classList.remove("light-mode", "dark-mode", "anilist-mode", "catppuccin-mode"), t.classList.add(`${e}-mode`);
            const r = getComputedStyle(t).getPropertyValue("--global-primary-bg").trim() || "#080808";
            document.querySelectorAll('meta[name="theme-color"]').forEach(e => e.setAttribute("content", r))
        }
        return t
    }
    initializeTheme() {
        if ("undefined" != typeof window) {
            const e = this.getTheme();
            this.setTheme(e)
        }
    }
    getPerformanceMetrics() {
        return {
            ...this.performanceMetrics,
            cacheSize: this.cache.size,
            listenersCount: Array.from(this.listeners.values()).reduce((e, t) => e + t.size, 0),
            storageSize: this.getStorageSize()
        }
    }
    clearPerformanceMetrics() {
        this.performanceMetrics = {
            hits: 0,
            misses: 0,
            writes: 0,
            errors: 0
        }
    }
    setBatch(e) {
        return e.map(({
            key: e,
            value: t
        }) => this.set(e, t))
    }
    getBatch(e) {
        return e.map(e => this.get(e))
    }
    isStorageAvailable() {
        try {
            const e = "__storage_test__";
            return localStorage.setItem(e, "test"), localStorage.removeItem(e), !0
        } catch {
            return !1
        }
    }
    validateStorageIntegrity() {
        const e = [],
            t = [];
        try {
            this.isStorageAvailable() || (e.push("localStorage is not available"), t.push("Check browser privacy settings"));
            const r = this.getStorageSize(),
                a = 5242880;
            r > .8 * a && (e.push(`Storage is ${Math.round(r/a*100)}% full`), t.push("Consider clearing old data")), Object.values(Ee).forEach(r => {
                try {
                    const e = localStorage.getItem(r);
                    null !== e && JSON.parse(e)
                } catch {
                    e.push(`Invalid JSON in key: ${r}`), t.push(`Clear corrupted key: ${r}`)
                }
            });
            const n = Object.values(ve);
            let s = 0;
            for (let e in localStorage)
                if (localStorage.hasOwnProperty(e)) {
                    n.some(t => e.startsWith(t)) || e.startsWith("vds-player") || s++
                } return s > 0 && t.push(`Found ${s} orphaned keys`), {
                isValid: 0 === e.length,
                errors: e,
                recommendations: t
            }
        } catch (Ma) {
            return {
                isValid: !1,
                errors: [`Storage validation failed: ${Ma}`],
                recommendations: ["Try clearing all storage and refreshing"]
            }
        }
    }
    optimizeStorage() {
        const e = this.getStorageSize();
        let t = 0;
        try {
            this.performStorageCleanup();
            const r = this.get(Ee.EPISODE_PLAYBACK) || {},
                a = Date.now() - 15552e6,
                n = Object.fromEntries(Object.entries(r).filter(([, e]) => !e.lastUpdated || e.lastUpdated > a));
            Object.keys(n).length < Object.keys(r).length && (this.set(Ee.EPISODE_PLAYBACK, n), t += Object.keys(r).length - Object.keys(n).length), this.cache.clear();
            return {
                cleaned: t,
                sizeBefore: e,
                sizeAfter: this.getStorageSize()
            }
        } catch (r) {
            return {
                cleaned: 0,
                sizeBefore: e,
                sizeAfter: this.getStorageSize()
            }
        }
    }
    getStorageInfo() {
        return Te.getStorageInfo()
    }
}
const xe = Se.getInstance();

function Ie(e, t) {
    const [r, a] = H.useState(() => xe.get(e) ?? t ?? null), n = U.useCallback(t => {
        xe.set(e, t), a(t)
    }, [e]);
    return H.useEffect(() => xe.subscribe(e, e => {
        a(e)
    }), [e]), [r, n]
}
const Te = {
        addWatchedEpisode: (e, t) => {
            const r = xe.get(Ee.WATCH_HISTORY) ?? {},
                a = r[e] ?? [],
                n = a.findIndex(e => e.id === t.id),
                s = {
                    ...t,
                    lastVisited: Date.now()
                }; - 1 !== n ? a[n] = s : a.push(s), r[e] = a, xe.set(Ee.WATCH_HISTORY, r)
        },
        updateLastVisited: (e, t) => {
            const r = xe.get(Ee.RECENT_ANIME_VISITS) ?? {};
            r[e] = {
                timestamp: Date.now(),
                titleEnglish: t.title?.english ?? t.title?.romaji ?? "Unknown",
                titleRomaji: t.title?.romaji ?? t.title?.english ?? "Unknown",
                titleNative: t.title?.native ?? t.title?.romaji ?? "Unknown"
            }, xe.set(Ee.RECENT_ANIME_VISITS, r)
        },
        clearWatchingData: () => {
            xe.remove(Ee.WATCH_HISTORY), xe.remove(Ee.RECENT_ANIME_VISITS), xe.remove(Ee.EPISODE_PLAYBACK)
        },
        getStorageInfo: () => {
            try {
                let e = 0,
                    t = 0;
                return Object.values(ve).forEach(r => {
                    Object.keys(localStorage).forEach(a => {
                        if (a.startsWith(r)) {
                            const r = localStorage.getItem(a);
                            r && (e += a.length + r.length, t++)
                        }
                    })
                }), {
                    totalSize: e,
                    itemCount: t
                }
            } catch (e) {
                return {
                    totalSize: 0,
                    itemCount: 0
                }
            }
        }
    },
    Ce = ({
        children: e
    }) => {
        const t = xe.get(Ee.USER_SETTINGS);
        let r;
        if (t && "object" == typeof t) {
            let e = t.cardLayout;
            "classic" !== e && "anichart" !== e && "cardlist" !== e && (e = we.cardLayout);
            let a = t.cardSize;
            "large" !== a && "medium" !== a && (a = we.cardSize);
            let n = t.listLayout;
            "auto" !== n && "list" !== n && "grid" !== n && "imageList" !== n && (n = we.listLayout);
            let s = t.borderRadius;
            ("number" != typeof s || s < 0 || s > 1) && (s = we.borderRadius), r = {
                ...we,
                ...t,
                accentColor: t.accentColor || we.accentColor,
                borderRadius: s,
                cardLayout: e,
                cardSize: a,
                listLayout: n
            }
        } else r = {
            ...we,
            cardLayout: we.cardLayout,
            cardSize: we.cardSize,
            listLayout: we.listLayout
        };
        const [a, n] = U.useState(r);
        U.useEffect(() => {
            xe.set(Ee.USER_SETTINGS, a), document.documentElement.style.setProperty("--primary-accent", a.accentColor || we.accentColor);
            const e = function(e, t) {
                const r = parseInt(e.slice(1), 16),
                    a = Math.round(2.55 * t),
                    n = (r >> 16) - a,
                    s = (r >> 8 & 255) - a,
                    i = (255 & r) - a;
                return "#" + (16777216 + 65536 * (n < 255 ? n < 1 ? 0 : n : 255) + 256 * (s < 255 ? s < 1 ? 0 : s : 255) + (i < 255 ? i < 1 ? 0 : i : 255)).toString(16).slice(1)
            }(a.accentColor || we.accentColor, 30);

            function t(e, t) {
                let r = e.replace("#", "");
                3 === r.length && (r = r.split("").map(e => e + e).join(""));
                return `rgba(${parseInt(r.substring(0,2),16)}, ${parseInt(r.substring(2,4),16)}, ${parseInt(r.substring(4,6),16)}, ${t})`
            }
            document.documentElement.style.setProperty("--primary-accent-bg", e);
            const r = t(a.accentColor || we.accentColor, .25);
            document.documentElement.style.setProperty("--primary-accent-tr", r);
            const n = t(a.accentColor || we.accentColor, .1);
            document.documentElement.style.setProperty("--primary-accent-dk-tr", n), document.documentElement.style.setProperty("--global-border-radius", `${a.borderRadius??we.borderRadius}rem`)
        }, [a]);
        return $.jsx(ye.Provider, {
            value: {
                settings: a,
                setSettings: e => {
                    n(t => ({
                        ...t,
                        ...e
                    }))
                }
            },
            children: e
        })
    },
    ke = {
        name: "dark",
        mode: "dark",
        colors: {
            opposite: "#ffffff",
            primaryBg: "#080808",
            primaryBgTr: "rgba(8, 8, 8, 0.9)",
            secondaryBg: "#141414",
            tertiaryBg: "#222222",
            globalDiv: "#141414",
            globalDivTr: "#0e0e0e",
            globalDivTr2: "rgba(14, 14, 14, 0.3)",
            globalBorderColor: "rgba(245, 245, 245, 0.1)",
            globalText: "#e8e8e8",
            globalTextMuted: "#696969",
            globalTextMuted2: "#222222",
            globalTextMuted3: "#aaaaaa",
            globalCardBg: "#181818",
            globalCardTitleBg: "#151515",
            globalShadow: "rgba(0, 0, 0, 0.6)",
            globalShadowLight: "rgba(0, 0, 0, 0.6)",
            globalExtraXt: "rgba(0, 0, 0, 1)",
            globalPrimarySkeleton: "rgba(85, 85, 85, 0.1)",
            globalSecondarySkeleton: "rgba(85, 85, 85, 0.3)",
            globalButtonBg: "#202020",
            globalButtonBgLight: "#222222",
            globalButtonHoverBg: "#292929",
            globalButtonText: "#ebebeb",
            globalButtonShadow: "rgba(0, 0, 0, 0.6)",
            globalBorderRadius: "0.5rem",
            primaryAccent: "#b5a8ff",
            primaryAccentBg: "#595991",
            primaryAccentTr: "rgba(128, 128, 207, 0.25)",
            primaryAccentDkTr: "rgba(128, 128, 207, 0.1)",
            logo: "url('/icon-512x512.png')",
            logoTextTransparent: "url('@/assets/miruro/miruro-text-transparent-white.png')",
            ongoing: "#aaff00",
            completedIndicatorColor: "#00aaff",
            cancelledIndicatorColor: "#ff0000",
            notYetAiredIndicatorColor: "#ffa500",
            defaultIndicatorColor: "#808080"
        }
    },
    Oe = U.createContext({
        theme: ke,
        toggleTheme: () => {},
        setTheme: () => {}
    }),
    Re = [{
        name: "light",
        mode: "light",
        colors: {
            opposite: "#000000",
            primaryBg: "#f5f5f5",
            primaryBgTr: "rgba(245, 245, 245, 0.8)",
            secondaryBg: "#e0e0e0",
            tertiaryBg: "#dcdcdc",
            globalDiv: "#e0e0e0",
            globalDivTr: "#eaeaea",
            globalDivTr2: "rgba(234, 234, 234, 0.3)",
            globalBorderColor: "rgba(8, 8, 8, 0.1)",
            globalText: "#333",
            globalTextMuted: "#888",
            globalTextMuted2: "rgba(68, 68, 68, 0.3)",
            globalTextMuted3: "#888",
            globalCardBg: "#eee",
            globalCardTitleBg: "#e8e8e8",
            globalShadow: "rgba(0, 0, 0, 0.3)",
            globalShadowLight: "rgba(0, 0, 0, 0.15)",
            globalExtraXt: "rgba(0, 0, 0, 0.5)",
            globalPrimarySkeleton: "rgba(165, 165, 165, 0.1)",
            globalSecondarySkeleton: "rgba(165, 165, 165, 0.3)",
            globalButtonBg: "#1a1919",
            globalButtonBgLight: "#d4d4d4",
            globalButtonHoverBg: "#cfcfcf",
            globalButtonText: "#333",
            globalButtonShadow: "rgba(255, 255, 255, 0.5)",
            globalBorderRadius: "0.5rem",
            primaryAccent: "#b5a8ff",
            primaryAccentBg: "#595991",
            primaryAccentTr: "rgba(128, 128, 207, 0.25)",
            primaryAccentDkTr: "rgba(128, 128, 207, 0.1)",
            logo: "url('/icon-512x512.png')",
            logoTextTransparent: "url('@/assets/miruro/miruro-text-transparent-black.png')",
            ongoing: "#aaff00",
            completedIndicatorColor: "#00aaff",
            cancelledIndicatorColor: "#ff0000",
            notYetAiredIndicatorColor: "#ffa500",
            defaultIndicatorColor: "#808080"
        }
    }, ke, {
        name: "anilist",
        mode: "dark",
        colors: {
            opposite: "#ffffff",
            primaryBg: "rgb(11, 22, 34)",
            primaryBgTr: "rgba(11, 22, 34, 0.9)",
            secondaryBg: "rgb(21, 31, 46)",
            tertiaryBg: "rgb(15, 22, 31)",
            globalDiv: "#151f2e",
            globalDivTr: "#0f1928",
            globalDivTr2: "rgba(15, 25, 40, 0.3)",
            globalBorderColor: "rgba(159, 173, 189, 0.1)",
            globalText: "rgb(159, 173, 189)",
            globalTextMuted: "rgb(114, 138, 161)",
            globalTextMuted2: "rgb(133, 150, 165)",
            globalTextMuted3: "rgb(133, 150, 165)",
            globalCardBg: "rgb(15, 22, 31)",
            globalCardTitleBg: "rgb(6, 12, 19)",
            globalShadow: "rgba(0, 5, 15, 0.6)",
            globalShadowLight: "rgba(0, 5, 15, 0.6)",
            globalExtraXt: "rgba(0, 5, 15, 1)",
            globalPrimarySkeleton: "rgba(159, 173, 189, 0.1)",
            globalSecondarySkeleton: "rgba(159, 173, 189, 0.3)",
            globalButtonBg: "rgb(30,42,56)",
            globalButtonBgLight: "rgb(6,12,19)",
            globalButtonHoverBg: "rgb(21,31,46)",
            globalButtonText: "rgb(159,173,189)",
            globalButtonShadow: "rgba(0, 0, 0, 0.6)",
            globalBorderRadius: "0.5rem",
            primaryAccent: "#3db4f2",
            primaryAccentBg: "#0f2e5c",
            primaryAccentTr: "rgba(61,180,242, 0.25)",
            primaryAccentDkTr: "rgba(61,180,242, 0.1)",
            logo: "url('/icon-512x512.png')",
            logoTextTransparent: "url('@/assets/miruro/miruro-text-transparent-white.png')",
            ongoing: "#aaff00",
            completedIndicatorColor: "#00aaff",
            cancelledIndicatorColor: "#ff0000",
            notYetAiredIndicatorColor: "#ffa500",
            defaultIndicatorColor: "#808080"
        }
    }, {
        name: "catppuccin",
        mode: "dark",
        colors: {
            opposite: "#ffffff",
            primaryBg: "#1e1e2e",
            primaryBgTr: "rgba(30, 30, 46, 0.9)",
            secondaryBg: "#313244",
            tertiaryBg: "#11111b",
            globalDiv: "#282838",
            globalDivTr: "#181825",
            globalDivTr2: "rgba(24, 24, 37, 0.3)",
            globalBorderColor: "rgba(205, 214, 244, 0.1)",
            globalText: "#cdd6f4",
            globalTextMuted: "#bac2de",
            globalTextMuted2: "#a6adc8",
            globalTextMuted3: "#9399b2",
            globalCardBg: "#313244",
            globalCardTitleBg: "#181825",
            globalShadow: "rgba(17, 17, 27, 0.6)",
            globalShadowLight: "rgba(17, 17, 27, 0.6)",
            globalExtraXt: "rgba(17, 17, 27, 1)",
            globalPrimarySkeleton: "rgba(205, 214, 244, 0.1)",
            globalSecondarySkeleton: "rgba(205, 214, 244, 0.3)",
            globalButtonBg: "#181825",
            globalButtonBgLight: "#575268",
            globalButtonHoverBg: "#585b70",
            globalButtonText: "#cdd6f4",
            globalButtonShadow: "rgba(0,0,0,0.6)",
            globalBorderRadius: "0.5rem",
            primaryAccent: "#f5c2e7",
            primaryAccentBg: "#f5c2e7",
            primaryAccentTr: "rgba(245,194,231, 0.25)",
            primaryAccentDkTr: "rgba(245,194,231, 0.1)",
            logo: "url('/icon-512x512.png')",
            logoTextTransparent: "url('@/assets/miruro/miruro-text-transparent-white.png')",
            ongoing: "#aaff00",
            completedIndicatorColor: "#00aaff",
            cancelledIndicatorColor: "#ff0000",
            notYetAiredIndicatorColor: "#ffa500",
            defaultIndicatorColor: "#808080"
        }
    }],
    Ne = ({
        children: e
    }) => {
        const [t, r] = U.useState((() => {
            const e = xe.get(Ee.THEME);
            if (e) {
                const t = Re.findIndex(t => t.name === e);
                if (-1 !== t) return t
            }
            return Re.findIndex(e => "dark" === e.name)
        })()), a = Re[t];
        U.useEffect(() => {
            xe.setTheme(a.name)
        }, [a]);
        return $.jsx(Oe.Provider, {
            value: {
                theme: a,
                toggleTheme: () => {
                    r(e => (e + 1) % Re.length)
                },
                setTheme: e => {
                    const t = Re.findIndex(t => t.name === e);
                    r(-1 === t ? 0 : t)
                }
            },
            children: e
        })
    },
    Le = () => U.useContext(Oe);
const Pe = Array(12).fill(0),
    De = ({
        visible: e,
        className: t
    }) => H.createElement("div", {
        className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
        "data-visible": e
    }, H.createElement("div", {
        className: "sonner-spinner"
    }, Pe.map((e, t) => H.createElement("div", {
        className: "sonner-loading-bar",
        key: `spinner-bar-${t}`
    })))),
    je = H.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, H.createElement("path", {
        fillRule: "evenodd",
        d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
        clipRule: "evenodd"
    })),
    Me = H.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, H.createElement("path", {
        fillRule: "evenodd",
        d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
        clipRule: "evenodd"
    })),
    Ue = H.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, H.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
        clipRule: "evenodd"
    })),
    He = H.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, H.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
        clipRule: "evenodd"
    })),
    $e = H.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
    }, H.createElement("line", {
        x1: "18",
        y1: "6",
        x2: "6",
        y2: "18"
    }), H.createElement("line", {
        x1: "6",
        y1: "6",
        x2: "18",
        y2: "18"
    }));
let Be = 1;
const Ke = new class {
        constructor() {
            this.subscribe = e => (this.subscribers.push(e), () => {
                const t = this.subscribers.indexOf(e);
                this.subscribers.splice(t, 1)
            }), this.publish = e => {
                this.subscribers.forEach(t => t(e))
            }, this.addToast = e => {
                this.publish(e), this.toasts = [...this.toasts, e]
            }, this.create = e => {
                var t;
                const {
                    message: r,
                    ...a
                } = e, n = "number" == typeof(null == e ? void 0 : e.id) || (null == (t = e.id) ? void 0 : t.length) > 0 ? e.id : Be++, s = this.toasts.find(e => e.id === n), i = void 0 === e.dismissible || e.dismissible;
                return this.dismissedToasts.has(n) && this.dismissedToasts.delete(n), s ? this.toasts = this.toasts.map(t => t.id === n ? (this.publish({
                    ...t,
                    ...e,
                    id: n,
                    title: r
                }), {
                    ...t,
                    ...e,
                    id: n,
                    dismissible: i,
                    title: r
                }) : t) : this.addToast({
                    title: r,
                    ...a,
                    dismissible: i,
                    id: n
                }), n
            }, this.dismiss = e => (e ? (this.dismissedToasts.add(e), requestAnimationFrame(() => this.subscribers.forEach(t => t({
                id: e,
                dismiss: !0
            })))) : this.toasts.forEach(e => {
                this.subscribers.forEach(t => t({
                    id: e.id,
                    dismiss: !0
                }))
            }), e), this.message = (e, t) => this.create({
                ...t,
                message: e
            }), this.error = (e, t) => this.create({
                ...t,
                message: e,
                type: "error"
            }), this.success = (e, t) => this.create({
                ...t,
                type: "success",
                message: e
            }), this.info = (e, t) => this.create({
                ...t,
                type: "info",
                message: e
            }), this.warning = (e, t) => this.create({
                ...t,
                type: "warning",
                message: e
            }), this.loading = (e, t) => this.create({
                ...t,
                type: "loading",
                message: e
            }), this.promise = (e, t) => {
                if (!t) return;
                let r;
                void 0 !== t.loading && (r = this.create({
                    ...t,
                    promise: e,
                    type: "loading",
                    message: t.loading,
                    description: "function" != typeof t.description ? t.description : void 0
                }));
                const a = Promise.resolve(e instanceof Function ? e() : e);
                let n, s = void 0 !== r;
                const i = a.then(async e => {
                        n = ["resolve", e];
                        if (H.isValidElement(e)) s = !1, this.create({
                            id: r,
                            type: "default",
                            message: e
                        });
                        else if (ze(e) && !e.ok) {
                            s = !1;
                            const a = "function" == typeof t.error ? await t.error(`HTTP error! status: ${e.status}`) : t.error,
                                n = "function" == typeof t.description ? await t.description(`HTTP error! status: ${e.status}`) : t.description,
                                i = "object" == typeof a && !H.isValidElement(a) ? a : {
                                    message: a
                                };
                            this.create({
                                id: r,
                                type: "error",
                                description: n,
                                ...i
                            })
                        } else if (e instanceof Error) {
                            s = !1;
                            const a = "function" == typeof t.error ? await t.error(e) : t.error,
                                n = "function" == typeof t.description ? await t.description(e) : t.description,
                                i = "object" == typeof a && !H.isValidElement(a) ? a : {
                                    message: a
                                };
                            this.create({
                                id: r,
                                type: "error",
                                description: n,
                                ...i
                            })
                        } else if (void 0 !== t.success) {
                            s = !1;
                            const a = "function" == typeof t.success ? await t.success(e) : t.success,
                                n = "function" == typeof t.description ? await t.description(e) : t.description,
                                i = "object" == typeof a && !H.isValidElement(a) ? a : {
                                    message: a
                                };
                            this.create({
                                id: r,
                                type: "success",
                                description: n,
                                ...i
                            })
                        }
                    }).catch(async e => {
                        if (n = ["reject", e], void 0 !== t.error) {
                            s = !1;
                            const a = "function" == typeof t.error ? await t.error(e) : t.error,
                                n = "function" == typeof t.description ? await t.description(e) : t.description,
                                i = "object" == typeof a && !H.isValidElement(a) ? a : {
                                    message: a
                                };
                            this.create({
                                id: r,
                                type: "error",
                                description: n,
                                ...i
                            })
                        }
                    }).finally(() => {
                        s && (this.dismiss(r), r = void 0), null == t.finally || t.finally.call(t)
                    }),
                    o = () => new Promise((e, t) => i.then(() => "reject" === n[0] ? t(n[1]) : e(n[1])).catch(t));
                return "string" != typeof r && "number" != typeof r ? {
                    unwrap: o
                } : Object.assign(r, {
                    unwrap: o
                })
            }, this.custom = (e, t) => {
                const r = (null == t ? void 0 : t.id) || Be++;
                return this.create({
                    jsx: e(r),
                    id: r,
                    ...t
                }), r
            }, this.getActiveToasts = () => this.toasts.filter(e => !this.dismissedToasts.has(e.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = new Set
        }
    },
    ze = e => e && "object" == typeof e && "ok" in e && "boolean" == typeof e.ok && "status" in e && "number" == typeof e.status,
    Fe = (e, t) => {
        const r = (null == t ? void 0 : t.id) || Be++;
        return Ke.addToast({
            title: e,
            ...t,
            id: r
        }), r
    },
    We = Object.assign(Fe, {
        success: Ke.success,
        info: Ke.info,
        warning: Ke.warning,
        error: Ke.error,
        custom: Ke.custom,
        message: Ke.message,
        promise: Ke.promise,
        dismiss: Ke.dismiss,
        loading: Ke.loading
    }, {
        getHistory: () => Ke.toasts,
        getToasts: () => Ke.getActiveToasts()
    });

function Ge(e) {
    return void 0 !== e.label
}! function(e) {
    if ("undefined" == typeof document) return;
    let t = document.head || document.getElementsByTagName("head")[0],
        r = document.createElement("style");
    r.type = "text/css", t.appendChild(r), r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");
const Ve = 3,
    qe = 14;

function Ye(...e) {
    return e.filter(Boolean).join(" ")
}
const Je = e => {
    var t, r, a, n, s, i, o, l, c;
    const {
        invert: d,
        toast: u,
        unstyled: h,
        interacting: p,
        setHeights: m,
        visibleToasts: g,
        heights: f,
        index: y,
        toasts: b,
        expanded: w,
        removeToast: v,
        defaultRichColors: E,
        closeButton: A,
        style: _,
        cancelButtonStyle: S,
        actionButtonStyle: x,
        className: I = "",
        descriptionClassName: T = "",
        duration: C,
        position: k,
        gap: O,
        expandByDefault: R,
        classNames: N,
        icons: L,
        closeButtonAriaLabel: P = "Close toast"
    } = e, [D, j] = H.useState(null), [M, U] = H.useState(null), [$, B] = H.useState(!1), [K, z] = H.useState(!1), [F, W] = H.useState(!1), [G, V] = H.useState(!1), [q, Y] = H.useState(!1), [J, Z] = H.useState(0), [Q, X] = H.useState(0), ee = H.useRef(u.duration || C || 4e3), te = H.useRef(null), re = H.useRef(null), ae = 0 === y, ne = y + 1 <= g, se = u.type, ie = !1 !== u.dismissible, oe = u.className || "", le = u.descriptionClassName || "", ce = H.useMemo(() => f.findIndex(e => e.toastId === u.id) || 0, [f, u.id]), de = H.useMemo(() => {
        var e;
        return null != (e = u.closeButton) ? e : A
    }, [u.closeButton, A]), ue = H.useMemo(() => u.duration || C || 4e3, [u.duration, C]), he = H.useRef(0), pe = H.useRef(0), me = H.useRef(0), ge = H.useRef(null), [fe, ye] = k.split("-"), be = H.useMemo(() => f.reduce((e, t, r) => r >= ce ? e : e + t.height, 0), [f, ce]), we = (() => {
        const [e, t] = H.useState(document.hidden);
        return H.useEffect(() => {
            const e = () => {
                t(document.hidden)
            };
            return document.addEventListener("visibilitychange", e), () => window.removeEventListener("visibilitychange", e)
        }, []), e
    })(), ve = u.invert || d, Ee = "loading" === se;
    pe.current = H.useMemo(() => ce * O + be, [ce, be]), H.useEffect(() => {
        ee.current = ue
    }, [ue]), H.useEffect(() => {
        B(!0)
    }, []), H.useEffect(() => {
        const e = re.current;
        if (e) {
            const t = e.getBoundingClientRect().height;
            return X(t), m(e => [{
                toastId: u.id,
                height: t,
                position: u.position
            }, ...e]), () => m(e => e.filter(e => e.toastId !== u.id))
        }
    }, [m, u.id]), H.useLayoutEffect(() => {
        if (!$) return;
        const e = re.current,
            t = e.style.height;
        e.style.height = "auto";
        const r = e.getBoundingClientRect().height;
        e.style.height = t, X(r), m(e => e.find(e => e.toastId === u.id) ? e.map(e => e.toastId === u.id ? {
            ...e,
            height: r
        } : e) : [{
            toastId: u.id,
            height: r,
            position: u.position
        }, ...e])
    }, [$, u.title, u.description, m, u.id, u.jsx, u.action, u.cancel]);
    const Ae = H.useCallback(() => {
        z(!0), Z(pe.current), m(e => e.filter(e => e.toastId !== u.id)), setTimeout(() => {
            v(u)
        }, 200)
    }, [u, v, m, pe]);
    H.useEffect(() => {
        if (u.promise && "loading" === se || u.duration === 1 / 0 || "loading" === u.type) return;
        let e;
        return w || p || we ? (() => {
            if (me.current < he.current) {
                const e = (new Date).getTime() - he.current;
                ee.current = ee.current - e
            }
            me.current = (new Date).getTime()
        })() : ee.current !== 1 / 0 && (he.current = (new Date).getTime(), e = setTimeout(() => {
            null == u.onAutoClose || u.onAutoClose.call(u, u), Ae()
        }, ee.current)), () => clearTimeout(e)
    }, [w, p, u, se, we, Ae]), H.useEffect(() => {
        u.delete && (Ae(), null == u.onDismiss || u.onDismiss.call(u, u))
    }, [Ae, u.delete]);
    const _e = u.icon || (null == L ? void 0 : L[se]) || (e => {
        switch (e) {
            case "success":
                return je;
            case "info":
                return Ue;
            case "warning":
                return Me;
            case "error":
                return He;
            default:
                return null
        }
    })(se);
    var Se, xe;
    return H.createElement("li", {
        tabIndex: 0,
        ref: re,
        className: Ye(I, oe, null == N ? void 0 : N.toast, null == u || null == (t = u.classNames) ? void 0 : t.toast, null == N ? void 0 : N.default, null == N ? void 0 : N[se], null == u || null == (r = u.classNames) ? void 0 : r[se]),
        "data-sonner-toast": "",
        "data-rich-colors": null != (Se = u.richColors) ? Se : E,
        "data-styled": !Boolean(u.jsx || u.unstyled || h),
        "data-mounted": $,
        "data-promise": Boolean(u.promise),
        "data-swiped": q,
        "data-removed": K,
        "data-visible": ne,
        "data-y-position": fe,
        "data-x-position": ye,
        "data-index": y,
        "data-front": ae,
        "data-swiping": F,
        "data-dismissible": ie,
        "data-type": se,
        "data-invert": ve,
        "data-swipe-out": G,
        "data-swipe-direction": M,
        "data-expanded": Boolean(w || R && $),
        "data-testid": u.testId,
        style: {
            "--index": y,
            "--toasts-before": y,
            "--z-index": b.length - y,
            "--offset": `${K?J:pe.current}px`,
            "--initial-height": R ? "auto" : `${Q}px`,
            ..._,
            ...u.style
        },
        onDragEnd: () => {
            W(!1), j(null), ge.current = null
        },
        onPointerDown: e => {
            2 !== e.button && !Ee && ie && (te.current = new Date, Z(pe.current), e.target.setPointerCapture(e.pointerId), "BUTTON" !== e.target.tagName && (W(!0), ge.current = {
                x: e.clientX,
                y: e.clientY
            }))
        },
        onPointerUp: () => {
            var e, t, r;
            if (G || !ie) return;
            ge.current = null;
            const a = Number((null == (e = re.current) ? void 0 : e.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0),
                n = Number((null == (t = re.current) ? void 0 : t.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0),
                s = (new Date).getTime() - (null == (r = te.current) ? void 0 : r.getTime()),
                i = "x" === D ? a : n,
                o = Math.abs(i) / s;
            if (Math.abs(i) >= 45 || o > .11) return Z(pe.current), null == u.onDismiss || u.onDismiss.call(u, u), U("x" === D ? a > 0 ? "right" : "left" : n > 0 ? "down" : "up"), Ae(), void V(!0);
            var l, c;
            null == (l = re.current) || l.style.setProperty("--swipe-amount-x", "0px"), null == (c = re.current) || c.style.setProperty("--swipe-amount-y", "0px"), Y(!1), W(!1), j(null)
        },
        onPointerMove: t => {
            var r, a, n;
            if (!ge.current || !ie) return;
            if ((null == (r = window.getSelection()) ? void 0 : r.toString().length) > 0) return;
            const s = t.clientY - ge.current.y,
                i = t.clientX - ge.current.x;
            var o;
            const l = null != (o = e.swipeDirections) ? o : function(e) {
                const [t, r] = e.split("-"), a = [];
                return t && a.push(t), r && a.push(r), a
            }(k);
            !D && (Math.abs(i) > 1 || Math.abs(s) > 1) && j(Math.abs(i) > Math.abs(s) ? "x" : "y");
            let c = {
                x: 0,
                y: 0
            };
            const d = e => 1 / (1.5 + Math.abs(e) / 20);
            if ("y" === D) {
                if (l.includes("top") || l.includes("bottom"))
                    if (l.includes("top") && s < 0 || l.includes("bottom") && s > 0) c.y = s;
                    else {
                        const e = s * d(s);
                        c.y = Math.abs(e) < Math.abs(s) ? e : s
                    }
            } else if ("x" === D && (l.includes("left") || l.includes("right")))
                if (l.includes("left") && i < 0 || l.includes("right") && i > 0) c.x = i;
                else {
                    const e = i * d(i);
                    c.x = Math.abs(e) < Math.abs(i) ? e : i
                }(Math.abs(c.x) > 0 || Math.abs(c.y) > 0) && Y(!0), null == (a = re.current) || a.style.setProperty("--swipe-amount-x", `${c.x}px`), null == (n = re.current) || n.style.setProperty("--swipe-amount-y", `${c.y}px`)
        }
    }, de && !u.jsx && "loading" !== se ? H.createElement("button", {
        "aria-label": P,
        "data-disabled": Ee,
        "data-close-button": !0,
        onClick: Ee || !ie ? () => {} : () => {
            Ae(), null == u.onDismiss || u.onDismiss.call(u, u)
        },
        className: Ye(null == N ? void 0 : N.closeButton, null == u || null == (a = u.classNames) ? void 0 : a.closeButton)
    }, null != (xe = null == L ? void 0 : L.close) ? xe : $e) : null, (se || u.icon || u.promise) && null !== u.icon && (null !== (null == L ? void 0 : L[se]) || u.icon) ? H.createElement("div", {
        "data-icon": "",
        className: Ye(null == N ? void 0 : N.icon, null == u || null == (n = u.classNames) ? void 0 : n.icon)
    }, u.promise || "loading" === u.type && !u.icon ? u.icon || function() {
        var e, t;
        return (null == L ? void 0 : L.loading) ? H.createElement("div", {
            className: Ye(null == N ? void 0 : N.loader, null == u || null == (t = u.classNames) ? void 0 : t.loader, "sonner-loader"),
            "data-visible": "loading" === se
        }, L.loading) : H.createElement(De, {
            className: Ye(null == N ? void 0 : N.loader, null == u || null == (e = u.classNames) ? void 0 : e.loader),
            visible: "loading" === se
        })
    }() : null, "loading" !== u.type ? _e : null) : null, H.createElement("div", {
        "data-content": "",
        className: Ye(null == N ? void 0 : N.content, null == u || null == (s = u.classNames) ? void 0 : s.content)
    }, H.createElement("div", {
        "data-title": "",
        className: Ye(null == N ? void 0 : N.title, null == u || null == (i = u.classNames) ? void 0 : i.title)
    }, u.jsx ? u.jsx : "function" == typeof u.title ? u.title() : u.title), u.description ? H.createElement("div", {
        "data-description": "",
        className: Ye(T, le, null == N ? void 0 : N.description, null == u || null == (o = u.classNames) ? void 0 : o.description)
    }, "function" == typeof u.description ? u.description() : u.description) : null), H.isValidElement(u.cancel) ? u.cancel : u.cancel && Ge(u.cancel) ? H.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: u.cancelButtonStyle || S,
        onClick: e => {
            Ge(u.cancel) && ie && (null == u.cancel.onClick || u.cancel.onClick.call(u.cancel, e), Ae())
        },
        className: Ye(null == N ? void 0 : N.cancelButton, null == u || null == (l = u.classNames) ? void 0 : l.cancelButton)
    }, u.cancel.label) : null, H.isValidElement(u.action) ? u.action : u.action && Ge(u.action) ? H.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: u.actionButtonStyle || x,
        onClick: e => {
            Ge(u.action) && (null == u.action.onClick || u.action.onClick.call(u.action, e), e.defaultPrevented || Ae())
        },
        className: Ye(null == N ? void 0 : N.actionButton, null == u || null == (c = u.classNames) ? void 0 : c.actionButton)
    }, u.action.label) : null)
};

function Ze() {
    if ("undefined" == typeof window) return "ltr";
    if ("undefined" == typeof document) return "ltr";
    const e = document.documentElement.getAttribute("dir");
    return "auto" !== e && e ? e : window.getComputedStyle(document.documentElement).direction
}

function Qe(e, t) {
    const r = {};
    return [e, t].forEach((e, t) => {
        const a = 1 === t,
            n = a ? "--mobile-offset" : "--offset",
            s = a ? "16px" : "24px";

        function i(e) {
            ["top", "right", "bottom", "left"].forEach(t => {
                r[`${n}-${t}`] = "number" == typeof e ? `${e}px` : e
            })
        }
        "number" == typeof e || "string" == typeof e ? i(e) : "object" == typeof e ? ["top", "right", "bottom", "left"].forEach(t => {
            void 0 === e[t] ? r[`${n}-${t}`] = s : r[`${n}-${t}`] = "number" == typeof e[t] ? `${e[t]}px` : e[t]
        }) : i(s)
    }), r
}
const Xe = H.forwardRef(function(e, t) {
        const {
            id: r,
            invert: a,
            position: n = "bottom-right",
            hotkey: s = ["altKey", "KeyT"],
            expand: i,
            closeButton: o,
            className: l,
            offset: c,
            mobileOffset: d,
            theme: u = "light",
            richColors: h,
            duration: p,
            style: m,
            visibleToasts: g = Ve,
            toastOptions: f,
            dir: y = Ze(),
            gap: b = qe,
            icons: w,
            containerAriaLabel: v = "Notifications"
        } = e, [E, A] = H.useState([]), _ = H.useMemo(() => r ? E.filter(e => e.toasterId === r) : E.filter(e => !e.toasterId), [E, r]), S = H.useMemo(() => Array.from(new Set([n].concat(_.filter(e => e.position).map(e => e.position)))), [_, n]), [x, I] = H.useState([]), [T, C] = H.useState(!1), [k, O] = H.useState(!1), [R, N] = H.useState("system" !== u ? u : "undefined" != typeof window && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), L = H.useRef(null), P = s.join("+").replace(/Key/g, "").replace(/Digit/g, ""), D = H.useRef(null), j = H.useRef(!1), M = H.useCallback(e => {
            A(t => {
                var r;
                return (null == (r = t.find(t => t.id === e.id)) ? void 0 : r.delete) || Ke.dismiss(e.id), t.filter(({
                    id: t
                }) => t !== e.id)
            })
        }, []);
        return H.useEffect(() => Ke.subscribe(e => {
            e.dismiss ? requestAnimationFrame(() => {
                A(t => t.map(t => t.id === e.id ? {
                    ...t,
                    delete: !0
                } : t))
            }) : setTimeout(() => {
                B.flushSync(() => {
                    A(t => {
                        const r = t.findIndex(t => t.id === e.id);
                        return -1 !== r ? [...t.slice(0, r), {
                            ...t[r],
                            ...e
                        }, ...t.slice(r + 1)] : [e, ...t]
                    })
                })
            })
        }), [E]), H.useEffect(() => {
            if ("system" !== u) return void N(u);
            if ("system" === u && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? N("dark") : N("light")), "undefined" == typeof window) return;
            const e = window.matchMedia("(prefers-color-scheme: dark)");
            try {
                e.addEventListener("change", ({
                    matches: e
                }) => {
                    N(e ? "dark" : "light")
                })
            } catch (t) {
                e.addListener(({
                    matches: e
                }) => {
                    try {
                        N(e ? "dark" : "light")
                    } catch (ml) {}
                })
            }
        }, [u]), H.useEffect(() => {
            E.length <= 1 && C(!1)
        }, [E]), H.useEffect(() => {
            const e = e => {
                var t;
                var r;
                s.every(t => e[t] || e.code === t) && (C(!0), null == (r = L.current) || r.focus());
                "Escape" !== e.code || document.activeElement !== L.current && !(null == (t = L.current) ? void 0 : t.contains(document.activeElement)) || C(!1)
            };
            return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e)
        }, [s]), H.useEffect(() => {
            if (L.current) return () => {
                D.current && (D.current.focus({
                    preventScroll: !0
                }), D.current = null, j.current = !1)
            }
        }, [L.current]), H.createElement("section", {
            ref: t,
            "aria-label": `${v} ${P}`,
            tabIndex: -1,
            "aria-live": "polite",
            "aria-relevant": "additions text",
            "aria-atomic": "false",
            suppressHydrationWarning: !0
        }, S.map((t, r) => {
            var n;
            const [s, u] = t.split("-");
            return _.length ? H.createElement("ol", {
                key: t,
                dir: "auto" === y ? Ze() : y,
                tabIndex: -1,
                ref: L,
                className: l,
                "data-sonner-toaster": !0,
                "data-sonner-theme": R,
                "data-y-position": s,
                "data-x-position": u,
                style: {
                    "--front-toast-height": `${(null==(n=x[0])?void 0:n.height)||0}px`,
                    "--width": "356px",
                    "--gap": `${b}px`,
                    ...m,
                    ...Qe(c, d)
                },
                onBlur: e => {
                    j.current && !e.currentTarget.contains(e.relatedTarget) && (j.current = !1, D.current && (D.current.focus({
                        preventScroll: !0
                    }), D.current = null))
                },
                onFocus: e => {
                    e.target instanceof HTMLElement && "false" === e.target.dataset.dismissible || j.current || (j.current = !0, D.current = e.relatedTarget)
                },
                onMouseEnter: () => C(!0),
                onMouseMove: () => C(!0),
                onMouseLeave: () => {
                    k || C(!1)
                },
                onDragEnd: () => C(!1),
                onPointerDown: e => {
                    e.target instanceof HTMLElement && "false" === e.target.dataset.dismissible || O(!0)
                },
                onPointerUp: () => O(!1)
            }, _.filter(e => !e.position && 0 === r || e.position === t).map((r, n) => {
                var s, l;
                return H.createElement(Je, {
                    key: r.id,
                    icons: w,
                    index: n,
                    toast: r,
                    defaultRichColors: h,
                    duration: null != (s = null == f ? void 0 : f.duration) ? s : p,
                    className: null == f ? void 0 : f.className,
                    descriptionClassName: null == f ? void 0 : f.descriptionClassName,
                    invert: a,
                    visibleToasts: g,
                    closeButton: null != (l = null == f ? void 0 : f.closeButton) ? l : o,
                    interacting: k,
                    position: t,
                    style: null == f ? void 0 : f.style,
                    unstyled: null == f ? void 0 : f.unstyled,
                    classNames: null == f ? void 0 : f.classNames,
                    cancelButtonStyle: null == f ? void 0 : f.cancelButtonStyle,
                    actionButtonStyle: null == f ? void 0 : f.actionButtonStyle,
                    closeButtonAriaLabel: null == f ? void 0 : f.closeButtonAriaLabel,
                    removeToast: M,
                    toasts: _.filter(e => e.position == r.position),
                    heights: x.filter(e => e.position == r.position),
                    setHeights: I,
                    expandByDefault: i,
                    gap: b,
                    expanded: T,
                    swipeDirections: e.swipeDirections
                })
            })) : null
        }))
    }),
    et = {
        BASE_URL: "/",
        DEV: !1,
        MODE: "production",
        PROD: !0,
        SSR: !1
    };

function tt(e) {
    if ("undefined" != typeof window && window.env) return window.env[e];
    try {
        return et?.[e]
    } catch {
        return
    }
}
const rt = tt("VITE_AL_CLIENT_ID") || "",
    at = tt("VITE_AL_REDIRECT_URI") || "";
async function nt(e) {
    try {
        const t = await ce.post("/api/token", {
            code: e
        });
        if (!t.data.access_token) throw new Error("No access token in response");
        return t.data.access_token
    } catch (t) {
        throw new Error("Failed to exchange code for token")
    }
}
const st = {
    system: {
        all: ["system"],
        health: () => [...st.system.all, "health"]
    },
    auth: {
        all: ["auth"],
        currentUser: () => [...st.auth.all, "current-user"],
        userByUsername: e => [...st.auth.all, "user", e],
        tokenValidation: () => [...st.auth.all, "token-validation"]
    },
    anilist: {
        all: ["anilist"],
        info: e => [...st.anilist.all, "info", e],
        userList: e => [...st.anilist.all, "user-list", e],
        notifications: {
            all: () => ["anilist", "notifications"],
            infinite: e => ["anilist", "notifications", "infinite", e],
            count: () => ["anilist", "notifications", "count"]
        },
        search: e => [...st.anilist.all, "search", e]
    },
    episodes: {
        all: ["episodes"],
        list: (e, t) => [...st.episodes.all, "list", e, t],
        sources: (e, t, r, a, n) => [...st.episodes.all, "sources", e, t, r, a, n]
    },
    search: {
        all: ["search"],
        browse: e => [...st.search.all, "browse", e],
        advanced: e => [...st.search.all, "advanced", e],
        infiniteAdvanced: e => [...st.search.all, "infiniteAdvanced", e],
        topAiring: e => [...st.search.all, "topAiring", e],
        upcoming: e => [...st.search.all, "upcoming", e],
        top: e => [...st.search.all, "top", e],
        trending: e => [...st.search.all, "trending", e],
        popular: e => [...st.search.all, "popular", e],
        recentlyUpdated: e => [...st.search.all, "recentlyUpdated", e]
    },
    random: {
        all: ["random"],
        anime: () => [...st.random.all, "anime"]
    },
    schedule: {
        all: ["schedule"],
        airing: e => [...st.schedule.all, "airing", e]
    }
};

function it(e) {
    xe.set(Ee.ACCESS_TOKEN, e)
}

function ot() {
    const e = te(),
        t = xe.get(Ee.ACCESS_TOKEN),
        r = re(),
        {
            data: a,
            isLoading: n,
            error: s
        } = ae({
            queryKey: st.auth.currentUser(),
            queryFn: () => async function(e) {
                try {
                    const t = await ce.post("https://graphql.anilist.co/", {
                        query: "\n    query {\n      Viewer {\n        id\n        name\n        avatar {\n          large\n        }\n        createdAt\n        bannerImage\n        about(asHtml: true)\n        mediaListOptions {\n          scoreFormat\n        }\n        statistics {\n          anime {\n            count\n            episodesWatched\n            meanScore\n            minutesWatched\n          }\n        }\n      }\n    }\n  "
                    }, {
                        headers: {
                            Authorization: `Bearer ${e}`,
                            "Content-Type": "application/json"
                        }
                    });
                    if (t.data.errors) throw new Error(t.data.errors[0]?.message || "GraphQL error");
                    return t.data.data.Viewer
                } catch (s) {
                    throw new Error("Failed to fetch user data")
                }
            }(t),
            enabled: !!t && !r,
            staleTime: 18e5,
            gcTime: 864e5,
            retry: (e, t) => 401 !== t?.response?.status && 403 !== t?.response?.status && e < 2,
            meta: {
                onError: () => {
                    o()
                }
            }
        }),
        i = ne({
            mutationFn: async e => {
                const t = await nt(e);
                return it(t), t
            },
            onSuccess: () => {
                e.invalidateQueries({
                    queryKey: st.auth.all
                })
            },
            onError: e => {
                We.error("Login failed. Please try again.")
            }
        }),
        o = () => {
            xe.remove(Ee.ACCESS_TOKEN), e.clear(), window.dispatchEvent(new CustomEvent("authUpdate"))
        };
    return {
        user: a || null,
        isLoading: n,
        isLoggedIn: !!a && !!t,
        error: s,
        login: () => {
            try {
                window.location.href = `https://anilist.co/api/v2/oauth/authorize?${new URLSearchParams({client_id:rt,scope:"",response_type:"code",redirect_uri:at,state:de()}).toString()}`
            } catch (e) {
                We.error("Failed to start login process")
            }
        },
        logout: o,
        loginWithCode: i.mutate,
        isLoggingIn: i.isPending
    }
}

function lt(e) {
    const t = te();
    return ne({
        mutationFn: async e => {
            const t = await nt(e);
            return it(t), t
        },
        onSuccess: () => {
            t.invalidateQueries({
                queryKey: st.auth.all
            }), e?.()
        },
        onError: e => {}
    })
}
const ct = new TextEncoder,
    dt = new TextDecoder,
    ut = 2 ** 32;

function ht(...e) {
    const t = e.reduce((e, {
            length: t
        }) => e + t, 0),
        r = new Uint8Array(t);
    let a = 0;
    for (const n of e) r.set(n, a), a += n.length;
    return r
}

function pt(e, t, r) {
    if (t < 0 || t >= ut) throw new RangeError(`value must be >= 0 and <= 4294967295. Received ${t}`);
    e.set([t >>> 24, t >>> 16, t >>> 8, 255 & t], r)
}

function mt(e) {
    const t = Math.floor(e / ut),
        r = e % ut,
        a = new Uint8Array(8);
    return pt(a, t, 0), pt(a, r, 4), a
}

function gt(e) {
    const t = new Uint8Array(4);
    return pt(t, e), t
}

function ft(e) {
    if (Uint8Array.fromBase64) return Uint8Array.fromBase64("string" == typeof e ? e : dt.decode(e), {
        alphabet: "base64url"
    });
    let t = e;
    t instanceof Uint8Array && (t = dt.decode(t)), t = t.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "");
    try {
        return function(e) {
            if (Uint8Array.fromBase64) return Uint8Array.fromBase64(e);
            const t = atob(e),
                r = new Uint8Array(t.length);
            for (let a = 0; a < t.length; a++) r[a] = t.charCodeAt(a);
            return r
        }(t)
    } catch {
        throw new TypeError("The input to be decoded is not correctly encoded.")
    }
}

function yt(e) {
    let t = e;
    return "string" == typeof t && (t = ct.encode(t)), Uint8Array.prototype.toBase64 ? t.toBase64({
        alphabet: "base64url",
        omitPadding: !0
    }) : function(e) {
        if (Uint8Array.prototype.toBase64) return e.toBase64();
        const t = [];
        for (let r = 0; r < e.length; r += 32768) t.push(String.fromCharCode.apply(null, e.subarray(r, r + 32768)));
        return btoa(t.join(""))
    }(t).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
}
class bt extends Error {
    static code = "ERR_JOSE_GENERIC";
    code = "ERR_JOSE_GENERIC";
    constructor(e, t) {
        super(e, t), this.name = this.constructor.name, Error.captureStackTrace?.(this, this.constructor)
    }
}
class wt extends bt {
    static code = "ERR_JOSE_ALG_NOT_ALLOWED";
    code = "ERR_JOSE_ALG_NOT_ALLOWED"
}
class vt extends bt {
    static code = "ERR_JOSE_NOT_SUPPORTED";
    code = "ERR_JOSE_NOT_SUPPORTED"
}
class Et extends bt {
    static code = "ERR_JWE_DECRYPTION_FAILED";
    code = "ERR_JWE_DECRYPTION_FAILED";
    constructor(e = "decryption operation failed", t) {
        super(e, t)
    }
}
class At extends bt {
    static code = "ERR_JWE_INVALID";
    code = "ERR_JWE_INVALID"
}

function _t(e) {
    switch (e) {
        case "A128GCM":
        case "A128GCMKW":
        case "A192GCM":
        case "A192GCMKW":
        case "A256GCM":
        case "A256GCMKW":
            return 96;
        case "A128CBC-HS256":
        case "A192CBC-HS384":
        case "A256CBC-HS512":
            return 128;
        default:
            throw new vt(`Unsupported JWE Algorithm: ${e}`)
    }
}
const St = (e, t) => {
        if (t.length << 3 !== _t(e)) throw new At("Invalid Initialization Vector length")
    },
    xt = (e, t) => {
        const r = e.byteLength << 3;
        if (r !== t) throw new At(`Invalid Content Encryption Key length. Expected ${t} bits, got ${r} bits`)
    };

function It(e, t = "algorithm.name") {
    return new TypeError(`CryptoKey does not support this operation, its ${t} must be ${e}`)
}

function Tt(e, t) {
    return e.name === t
}

function Ct(e, t, r) {
    switch (t) {
        case "A128GCM":
        case "A192GCM":
        case "A256GCM": {
            if (!Tt(e.algorithm, "AES-GCM")) throw It("AES-GCM");
            const r = parseInt(t.slice(1, 4), 10);
            if (e.algorithm.length !== r) throw It(r, "algorithm.length");
            break
        }
        case "A128KW":
        case "A192KW":
        case "A256KW": {
            if (!Tt(e.algorithm, "AES-KW")) throw It("AES-KW");
            const r = parseInt(t.slice(1, 4), 10);
            if (e.algorithm.length !== r) throw It(r, "algorithm.length");
            break
        }
        case "ECDH":
            switch (e.algorithm.name) {
                case "ECDH":
                case "X25519":
                    break;
                default:
                    throw It("ECDH or X25519")
            }
            break;
        case "PBES2-HS256+A128KW":
        case "PBES2-HS384+A192KW":
        case "PBES2-HS512+A256KW":
            if (!Tt(e.algorithm, "PBKDF2")) throw It("PBKDF2");
            break;
        case "RSA-OAEP":
        case "RSA-OAEP-256":
        case "RSA-OAEP-384":
        case "RSA-OAEP-512": {
            if (!Tt(e.algorithm, "RSA-OAEP")) throw It("RSA-OAEP");
            const r = parseInt(t.slice(9), 10) || 1;
            if ((a = e.algorithm.hash, parseInt(a.name.slice(4), 10)) !== r) throw It(`SHA-${r}`, "algorithm.hash");
            break
        }
        default:
            throw new TypeError("CryptoKey does not support this operation")
    }
    var a;
    ! function(e, t) {
        if (t && !e.usages.includes(t)) throw new TypeError(`CryptoKey does not support this operation, its usages must include ${t}.`)
    }(e, r)
}

function kt(e, t, ...r) {
    if ((r = r.filter(Boolean)).length > 2) {
        const t = r.pop();
        e += `one of type ${r.join(", ")}, or ${t}.`
    } else 2 === r.length ? e += `one of type ${r[0]} or ${r[1]}.` : e += `of type ${r[0]}.`;
    return null == t ? e += ` Received ${t}` : "function" == typeof t && t.name ? e += ` Received function ${t.name}` : "object" == typeof t && null != t && t.constructor?.name && (e += ` Received an instance of ${t.constructor.name}`), e
}
const Ot = (e, ...t) => kt("Key must be ", e, ...t);

function Rt(e, t, ...r) {
    return kt(`Key for the ${e} algorithm must be `, t, ...r)
}

function Nt(e) {
    if (!Lt(e)) throw new Error("CryptoKey instance expected")
}

function Lt(e) {
    return "CryptoKey" === e?.[Symbol.toStringTag]
}

function Pt(e) {
    return "KeyObject" === e?.[Symbol.toStringTag]
}
const Dt = e => Lt(e) || Pt(e);
async function jt(e, t, r, a, n, s) {
    if (!(t instanceof Uint8Array)) throw new TypeError(Ot(t, "Uint8Array"));
    const i = parseInt(e.slice(1, 4), 10),
        o = await crypto.subtle.importKey("raw", t.subarray(i >> 3), "AES-CBC", !1, ["decrypt"]),
        l = await crypto.subtle.importKey("raw", t.subarray(0, i >> 3), {
            hash: "SHA-" + (i << 1),
            name: "HMAC"
        }, !1, ["sign"]),
        c = ht(s, a, r, mt(s.length << 3)),
        d = new Uint8Array((await crypto.subtle.sign("HMAC", l, c)).slice(0, i >> 3));
    let u, h;
    try {
        u = await async function(e, t) {
            if (!(e instanceof Uint8Array)) throw new TypeError("First argument must be a buffer");
            if (!(t instanceof Uint8Array)) throw new TypeError("Second argument must be a buffer");
            const r = {
                    name: "HMAC",
                    hash: "SHA-256"
                },
                a = await crypto.subtle.generateKey(r, !1, ["sign"]),
                n = new Uint8Array(await crypto.subtle.sign(r, a, e)),
                s = new Uint8Array(await crypto.subtle.sign(r, a, t));
            let i = 0,
                o = -1;
            for (; ++o < 32;) i |= n[o] ^ s[o];
            return 0 === i
        }(n, d)
    } catch {}
    if (!u) throw new Et;
    try {
        h = new Uint8Array(await crypto.subtle.decrypt({
            iv: a,
            name: "AES-CBC"
        }, o, r))
    } catch {}
    if (!h) throw new Et;
    return h
}
const Mt = async (e, t, r, a, n, s) => {
    if (!(Lt(t) || t instanceof Uint8Array)) throw new TypeError(Ot(t, "CryptoKey", "KeyObject", "Uint8Array", "JSON Web Key"));
    if (!a) throw new At("JWE Initialization Vector missing");
    if (!n) throw new At("JWE Authentication Tag missing");
    switch (St(e, a), e) {
        case "A128CBC-HS256":
        case "A192CBC-HS384":
        case "A256CBC-HS512":
            return t instanceof Uint8Array && xt(t, parseInt(e.slice(-3), 10)), jt(e, t, r, a, n, s);
        case "A128GCM":
        case "A192GCM":
        case "A256GCM":
            return t instanceof Uint8Array && xt(t, parseInt(e.slice(1, 4), 10)), async function(e, t, r, a, n, s) {
                let i;
                t instanceof Uint8Array ? i = await crypto.subtle.importKey("raw", t, "AES-GCM", !1, ["decrypt"]) : (Ct(t, e, "decrypt"), i = t);
                try {
                    return new Uint8Array(await crypto.subtle.decrypt({
                        additionalData: s,
                        iv: a,
                        name: "AES-GCM",
                        tagLength: 128
                    }, i, ht(r, n)))
                } catch {
                    throw new Et
                }
            }(e, t, r, a, n, s);
        default:
            throw new vt("Unsupported JWE Content Encryption Algorithm")
    }
}, Ut = (...e) => {
    const t = e.filter(Boolean);
    if (0 === t.length || 1 === t.length) return !0;
    let r;
    for (const a of t) {
        const e = Object.keys(a);
        if (r && 0 !== r.size)
            for (const t of e) {
                if (r.has(t)) return !1;
                r.add(t)
            } else r = new Set(e)
    }
    return !0
};
const Ht = e => {
    if ("object" != typeof(t = e) || null === t || "[object Object]" !== Object.prototype.toString.call(e)) return !1;
    var t;
    if (null === Object.getPrototypeOf(e)) return !0;
    let r = e;
    for (; null !== Object.getPrototypeOf(r);) r = Object.getPrototypeOf(r);
    return Object.getPrototypeOf(e) === r
};

function $t(e, t) {
    if (e.algorithm.length !== parseInt(t.slice(1, 4), 10)) throw new TypeError(`Invalid key size for alg: ${t}`)
}

function Bt(e, t, r) {
    return e instanceof Uint8Array ? crypto.subtle.importKey("raw", e, "AES-KW", !0, [r]) : (Ct(e, t, r), e)
}
async function Kt(e, t, r) {
    const a = await Bt(t, e, "wrapKey");
    $t(a, e);
    const n = await crypto.subtle.importKey("raw", r, {
        hash: "SHA-256",
        name: "HMAC"
    }, !0, ["sign"]);
    return new Uint8Array(await crypto.subtle.wrapKey("raw", n, a, "AES-KW"))
}
async function zt(e, t, r) {
    const a = await Bt(t, e, "unwrapKey");
    $t(a, e);
    const n = await crypto.subtle.unwrapKey("raw", r, a, "AES-KW", {
        hash: "SHA-256",
        name: "HMAC"
    }, !0, ["sign"]);
    return new Uint8Array(await crypto.subtle.exportKey("raw", n))
}
const Ft = async (e, t) => {
    const r = `SHA-${e.slice(-3)}`;
    return new Uint8Array(await crypto.subtle.digest(r, t))
};

function Wt(e) {
    return ht(gt(e.length), e)
}
async function Gt(e, t, r, a, n = new Uint8Array(0), s = new Uint8Array(0)) {
    Ct(e, "ECDH"), Ct(t, "ECDH", "deriveBits");
    const i = ht(Wt(ct.encode(r)), Wt(n), Wt(s), gt(a), new Uint8Array(0)),
        o = new Uint8Array(await crypto.subtle.deriveBits({
            name: e.algorithm.name,
            public: e
        }, t, function(e) {
            if ("X25519" === e.algorithm.name) return 256;
            return Math.ceil(parseInt(e.algorithm.namedCurve.slice(-3), 10) / 8) << 3
        }(e)));
    return async function(e, t, r) {
        const a = t >> 3,
            n = Math.ceil(a / 32),
            s = new Uint8Array(32 * n);
        for (let i = 1; i <= n; i++) {
            const t = new Uint8Array(4 + e.length + r.length);
            t.set(gt(i), 0), t.set(e, 4), t.set(r, 4 + e.length);
            const a = await Ft("sha256", t);
            s.set(a, 32 * (i - 1))
        }
        return s.slice(0, a)
    }(o, a, i)
}

function Vt(e) {
    switch (e.algorithm.namedCurve) {
        case "P-256":
        case "P-384":
        case "P-521":
            return !0;
        default:
            return "X25519" === e.algorithm.name
    }
}
async function qt(e, t, r, a) {
    if (!(e instanceof Uint8Array) || e.length < 8) throw new At("PBES2 Salt Input must be 8 or more octets");
    const n = ((e, t) => ht(ct.encode(e), new Uint8Array([0]), t))(t, e),
        s = parseInt(t.slice(13, 16), 10),
        i = {
            hash: `SHA-${t.slice(8,11)}`,
            iterations: r,
            name: "PBKDF2",
            salt: n
        },
        o = await
    function(e, t) {
        return e instanceof Uint8Array ? crypto.subtle.importKey("raw", e, "PBKDF2", !1, ["deriveBits"]) : (Ct(e, t, "deriveBits"), e)
    }(a, t);
    return new Uint8Array(await crypto.subtle.deriveBits(i, o, s))
}
const Yt = (e, t) => {
        if (e.startsWith("RS") || e.startsWith("PS")) {
            const {
                modulusLength: r
            } = t.algorithm;
            if ("number" != typeof r || r < 2048) throw new TypeError(`${e} requires key modulusLength to be 2048 bits or larger`)
        }
    },
    Jt = e => {
        switch (e) {
            case "RSA-OAEP":
            case "RSA-OAEP-256":
            case "RSA-OAEP-384":
            case "RSA-OAEP-512":
                return "RSA-OAEP";
            default:
                throw new vt(`alg ${e} is not supported either by JOSE or your javascript runtime`)
        }
    };

function Zt(e) {
    switch (e) {
        case "A128GCM":
            return 128;
        case "A192GCM":
            return 192;
        case "A256GCM":
        case "A128CBC-HS256":
            return 256;
        case "A192CBC-HS384":
            return 384;
        case "A256CBC-HS512":
            return 512;
        default:
            throw new vt(`Unsupported JWE Algorithm: ${e}`)
    }
}
const Qt = e => crypto.getRandomValues(new Uint8Array(Zt(e) >> 3));
const Xt = async e => {
    if (!e.alg) throw new TypeError('"alg" argument is required when "jwk.alg" is not present');
    const {
        algorithm: t,
        keyUsages: r
    } = function(e) {
        let t, r;
        switch (e.kty) {
            case "AKP":
                switch (e.alg) {
                    case "ML-DSA-44":
                    case "ML-DSA-65":
                    case "ML-DSA-87":
                        t = {
                            name: e.alg
                        }, r = e.priv ? ["sign"] : ["verify"];
                        break;
                    default:
                        throw new vt('Invalid or unsupported JWK "alg" (Algorithm) Parameter value')
                }
                break;
            case "RSA":
                switch (e.alg) {
                    case "PS256":
                    case "PS384":
                    case "PS512":
                        t = {
                            name: "RSA-PSS",
                            hash: `SHA-${e.alg.slice(-3)}`
                        }, r = e.d ? ["sign"] : ["verify"];
                        break;
                    case "RS256":
                    case "RS384":
                    case "RS512":
                        t = {
                            name: "RSASSA-PKCS1-v1_5",
                            hash: `SHA-${e.alg.slice(-3)}`
                        }, r = e.d ? ["sign"] : ["verify"];
                        break;
                    case "RSA-OAEP":
                    case "RSA-OAEP-256":
                    case "RSA-OAEP-384":
                    case "RSA-OAEP-512":
                        t = {
                            name: "RSA-OAEP",
                            hash: `SHA-${parseInt(e.alg.slice(-3),10)||1}`
                        }, r = e.d ? ["decrypt", "unwrapKey"] : ["encrypt", "wrapKey"];
                        break;
                    default:
                        throw new vt('Invalid or unsupported JWK "alg" (Algorithm) Parameter value')
                }
                break;
            case "EC":
                switch (e.alg) {
                    case "ES256":
                        t = {
                            name: "ECDSA",
                            namedCurve: "P-256"
                        }, r = e.d ? ["sign"] : ["verify"];
                        break;
                    case "ES384":
                        t = {
                            name: "ECDSA",
                            namedCurve: "P-384"
                        }, r = e.d ? ["sign"] : ["verify"];
                        break;
                    case "ES512":
                        t = {
                            name: "ECDSA",
                            namedCurve: "P-521"
                        }, r = e.d ? ["sign"] : ["verify"];
                        break;
                    case "ECDH-ES":
                    case "ECDH-ES+A128KW":
                    case "ECDH-ES+A192KW":
                    case "ECDH-ES+A256KW":
                        t = {
                            name: "ECDH",
                            namedCurve: e.crv
                        }, r = e.d ? ["deriveBits"] : [];
                        break;
                    default:
                        throw new vt('Invalid or unsupported JWK "alg" (Algorithm) Parameter value')
                }
                break;
            case "OKP":
                switch (e.alg) {
                    case "Ed25519":
                    case "EdDSA":
                        t = {
                            name: "Ed25519"
                        }, r = e.d ? ["sign"] : ["verify"];
                        break;
                    case "ECDH-ES":
                    case "ECDH-ES+A128KW":
                    case "ECDH-ES+A192KW":
                    case "ECDH-ES+A256KW":
                        t = {
                            name: e.crv
                        }, r = e.d ? ["deriveBits"] : [];
                        break;
                    default:
                        throw new vt('Invalid or unsupported JWK "alg" (Algorithm) Parameter value')
                }
                break;
            default:
                throw new vt('Invalid or unsupported JWK "kty" (Key Type) Parameter value')
        }
        return {
            algorithm: t,
            keyUsages: r
        }
    }(e), a = {
        ...e
    };
    return "AKP" !== a.kty && delete a.alg, delete a.use, crypto.subtle.importKey("jwk", a, t, e.ext ?? (!e.d && !e.priv), e.key_ops ?? r)
};
async function er(e, t, r) {
    if (!Ht(e)) throw new TypeError("JWK must be an object");
    let a;
    switch (t ??= e.alg, a ??= e.ext, e.kty) {
        case "oct":
            if ("string" != typeof e.k || !e.k) throw new TypeError('missing "k" (Key Value) Parameter value');
            return ft(e.k);
        case "RSA":
            if ("oth" in e && void 0 !== e.oth) throw new vt('RSA JWK "oth" (Other Primes Info) Parameter value is not supported');
            return Xt({
                ...e,
                alg: t,
                ext: a
            });
        case "AKP":
            if ("string" != typeof e.alg || !e.alg) throw new TypeError('missing "alg" (Algorithm) Parameter value');
            if (void 0 !== t && t !== e.alg) throw new TypeError("JWK alg and alg option value mismatch");
            return Xt({
                ...e,
                ext: a
            });
        case "EC":
        case "OKP":
            return Xt({
                ...e,
                alg: t,
                ext: a
            });
        default:
            throw new vt('Unsupported "kty" (Key Type) Parameter value')
    }
}
const tr = async (e, t, r, a, n) => {
    if (!(Lt(r) || r instanceof Uint8Array)) throw new TypeError(Ot(r, "CryptoKey", "KeyObject", "Uint8Array", "JSON Web Key"));
    var s;
    switch (a ? St(e, a) : (s = e, a = crypto.getRandomValues(new Uint8Array(_t(s) >> 3))), e) {
        case "A128CBC-HS256":
        case "A192CBC-HS384":
        case "A256CBC-HS512":
            return r instanceof Uint8Array && xt(r, parseInt(e.slice(-3), 10)), async function(e, t, r, a, n) {
                if (!(r instanceof Uint8Array)) throw new TypeError(Ot(r, "Uint8Array"));
                const s = parseInt(e.slice(1, 4), 10),
                    i = await crypto.subtle.importKey("raw", r.subarray(s >> 3), "AES-CBC", !1, ["encrypt"]),
                    o = await crypto.subtle.importKey("raw", r.subarray(0, s >> 3), {
                        hash: "SHA-" + (s << 1),
                        name: "HMAC"
                    }, !1, ["sign"]),
                    l = new Uint8Array(await crypto.subtle.encrypt({
                        iv: a,
                        name: "AES-CBC"
                    }, i, t)),
                    c = ht(n, a, l, mt(n.length << 3));
                return {
                    ciphertext: l,
                    tag: new Uint8Array((await crypto.subtle.sign("HMAC", o, c)).slice(0, s >> 3)),
                    iv: a
                }
            }(e, t, r, a, n);
        case "A128GCM":
        case "A192GCM":
        case "A256GCM":
            return r instanceof Uint8Array && xt(r, parseInt(e.slice(1, 4), 10)), async function(e, t, r, a, n) {
                let s;
                r instanceof Uint8Array ? s = await crypto.subtle.importKey("raw", r, "AES-GCM", !1, ["encrypt"]) : (Ct(r, e, "encrypt"), s = r);
                const i = new Uint8Array(await crypto.subtle.encrypt({
                        additionalData: n,
                        iv: a,
                        name: "AES-GCM",
                        tagLength: 128
                    }, s, t)),
                    o = i.slice(-16);
                return {
                    ciphertext: i.slice(0, -16),
                    tag: o,
                    iv: a
                }
            }(e, t, r, a, n);
        default:
            throw new vt("Unsupported JWE Content Encryption Algorithm")
    }
};
const rr = async (e, t, r, a, n) => {
    switch (e) {
        case "dir":
            if (void 0 !== r) throw new At("Encountered unexpected JWE Encrypted Key");
            return t;
        case "ECDH-ES":
            if (void 0 !== r) throw new At("Encountered unexpected JWE Encrypted Key");
        case "ECDH-ES+A128KW":
        case "ECDH-ES+A192KW":
        case "ECDH-ES+A256KW": {
            if (!Ht(a.epk)) throw new At('JOSE Header "epk" (Ephemeral Public Key) missing or invalid');
            if (Nt(t), !Vt(t)) throw new vt("ECDH with the provided key is not allowed or not supported by your javascript runtime");
            const n = await er(a.epk, e);
            let s, i;
            if (Nt(n), void 0 !== a.apu) {
                if ("string" != typeof a.apu) throw new At('JOSE Header "apu" (Agreement PartyUInfo) invalid');
                try {
                    s = ft(a.apu)
                } catch {
                    throw new At("Failed to base64url decode the apu")
                }
            }
            if (void 0 !== a.apv) {
                if ("string" != typeof a.apv) throw new At('JOSE Header "apv" (Agreement PartyVInfo) invalid');
                try {
                    i = ft(a.apv)
                } catch {
                    throw new At("Failed to base64url decode the apv")
                }
            }
            const o = await Gt(n, t, "ECDH-ES" === e ? a.enc : e, "ECDH-ES" === e ? Zt(a.enc) : parseInt(e.slice(-5, -2), 10), s, i);
            if ("ECDH-ES" === e) return o;
            if (void 0 === r) throw new At("JWE Encrypted Key missing");
            return zt(e.slice(-6), o, r)
        }
        case "RSA-OAEP":
        case "RSA-OAEP-256":
        case "RSA-OAEP-384":
        case "RSA-OAEP-512":
            if (void 0 === r) throw new At("JWE Encrypted Key missing");
            return Nt(t), async function(e, t, r) {
                return Ct(t, e, "decrypt"), Yt(e, t), new Uint8Array(await crypto.subtle.decrypt(Jt(e), t, r))
            }(e, t, r);
        case "PBES2-HS256+A128KW":
        case "PBES2-HS384+A192KW":
        case "PBES2-HS512+A256KW": {
            if (void 0 === r) throw new At("JWE Encrypted Key missing");
            if ("number" != typeof a.p2c) throw new At('JOSE Header "p2c" (PBES2 Count) missing or invalid');
            const n = 1e4;
            if (a.p2c > n) throw new At('JOSE Header "p2c" (PBES2 Count) out is of acceptable bounds');
            if ("string" != typeof a.p2s) throw new At('JOSE Header "p2s" (PBES2 Salt) missing or invalid');
            let s;
            try {
                s = ft(a.p2s)
            } catch {
                throw new At("Failed to base64url decode the p2s")
            }
            return async function(e, t, r, a, n) {
                const s = await qt(n, e, a, t);
                return zt(e.slice(-6), s, r)
            }(e, t, r, a.p2c, s)
        }
        case "A128KW":
        case "A192KW":
        case "A256KW":
            if (void 0 === r) throw new At("JWE Encrypted Key missing");
            return zt(e, t, r);
        case "A128GCMKW":
        case "A192GCMKW":
        case "A256GCMKW": {
            if (void 0 === r) throw new At("JWE Encrypted Key missing");
            if ("string" != typeof a.iv) throw new At('JOSE Header "iv" (Initialization Vector) missing or invalid');
            if ("string" != typeof a.tag) throw new At('JOSE Header "tag" (Authentication Tag) missing or invalid');
            let n, s;
            try {
                n = ft(a.iv)
            } catch {
                throw new At("Failed to base64url decode the iv")
            }
            try {
                s = ft(a.tag)
            } catch {
                throw new At("Failed to base64url decode the tag")
            }
            return async function(e, t, r, a, n) {
                const s = e.slice(0, 7);
                return Mt(s, t, r, a, n, new Uint8Array(0))
            }(e, t, r, n, s)
        }
        default:
            throw new vt('Invalid or unsupported "alg" (JWE Algorithm) header value')
    }
}, ar = (e, t, r, a, n) => {
    if (void 0 !== n.crit && void 0 === a?.crit) throw new e('"crit" (Critical) Header Parameter MUST be integrity protected');
    if (!a || void 0 === a.crit) return new Set;
    if (!Array.isArray(a.crit) || 0 === a.crit.length || a.crit.some(e => "string" != typeof e || 0 === e.length)) throw new e('"crit" (Critical) Header Parameter MUST be an array of non-empty strings when present');
    let s;
    s = void 0 !== r ? new Map([...Object.entries(r), ...t.entries()]) : t;
    for (const i of a.crit) {
        if (!s.has(i)) throw new vt(`Extension Header Parameter "${i}" is not recognized`);
        if (void 0 === n[i]) throw new e(`Extension Header Parameter "${i}" is missing`);
        if (s.get(i) && void 0 === a[i]) throw new e(`Extension Header Parameter "${i}" MUST be integrity protected`)
    }
    return new Set(a.crit)
};

function nr(e) {
    return Ht(e) && "string" == typeof e.kty
}
let sr;
const ir = async (e, t, r, a = !1) => {
    sr ||= new WeakMap;
    let n = sr.get(e);
    if (n?.[r]) return n[r];
    const s = await Xt({
        ...t,
        alg: r
    });
    return a && Object.freeze(e), n ? n[r] = s : sr.set(e, {
        [r]: s
    }), s
}, or = async (e, t) => {
    if (e instanceof Uint8Array) return e;
    if (Lt(e)) return e;
    if (Pt(e)) {
        if ("secret" === e.type) return e.export();
        if ("toCryptoKey" in e && "function" == typeof e.toCryptoKey) try {
            return ((e, t) => {
                sr ||= new WeakMap;
                let r = sr.get(e);
                if (r?.[t]) return r[t];
                const a = "public" === e.type,
                    n = !!a;
                let s;
                if ("x25519" === e.asymmetricKeyType) {
                    switch (t) {
                        case "ECDH-ES":
                        case "ECDH-ES+A128KW":
                        case "ECDH-ES+A192KW":
                        case "ECDH-ES+A256KW":
                            break;
                        default:
                            throw new TypeError("given KeyObject instance cannot be used for this algorithm")
                    }
                    s = e.toCryptoKey(e.asymmetricKeyType, n, a ? [] : ["deriveBits"])
                }
                if ("ed25519" === e.asymmetricKeyType) {
                    if ("EdDSA" !== t && "Ed25519" !== t) throw new TypeError("given KeyObject instance cannot be used for this algorithm");
                    s = e.toCryptoKey(e.asymmetricKeyType, n, [a ? "verify" : "sign"])
                }
                switch (e.asymmetricKeyType) {
                    case "ml-dsa-44":
                    case "ml-dsa-65":
                    case "ml-dsa-87":
                        if (t !== e.asymmetricKeyType.toUpperCase()) throw new TypeError("given KeyObject instance cannot be used for this algorithm");
                        s = e.toCryptoKey(e.asymmetricKeyType, n, [a ? "verify" : "sign"])
                }
                if ("rsa" === e.asymmetricKeyType) {
                    let r;
                    switch (t) {
                        case "RSA-OAEP":
                            r = "SHA-1";
                            break;
                        case "RS256":
                        case "PS256":
                        case "RSA-OAEP-256":
                            r = "SHA-256";
                            break;
                        case "RS384":
                        case "PS384":
                        case "RSA-OAEP-384":
                            r = "SHA-384";
                            break;
                        case "RS512":
                        case "PS512":
                        case "RSA-OAEP-512":
                            r = "SHA-512";
                            break;
                        default:
                            throw new TypeError("given KeyObject instance cannot be used for this algorithm")
                    }
                    if (t.startsWith("RSA-OAEP")) return e.toCryptoKey({
                        name: "RSA-OAEP",
                        hash: r
                    }, n, a ? ["encrypt"] : ["decrypt"]);
                    s = e.toCryptoKey({
                        name: t.startsWith("PS") ? "RSA-PSS" : "RSASSA-PKCS1-v1_5",
                        hash: r
                    }, n, [a ? "verify" : "sign"])
                }
                if ("ec" === e.asymmetricKeyType) {
                    const r = new Map([
                        ["prime256v1", "P-256"],
                        ["secp384r1", "P-384"],
                        ["secp521r1", "P-521"]
                    ]).get(e.asymmetricKeyDetails?.namedCurve);
                    if (!r) throw new TypeError("given KeyObject instance cannot be used for this algorithm");
                    "ES256" === t && "P-256" === r && (s = e.toCryptoKey({
                        name: "ECDSA",
                        namedCurve: r
                    }, n, [a ? "verify" : "sign"])), "ES384" === t && "P-384" === r && (s = e.toCryptoKey({
                        name: "ECDSA",
                        namedCurve: r
                    }, n, [a ? "verify" : "sign"])), "ES512" === t && "P-521" === r && (s = e.toCryptoKey({
                        name: "ECDSA",
                        namedCurve: r
                    }, n, [a ? "verify" : "sign"])), t.startsWith("ECDH-ES") && (s = e.toCryptoKey({
                        name: "ECDH",
                        namedCurve: r
                    }, n, a ? [] : ["deriveBits"]))
                }
                if (!s) throw new TypeError("given KeyObject instance cannot be used for this algorithm");
                return r ? r[t] = s : sr.set(e, {
                    [t]: s
                }), s
            })(e, t)
        } catch (Ma) {
            if (Ma instanceof TypeError) throw Ma
        }
        let r = e.export({
            format: "jwk"
        });
        return ir(e, r, t)
    }
    if (nr(e)) return e.k ? ft(e.k) : ir(e, e, t, !0);
    throw new Error("unreachable")
}, lr = e => e?.[Symbol.toStringTag], cr = (e, t, r) => {
    if (void 0 !== t.use) {
        let e;
        switch (r) {
            case "sign":
            case "verify":
                e = "sig";
                break;
            case "encrypt":
            case "decrypt":
                e = "enc"
        }
        if (t.use !== e) throw new TypeError(`Invalid key for this operation, its "use" must be "${e}" when present`)
    }
    if (void 0 !== t.alg && t.alg !== e) throw new TypeError(`Invalid key for this operation, its "alg" must be "${e}" when present`);
    if (Array.isArray(t.key_ops)) {
        let a;
        switch (!0) {
            case "sign" === r || "verify" === r:
            case "dir" === e:
            case e.includes("CBC-HS"):
                a = r;
                break;
            case e.startsWith("PBES2"):
                a = "deriveBits";
                break;
            case /^A\d{3}(?:GCM)?(?:KW)?$/.test(e):
                a = !e.includes("GCM") && e.endsWith("KW") ? "encrypt" === r ? "wrapKey" : "unwrapKey" : r;
                break;
            case "encrypt" === r && e.startsWith("RSA"):
                a = "wrapKey";
                break;
            case "decrypt" === r:
                a = e.startsWith("RSA") ? "unwrapKey" : "deriveBits"
        }
        if (a && !1 === t.key_ops?.includes?.(a)) throw new TypeError(`Invalid key for this operation, its "key_ops" must include "${a}" when present`)
    }
    return !0
}, dr = (e, t, r) => {
    e.startsWith("HS") || "dir" === e || e.startsWith("PBES2") || /^A(?:128|192|256)(?:GCM)?(?:KW)?$/.test(e) || /^A(?:128|192|256)CBC-HS(?:256|384|512)$/.test(e) ? ((e, t, r) => {
        if (!(t instanceof Uint8Array)) {
            if (nr(t)) {
                if (function(e) {
                        return "oct" === e.kty && "string" == typeof e.k
                    }(t) && cr(e, t, r)) return;
                throw new TypeError('JSON Web Key for symmetric algorithms must have JWK "kty" (Key Type) equal to "oct" and the JWK "k" (Key Value) present')
            }
            if (!Dt(t)) throw new TypeError(Rt(e, t, "CryptoKey", "KeyObject", "JSON Web Key", "Uint8Array"));
            if ("secret" !== t.type) throw new TypeError(`${lr(t)} instances for symmetric algorithms must be of type "secret"`)
        }
    })(e, t, r) : ((e, t, r) => {
        if (nr(t)) switch (r) {
            case "decrypt":
            case "sign":
                if (function(e) {
                        return "oct" !== e.kty && ("AKP" === e.kty && "string" == typeof e.priv || "string" == typeof e.d)
                    }(t) && cr(e, t, r)) return;
                throw new TypeError("JSON Web Key for this operation be a private JWK");
            case "encrypt":
            case "verify":
                if (function(e) {
                        return "oct" !== e.kty && void 0 === e.d && void 0 === e.priv
                    }(t) && cr(e, t, r)) return;
                throw new TypeError("JSON Web Key for this operation be a public JWK")
        }
        if (!Dt(t)) throw new TypeError(Rt(e, t, "CryptoKey", "KeyObject", "JSON Web Key"));
        if ("secret" === t.type) throw new TypeError(`${lr(t)} instances for asymmetric algorithms must not be of type "secret"`);
        if ("public" === t.type) switch (r) {
            case "sign":
                throw new TypeError(`${lr(t)} instances for asymmetric algorithm signing must be of type "private"`);
            case "decrypt":
                throw new TypeError(`${lr(t)} instances for asymmetric algorithm decryption must be of type "private"`)
        }
        if ("private" === t.type) switch (r) {
            case "verify":
                throw new TypeError(`${lr(t)} instances for asymmetric algorithm verifying must be of type "public"`);
            case "encrypt":
                throw new TypeError(`${lr(t)} instances for asymmetric algorithm encryption must be of type "public"`)
        }
    })(e, t, r)
};
async function ur(e, t, r) {
    if (e instanceof Uint8Array && (e = dt.decode(e)), "string" != typeof e) throw new At("Compact JWE must be a string or Uint8Array");
    const {
        0: a,
        1: n,
        2: s,
        3: i,
        4: o,
        length: l
    } = e.split(".");
    if (5 !== l) throw new At("Invalid Compact JWE");
    const c = await async function(e, t, r) {
        if (!Ht(e)) throw new At("Flattened JWE must be an object");
        if (void 0 === e.protected && void 0 === e.header && void 0 === e.unprotected) throw new At("JOSE Header missing");
        if (void 0 !== e.iv && "string" != typeof e.iv) throw new At("JWE Initialization Vector incorrect type");
        if ("string" != typeof e.ciphertext) throw new At("JWE Ciphertext missing or incorrect type");
        if (void 0 !== e.tag && "string" != typeof e.tag) throw new At("JWE Authentication Tag incorrect type");
        if (void 0 !== e.protected && "string" != typeof e.protected) throw new At("JWE Protected Header incorrect type");
        if (void 0 !== e.encrypted_key && "string" != typeof e.encrypted_key) throw new At("JWE Encrypted Key incorrect type");
        if (void 0 !== e.aad && "string" != typeof e.aad) throw new At("JWE AAD incorrect type");
        if (void 0 !== e.header && !Ht(e.header)) throw new At("JWE Shared Unprotected Header incorrect type");
        if (void 0 !== e.unprotected && !Ht(e.unprotected)) throw new At("JWE Per-Recipient Unprotected Header incorrect type");
        let a;
        if (e.protected) try {
            const t = ft(e.protected);
            a = JSON.parse(dt.decode(t))
        } catch {
            throw new At("JWE Protected Header is invalid")
        }
        if (!Ut(a, e.header, e.unprotected)) throw new At("JWE Protected, JWE Unprotected Header, and JWE Per-Recipient Unprotected Header Parameter names must be disjoint");
        const n = {
            ...a,
            ...e.header,
            ...e.unprotected
        };
        if (ar(At, new Map, r?.crit, a, n), void 0 !== n.zip) throw new vt('JWE "zip" (Compression Algorithm) Header Parameter is not supported.');
        const {
            alg: s,
            enc: i
        } = n;
        if ("string" != typeof s || !s) throw new At("missing JWE Algorithm (alg) in JWE Header");
        if ("string" != typeof i || !i) throw new At("missing JWE Encryption Algorithm (enc) in JWE Header");
        if (s.startsWith("PBES2")) throw new wt('"alg" (Algorithm) Header Parameter value not allowed');
        let o;
        if (void 0 !== e.encrypted_key) try {
            o = ft(e.encrypted_key)
        } catch {
            throw new At("Failed to base64url decode the encrypted_key")
        }
        let l = !1;
        "function" == typeof t && (t = await t(a, e), l = !0), dr("dir" === s ? i : s, t, "decrypt");
        const c = await or(t, s);
        let d, u, h;
        try {
            d = await rr(s, c, o, n)
        } catch (Ma) {
            if (Ma instanceof TypeError || Ma instanceof At || Ma instanceof vt) throw Ma;
            d = Qt(i)
        }
        if (void 0 !== e.iv) try {
            u = ft(e.iv)
        } catch {
            throw new At("Failed to base64url decode the iv")
        }
        if (void 0 !== e.tag) try {
            h = ft(e.tag)
        } catch {
            throw new At("Failed to base64url decode the tag")
        }
        const p = ct.encode(e.protected ?? "");
        let m, g;
        m = void 0 !== e.aad ? ht(p, ct.encode("."), ct.encode(e.aad)) : p;
        try {
            g = ft(e.ciphertext)
        } catch {
            throw new At("Failed to base64url decode the ciphertext")
        }
        const f = {
            plaintext: await Mt(i, d, g, u, h, m)
        };
        if (void 0 !== e.protected && (f.protectedHeader = a), void 0 !== e.aad) try {
            f.additionalAuthenticatedData = ft(e.aad)
        } catch {
            throw new At("Failed to base64url decode the aad")
        }
        return void 0 !== e.unprotected && (f.sharedUnprotectedHeader = e.unprotected), void 0 !== e.header && (f.unprotectedHeader = e.header), l ? {
            ...f,
            key: c
        } : f
    }({
        ciphertext: i,
        iv: s || void 0,
        protected: a,
        tag: o || void 0,
        encrypted_key: n || void 0
    }, t, r), d = {
        plaintext: c.plaintext,
        protectedHeader: c.protectedHeader
    };
    return "function" == typeof t ? {
        ...d,
        key: c.key
    } : d
}
const hr = Symbol();
async function pr(e) {
    return async function(e) {
        if (Pt(e)) {
            if ("secret" !== e.type) return e.export({
                format: "jwk"
            });
            e = e.export()
        }
        if (e instanceof Uint8Array) return {
            kty: "oct",
            k: yt(e)
        };
        if (!Lt(e)) throw new TypeError(Ot(e, "CryptoKey", "KeyObject", "Uint8Array"));
        if (!e.extractable) throw new TypeError("non-extractable CryptoKey cannot be exported as a JWK");
        const {
            ext: t,
            key_ops: r,
            alg: a,
            use: n,
            ...s
        } = await crypto.subtle.exportKey("jwk", e);
        return "AKP" === s.kty && (s.alg = a), s
    }(e)
}
const mr = async (e, t, r, a, n = {}) => {
    let s, i, o;
    switch (e) {
        case "dir":
            o = r;
            break;
        case "ECDH-ES":
        case "ECDH-ES+A128KW":
        case "ECDH-ES+A192KW":
        case "ECDH-ES+A256KW": {
            if (Nt(r), !Vt(r)) throw new vt("ECDH with the provided key is not allowed or not supported by your javascript runtime");
            const {
                apu: l,
                apv: c
            } = n;
            let d;
            d = n.epk ? await or(n.epk, e) : (await crypto.subtle.generateKey(r.algorithm, !0, ["deriveBits"])).privateKey;
            const {
                x: u,
                y: h,
                crv: p,
                kty: m
            } = await pr(d), g = await Gt(r, d, "ECDH-ES" === e ? t : e, "ECDH-ES" === e ? Zt(t) : parseInt(e.slice(-5, -2), 10), l, c);
            if (i = {
                    epk: {
                        x: u,
                        crv: p,
                        kty: m
                    }
                }, "EC" === m && (i.epk.y = h), l && (i.apu = yt(l)), c && (i.apv = yt(c)), "ECDH-ES" === e) {
                o = g;
                break
            }
            o = a || Qt(t);
            const f = e.slice(-6);
            s = await Kt(f, g, o);
            break
        }
        case "RSA-OAEP":
        case "RSA-OAEP-256":
        case "RSA-OAEP-384":
        case "RSA-OAEP-512":
            o = a || Qt(t), Nt(r), s = await async function(e, t, r) {
                return Ct(t, e, "encrypt"), Yt(e, t), new Uint8Array(await crypto.subtle.encrypt(Jt(e), t, r))
            }(e, r, o);
            break;
        case "PBES2-HS256+A128KW":
        case "PBES2-HS384+A192KW":
        case "PBES2-HS512+A256KW": {
            o = a || Qt(t);
            const {
                p2c: l,
                p2s: c
            } = n;
            ({
                encryptedKey: s,
                ...i
            } = await async function(e, t, r, a = 2048, n = crypto.getRandomValues(new Uint8Array(16))) {
                const s = await qt(n, e, a, t);
                return {
                    encryptedKey: await Kt(e.slice(-6), s, r),
                    p2c: a,
                    p2s: yt(n)
                }
            }(e, r, o, l, c));
            break
        }
        case "A128KW":
        case "A192KW":
        case "A256KW":
            o = a || Qt(t), s = await Kt(e, r, o);
            break;
        case "A128GCMKW":
        case "A192GCMKW":
        case "A256GCMKW": {
            o = a || Qt(t);
            const {
                iv: l
            } = n;
            ({
                encryptedKey: s,
                ...i
            } = await async function(e, t, r, a) {
                const n = e.slice(0, 7),
                    s = await tr(n, r, t, a, new Uint8Array(0));
                return {
                    encryptedKey: s.ciphertext,
                    iv: yt(s.iv),
                    tag: yt(s.tag)
                }
            }(e, r, o, l));
            break
        }
        default:
            throw new vt('Invalid or unsupported "alg" (JWE Algorithm) header value')
    }
    return {
        cek: o,
        encryptedKey: s,
        parameters: i
    }
};
class gr {
    #e;
    #t;
    #r;
    #a;
    #n;
    #s;
    #i;
    #o;
    constructor(e) {
        if (!(e instanceof Uint8Array)) throw new TypeError("plaintext must be an instance of Uint8Array");
        this.#e = e
    }
    setKeyManagementParameters(e) {
        if (this.#o) throw new TypeError("setKeyManagementParameters can only be called once");
        return this.#o = e, this
    }
    setProtectedHeader(e) {
        if (this.#t) throw new TypeError("setProtectedHeader can only be called once");
        return this.#t = e, this
    }
    setSharedUnprotectedHeader(e) {
        if (this.#r) throw new TypeError("setSharedUnprotectedHeader can only be called once");
        return this.#r = e, this
    }
    setUnprotectedHeader(e) {
        if (this.#a) throw new TypeError("setUnprotectedHeader can only be called once");
        return this.#a = e, this
    }
    setAdditionalAuthenticatedData(e) {
        return this.#n = e, this
    }
    setContentEncryptionKey(e) {
        if (this.#s) throw new TypeError("setContentEncryptionKey can only be called once");
        return this.#s = e, this
    }
    setInitializationVector(e) {
        if (this.#i) throw new TypeError("setInitializationVector can only be called once");
        return this.#i = e, this
    }
    async encrypt(e, t) {
        if (!this.#t && !this.#a && !this.#r) throw new At("either setProtectedHeader, setUnprotectedHeader, or sharedUnprotectedHeader must be called before #encrypt()");
        if (!Ut(this.#t, this.#a, this.#r)) throw new At("JWE Protected, JWE Shared Unprotected and JWE Per-Recipient Header Parameter names must be disjoint");
        const r = {
            ...this.#t,
            ...this.#a,
            ...this.#r
        };
        if (ar(At, new Map, t?.crit, this.#t, r), void 0 !== r.zip) throw new vt('JWE "zip" (Compression Algorithm) Header Parameter is not supported.');
        const {
            alg: a,
            enc: n
        } = r;
        if ("string" != typeof a || !a) throw new At('JWE "alg" (Algorithm) Header Parameter missing or invalid');
        if ("string" != typeof n || !n) throw new At('JWE "enc" (Encryption Algorithm) Header Parameter missing or invalid');
        let s, i, o, l, c;
        if (this.#s && ("dir" === a || "ECDH-ES" === a)) throw new TypeError(`setContentEncryptionKey cannot be called with JWE "alg" (Algorithm) Header ${a}`);
        dr("dir" === a ? n : a, e, "encrypt");
        {
            let r;
            const o = await or(e, a);
            ({
                cek: i,
                encryptedKey: s,
                parameters: r
            } = await mr(a, n, o, this.#s, this.#o)), r && (t && hr in t ? this.#a ? this.#a = {
                ...this.#a,
                ...r
            } : this.setUnprotectedHeader(r) : this.#t ? this.#t = {
                ...this.#t,
                ...r
            } : this.setProtectedHeader(r))
        }
        l = this.#t ? ct.encode(yt(JSON.stringify(this.#t))) : ct.encode(""), this.#n ? (c = yt(this.#n), o = ht(l, ct.encode("."), ct.encode(c))) : o = l;
        const {
            ciphertext: d,
            tag: u,
            iv: h
        } = await tr(n, this.#e, i, this.#i, o), p = {
            ciphertext: yt(d)
        };
        return h && (p.iv = yt(h)), u && (p.tag = yt(u)), s && (p.encrypted_key = yt(s)), c && (p.aad = c), this.#t && (p.protected = dt.decode(l)), this.#r && (p.unprotected = this.#r), this.#a && (p.header = this.#a), p
    }
}
class fr {
    #l;
    constructor(e) {
        this.#l = new gr(e)
    }
    setContentEncryptionKey(e) {
        return this.#l.setContentEncryptionKey(e), this
    }
    setInitializationVector(e) {
        return this.#l.setInitializationVector(e), this
    }
    setProtectedHeader(e) {
        return this.#l.setProtectedHeader(e), this
    }
    setKeyManagementParameters(e) {
        return this.#l.setKeyManagementParameters(e), this
    }
    async encrypt(e, t) {
        const r = await this.#l.encrypt(e, t);
        return [r.protected, r.encrypted_key, r.iv, r.ciphertext, r.tag].join(".")
    }
}

function yr(e) {
    let t = e.length;
    for (; --t >= 0;) e[t] = 0
}
const br = 256,
    wr = 286,
    vr = 30,
    Er = 15,
    Ar = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
    _r = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
    Sr = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
    xr = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
    Ir = new Array(576);
yr(Ir);
const Tr = new Array(60);
yr(Tr);
const Cr = new Array(512);
yr(Cr);
const kr = new Array(256);
yr(kr);
const Or = new Array(29);
yr(Or);
const Rr = new Array(vr);

function Nr(e, t, r, a, n) {
    this.static_tree = e, this.extra_bits = t, this.extra_base = r, this.elems = a, this.max_length = n, this.has_stree = e && e.length
}
let Lr, Pr, Dr;

function jr(e, t) {
    this.dyn_tree = e, this.max_code = 0, this.stat_desc = t
}
yr(Rr);
const Mr = e => e < 256 ? Cr[e] : Cr[256 + (e >>> 7)],
    Ur = (e, t) => {
        e.pending_buf[e.pending++] = 255 & t, e.pending_buf[e.pending++] = t >>> 8 & 255
    },
    Hr = (e, t, r) => {
        e.bi_valid > 16 - r ? (e.bi_buf |= t << e.bi_valid & 65535, Ur(e, e.bi_buf), e.bi_buf = t >> 16 - e.bi_valid, e.bi_valid += r - 16) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid += r)
    },
    $r = (e, t, r) => {
        Hr(e, r[2 * t], r[2 * t + 1])
    },
    Br = (e, t) => {
        let r = 0;
        do {
            r |= 1 & e, e >>>= 1, r <<= 1
        } while (--t > 0);
        return r >>> 1
    },
    Kr = (e, t, r) => {
        const a = new Array(16);
        let n, s, i = 0;
        for (n = 1; n <= Er; n++) i = i + r[n - 1] << 1, a[n] = i;
        for (s = 0; s <= t; s++) {
            let t = e[2 * s + 1];
            0 !== t && (e[2 * s] = Br(a[t]++, t))
        }
    },
    zr = e => {
        let t;
        for (t = 0; t < wr; t++) e.dyn_ltree[2 * t] = 0;
        for (t = 0; t < vr; t++) e.dyn_dtree[2 * t] = 0;
        for (t = 0; t < 19; t++) e.bl_tree[2 * t] = 0;
        e.dyn_ltree[512] = 1, e.opt_len = e.static_len = 0, e.sym_next = e.matches = 0
    },
    Fr = e => {
        e.bi_valid > 8 ? Ur(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf), e.bi_buf = 0, e.bi_valid = 0
    },
    Wr = (e, t, r, a) => {
        const n = 2 * t,
            s = 2 * r;
        return e[n] < e[s] || e[n] === e[s] && a[t] <= a[r]
    },
    Gr = (e, t, r) => {
        const a = e.heap[r];
        let n = r << 1;
        for (; n <= e.heap_len && (n < e.heap_len && Wr(t, e.heap[n + 1], e.heap[n], e.depth) && n++, !Wr(t, a, e.heap[n], e.depth));) e.heap[r] = e.heap[n], r = n, n <<= 1;
        e.heap[r] = a
    },
    Vr = (e, t, r) => {
        let a, n, s, i, o = 0;
        if (0 !== e.sym_next)
            do {
                a = 255 & e.pending_buf[e.sym_buf + o++], a += (255 & e.pending_buf[e.sym_buf + o++]) << 8, n = e.pending_buf[e.sym_buf + o++], 0 === a ? $r(e, n, t) : (s = kr[n], $r(e, s + br + 1, t), i = Ar[s], 0 !== i && (n -= Or[s], Hr(e, n, i)), a--, s = Mr(a), $r(e, s, r), i = _r[s], 0 !== i && (a -= Rr[s], Hr(e, a, i)))
            } while (o < e.sym_next);
        $r(e, 256, t)
    },
    qr = (e, t) => {
        const r = t.dyn_tree,
            a = t.stat_desc.static_tree,
            n = t.stat_desc.has_stree,
            s = t.stat_desc.elems;
        let i, o, l, c = -1;
        for (e.heap_len = 0, e.heap_max = 573, i = 0; i < s; i++) 0 !== r[2 * i] ? (e.heap[++e.heap_len] = c = i, e.depth[i] = 0) : r[2 * i + 1] = 0;
        for (; e.heap_len < 2;) l = e.heap[++e.heap_len] = c < 2 ? ++c : 0, r[2 * l] = 1, e.depth[l] = 0, e.opt_len--, n && (e.static_len -= a[2 * l + 1]);
        for (t.max_code = c, i = e.heap_len >> 1; i >= 1; i--) Gr(e, r, i);
        l = s;
        do {
            i = e.heap[1], e.heap[1] = e.heap[e.heap_len--], Gr(e, r, 1), o = e.heap[1], e.heap[--e.heap_max] = i, e.heap[--e.heap_max] = o, r[2 * l] = r[2 * i] + r[2 * o], e.depth[l] = (e.depth[i] >= e.depth[o] ? e.depth[i] : e.depth[o]) + 1, r[2 * i + 1] = r[2 * o + 1] = l, e.heap[1] = l++, Gr(e, r, 1)
        } while (e.heap_len >= 2);
        e.heap[--e.heap_max] = e.heap[1], ((e, t) => {
            const r = t.dyn_tree,
                a = t.max_code,
                n = t.stat_desc.static_tree,
                s = t.stat_desc.has_stree,
                i = t.stat_desc.extra_bits,
                o = t.stat_desc.extra_base,
                l = t.stat_desc.max_length;
            let c, d, u, h, p, m, g = 0;
            for (h = 0; h <= Er; h++) e.bl_count[h] = 0;
            for (r[2 * e.heap[e.heap_max] + 1] = 0, c = e.heap_max + 1; c < 573; c++) d = e.heap[c], h = r[2 * r[2 * d + 1] + 1] + 1, h > l && (h = l, g++), r[2 * d + 1] = h, d > a || (e.bl_count[h]++, p = 0, d >= o && (p = i[d - o]), m = r[2 * d], e.opt_len += m * (h + p), s && (e.static_len += m * (n[2 * d + 1] + p)));
            if (0 !== g) {
                do {
                    for (h = l - 1; 0 === e.bl_count[h];) h--;
                    e.bl_count[h]--, e.bl_count[h + 1] += 2, e.bl_count[l]--, g -= 2
                } while (g > 0);
                for (h = l; 0 !== h; h--)
                    for (d = e.bl_count[h]; 0 !== d;) u = e.heap[--c], u > a || (r[2 * u + 1] !== h && (e.opt_len += (h - r[2 * u + 1]) * r[2 * u], r[2 * u + 1] = h), d--)
            }
        })(e, t), Kr(r, c, e.bl_count)
    },
    Yr = (e, t, r) => {
        let a, n, s = -1,
            i = t[1],
            o = 0,
            l = 7,
            c = 4;
        for (0 === i && (l = 138, c = 3), t[2 * (r + 1) + 1] = 65535, a = 0; a <= r; a++) n = i, i = t[2 * (a + 1) + 1], ++o < l && n === i || (o < c ? e.bl_tree[2 * n] += o : 0 !== n ? (n !== s && e.bl_tree[2 * n]++, e.bl_tree[32]++) : o <= 10 ? e.bl_tree[34]++ : e.bl_tree[36]++, o = 0, s = n, 0 === i ? (l = 138, c = 3) : n === i ? (l = 6, c = 3) : (l = 7, c = 4))
    },
    Jr = (e, t, r) => {
        let a, n, s = -1,
            i = t[1],
            o = 0,
            l = 7,
            c = 4;
        for (0 === i && (l = 138, c = 3), a = 0; a <= r; a++)
            if (n = i, i = t[2 * (a + 1) + 1], !(++o < l && n === i)) {
                if (o < c)
                    do {
                        $r(e, n, e.bl_tree)
                    } while (0 !== --o);
                else 0 !== n ? (n !== s && ($r(e, n, e.bl_tree), o--), $r(e, 16, e.bl_tree), Hr(e, o - 3, 2)) : o <= 10 ? ($r(e, 17, e.bl_tree), Hr(e, o - 3, 3)) : ($r(e, 18, e.bl_tree), Hr(e, o - 11, 7));
                o = 0, s = n, 0 === i ? (l = 138, c = 3) : n === i ? (l = 6, c = 3) : (l = 7, c = 4)
            }
    };
let Zr = !1;
const Qr = (e, t, r, a) => {
    Hr(e, 0 + (a ? 1 : 0), 3), Fr(e), Ur(e, r), Ur(e, ~r), r && e.pending_buf.set(e.window.subarray(t, t + r), e.pending), e.pending += r
};
var Xr = e => {
        Zr || ((() => {
            let e, t, r, a, n;
            const s = new Array(16);
            for (r = 0, a = 0; a < 28; a++)
                for (Or[a] = r, e = 0; e < 1 << Ar[a]; e++) kr[r++] = a;
            for (kr[r - 1] = a, n = 0, a = 0; a < 16; a++)
                for (Rr[a] = n, e = 0; e < 1 << _r[a]; e++) Cr[n++] = a;
            for (n >>= 7; a < vr; a++)
                for (Rr[a] = n << 7, e = 0; e < 1 << _r[a] - 7; e++) Cr[256 + n++] = a;
            for (t = 0; t <= Er; t++) s[t] = 0;
            for (e = 0; e <= 143;) Ir[2 * e + 1] = 8, e++, s[8]++;
            for (; e <= 255;) Ir[2 * e + 1] = 9, e++, s[9]++;
            for (; e <= 279;) Ir[2 * e + 1] = 7, e++, s[7]++;
            for (; e <= 287;) Ir[2 * e + 1] = 8, e++, s[8]++;
            for (Kr(Ir, 287, s), e = 0; e < vr; e++) Tr[2 * e + 1] = 5, Tr[2 * e] = Br(e, 5);
            Lr = new Nr(Ir, Ar, 257, wr, Er), Pr = new Nr(Tr, _r, 0, vr, Er), Dr = new Nr(new Array(0), Sr, 0, 19, 7)
        })(), Zr = !0), e.l_desc = new jr(e.dyn_ltree, Lr), e.d_desc = new jr(e.dyn_dtree, Pr), e.bl_desc = new jr(e.bl_tree, Dr), e.bi_buf = 0, e.bi_valid = 0, zr(e)
    },
    ea = (e, t, r, a) => {
        let n, s, i = 0;
        e.level > 0 ? (2 === e.strm.data_type && (e.strm.data_type = (e => {
            let t, r = 4093624447;
            for (t = 0; t <= 31; t++, r >>>= 1)
                if (1 & r && 0 !== e.dyn_ltree[2 * t]) return 0;
            if (0 !== e.dyn_ltree[18] || 0 !== e.dyn_ltree[20] || 0 !== e.dyn_ltree[26]) return 1;
            for (t = 32; t < br; t++)
                if (0 !== e.dyn_ltree[2 * t]) return 1;
            return 0
        })(e)), qr(e, e.l_desc), qr(e, e.d_desc), i = (e => {
            let t;
            for (Yr(e, e.dyn_ltree, e.l_desc.max_code), Yr(e, e.dyn_dtree, e.d_desc.max_code), qr(e, e.bl_desc), t = 18; t >= 3 && 0 === e.bl_tree[2 * xr[t] + 1]; t--);
            return e.opt_len += 3 * (t + 1) + 5 + 5 + 4, t
        })(e), n = e.opt_len + 3 + 7 >>> 3, s = e.static_len + 3 + 7 >>> 3, s <= n && (n = s)) : n = s = r + 5, r + 4 <= n && -1 !== t ? Qr(e, t, r, a) : 4 === e.strategy || s === n ? (Hr(e, 2 + (a ? 1 : 0), 3), Vr(e, Ir, Tr)) : (Hr(e, 4 + (a ? 1 : 0), 3), ((e, t, r, a) => {
            let n;
            for (Hr(e, t - 257, 5), Hr(e, r - 1, 5), Hr(e, a - 4, 4), n = 0; n < a; n++) Hr(e, e.bl_tree[2 * xr[n] + 1], 3);
            Jr(e, e.dyn_ltree, t - 1), Jr(e, e.dyn_dtree, r - 1)
        })(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, i + 1), Vr(e, e.dyn_ltree, e.dyn_dtree)), zr(e), a && Fr(e)
    },
    ta = (e, t, r) => (e.pending_buf[e.sym_buf + e.sym_next++] = t, e.pending_buf[e.sym_buf + e.sym_next++] = t >> 8, e.pending_buf[e.sym_buf + e.sym_next++] = r, 0 === t ? e.dyn_ltree[2 * r]++ : (e.matches++, t--, e.dyn_ltree[2 * (kr[r] + br + 1)]++, e.dyn_dtree[2 * Mr(t)]++), e.sym_next === e.sym_end),
    ra = e => {
        Hr(e, 2, 3), $r(e, 256, Ir), (e => {
            16 === e.bi_valid ? (Ur(e, e.bi_buf), e.bi_buf = 0, e.bi_valid = 0) : e.bi_valid >= 8 && (e.pending_buf[e.pending++] = 255 & e.bi_buf, e.bi_buf >>= 8, e.bi_valid -= 8)
        })(e)
    },
    aa = {
        _tr_init: Xr,
        _tr_stored_block: Qr,
        _tr_flush_block: ea,
        _tr_tally: ta,
        _tr_align: ra
    };
var na = (e, t, r, a) => {
    let n = 65535 & e,
        s = e >>> 16 & 65535,
        i = 0;
    for (; 0 !== r;) {
        i = r > 2e3 ? 2e3 : r, r -= i;
        do {
            n = n + t[a++] | 0, s = s + n | 0
        } while (--i);
        n %= 65521, s %= 65521
    }
    return n | s << 16
};
const sa = new Uint32Array((() => {
    let e, t = [];
    for (var r = 0; r < 256; r++) {
        e = r;
        for (var a = 0; a < 8; a++) e = 1 & e ? 3988292384 ^ e >>> 1 : e >>> 1;
        t[r] = e
    }
    return t
})());
var ia = (e, t, r, a) => {
        const n = sa,
            s = a + r;
        e ^= -1;
        for (let i = a; i < s; i++) e = e >>> 8 ^ n[255 & (e ^ t[i])];
        return -1 ^ e
    },
    oa = {
        2: "need dictionary",
        1: "stream end",
        0: "",
        "-1": "file error",
        "-2": "stream error",
        "-3": "data error",
        "-4": "insufficient memory",
        "-5": "buffer error",
        "-6": "incompatible version"
    },
    la = {
        Z_NO_FLUSH: 0,
        Z_PARTIAL_FLUSH: 1,
        Z_SYNC_FLUSH: 2,
        Z_FULL_FLUSH: 3,
        Z_FINISH: 4,
        Z_BLOCK: 5,
        Z_TREES: 6,
        Z_OK: 0,
        Z_STREAM_END: 1,
        Z_NEED_DICT: 2,
        Z_STREAM_ERROR: -2,
        Z_DATA_ERROR: -3,
        Z_MEM_ERROR: -4,
        Z_BUF_ERROR: -5,
        Z_DEFAULT_COMPRESSION: -1,
        Z_FILTERED: 1,
        Z_HUFFMAN_ONLY: 2,
        Z_RLE: 3,
        Z_FIXED: 4,
        Z_DEFAULT_STRATEGY: 0,
        Z_UNKNOWN: 2,
        Z_DEFLATED: 8
    };
const {
    _tr_init: ca,
    _tr_stored_block: da,
    _tr_flush_block: ua,
    _tr_tally: ha,
    _tr_align: pa
} = aa, {
    Z_NO_FLUSH: ma,
    Z_PARTIAL_FLUSH: ga,
    Z_FULL_FLUSH: fa,
    Z_FINISH: ya,
    Z_BLOCK: ba,
    Z_OK: wa,
    Z_STREAM_END: va,
    Z_STREAM_ERROR: Ea,
    Z_DATA_ERROR: Aa,
    Z_BUF_ERROR: _a,
    Z_DEFAULT_COMPRESSION: Sa,
    Z_FILTERED: xa,
    Z_HUFFMAN_ONLY: Ia,
    Z_RLE: Ta,
    Z_FIXED: Ca,
    Z_DEFAULT_STRATEGY: ka,
    Z_UNKNOWN: Oa,
    Z_DEFLATED: Ra
} = la, Na = 258, La = 262, Pa = 42, Da = 113, ja = 666, Ma = (e, t) => (e.msg = oa[t], t), Ua = e => 2 * e - (e > 4 ? 9 : 0), Ha = e => {
    let t = e.length;
    for (; --t >= 0;) e[t] = 0
}, $a = e => {
    let t, r, a, n = e.w_size;
    t = e.hash_size, a = t;
    do {
        r = e.head[--a], e.head[a] = r >= n ? r - n : 0
    } while (--t);
    t = n, a = t;
    do {
        r = e.prev[--a], e.prev[a] = r >= n ? r - n : 0
    } while (--t)
};
let Ba = (e, t, r) => (t << e.hash_shift ^ r) & e.hash_mask;
const Ka = e => {
        const t = e.state;
        let r = t.pending;
        r > e.avail_out && (r = e.avail_out), 0 !== r && (e.output.set(t.pending_buf.subarray(t.pending_out, t.pending_out + r), e.next_out), e.next_out += r, t.pending_out += r, e.total_out += r, e.avail_out -= r, t.pending -= r, 0 === t.pending && (t.pending_out = 0))
    },
    za = (e, t) => {
        ua(e, e.block_start >= 0 ? e.block_start : -1, e.strstart - e.block_start, t), e.block_start = e.strstart, Ka(e.strm)
    },
    Fa = (e, t) => {
        e.pending_buf[e.pending++] = t
    },
    Wa = (e, t) => {
        e.pending_buf[e.pending++] = t >>> 8 & 255, e.pending_buf[e.pending++] = 255 & t
    },
    Ga = (e, t, r, a) => {
        let n = e.avail_in;
        return n > a && (n = a), 0 === n ? 0 : (e.avail_in -= n, t.set(e.input.subarray(e.next_in, e.next_in + n), r), 1 === e.state.wrap ? e.adler = na(e.adler, t, n, r) : 2 === e.state.wrap && (e.adler = ia(e.adler, t, n, r)), e.next_in += n, e.total_in += n, n)
    },
    Va = (e, t) => {
        let r, a, n = e.max_chain_length,
            s = e.strstart,
            i = e.prev_length,
            o = e.nice_match;
        const l = e.strstart > e.w_size - La ? e.strstart - (e.w_size - La) : 0,
            c = e.window,
            d = e.w_mask,
            u = e.prev,
            h = e.strstart + Na;
        let p = c[s + i - 1],
            m = c[s + i];
        e.prev_length >= e.good_match && (n >>= 2), o > e.lookahead && (o = e.lookahead);
        do {
            if (r = t, c[r + i] === m && c[r + i - 1] === p && c[r] === c[s] && c[++r] === c[s + 1]) {
                s += 2, r++;
                do {} while (c[++s] === c[++r] && c[++s] === c[++r] && c[++s] === c[++r] && c[++s] === c[++r] && c[++s] === c[++r] && c[++s] === c[++r] && c[++s] === c[++r] && c[++s] === c[++r] && s < h);
                if (a = Na - (h - s), s = h - Na, a > i) {
                    if (e.match_start = t, i = a, a >= o) break;
                    p = c[s + i - 1], m = c[s + i]
                }
            }
        } while ((t = u[t & d]) > l && 0 !== --n);
        return i <= e.lookahead ? i : e.lookahead
    },
    qa = e => {
        const t = e.w_size;
        let r, a, n;
        do {
            if (a = e.window_size - e.lookahead - e.strstart, e.strstart >= t + (t - La) && (e.window.set(e.window.subarray(t, t + t - a), 0), e.match_start -= t, e.strstart -= t, e.block_start -= t, e.insert > e.strstart && (e.insert = e.strstart), $a(e), a += t), 0 === e.strm.avail_in) break;
            if (r = Ga(e.strm, e.window, e.strstart + e.lookahead, a), e.lookahead += r, e.lookahead + e.insert >= 3)
                for (n = e.strstart - e.insert, e.ins_h = e.window[n], e.ins_h = Ba(e, e.ins_h, e.window[n + 1]); e.insert && (e.ins_h = Ba(e, e.ins_h, e.window[n + 3 - 1]), e.prev[n & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = n, n++, e.insert--, !(e.lookahead + e.insert < 3)););
        } while (e.lookahead < La && 0 !== e.strm.avail_in)
    },
    Ya = (e, t) => {
        let r, a, n, s = e.pending_buf_size - 5 > e.w_size ? e.w_size : e.pending_buf_size - 5,
            i = 0,
            o = e.strm.avail_in;
        do {
            if (r = 65535, n = e.bi_valid + 42 >> 3, e.strm.avail_out < n) break;
            if (n = e.strm.avail_out - n, a = e.strstart - e.block_start, r > a + e.strm.avail_in && (r = a + e.strm.avail_in), r > n && (r = n), r < s && (0 === r && t !== ya || t === ma || r !== a + e.strm.avail_in)) break;
            i = t === ya && r === a + e.strm.avail_in ? 1 : 0, da(e, 0, 0, i), e.pending_buf[e.pending - 4] = r, e.pending_buf[e.pending - 3] = r >> 8, e.pending_buf[e.pending - 2] = ~r, e.pending_buf[e.pending - 1] = ~r >> 8, Ka(e.strm), a && (a > r && (a = r), e.strm.output.set(e.window.subarray(e.block_start, e.block_start + a), e.strm.next_out), e.strm.next_out += a, e.strm.avail_out -= a, e.strm.total_out += a, e.block_start += a, r -= a), r && (Ga(e.strm, e.strm.output, e.strm.next_out, r), e.strm.next_out += r, e.strm.avail_out -= r, e.strm.total_out += r)
        } while (0 === i);
        return o -= e.strm.avail_in, o && (o >= e.w_size ? (e.matches = 2, e.window.set(e.strm.input.subarray(e.strm.next_in - e.w_size, e.strm.next_in), 0), e.strstart = e.w_size, e.insert = e.strstart) : (e.window_size - e.strstart <= o && (e.strstart -= e.w_size, e.window.set(e.window.subarray(e.w_size, e.w_size + e.strstart), 0), e.matches < 2 && e.matches++, e.insert > e.strstart && (e.insert = e.strstart)), e.window.set(e.strm.input.subarray(e.strm.next_in - o, e.strm.next_in), e.strstart), e.strstart += o, e.insert += o > e.w_size - e.insert ? e.w_size - e.insert : o), e.block_start = e.strstart), e.high_water < e.strstart && (e.high_water = e.strstart), i ? 4 : t !== ma && t !== ya && 0 === e.strm.avail_in && e.strstart === e.block_start ? 2 : (n = e.window_size - e.strstart, e.strm.avail_in > n && e.block_start >= e.w_size && (e.block_start -= e.w_size, e.strstart -= e.w_size, e.window.set(e.window.subarray(e.w_size, e.w_size + e.strstart), 0), e.matches < 2 && e.matches++, n += e.w_size, e.insert > e.strstart && (e.insert = e.strstart)), n > e.strm.avail_in && (n = e.strm.avail_in), n && (Ga(e.strm, e.window, e.strstart, n), e.strstart += n, e.insert += n > e.w_size - e.insert ? e.w_size - e.insert : n), e.high_water < e.strstart && (e.high_water = e.strstart), n = e.bi_valid + 42 >> 3, n = e.pending_buf_size - n > 65535 ? 65535 : e.pending_buf_size - n, s = n > e.w_size ? e.w_size : n, a = e.strstart - e.block_start, (a >= s || (a || t === ya) && t !== ma && 0 === e.strm.avail_in && a <= n) && (r = a > n ? n : a, i = t === ya && 0 === e.strm.avail_in && r === a ? 1 : 0, da(e, e.block_start, r, i), e.block_start += r, Ka(e.strm)), i ? 3 : 1)
    },
    Ja = (e, t) => {
        let r, a;
        for (;;) {
            if (e.lookahead < La) {
                if (qa(e), e.lookahead < La && t === ma) return 1;
                if (0 === e.lookahead) break
            }
            if (r = 0, e.lookahead >= 3 && (e.ins_h = Ba(e, e.ins_h, e.window[e.strstart + 3 - 1]), r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), 0 !== r && e.strstart - r <= e.w_size - La && (e.match_length = Va(e, r)), e.match_length >= 3)
                if (a = ha(e, e.strstart - e.match_start, e.match_length - 3), e.lookahead -= e.match_length, e.match_length <= e.max_lazy_match && e.lookahead >= 3) {
                    e.match_length--;
                    do {
                        e.strstart++, e.ins_h = Ba(e, e.ins_h, e.window[e.strstart + 3 - 1]), r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart
                    } while (0 !== --e.match_length);
                    e.strstart++
                } else e.strstart += e.match_length, e.match_length = 0, e.ins_h = e.window[e.strstart], e.ins_h = Ba(e, e.ins_h, e.window[e.strstart + 1]);
            else a = ha(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++;
            if (a && (za(e, !1), 0 === e.strm.avail_out)) return 1
        }
        return e.insert = e.strstart < 2 ? e.strstart : 2, t === ya ? (za(e, !0), 0 === e.strm.avail_out ? 3 : 4) : e.sym_next && (za(e, !1), 0 === e.strm.avail_out) ? 1 : 2
    },
    Za = (e, t) => {
        let r, a, n;
        for (;;) {
            if (e.lookahead < La) {
                if (qa(e), e.lookahead < La && t === ma) return 1;
                if (0 === e.lookahead) break
            }
            if (r = 0, e.lookahead >= 3 && (e.ins_h = Ba(e, e.ins_h, e.window[e.strstart + 3 - 1]), r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), e.prev_length = e.match_length, e.prev_match = e.match_start, e.match_length = 2, 0 !== r && e.prev_length < e.max_lazy_match && e.strstart - r <= e.w_size - La && (e.match_length = Va(e, r), e.match_length <= 5 && (e.strategy === xa || 3 === e.match_length && e.strstart - e.match_start > 4096) && (e.match_length = 2)), e.prev_length >= 3 && e.match_length <= e.prev_length) {
                n = e.strstart + e.lookahead - 3, a = ha(e, e.strstart - 1 - e.prev_match, e.prev_length - 3), e.lookahead -= e.prev_length - 1, e.prev_length -= 2;
                do {
                    ++e.strstart <= n && (e.ins_h = Ba(e, e.ins_h, e.window[e.strstart + 3 - 1]), r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart)
                } while (0 !== --e.prev_length);
                if (e.match_available = 0, e.match_length = 2, e.strstart++, a && (za(e, !1), 0 === e.strm.avail_out)) return 1
            } else if (e.match_available) {
                if (a = ha(e, 0, e.window[e.strstart - 1]), a && za(e, !1), e.strstart++, e.lookahead--, 0 === e.strm.avail_out) return 1
            } else e.match_available = 1, e.strstart++, e.lookahead--
        }
        return e.match_available && (a = ha(e, 0, e.window[e.strstart - 1]), e.match_available = 0), e.insert = e.strstart < 2 ? e.strstart : 2, t === ya ? (za(e, !0), 0 === e.strm.avail_out ? 3 : 4) : e.sym_next && (za(e, !1), 0 === e.strm.avail_out) ? 1 : 2
    };

function Qa(e, t, r, a, n) {
    this.good_length = e, this.max_lazy = t, this.nice_length = r, this.max_chain = a, this.func = n
}
const Xa = [new Qa(0, 0, 0, 0, Ya), new Qa(4, 4, 8, 4, Ja), new Qa(4, 5, 16, 8, Ja), new Qa(4, 6, 32, 32, Ja), new Qa(4, 4, 16, 16, Za), new Qa(8, 16, 32, 32, Za), new Qa(8, 16, 128, 128, Za), new Qa(8, 32, 128, 256, Za), new Qa(32, 128, 258, 1024, Za), new Qa(32, 258, 258, 4096, Za)];

function en() {
    this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Ra, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new Uint16Array(1146), this.dyn_dtree = new Uint16Array(122), this.bl_tree = new Uint16Array(78), Ha(this.dyn_ltree), Ha(this.dyn_dtree), Ha(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new Uint16Array(16), this.heap = new Uint16Array(573), Ha(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new Uint16Array(573), Ha(this.depth), this.sym_buf = 0, this.lit_bufsize = 0, this.sym_next = 0, this.sym_end = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0
}
const tn = e => {
        if (!e) return 1;
        const t = e.state;
        return !t || t.strm !== e || t.status !== Pa && 57 !== t.status && 69 !== t.status && 73 !== t.status && 91 !== t.status && 103 !== t.status && t.status !== Da && t.status !== ja ? 1 : 0
    },
    rn = e => {
        if (tn(e)) return Ma(e, Ea);
        e.total_in = e.total_out = 0, e.data_type = Oa;
        const t = e.state;
        return t.pending = 0, t.pending_out = 0, t.wrap < 0 && (t.wrap = -t.wrap), t.status = 2 === t.wrap ? 57 : t.wrap ? Pa : Da, e.adler = 2 === t.wrap ? 0 : 1, t.last_flush = -2, ca(t), wa
    },
    an = e => {
        const t = rn(e);
        return t === wa && (e => {
            e.window_size = 2 * e.w_size, Ha(e.head), e.max_lazy_match = Xa[e.level].max_lazy, e.good_match = Xa[e.level].good_length, e.nice_match = Xa[e.level].nice_length, e.max_chain_length = Xa[e.level].max_chain, e.strstart = 0, e.block_start = 0, e.lookahead = 0, e.insert = 0, e.match_length = e.prev_length = 2, e.match_available = 0, e.ins_h = 0
        })(e.state), t
    },
    nn = (e, t, r, a, n, s) => {
        if (!e) return Ea;
        let i = 1;
        if (t === Sa && (t = 6), a < 0 ? (i = 0, a = -a) : a > 15 && (i = 2, a -= 16), n < 1 || n > 9 || r !== Ra || a < 8 || a > 15 || t < 0 || t > 9 || s < 0 || s > Ca || 8 === a && 1 !== i) return Ma(e, Ea);
        8 === a && (a = 9);
        const o = new en;
        return e.state = o, o.strm = e, o.status = Pa, o.wrap = i, o.gzhead = null, o.w_bits = a, o.w_size = 1 << o.w_bits, o.w_mask = o.w_size - 1, o.hash_bits = n + 7, o.hash_size = 1 << o.hash_bits, o.hash_mask = o.hash_size - 1, o.hash_shift = ~~((o.hash_bits + 3 - 1) / 3), o.window = new Uint8Array(2 * o.w_size), o.head = new Uint16Array(o.hash_size), o.prev = new Uint16Array(o.w_size), o.lit_bufsize = 1 << n + 6, o.pending_buf_size = 4 * o.lit_bufsize, o.pending_buf = new Uint8Array(o.pending_buf_size), o.sym_buf = o.lit_bufsize, o.sym_end = 3 * (o.lit_bufsize - 1), o.level = t, o.strategy = s, o.method = r, an(e)
    };
var sn = (e, t) => {
        if (tn(e) || t > ba || t < 0) return e ? Ma(e, Ea) : Ea;
        const r = e.state;
        if (!e.output || 0 !== e.avail_in && !e.input || r.status === ja && t !== ya) return Ma(e, 0 === e.avail_out ? _a : Ea);
        const a = r.last_flush;
        if (r.last_flush = t, 0 !== r.pending) {
            if (Ka(e), 0 === e.avail_out) return r.last_flush = -1, wa
        } else if (0 === e.avail_in && Ua(t) <= Ua(a) && t !== ya) return Ma(e, _a);
        if (r.status === ja && 0 !== e.avail_in) return Ma(e, _a);
        if (r.status === Pa && 0 === r.wrap && (r.status = Da), r.status === Pa) {
            let t = Ra + (r.w_bits - 8 << 4) << 8,
                a = -1;
            if (a = r.strategy >= Ia || r.level < 2 ? 0 : r.level < 6 ? 1 : 6 === r.level ? 2 : 3, t |= a << 6, 0 !== r.strstart && (t |= 32), t += 31 - t % 31, Wa(r, t), 0 !== r.strstart && (Wa(r, e.adler >>> 16), Wa(r, 65535 & e.adler)), e.adler = 1, r.status = Da, Ka(e), 0 !== r.pending) return r.last_flush = -1, wa
        }
        if (57 === r.status)
            if (e.adler = 0, Fa(r, 31), Fa(r, 139), Fa(r, 8), r.gzhead) Fa(r, (r.gzhead.text ? 1 : 0) + (r.gzhead.hcrc ? 2 : 0) + (r.gzhead.extra ? 4 : 0) + (r.gzhead.name ? 8 : 0) + (r.gzhead.comment ? 16 : 0)), Fa(r, 255 & r.gzhead.time), Fa(r, r.gzhead.time >> 8 & 255), Fa(r, r.gzhead.time >> 16 & 255), Fa(r, r.gzhead.time >> 24 & 255), Fa(r, 9 === r.level ? 2 : r.strategy >= Ia || r.level < 2 ? 4 : 0), Fa(r, 255 & r.gzhead.os), r.gzhead.extra && r.gzhead.extra.length && (Fa(r, 255 & r.gzhead.extra.length), Fa(r, r.gzhead.extra.length >> 8 & 255)), r.gzhead.hcrc && (e.adler = ia(e.adler, r.pending_buf, r.pending, 0)), r.gzindex = 0, r.status = 69;
            else if (Fa(r, 0), Fa(r, 0), Fa(r, 0), Fa(r, 0), Fa(r, 0), Fa(r, 9 === r.level ? 2 : r.strategy >= Ia || r.level < 2 ? 4 : 0), Fa(r, 3), r.status = Da, Ka(e), 0 !== r.pending) return r.last_flush = -1, wa;
        if (69 === r.status) {
            if (r.gzhead.extra) {
                let t = r.pending,
                    a = (65535 & r.gzhead.extra.length) - r.gzindex;
                for (; r.pending + a > r.pending_buf_size;) {
                    let n = r.pending_buf_size - r.pending;
                    if (r.pending_buf.set(r.gzhead.extra.subarray(r.gzindex, r.gzindex + n), r.pending), r.pending = r.pending_buf_size, r.gzhead.hcrc && r.pending > t && (e.adler = ia(e.adler, r.pending_buf, r.pending - t, t)), r.gzindex += n, Ka(e), 0 !== r.pending) return r.last_flush = -1, wa;
                    t = 0, a -= n
                }
                let n = new Uint8Array(r.gzhead.extra);
                r.pending_buf.set(n.subarray(r.gzindex, r.gzindex + a), r.pending), r.pending += a, r.gzhead.hcrc && r.pending > t && (e.adler = ia(e.adler, r.pending_buf, r.pending - t, t)), r.gzindex = 0
            }
            r.status = 73
        }
        if (73 === r.status) {
            if (r.gzhead.name) {
                let t, a = r.pending;
                do {
                    if (r.pending === r.pending_buf_size) {
                        if (r.gzhead.hcrc && r.pending > a && (e.adler = ia(e.adler, r.pending_buf, r.pending - a, a)), Ka(e), 0 !== r.pending) return r.last_flush = -1, wa;
                        a = 0
                    }
                    t = r.gzindex < r.gzhead.name.length ? 255 & r.gzhead.name.charCodeAt(r.gzindex++) : 0, Fa(r, t)
                } while (0 !== t);
                r.gzhead.hcrc && r.pending > a && (e.adler = ia(e.adler, r.pending_buf, r.pending - a, a)), r.gzindex = 0
            }
            r.status = 91
        }
        if (91 === r.status) {
            if (r.gzhead.comment) {
                let t, a = r.pending;
                do {
                    if (r.pending === r.pending_buf_size) {
                        if (r.gzhead.hcrc && r.pending > a && (e.adler = ia(e.adler, r.pending_buf, r.pending - a, a)), Ka(e), 0 !== r.pending) return r.last_flush = -1, wa;
                        a = 0
                    }
                    t = r.gzindex < r.gzhead.comment.length ? 255 & r.gzhead.comment.charCodeAt(r.gzindex++) : 0, Fa(r, t)
                } while (0 !== t);
                r.gzhead.hcrc && r.pending > a && (e.adler = ia(e.adler, r.pending_buf, r.pending - a, a))
            }
            r.status = 103
        }
        if (103 === r.status) {
            if (r.gzhead.hcrc) {
                if (r.pending + 2 > r.pending_buf_size && (Ka(e), 0 !== r.pending)) return r.last_flush = -1, wa;
                Fa(r, 255 & e.adler), Fa(r, e.adler >> 8 & 255), e.adler = 0
            }
            if (r.status = Da, Ka(e), 0 !== r.pending) return r.last_flush = -1, wa
        }
        if (0 !== e.avail_in || 0 !== r.lookahead || t !== ma && r.status !== ja) {
            let a = 0 === r.level ? Ya(r, t) : r.strategy === Ia ? ((e, t) => {
                let r;
                for (;;) {
                    if (0 === e.lookahead && (qa(e), 0 === e.lookahead)) {
                        if (t === ma) return 1;
                        break
                    }
                    if (e.match_length = 0, r = ha(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++, r && (za(e, !1), 0 === e.strm.avail_out)) return 1
                }
                return e.insert = 0, t === ya ? (za(e, !0), 0 === e.strm.avail_out ? 3 : 4) : e.sym_next && (za(e, !1), 0 === e.strm.avail_out) ? 1 : 2
            })(r, t) : r.strategy === Ta ? ((e, t) => {
                let r, a, n, s;
                const i = e.window;
                for (;;) {
                    if (e.lookahead <= Na) {
                        if (qa(e), e.lookahead <= Na && t === ma) return 1;
                        if (0 === e.lookahead) break
                    }
                    if (e.match_length = 0, e.lookahead >= 3 && e.strstart > 0 && (n = e.strstart - 1, a = i[n], a === i[++n] && a === i[++n] && a === i[++n])) {
                        s = e.strstart + Na;
                        do {} while (a === i[++n] && a === i[++n] && a === i[++n] && a === i[++n] && a === i[++n] && a === i[++n] && a === i[++n] && a === i[++n] && n < s);
                        e.match_length = Na - (s - n), e.match_length > e.lookahead && (e.match_length = e.lookahead)
                    }
                    if (e.match_length >= 3 ? (r = ha(e, 1, e.match_length - 3), e.lookahead -= e.match_length, e.strstart += e.match_length, e.match_length = 0) : (r = ha(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++), r && (za(e, !1), 0 === e.strm.avail_out)) return 1
                }
                return e.insert = 0, t === ya ? (za(e, !0), 0 === e.strm.avail_out ? 3 : 4) : e.sym_next && (za(e, !1), 0 === e.strm.avail_out) ? 1 : 2
            })(r, t) : Xa[r.level].func(r, t);
            if (3 !== a && 4 !== a || (r.status = ja), 1 === a || 3 === a) return 0 === e.avail_out && (r.last_flush = -1), wa;
            if (2 === a && (t === ga ? pa(r) : t !== ba && (da(r, 0, 0, !1), t === fa && (Ha(r.head), 0 === r.lookahead && (r.strstart = 0, r.block_start = 0, r.insert = 0))), Ka(e), 0 === e.avail_out)) return r.last_flush = -1, wa
        }
        return t !== ya ? wa : r.wrap <= 0 ? va : (2 === r.wrap ? (Fa(r, 255 & e.adler), Fa(r, e.adler >> 8 & 255), Fa(r, e.adler >> 16 & 255), Fa(r, e.adler >> 24 & 255), Fa(r, 255 & e.total_in), Fa(r, e.total_in >> 8 & 255), Fa(r, e.total_in >> 16 & 255), Fa(r, e.total_in >> 24 & 255)) : (Wa(r, e.adler >>> 16), Wa(r, 65535 & e.adler)), Ka(e), r.wrap > 0 && (r.wrap = -r.wrap), 0 !== r.pending ? wa : va)
    },
    on = (e, t) => {
        let r = t.length;
        if (tn(e)) return Ea;
        const a = e.state,
            n = a.wrap;
        if (2 === n || 1 === n && a.status !== Pa || a.lookahead) return Ea;
        if (1 === n && (e.adler = na(e.adler, t, r, 0)), a.wrap = 0, r >= a.w_size) {
            0 === n && (Ha(a.head), a.strstart = 0, a.block_start = 0, a.insert = 0);
            let e = new Uint8Array(a.w_size);
            e.set(t.subarray(r - a.w_size, r), 0), t = e, r = a.w_size
        }
        const s = e.avail_in,
            i = e.next_in,
            o = e.input;
        for (e.avail_in = r, e.next_in = 0, e.input = t, qa(a); a.lookahead >= 3;) {
            let e = a.strstart,
                t = a.lookahead - 2;
            do {
                a.ins_h = Ba(a, a.ins_h, a.window[e + 3 - 1]), a.prev[e & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = e, e++
            } while (--t);
            a.strstart = e, a.lookahead = 2, qa(a)
        }
        return a.strstart += a.lookahead, a.block_start = a.strstart, a.insert = a.lookahead, a.lookahead = 0, a.match_length = a.prev_length = 2, a.match_available = 0, e.next_in = i, e.input = o, e.avail_in = s, a.wrap = n, wa
    },
    ln = {
        deflateInit: (e, t) => nn(e, t, Ra, 15, 8, ka),
        deflateInit2: nn,
        deflateReset: an,
        deflateResetKeep: rn,
        deflateSetHeader: (e, t) => tn(e) || 2 !== e.state.wrap ? Ea : (e.state.gzhead = t, wa),
        deflate: sn,
        deflateEnd: e => {
            if (tn(e)) return Ea;
            const t = e.state.status;
            return e.state = null, t === Da ? Ma(e, Aa) : wa
        },
        deflateSetDictionary: on,
        deflateInfo: "pako deflate (from Nodeca project)"
    };
const cn = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
var dn = function(e) {
        const t = Array.prototype.slice.call(arguments, 1);
        for (; t.length;) {
            const r = t.shift();
            if (r) {
                if ("object" != typeof r) throw new TypeError(r + "must be non-object");
                for (const t in r) cn(r, t) && (e[t] = r[t])
            }
        }
        return e
    },
    un = e => {
        let t = 0;
        for (let a = 0, n = e.length; a < n; a++) t += e[a].length;
        const r = new Uint8Array(t);
        for (let a = 0, n = 0, s = e.length; a < s; a++) {
            let t = e[a];
            r.set(t, n), n += t.length
        }
        return r
    };
let hn = !0;
try {
    String.fromCharCode.apply(null, new Uint8Array(1))
} catch (ad) {
    hn = !1
}
const pn = new Uint8Array(256);
for (let nd = 0; nd < 256; nd++) pn[nd] = nd >= 252 ? 6 : nd >= 248 ? 5 : nd >= 240 ? 4 : nd >= 224 ? 3 : nd >= 192 ? 2 : 1;
pn[254] = pn[254] = 1;
var mn = e => {
        if ("function" == typeof TextEncoder && TextEncoder.prototype.encode) return (new TextEncoder).encode(e);
        let t, r, a, n, s, i = e.length,
            o = 0;
        for (n = 0; n < i; n++) r = e.charCodeAt(n), 55296 == (64512 & r) && n + 1 < i && (a = e.charCodeAt(n + 1), 56320 == (64512 & a) && (r = 65536 + (r - 55296 << 10) + (a - 56320), n++)), o += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
        for (t = new Uint8Array(o), s = 0, n = 0; s < o; n++) r = e.charCodeAt(n), 55296 == (64512 & r) && n + 1 < i && (a = e.charCodeAt(n + 1), 56320 == (64512 & a) && (r = 65536 + (r - 55296 << 10) + (a - 56320), n++)), r < 128 ? t[s++] = r : r < 2048 ? (t[s++] = 192 | r >>> 6, t[s++] = 128 | 63 & r) : r < 65536 ? (t[s++] = 224 | r >>> 12, t[s++] = 128 | r >>> 6 & 63, t[s++] = 128 | 63 & r) : (t[s++] = 240 | r >>> 18, t[s++] = 128 | r >>> 12 & 63, t[s++] = 128 | r >>> 6 & 63, t[s++] = 128 | 63 & r);
        return t
    },
    gn = (e, t) => {
        const r = t || e.length;
        if ("function" == typeof TextDecoder && TextDecoder.prototype.decode) return (new TextDecoder).decode(e.subarray(0, t));
        let a, n;
        const s = new Array(2 * r);
        for (n = 0, a = 0; a < r;) {
            let t = e[a++];
            if (t < 128) {
                s[n++] = t;
                continue
            }
            let i = pn[t];
            if (i > 4) s[n++] = 65533, a += i - 1;
            else {
                for (t &= 2 === i ? 31 : 3 === i ? 15 : 7; i > 1 && a < r;) t = t << 6 | 63 & e[a++], i--;
                i > 1 ? s[n++] = 65533 : t < 65536 ? s[n++] = t : (t -= 65536, s[n++] = 55296 | t >> 10 & 1023, s[n++] = 56320 | 1023 & t)
            }
        }
        return ((e, t) => {
            if (t < 65534 && e.subarray && hn) return String.fromCharCode.apply(null, e.length === t ? e : e.subarray(0, t));
            let r = "";
            for (let a = 0; a < t; a++) r += String.fromCharCode(e[a]);
            return r
        })(s, n)
    },
    fn = (e, t) => {
        (t = t || e.length) > e.length && (t = e.length);
        let r = t - 1;
        for (; r >= 0 && 128 == (192 & e[r]);) r--;
        return r < 0 || 0 === r ? t : r + pn[e[r]] > t ? r : t
    };
var yn = function() {
    this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0
};
const bn = Object.prototype.toString,
    {
        Z_NO_FLUSH: wn,
        Z_SYNC_FLUSH: vn,
        Z_FULL_FLUSH: En,
        Z_FINISH: An,
        Z_OK: _n,
        Z_STREAM_END: Sn,
        Z_DEFAULT_COMPRESSION: xn,
        Z_DEFAULT_STRATEGY: In,
        Z_DEFLATED: Tn
    } = la;

function Cn(e) {
    this.options = dn({
        level: xn,
        method: Tn,
        chunkSize: 16384,
        windowBits: 15,
        memLevel: 8,
        strategy: In
    }, e || {});
    let t = this.options;
    t.raw && t.windowBits > 0 ? t.windowBits = -t.windowBits : t.gzip && t.windowBits > 0 && t.windowBits < 16 && (t.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new yn, this.strm.avail_out = 0;
    let r = ln.deflateInit2(this.strm, t.level, t.method, t.windowBits, t.memLevel, t.strategy);
    if (r !== _n) throw new Error(oa[r]);
    if (t.header && ln.deflateSetHeader(this.strm, t.header), t.dictionary) {
        let e;
        if (e = "string" == typeof t.dictionary ? mn(t.dictionary) : "[object ArrayBuffer]" === bn.call(t.dictionary) ? new Uint8Array(t.dictionary) : t.dictionary, r = ln.deflateSetDictionary(this.strm, e), r !== _n) throw new Error(oa[r]);
        this._dict_set = !0
    }
}
Cn.prototype.push = function(e, t) {
    const r = this.strm,
        a = this.options.chunkSize;
    let n, s;
    if (this.ended) return !1;
    for (s = t === ~~t ? t : !0 === t ? An : wn, "string" == typeof e ? r.input = mn(e) : "[object ArrayBuffer]" === bn.call(e) ? r.input = new Uint8Array(e) : r.input = e, r.next_in = 0, r.avail_in = r.input.length;;)
        if (0 === r.avail_out && (r.output = new Uint8Array(a), r.next_out = 0, r.avail_out = a), (s === vn || s === En) && r.avail_out <= 6) this.onData(r.output.subarray(0, r.next_out)), r.avail_out = 0;
        else {
            if (n = ln.deflate(r, s), n === Sn) return r.next_out > 0 && this.onData(r.output.subarray(0, r.next_out)), n = ln.deflateEnd(this.strm), this.onEnd(n), this.ended = !0, n === _n;
            if (0 !== r.avail_out) {
                if (s > 0 && r.next_out > 0) this.onData(r.output.subarray(0, r.next_out)), r.avail_out = 0;
                else if (0 === r.avail_in) break
            } else this.onData(r.output)
        } return !0
}, Cn.prototype.onData = function(e) {
    this.chunks.push(e)
}, Cn.prototype.onEnd = function(e) {
    e === _n && (this.result = un(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg
};
var kn = {
    gzip: function(e, t) {
        return (t = t || {}).gzip = !0,
            function(e, t) {
                const r = new Cn(t);
                if (r.push(e, !0), r.err) throw r.msg || oa[r.err];
                return r.result
            }(e, t)
    }
};
const On = 16209;
var Rn = function(e, t) {
    let r, a, n, s, i, o, l, c, d, u, h, p, m, g, f, y, b, w, v, E, A, _, S, x;
    const I = e.state;
    r = e.next_in, S = e.input, a = r + (e.avail_in - 5), n = e.next_out, x = e.output, s = n - (t - e.avail_out), i = n + (e.avail_out - 257), o = I.dmax, l = I.wsize, c = I.whave, d = I.wnext, u = I.window, h = I.hold, p = I.bits, m = I.lencode, g = I.distcode, f = (1 << I.lenbits) - 1, y = (1 << I.distbits) - 1;
    e: do {
        p < 15 && (h += S[r++] << p, p += 8, h += S[r++] << p, p += 8), b = m[h & f];
        t: for (;;) {
            if (w = b >>> 24, h >>>= w, p -= w, w = b >>> 16 & 255, 0 === w) x[n++] = 65535 & b;
            else {
                if (!(16 & w)) {
                    if (64 & w) {
                        if (32 & w) {
                            I.mode = 16191;
                            break e
                        }
                        e.msg = "invalid literal/length code", I.mode = On;
                        break e
                    }
                    b = m[(65535 & b) + (h & (1 << w) - 1)];
                    continue t
                }
                for (v = 65535 & b, w &= 15, w && (p < w && (h += S[r++] << p, p += 8), v += h & (1 << w) - 1, h >>>= w, p -= w), p < 15 && (h += S[r++] << p, p += 8, h += S[r++] << p, p += 8), b = g[h & y];;) {
                    if (w = b >>> 24, h >>>= w, p -= w, w = b >>> 16 & 255, 16 & w) {
                        if (E = 65535 & b, w &= 15, p < w && (h += S[r++] << p, p += 8, p < w && (h += S[r++] << p, p += 8)), E += h & (1 << w) - 1, E > o) {
                            e.msg = "invalid distance too far back", I.mode = On;
                            break e
                        }
                        if (h >>>= w, p -= w, w = n - s, E > w) {
                            if (w = E - w, w > c && I.sane) {
                                e.msg = "invalid distance too far back", I.mode = On;
                                break e
                            }
                            if (A = 0, _ = u, 0 === d) {
                                if (A += l - w, w < v) {
                                    v -= w;
                                    do {
                                        x[n++] = u[A++]
                                    } while (--w);
                                    A = n - E, _ = x
                                }
                            } else if (d < w) {
                                if (A += l + d - w, w -= d, w < v) {
                                    v -= w;
                                    do {
                                        x[n++] = u[A++]
                                    } while (--w);
                                    if (A = 0, d < v) {
                                        w = d, v -= w;
                                        do {
                                            x[n++] = u[A++]
                                        } while (--w);
                                        A = n - E, _ = x
                                    }
                                }
                            } else if (A += d - w, w < v) {
                                v -= w;
                                do {
                                    x[n++] = u[A++]
                                } while (--w);
                                A = n - E, _ = x
                            }
                            for (; v > 2;) x[n++] = _[A++], x[n++] = _[A++], x[n++] = _[A++], v -= 3;
                            v && (x[n++] = _[A++], v > 1 && (x[n++] = _[A++]))
                        } else {
                            A = n - E;
                            do {
                                x[n++] = x[A++], x[n++] = x[A++], x[n++] = x[A++], v -= 3
                            } while (v > 2);
                            v && (x[n++] = x[A++], v > 1 && (x[n++] = x[A++]))
                        }
                        break
                    }
                    if (64 & w) {
                        e.msg = "invalid distance code", I.mode = On;
                        break e
                    }
                    b = g[(65535 & b) + (h & (1 << w) - 1)]
                }
            }
            break
        }
    } while (r < a && n < i);
    v = p >> 3, r -= v, p -= v << 3, h &= (1 << p) - 1, e.next_in = r, e.next_out = n, e.avail_in = r < a ? a - r + 5 : 5 - (r - a), e.avail_out = n < i ? i - n + 257 : 257 - (n - i), I.hold = h, I.bits = p
};
const Nn = 15,
    Ln = new Uint16Array([3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]),
    Pn = new Uint8Array([16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78]),
    Dn = new Uint16Array([1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]),
    jn = new Uint8Array([16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64]);
var Mn = (e, t, r, a, n, s, i, o) => {
    const l = o.bits;
    let c, d, u, h, p, m, g = 0,
        f = 0,
        y = 0,
        b = 0,
        w = 0,
        v = 0,
        E = 0,
        A = 0,
        _ = 0,
        S = 0,
        x = null;
    const I = new Uint16Array(16),
        T = new Uint16Array(16);
    let C, k, O, R = null;
    for (g = 0; g <= Nn; g++) I[g] = 0;
    for (f = 0; f < a; f++) I[t[r + f]]++;
    for (w = l, b = Nn; b >= 1 && 0 === I[b]; b--);
    if (w > b && (w = b), 0 === b) return n[s++] = 20971520, n[s++] = 20971520, o.bits = 1, 0;
    for (y = 1; y < b && 0 === I[y]; y++);
    for (w < y && (w = y), A = 1, g = 1; g <= Nn; g++)
        if (A <<= 1, A -= I[g], A < 0) return -1;
    if (A > 0 && (0 === e || 1 !== b)) return -1;
    for (T[1] = 0, g = 1; g < Nn; g++) T[g + 1] = T[g] + I[g];
    for (f = 0; f < a; f++) 0 !== t[r + f] && (i[T[t[r + f]]++] = f);
    if (0 === e ? (x = R = i, m = 20) : 1 === e ? (x = Ln, R = Pn, m = 257) : (x = Dn, R = jn, m = 0), S = 0, f = 0, g = y, p = s, v = w, E = 0, u = -1, _ = 1 << w, h = _ - 1, 1 === e && _ > 852 || 2 === e && _ > 592) return 1;
    for (;;) {
        C = g - E, i[f] + 1 < m ? (k = 0, O = i[f]) : i[f] >= m ? (k = R[i[f] - m], O = x[i[f] - m]) : (k = 96, O = 0), c = 1 << g - E, d = 1 << v, y = d;
        do {
            d -= c, n[p + (S >> E) + d] = C << 24 | k << 16 | O
        } while (0 !== d);
        for (c = 1 << g - 1; S & c;) c >>= 1;
        if (0 !== c ? (S &= c - 1, S += c) : S = 0, f++, 0 === --I[g]) {
            if (g === b) break;
            g = t[r + i[f]]
        }
        if (g > w && (S & h) !== u) {
            for (0 === E && (E = w), p += y, v = g - E, A = 1 << v; v + E < b && (A -= I[v + E], !(A <= 0));) v++, A <<= 1;
            if (_ += 1 << v, 1 === e && _ > 852 || 2 === e && _ > 592) return 1;
            u = S & h, n[u] = w << 24 | v << 16 | p - s
        }
    }
    return 0 !== S && (n[p + S] = g - E << 24 | 64 << 16), o.bits = w, 0
};
const {
    Z_FINISH: Un,
    Z_BLOCK: Hn,
    Z_TREES: $n,
    Z_OK: Bn,
    Z_STREAM_END: Kn,
    Z_NEED_DICT: zn,
    Z_STREAM_ERROR: Fn,
    Z_DATA_ERROR: Wn,
    Z_MEM_ERROR: Gn,
    Z_BUF_ERROR: Vn,
    Z_DEFLATED: qn
} = la, Yn = 16180, Jn = 16190, Zn = 16191, Qn = 16192, Xn = 16194, es = 16199, ts = 16200, rs = 16206, as = 16209, ns = e => (e >>> 24 & 255) + (e >>> 8 & 65280) + ((65280 & e) << 8) + ((255 & e) << 24);

function ss() {
    this.strm = null, this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new Uint16Array(320), this.work = new Uint16Array(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0
}
const is = e => {
        if (!e) return 1;
        const t = e.state;
        return !t || t.strm !== e || t.mode < Yn || t.mode > 16211 ? 1 : 0
    },
    os = e => {
        if (is(e)) return Fn;
        const t = e.state;
        return e.total_in = e.total_out = t.total = 0, e.msg = "", t.wrap && (e.adler = 1 & t.wrap), t.mode = Yn, t.last = 0, t.havedict = 0, t.flags = -1, t.dmax = 32768, t.head = null, t.hold = 0, t.bits = 0, t.lencode = t.lendyn = new Int32Array(852), t.distcode = t.distdyn = new Int32Array(592), t.sane = 1, t.back = -1, Bn
    },
    ls = e => {
        if (is(e)) return Fn;
        const t = e.state;
        return t.wsize = 0, t.whave = 0, t.wnext = 0, os(e)
    },
    cs = (e, t) => {
        let r;
        if (is(e)) return Fn;
        const a = e.state;
        return t < 0 ? (r = 0, t = -t) : (r = 5 + (t >> 4), t < 48 && (t &= 15)), t && (t < 8 || t > 15) ? Fn : (null !== a.window && a.wbits !== t && (a.window = null), a.wrap = r, a.wbits = t, ls(e))
    },
    ds = (e, t) => {
        if (!e) return Fn;
        const r = new ss;
        e.state = r, r.strm = e, r.window = null, r.mode = Yn;
        const a = cs(e, t);
        return a !== Bn && (e.state = null), a
    };
let us, hs, ps = !0;
const ms = e => {
        if (ps) {
            us = new Int32Array(512), hs = new Int32Array(32);
            let t = 0;
            for (; t < 144;) e.lens[t++] = 8;
            for (; t < 256;) e.lens[t++] = 9;
            for (; t < 280;) e.lens[t++] = 7;
            for (; t < 288;) e.lens[t++] = 8;
            for (Mn(1, e.lens, 0, 288, us, 0, e.work, {
                    bits: 9
                }), t = 0; t < 32;) e.lens[t++] = 5;
            Mn(2, e.lens, 0, 32, hs, 0, e.work, {
                bits: 5
            }), ps = !1
        }
        e.lencode = us, e.lenbits = 9, e.distcode = hs, e.distbits = 5
    },
    gs = (e, t, r, a) => {
        let n;
        const s = e.state;
        return null === s.window && (s.wsize = 1 << s.wbits, s.wnext = 0, s.whave = 0, s.window = new Uint8Array(s.wsize)), a >= s.wsize ? (s.window.set(t.subarray(r - s.wsize, r), 0), s.wnext = 0, s.whave = s.wsize) : (n = s.wsize - s.wnext, n > a && (n = a), s.window.set(t.subarray(r - a, r - a + n), s.wnext), (a -= n) ? (s.window.set(t.subarray(r - a, r), 0), s.wnext = a, s.whave = s.wsize) : (s.wnext += n, s.wnext === s.wsize && (s.wnext = 0), s.whave < s.wsize && (s.whave += n))), 0
    };
var fs = {
    inflateReset: ls,
    inflateReset2: cs,
    inflateResetKeep: os,
    inflateInit: e => ds(e, 15),
    inflateInit2: ds,
    inflate: (e, t) => {
        let r, a, n, s, i, o, l, c, d, u, h, p, m, g, f, y, b, w, v, E, A, _, S = 0;
        const x = new Uint8Array(4);
        let I, T;
        const C = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
        if (is(e) || !e.output || !e.input && 0 !== e.avail_in) return Fn;
        r = e.state, r.mode === Zn && (r.mode = Qn), i = e.next_out, n = e.output, l = e.avail_out, s = e.next_in, a = e.input, o = e.avail_in, c = r.hold, d = r.bits, u = o, h = l, _ = Bn;
        e: for (;;) switch (r.mode) {
            case Yn:
                if (0 === r.wrap) {
                    r.mode = Qn;
                    break
                }
                for (; d < 16;) {
                    if (0 === o) break e;
                    o--, c += a[s++] << d, d += 8
                }
                if (2 & r.wrap && 35615 === c) {
                    0 === r.wbits && (r.wbits = 15), r.check = 0, x[0] = 255 & c, x[1] = c >>> 8 & 255, r.check = ia(r.check, x, 2, 0), c = 0, d = 0, r.mode = 16181;
                    break
                }
                if (r.head && (r.head.done = !1), !(1 & r.wrap) || (((255 & c) << 8) + (c >> 8)) % 31) {
                    e.msg = "incorrect header check", r.mode = as;
                    break
                }
                if ((15 & c) !== qn) {
                    e.msg = "unknown compression method", r.mode = as;
                    break
                }
                if (c >>>= 4, d -= 4, A = 8 + (15 & c), 0 === r.wbits && (r.wbits = A), A > 15 || A > r.wbits) {
                    e.msg = "invalid window size", r.mode = as;
                    break
                }
                r.dmax = 1 << r.wbits, r.flags = 0, e.adler = r.check = 1, r.mode = 512 & c ? 16189 : Zn, c = 0, d = 0;
                break;
            case 16181:
                for (; d < 16;) {
                    if (0 === o) break e;
                    o--, c += a[s++] << d, d += 8
                }
                if (r.flags = c, (255 & r.flags) !== qn) {
                    e.msg = "unknown compression method", r.mode = as;
                    break
                }
                if (57344 & r.flags) {
                    e.msg = "unknown header flags set", r.mode = as;
                    break
                }
                r.head && (r.head.text = c >> 8 & 1), 512 & r.flags && 4 & r.wrap && (x[0] = 255 & c, x[1] = c >>> 8 & 255, r.check = ia(r.check, x, 2, 0)), c = 0, d = 0, r.mode = 16182;
            case 16182:
                for (; d < 32;) {
                    if (0 === o) break e;
                    o--, c += a[s++] << d, d += 8
                }
                r.head && (r.head.time = c), 512 & r.flags && 4 & r.wrap && (x[0] = 255 & c, x[1] = c >>> 8 & 255, x[2] = c >>> 16 & 255, x[3] = c >>> 24 & 255, r.check = ia(r.check, x, 4, 0)), c = 0, d = 0, r.mode = 16183;
            case 16183:
                for (; d < 16;) {
                    if (0 === o) break e;
                    o--, c += a[s++] << d, d += 8
                }
                r.head && (r.head.xflags = 255 & c, r.head.os = c >> 8), 512 & r.flags && 4 & r.wrap && (x[0] = 255 & c, x[1] = c >>> 8 & 255, r.check = ia(r.check, x, 2, 0)), c = 0, d = 0, r.mode = 16184;
            case 16184:
                if (1024 & r.flags) {
                    for (; d < 16;) {
                        if (0 === o) break e;
                        o--, c += a[s++] << d, d += 8
                    }
                    r.length = c, r.head && (r.head.extra_len = c), 512 & r.flags && 4 & r.wrap && (x[0] = 255 & c, x[1] = c >>> 8 & 255, r.check = ia(r.check, x, 2, 0)), c = 0, d = 0
                } else r.head && (r.head.extra = null);
                r.mode = 16185;
            case 16185:
                if (1024 & r.flags && (p = r.length, p > o && (p = o), p && (r.head && (A = r.head.extra_len - r.length, r.head.extra || (r.head.extra = new Uint8Array(r.head.extra_len)), r.head.extra.set(a.subarray(s, s + p), A)), 512 & r.flags && 4 & r.wrap && (r.check = ia(r.check, a, p, s)), o -= p, s += p, r.length -= p), r.length)) break e;
                r.length = 0, r.mode = 16186;
            case 16186:
                if (2048 & r.flags) {
                    if (0 === o) break e;
                    p = 0;
                    do {
                        A = a[s + p++], r.head && A && r.length < 65536 && (r.head.name += String.fromCharCode(A))
                    } while (A && p < o);
                    if (512 & r.flags && 4 & r.wrap && (r.check = ia(r.check, a, p, s)), o -= p, s += p, A) break e
                } else r.head && (r.head.name = null);
                r.length = 0, r.mode = 16187;
            case 16187:
                if (4096 & r.flags) {
                    if (0 === o) break e;
                    p = 0;
                    do {
                        A = a[s + p++], r.head && A && r.length < 65536 && (r.head.comment += String.fromCharCode(A))
                    } while (A && p < o);
                    if (512 & r.flags && 4 & r.wrap && (r.check = ia(r.check, a, p, s)), o -= p, s += p, A) break e
                } else r.head && (r.head.comment = null);
                r.mode = 16188;
            case 16188:
                if (512 & r.flags) {
                    for (; d < 16;) {
                        if (0 === o) break e;
                        o--, c += a[s++] << d, d += 8
                    }
                    if (4 & r.wrap && c !== (65535 & r.check)) {
                        e.msg = "header crc mismatch", r.mode = as;
                        break
                    }
                    c = 0, d = 0
                }
                r.head && (r.head.hcrc = r.flags >> 9 & 1, r.head.done = !0), e.adler = r.check = 0, r.mode = Zn;
                break;
            case 16189:
                for (; d < 32;) {
                    if (0 === o) break e;
                    o--, c += a[s++] << d, d += 8
                }
                e.adler = r.check = ns(c), c = 0, d = 0, r.mode = Jn;
            case Jn:
                if (0 === r.havedict) return e.next_out = i, e.avail_out = l, e.next_in = s, e.avail_in = o, r.hold = c, r.bits = d, zn;
                e.adler = r.check = 1, r.mode = Zn;
            case Zn:
                if (t === Hn || t === $n) break e;
            case Qn:
                if (r.last) {
                    c >>>= 7 & d, d -= 7 & d, r.mode = rs;
                    break
                }
                for (; d < 3;) {
                    if (0 === o) break e;
                    o--, c += a[s++] << d, d += 8
                }
                switch (r.last = 1 & c, c >>>= 1, d -= 1, 3 & c) {
                    case 0:
                        r.mode = 16193;
                        break;
                    case 1:
                        if (ms(r), r.mode = es, t === $n) {
                            c >>>= 2, d -= 2;
                            break e
                        }
                        break;
                    case 2:
                        r.mode = 16196;
                        break;
                    case 3:
                        e.msg = "invalid block type", r.mode = as
                }
                c >>>= 2, d -= 2;
                break;
            case 16193:
                for (c >>>= 7 & d, d -= 7 & d; d < 32;) {
                    if (0 === o) break e;
                    o--, c += a[s++] << d, d += 8
                }
                if ((65535 & c) != (c >>> 16 ^ 65535)) {
                    e.msg = "invalid stored block lengths", r.mode = as;
                    break
                }
                if (r.length = 65535 & c, c = 0, d = 0, r.mode = Xn, t === $n) break e;
            case Xn:
                r.mode = 16195;
            case 16195:
                if (p = r.length, p) {
                    if (p > o && (p = o), p > l && (p = l), 0 === p) break e;
                    n.set(a.subarray(s, s + p), i), o -= p, s += p, l -= p, i += p, r.length -= p;
                    break
                }
                r.mode = Zn;
                break;
            case 16196:
                for (; d < 14;) {
                    if (0 === o) break e;
                    o--, c += a[s++] << d, d += 8
                }
                if (r.nlen = 257 + (31 & c), c >>>= 5, d -= 5, r.ndist = 1 + (31 & c), c >>>= 5, d -= 5, r.ncode = 4 + (15 & c), c >>>= 4, d -= 4, r.nlen > 286 || r.ndist > 30) {
                    e.msg = "too many length or distance symbols", r.mode = as;
                    break
                }
                r.have = 0, r.mode = 16197;
            case 16197:
                for (; r.have < r.ncode;) {
                    for (; d < 3;) {
                        if (0 === o) break e;
                        o--, c += a[s++] << d, d += 8
                    }
                    r.lens[C[r.have++]] = 7 & c, c >>>= 3, d -= 3
                }
                for (; r.have < 19;) r.lens[C[r.have++]] = 0;
                if (r.lencode = r.lendyn, r.lenbits = 7, I = {
                        bits: r.lenbits
                    }, _ = Mn(0, r.lens, 0, 19, r.lencode, 0, r.work, I), r.lenbits = I.bits, _) {
                    e.msg = "invalid code lengths set", r.mode = as;
                    break
                }
                r.have = 0, r.mode = 16198;
            case 16198:
                for (; r.have < r.nlen + r.ndist;) {
                    for (; S = r.lencode[c & (1 << r.lenbits) - 1], f = S >>> 24, y = S >>> 16 & 255, b = 65535 & S, !(f <= d);) {
                        if (0 === o) break e;
                        o--, c += a[s++] << d, d += 8
                    }
                    if (b < 16) c >>>= f, d -= f, r.lens[r.have++] = b;
                    else {
                        if (16 === b) {
                            for (T = f + 2; d < T;) {
                                if (0 === o) break e;
                                o--, c += a[s++] << d, d += 8
                            }
                            if (c >>>= f, d -= f, 0 === r.have) {
                                e.msg = "invalid bit length repeat", r.mode = as;
                                break
                            }
                            A = r.lens[r.have - 1], p = 3 + (3 & c), c >>>= 2, d -= 2
                        } else if (17 === b) {
                            for (T = f + 3; d < T;) {
                                if (0 === o) break e;
                                o--, c += a[s++] << d, d += 8
                            }
                            c >>>= f, d -= f, A = 0, p = 3 + (7 & c), c >>>= 3, d -= 3
                        } else {
                            for (T = f + 7; d < T;) {
                                if (0 === o) break e;
                                o--, c += a[s++] << d, d += 8
                            }
                            c >>>= f, d -= f, A = 0, p = 11 + (127 & c), c >>>= 7, d -= 7
                        }
                        if (r.have + p > r.nlen + r.ndist) {
                            e.msg = "invalid bit length repeat", r.mode = as;
                            break
                        }
                        for (; p--;) r.lens[r.have++] = A
                    }
                }
                if (r.mode === as) break;
                if (0 === r.lens[256]) {
                    e.msg = "invalid code -- missing end-of-block", r.mode = as;
                    break
                }
                if (r.lenbits = 9, I = {
                        bits: r.lenbits
                    }, _ = Mn(1, r.lens, 0, r.nlen, r.lencode, 0, r.work, I), r.lenbits = I.bits, _) {
                    e.msg = "invalid literal/lengths set", r.mode = as;
                    break
                }
                if (r.distbits = 6, r.distcode = r.distdyn, I = {
                        bits: r.distbits
                    }, _ = Mn(2, r.lens, r.nlen, r.ndist, r.distcode, 0, r.work, I), r.distbits = I.bits, _) {
                    e.msg = "invalid distances set", r.mode = as;
                    break
                }
                if (r.mode = es, t === $n) break e;
            case es:
                r.mode = ts;
            case ts:
                if (o >= 6 && l >= 258) {
                    e.next_out = i, e.avail_out = l, e.next_in = s, e.avail_in = o, r.hold = c, r.bits = d, Rn(e, h), i = e.next_out, n = e.output, l = e.avail_out, s = e.next_in, a = e.input, o = e.avail_in, c = r.hold, d = r.bits, r.mode === Zn && (r.back = -1);
                    break
                }
                for (r.back = 0; S = r.lencode[c & (1 << r.lenbits) - 1], f = S >>> 24, y = S >>> 16 & 255, b = 65535 & S, !(f <= d);) {
                    if (0 === o) break e;
                    o--, c += a[s++] << d, d += 8
                }
                if (y && !(240 & y)) {
                    for (w = f, v = y, E = b; S = r.lencode[E + ((c & (1 << w + v) - 1) >> w)], f = S >>> 24, y = S >>> 16 & 255, b = 65535 & S, !(w + f <= d);) {
                        if (0 === o) break e;
                        o--, c += a[s++] << d, d += 8
                    }
                    c >>>= w, d -= w, r.back += w
                }
                if (c >>>= f, d -= f, r.back += f, r.length = b, 0 === y) {
                    r.mode = 16205;
                    break
                }
                if (32 & y) {
                    r.back = -1, r.mode = Zn;
                    break
                }
                if (64 & y) {
                    e.msg = "invalid literal/length code", r.mode = as;
                    break
                }
                r.extra = 15 & y, r.mode = 16201;
            case 16201:
                if (r.extra) {
                    for (T = r.extra; d < T;) {
                        if (0 === o) break e;
                        o--, c += a[s++] << d, d += 8
                    }
                    r.length += c & (1 << r.extra) - 1, c >>>= r.extra, d -= r.extra, r.back += r.extra
                }
                r.was = r.length, r.mode = 16202;
            case 16202:
                for (; S = r.distcode[c & (1 << r.distbits) - 1], f = S >>> 24, y = S >>> 16 & 255, b = 65535 & S, !(f <= d);) {
                    if (0 === o) break e;
                    o--, c += a[s++] << d, d += 8
                }
                if (!(240 & y)) {
                    for (w = f, v = y, E = b; S = r.distcode[E + ((c & (1 << w + v) - 1) >> w)], f = S >>> 24, y = S >>> 16 & 255, b = 65535 & S, !(w + f <= d);) {
                        if (0 === o) break e;
                        o--, c += a[s++] << d, d += 8
                    }
                    c >>>= w, d -= w, r.back += w
                }
                if (c >>>= f, d -= f, r.back += f, 64 & y) {
                    e.msg = "invalid distance code", r.mode = as;
                    break
                }
                r.offset = b, r.extra = 15 & y, r.mode = 16203;
            case 16203:
                if (r.extra) {
                    for (T = r.extra; d < T;) {
                        if (0 === o) break e;
                        o--, c += a[s++] << d, d += 8
                    }
                    r.offset += c & (1 << r.extra) - 1, c >>>= r.extra, d -= r.extra, r.back += r.extra
                }
                if (r.offset > r.dmax) {
                    e.msg = "invalid distance too far back", r.mode = as;
                    break
                }
                r.mode = 16204;
            case 16204:
                if (0 === l) break e;
                if (p = h - l, r.offset > p) {
                    if (p = r.offset - p, p > r.whave && r.sane) {
                        e.msg = "invalid distance too far back", r.mode = as;
                        break
                    }
                    p > r.wnext ? (p -= r.wnext, m = r.wsize - p) : m = r.wnext - p, p > r.length && (p = r.length), g = r.window
                } else g = n, m = i - r.offset, p = r.length;
                p > l && (p = l), l -= p, r.length -= p;
                do {
                    n[i++] = g[m++]
                } while (--p);
                0 === r.length && (r.mode = ts);
                break;
            case 16205:
                if (0 === l) break e;
                n[i++] = r.length, l--, r.mode = ts;
                break;
            case rs:
                if (r.wrap) {
                    for (; d < 32;) {
                        if (0 === o) break e;
                        o--, c |= a[s++] << d, d += 8
                    }
                    if (h -= l, e.total_out += h, r.total += h, 4 & r.wrap && h && (e.adler = r.check = r.flags ? ia(r.check, n, h, i - h) : na(r.check, n, h, i - h)), h = l, 4 & r.wrap && (r.flags ? c : ns(c)) !== r.check) {
                        e.msg = "incorrect data check", r.mode = as;
                        break
                    }
                    c = 0, d = 0
                }
                r.mode = 16207;
            case 16207:
                if (r.wrap && r.flags) {
                    for (; d < 32;) {
                        if (0 === o) break e;
                        o--, c += a[s++] << d, d += 8
                    }
                    if (4 & r.wrap && c !== (4294967295 & r.total)) {
                        e.msg = "incorrect length check", r.mode = as;
                        break
                    }
                    c = 0, d = 0
                }
                r.mode = 16208;
            case 16208:
                _ = Kn;
                break e;
            case as:
                _ = Wn;
                break e;
            case 16210:
                return Gn;
            default:
                return Fn
        }
        return e.next_out = i, e.avail_out = l, e.next_in = s, e.avail_in = o, r.hold = c, r.bits = d, (r.wsize || h !== e.avail_out && r.mode < as && (r.mode < rs || t !== Un)) && gs(e, e.output, e.next_out, h - e.avail_out), u -= e.avail_in, h -= e.avail_out, e.total_in += u, e.total_out += h, r.total += h, 4 & r.wrap && h && (e.adler = r.check = r.flags ? ia(r.check, n, h, e.next_out - h) : na(r.check, n, h, e.next_out - h)), e.data_type = r.bits + (r.last ? 64 : 0) + (r.mode === Zn ? 128 : 0) + (r.mode === es || r.mode === Xn ? 256 : 0), (0 === u && 0 === h || t === Un) && _ === Bn && (_ = Vn), _
    },
    inflateEnd: e => {
        if (is(e)) return Fn;
        let t = e.state;
        return t.window && (t.window = null), e.state = null, Bn
    },
    inflateGetHeader: (e, t) => {
        if (is(e)) return Fn;
        const r = e.state;
        return 2 & r.wrap ? (r.head = t, t.done = !1, Bn) : Fn
    },
    inflateSetDictionary: (e, t) => {
        const r = t.length;
        let a, n, s;
        return is(e) ? Fn : (a = e.state, 0 !== a.wrap && a.mode !== Jn ? Fn : a.mode === Jn && (n = 1, n = na(n, t, r, 0), n !== a.check) ? Wn : (s = gs(e, t, r, r), s ? (a.mode = 16210, Gn) : (a.havedict = 1, Bn)))
    },
    inflateInfo: "pako inflate (from Nodeca project)"
};
var ys = function() {
    this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1
};
const bs = Object.prototype.toString,
    {
        Z_NO_FLUSH: ws,
        Z_FINISH: vs,
        Z_OK: Es,
        Z_STREAM_END: As,
        Z_NEED_DICT: _s,
        Z_STREAM_ERROR: Ss,
        Z_DATA_ERROR: xs,
        Z_MEM_ERROR: Is
    } = la;

function Ts(e) {
    this.options = dn({
        chunkSize: 65536,
        windowBits: 15,
        to: ""
    }, e || {});
    const t = this.options;
    t.raw && t.windowBits >= 0 && t.windowBits < 16 && (t.windowBits = -t.windowBits, 0 === t.windowBits && (t.windowBits = -15)), !(t.windowBits >= 0 && t.windowBits < 16) || e && e.windowBits || (t.windowBits += 32), t.windowBits > 15 && t.windowBits < 48 && (15 & t.windowBits || (t.windowBits |= 15)), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new yn, this.strm.avail_out = 0;
    let r = fs.inflateInit2(this.strm, t.windowBits);
    if (r !== Es) throw new Error(oa[r]);
    if (this.header = new ys, fs.inflateGetHeader(this.strm, this.header), t.dictionary && ("string" == typeof t.dictionary ? t.dictionary = mn(t.dictionary) : "[object ArrayBuffer]" === bs.call(t.dictionary) && (t.dictionary = new Uint8Array(t.dictionary)), t.raw && (r = fs.inflateSetDictionary(this.strm, t.dictionary), r !== Es))) throw new Error(oa[r])
}
Ts.prototype.push = function(e, t) {
    const r = this.strm,
        a = this.options.chunkSize,
        n = this.options.dictionary;
    let s, i, o;
    if (this.ended) return !1;
    for (i = t === ~~t ? t : !0 === t ? vs : ws, "[object ArrayBuffer]" === bs.call(e) ? r.input = new Uint8Array(e) : r.input = e, r.next_in = 0, r.avail_in = r.input.length;;) {
        for (0 === r.avail_out && (r.output = new Uint8Array(a), r.next_out = 0, r.avail_out = a), s = fs.inflate(r, i), s === _s && n && (s = fs.inflateSetDictionary(r, n), s === Es ? s = fs.inflate(r, i) : s === xs && (s = _s)); r.avail_in > 0 && s === As && r.state.wrap > 0 && 0 !== e[r.next_in];) fs.inflateReset(r), s = fs.inflate(r, i);
        switch (s) {
            case Ss:
            case xs:
            case _s:
            case Is:
                return this.onEnd(s), this.ended = !0, !1
        }
        if (o = r.avail_out, r.next_out && (0 === r.avail_out || s === As))
            if ("string" === this.options.to) {
                let e = fn(r.output, r.next_out),
                    t = r.next_out - e,
                    n = gn(r.output, e);
                r.next_out = t, r.avail_out = a - t, t && r.output.set(r.output.subarray(e, e + t), 0), this.onData(n)
            } else this.onData(r.output.length === r.next_out ? r.output : r.output.subarray(0, r.next_out));
        if (s !== Es || 0 !== o) {
            if (s === As) return s = fs.inflateEnd(this.strm), this.onEnd(s), this.ended = !0, !0;
            if (0 === r.avail_in) break
        }
    }
    return !0
}, Ts.prototype.onData = function(e) {
    this.chunks.push(e)
}, Ts.prototype.onEnd = function(e) {
    e === Es && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = un(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg
};
var Cs = {
    ungzip: function(e, t) {
        const r = new Ts(t);
        if (r.push(e), r.err) throw r.msg || oa[r.err];
        return r.result
    }
};
const {
    gzip: ks
} = kn, {
    ungzip: Os
} = Cs;
var Rs = ks,
    Ns = Os;
const Ls = new TextEncoder,
    Ps = new TextDecoder,
    Ds = "undefined" == typeof window || window.isSecureContext && !!globalThis.crypto?.subtle,
    js = ce.create({
        timeout: 3e4,
        headers: {
            "Content-Type": "application/json",
            "Accept-Encoding": "gzip, deflate"
        }
    }),
    Ms = new Map;
const Us = new class {
    serverKey = null;
    clientCrypto = null;
    initPromise = null;
    protocolVersion = null;
    get canUseEncryption() {
        return Ds
    }
    async initialize() {
        return this.initPromise || (this.initPromise = Promise.all([this.fetchServerKey(), this.generateClientKeys()]).then(() => {})), this.initPromise
    }
    async fetchServerKey() {
        if (this.serverKey) return;
        const e = Date.now();
        try {
            const t = "undefined" != typeof localStorage ? localStorage.getItem("miruro:cache:jwks") : null;
            if (t) {
                const r = JSON.parse(t);
                if (r?.jwk && r?.fetchedAt && e - r.fetchedAt < 9e5) return void(this.serverKey = await er(r.jwk, "ECDH-ES"))
            }
        } catch {}
        const t = await js.get("/api/secure/jwks"),
            r = t.data,
            a = t.headers?.["x-protocol-version"],
            n = t.data?.version;
        this.protocolVersion = a || n, this.serverKey = await er(r, "ECDH-ES");
        try {
            if ("undefined" != typeof localStorage) {
                const a = t.data?.keyId || "";
                localStorage.setItem("miruro:cache:jwks", JSON.stringify({
                    keyId: a,
                    jwk: r,
                    fetchedAt: e
                }))
            }
        } catch {}
    }
    async generateClientKeys() {
        if (this.clientCrypto) return;
        const e = await crypto.subtle.generateKey({
                name: "ECDH",
                namedCurve: "P-256"
            }, !0, ["deriveKey", "deriveBits"]),
            t = await pr(e.publicKey);
        t.alg = "ECDH-ES", this.clientCrypto = {
            keyPair: e,
            publicJWK: t
        }
    }
    async encryptEnvelope(e) {
        if (!this.serverKey) throw new Error("Server key not available");
        let t = Ls.encode(JSON.stringify(e));
        if (t.length > 1024) {
            const r = Rs(t);
            r.length < .8 * t.length && (t = r, e.compressed = !0)
        }
        return new fr(t).setProtectedHeader({
            alg: "ECDH-ES",
            enc: "A256GCM"
        }).encrypt(this.serverKey)
    }
    async decryptResponse(e) {
        if (!this.clientCrypto) throw new Error("Client keys not available");
        const {
            plaintext: t
        } = await ur(e, this.clientCrypto.keyPair.privateKey), r = new Uint8Array(t.slice(0, 3));
        if (31 === r[0] && 139 === r[1]) {
            const e = Ns(t);
            return JSON.parse(Ps.decode(e))
        }
        return JSON.parse(Ps.decode(t))
    }
    generateRequestKey(e, t) {
        return `${t.method||"GET"}:${e}:${JSON.stringify({query:t.query||{},body:t.body||null})}`
    }
    base64urlEncode(e) {
        const t = JSON.stringify(e);
        if ("undefined" != typeof window && "function" == typeof window.btoa) {
            const e = encodeURIComponent(t).replace(/%([0-9A-F]{2})/g, (e, t) => String.fromCharCode(parseInt(t, 16)));
            return window.btoa(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "")
        }
        return Buffer.from(t).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "")
    }
    async makeSecureGet(e, t) {
        const r = this.generateRequestKey(e, t);
        if (Ms.has(r)) return Ms.get(r);
        const a = {
                path: e,
                method: "GET",
                query: t.query || {},
                body: null,
                version: this.protocolVersion || void 0
            },
            n = (async () => {
                try {
                    const e = this.base64urlEncode(a),
                        t = await js.get("/api/secure/pipe", {
                            params: {
                                e: e
                            },
                            responseType: "text"
                        });
                    if ("1" === t.headers?.["x-obfuscated"]) {
                        const e = t.data.replace(/-/g, "+").replace(/_/g, "/"),
                            r = e.length % 4,
                            a = e + (r ? "=".repeat(4 - r) : ""),
                            n = Uint8Array.from(atob(a), e => e.charCodeAt(0));
                        return JSON.parse(Ps.decode(Ns(n)))
                    }
                    return t.data
                } finally {
                    Ms.delete(r)
                }
            })();
        return Ms.set(r, n), n
    }
    async makeSecurePost(e, t) {
        const r = this.generateRequestKey(e, t);
        if (Ms.has(r)) return Ms.get(r);
        if (await this.initialize(), !this.clientCrypto) throw new Error("Client crypto not initialized");
        const a = {
                path: e,
                method: t.method || "GET",
                query: t.query || {},
                body: t.body || null,
                clientPubJwk: this.clientCrypto.publicJWK,
                version: this.protocolVersion || void 0,
                timestamp: Date.now()
            },
            n = (async () => {
                try {
                    const e = await this.encryptEnvelope(a),
                        t = await js.post("/api/secure/pipe", {
                            jwe: e
                        });
                    return t.data?.jwe ? this.decryptResponse(t.data.jwe) : t.data
                } finally {
                    Ms.delete(r)
                }
            })();
        return Ms.set(r, n), n
    }
    async makePlainRequest(e, t) {
        const r = this.generateRequestKey(e, t),
            a = (t.method || "GET").toUpperCase(),
            n = `/api/${e.replace(/^\/+/,"")}`;
        if (Ms.has(r)) return Ms.get(r);
        const s = (async () => {
            try {
                if ("GET" === a) {
                    return (await ce.get(n, {
                        params: t.query
                    })).data
                }
                return (await ce({
                    url: n,
                    method: a,
                    data: t.body,
                    headers: {
                        "Content-Type": "application/json"
                    }
                })).data
            } finally {
                Ms.delete(r)
            }
        })();
        return Ms.set(r, s), s
    }
    async request(e, t = {}) {
        const r = "GET" === (t.method || "GET").toUpperCase();
        if (t.cache && r && this.canUseEncryption) try {
            return await this.makeSecureGet(e, t)
        } catch {}
        return this.canUseEncryption ? this.makeSecurePost(e, t) : this.makePlainRequest(e, t)
    }
};
Us.canUseEncryption && Us.initialize().catch(() => {});
var Hs = (e => (e.Movie = "MOVIE", e.Music = "MUSIC", e.Novel = "NOVEL", e.Ona = "ONA", e.OneShot = "ONE_SHOT", e.Ova = "OVA", e.Special = "SPECIAL", e.Tv = "TV", e.TvShort = "TV_SHORT", e))(Hs || {}),
    $s = (e => (e.Completed = "COMPLETED", e.Current = "CURRENT", e.Dropped = "DROPPED", e.Paused = "PAUSED", e.Planning = "PLANNING", e.Repeating = "REPEATING", e))($s || {}),
    Bs = (e => (e.Fall = "FALL", e.Spring = "SPRING", e.Summer = "SUMMER", e.Winter = "WINTER", e))(Bs || {}),
    Ks = (e => (e.Chapters = "CHAPTERS", e.ChaptersDesc = "CHAPTERS_DESC", e.Duration = "DURATION", e.DurationDesc = "DURATION_DESC", e.EndDate = "END_DATE", e.EndDateDesc = "END_DATE_DESC", e.Episodes = "EPISODES", e.EpisodesDesc = "EPISODES_DESC", e.Favourites = "FAVOURITES", e.FavouritesDesc = "FAVOURITES_DESC", e.Format = "FORMAT", e.FormatDesc = "FORMAT_DESC", e.Id = "ID", e.IdDesc = "ID_DESC", e.Popularity = "POPULARITY", e.PopularityDesc = "POPULARITY_DESC", e.Score = "SCORE", e.ScoreDesc = "SCORE_DESC", e.SearchMatch = "SEARCH_MATCH", e.StartDate = "START_DATE", e.StartDateDesc = "START_DATE_DESC", e.Status = "STATUS", e.StatusDesc = "STATUS_DESC", e.TitleEnglish = "TITLE_ENGLISH", e.TitleEnglishDesc = "TITLE_ENGLISH_DESC", e.TitleNative = "TITLE_NATIVE", e.TitleNativeDesc = "TITLE_NATIVE_DESC", e.TitleRomaji = "TITLE_ROMAJI", e.TitleRomajiDesc = "TITLE_ROMAJI_DESC", e.Trending = "TRENDING", e.TrendingDesc = "TRENDING_DESC", e.Type = "TYPE", e.TypeDesc = "TYPE_DESC", e.UpdatedAt = "UPDATED_AT", e.UpdatedAtDesc = "UPDATED_AT_DESC", e.Volumes = "VOLUMES", e.VolumesDesc = "VOLUMES_DESC", e))(Ks || {}),
    zs = (e => (e.Anime = "ANIME", e.Comic = "COMIC", e.Doujinshi = "DOUJINSHI", e.Game = "GAME", e.LightNovel = "LIGHT_NOVEL", e.LiveAction = "LIVE_ACTION", e.Manga = "MANGA", e.MultimediaProject = "MULTIMEDIA_PROJECT", e.Novel = "NOVEL", e.Original = "ORIGINAL", e.Other = "OTHER", e.PictureBook = "PICTURE_BOOK", e.VideoGame = "VIDEO_GAME", e.VisualNovel = "VISUAL_NOVEL", e.WebNovel = "WEB_NOVEL", e))(zs || {}),
    Fs = (e => (e.Cancelled = "CANCELLED", e.Finished = "FINISHED", e.Hiatus = "HIATUS", e.NotYetReleased = "NOT_YET_RELEASED", e.Releasing = "RELEASING", e))(Fs || {}),
    Ws = (e => (e.Anime = "ANIME", e.Manga = "MANGA", e))(Ws || {}),
    Gs = (e => (e.JAPAN = "JP", e.SOUTH_KOREA = "KR", e.CHINA = "CN", e.TAIWAN = "TW", e))(Gs || {}),
    Vs = (e => (e.JAPANESE = "Japanese", e.ENGLISH = "English", e.KOREAN = "Korean", e.ITALIAN = "Italian", e.SPANISH = "Spanish", e.PORTUGUESE = "Portuguese", e.FRENCH = "French", e.GERMAN = "German", e.HEBREW = "Hebrew", e.HUNGARIAN = "Hungarian", e.CHINESE = "Chinese", e.ARABIC = "Arabic", e.FILIPINO = "Filipino", e.CATALAN = "Catalan", e.FINNISH = "Finnish", e.TURKISH = "Turkish", e.DUTCH = "Dutch", e.SWEDISH = "Swedish", e.THAI = "Thai", e.TAGALOG = "Tagalog", e.MALAYSIAN = "Malaysian", e.INDONESIAN = "Indonesian", e.VIETNAMESE = "Vietnamese", e.NEPALI = "Nepali", e.HINDI = "Hindi", e.URDU = "Urdu", e))(Vs || {}),
    qs = (e => (e.ACTION = "Action", e.ADVENTURE = "Adventure", e.COMEDY = "Comedy", e.DRAMA = "Drama", e.ECCHI = "Ecchi", e.FANTASY = "Fantasy", e.HENTAI = "Hentai", e.HORROR = "Horror", e.MAHOU_SHOUJO = "Mahou Shoujo", e.MECHA = "Mecha", e.MUSIC = "Music", e.MYSTERY = "Mystery", e.PSYCHOLOGICAL = "Psychological", e.ROMANCE = "Romance", e.SCI_FI = "Sci-Fi", e.SLICE_OF_LIFE = "Slice of Life", e.SPORTS = "Sports", e.SUPERNATURAL = "Supernatural", e.THRILLER = "Thriller", e))(qs || {}),
    Ys = (e => (e.ACHROMATIC = "Achromatic", e.ACHRONOLOGICAL_ORDER = "Achronological Order", e.ACROBATICS = "Acrobatics", e.ACTING = "Acting", e.ADOPTION = "Adoption", e.ADVERTISEMENT = "Advertisement", e.AFTERLIFE = "Afterlife", e.AGE_GAP = "Age Gap", e.AGE_REGRESSION = "Age Regression", e.AGENDER = "Agender", e.AGRICULTURE = "Agriculture", e.AIRSOFT = "Airsoft", e.ALCHEMY = "Alchemy", e.ALIENS = "Aliens", e.ALTERNATE_UNIVERSE = "Alternate Universe", e.AMERICAN_FOOTBALL = "American Football", e.AMNESIA = "Amnesia", e.ANACHRONISM = "Anachronism", e.ANCIENT_CHINA = "Ancient China", e.ANGELS = "Angels", e.ANIMALS = "Animals", e.ANTHOLOGY = "Anthology", e.ANTHROPOMORPHISM = "Anthropomorphism", e.ANTI_HERO = "Anti-Hero", e.ARCHERY = "Archery", e.AROMANTIC = "Aromantic", e.ARRANGED_MARRIAGE = "Arranged Marriage", e.ARTIFICIAL_INTELLIGENCE = "Artificial Intelligence", e.ASSASSINS = "Assassins", e.ASTRONOMY = "Astronomy", e.ATHLETICS = "Athletics", e.AUGMENTED_REALITY = "Augmented Reality", e.AUTOBIOGRAPHICAL = "Autobiographical", e.AVIATION = "Aviation", e.BADMINTON = "Badminton", e.BAND = "Band", e.BAR = "Bar", e.BASEBALL = "Baseball", e.BASKETBALL = "Basketball", e.BATTLE_ROYALE = "Battle Royale", e.BIOGRAPHICAL = "Biographical", e.BOARD_GAME = "Board Game", e.BOARDING_SCHOOL = "Boarding School", e.BODY_HORROR = "Body Horror", e.BODY_SWAPPING = "Body Swapping", e.BOWLING = "Bowling", e.BOXING = "Boxing", e.BOYS_LOVE = "Boys Love", e.BULLYING = "Bullying", e.BUTLER = "Butler", e.CALLIGRAPHY = "Calligraphy", e.CANNIBALISM = "Cannibalism", e.CARD_BATTLE = "Card Battle", e.CARS = "Cars", e.CENTAUR = "Centaur", e.CGI = "CGI", e.CHEERLEADING = "Cheerleading", e.CHIBI = "Chibi", e.CHIMERA = "Chimera", e.CHUUNIBYOU = "Chuunibyou", e.CIRCUS = "Circus", e.CLASS_STRUGGLE = "Class Struggle", e.CLASSIC_LITERATURE = "Classic Literature", e.CLASSICAL_MUSIC = "Classical Music", e.CLONE = "Clone", e.COASTAL = "Coastal", e.COLLEGE = "College", e.COMING_OF_AGE = "Coming of Age", e.CONSPIRACY = "Conspiracy", e.COSMIC_HORROR = "Cosmic Horror", e.COSPLAY = "Cosplay", e.COWBOYS = "Cowboys", e.CRIME = "Crime", e.CRIMINAL_ORGANIZATION = "Criminal Organization", e.CROSSDRESSING = "Crossdressing", e.CROSSOVER = "Crossover", e.CULT = "Cult", e.CULTIVATION = "Cultivation", e.CUTE_BOYS_DOING_CUTE_THINGS = "Cute Boys Doing Cute Things", e.CUTE_GIRLS_DOING_CUTE_THINGS = "Cute Girls Doing Cute Things", e.CYBERPUNK = "Cyberpunk", e.CYBORG = "Cyborg", e.CYCLING = "Cycling", e.DANCING = "Dancing", e.DEATH_GAME = "Death Game", e.DELINQUENTS = "Delinquents", e.DEMONS = "Demons", e.DENPA = "Denpa", e.DESERT = "Desert", e.DETECTIVE = "Detective", e.DINOSAURS = "Dinosaurs", e.DISABILITY = "Disability", e.DISSOCIATIVE_IDENTITIES = "Dissociative Identities", e.DRAGONS = "Dragons", e.DRAWING = "Drawing", e.DRUGS = "Drugs", e.DULLAHAN = "Dullahan", e.DUNGEON = "Dungeon", e.DYSTOPIAN = "Dystopian", e.E_SPORTS = "E-Sports", e.ECO_HORROR = "Eco-Horror", e.ECONOMICS = "Economics", e.EDUCATIONAL = "Educational", e.ELDERLY_PROTAGONIST = "Elderly Protagonist", e.ELF = "Elf", e.ENSEMBLE_CAST = "Ensemble Cast", e.ENVIRONMENTAL = "Environmental", e.EPISODIC = "Episodic", e.ERO_GURO = "Ero Guro", e.ESPIONAGE = "Espionage", e.ESTRANGED_FAMILY = "Estranged Family", e.FAIRY = "Fairy", e.FAIRY_TALE = "Fairy Tale", e.FAKE_RELATIONSHIP = "Fake Relationship", e.FAMILY_LIFE = "Family Life", e.FASHION = "Fashion", e.FEMALE_HAREM = "Female Harem", e.FEMALE_PROTAGONIST = "Female Protagonist", e.FEMBOY = "Femboy", e.FENCING = "Fencing", e.FILMMAKING = "Filmmaking", e.FIREFIGHTERS = "Firefighters", e.FISHING = "Fishing", e.FITNESS = "Fitness", e.FLASH = "Flash", e.FOOD = "Food", e.FOOTBALL = "Football", e.FOREIGN = "Foreign", e.FOUND_FAMILY = "Found Family", e.FUGITIVE = "Fugitive", e.FULL_CGI = "Full CGI", e.FULL_COLOR = "Full Color", e.GAMBLING = "Gambling", e.GANGS = "Gangs", e.GENDER_BENDING = "Gender Bending", e.GHOST = "Ghost", e.GO = "Go", e.GOBLIN = "Goblin", e.GODS = "Gods", e.GOLF = "Golf", e.GORE = "Gore", e.GUNS = "Guns", e.GYARU = "Gyaru", e.HANDBALL = "Handball", e.HENSHIN = "Henshin", e.HIKIKOMORI = "Hikikomori", e.HIP_HOP_MUSIC = "Hip-hop Music", e.HISTORICAL = "Historical", e.HOMELESS = "Homeless", e.HORTICULTURE = "Horticulture", e.ICE_SKATING = "Ice Skating", e.IDOL = "Idol", e.INN = "Inn", e.ISEKAI = "Isekai", e.IYASHIKEI = "Iyashikei", e.JAZZ_MUSIC = "Jazz Music", e.JOSEI = "Josei", e.JUDO = "Judo", e.KAIJU = "Kaiju", e.KARUTA = "Karuta", e.KEMONOMIMI = "Kemonomimi", e.KIDS = "Kids", e.KINGDOM_MANAGEMENT = "Kingdom Management", e.KONBINI = "Konbini", e.KUUDERE = "Kuudere", e.LACROSSE = "Lacrosse", e.LANGUAGE_BARRIER = "Language Barrier", e.LOST_CIVILIZATION = "Lost Civilization", e.LOVE_TRIANGLE = "Love Triangle", e.MAFIA = "Mafia", e.MAGIC = "Magic", e.MAHJONG = "Mahjong", e.MAIDS = "Maids", e.MAKEUP = "Makeup", e.MALE_HAREM = "Male Harem", e.MALE_PROTAGONIST = "Male Protagonist", e.MARRIAGE = "Marriage", e.MARTIAL_ARTS = "Martial Arts", e.MATCHMAKING = "Matchmaking", e.MATRIARCHY = "Matriarchy", e.MEDICINE = "Medicine", e.MEMORY_MANIPULATION = "Memory Manipulation", e.MERMAID = "Mermaid", e.META = "Meta", e.METAL_MUSIC = "Metal Music", e.MILITARY = "Military", e.MIXED_GENDER_HAREM = "Mixed Gender Harem", e.MONSTER_BOY = "Monster Boy", e.MONSTER_GIRL = "Monster Girl", e.MOPEDS = "Mopeds", e.MOTORCYCLES = "Motorcycles", e.MOUNTAINEERING = "Mountaineering", e.MUSICAL_THEATER = "Musical Theater", e.MYTHOLOGY = "Mythology", e.NATURAL_DISASTER = "Natural Disaster", e.NECROMANCY = "Necromancy", e.NEKOMIMI = "Nekomimi", e.NINJA = "Ninja", e.NO_DIALOGUE = "No Dialogue", e.NOIR = "Noir", e.NON_FICTION = "Non-fiction", e.NUDITY = "Nudity", e.NUN = "Nun", e.OFFICE = "Office", e.OFFICE_LADY = "Office Lady", e.OIRAN = "Oiran", e.OJOU_SAMA = "Ojou-sama", e.ORPHAN = "Orphan", e.OTAKU_CULTURE = "Otaku Culture", e.OUTDOOR = "Outdoor", e.PANDEMIC = "Pandemic", e.PARENTHOOD = "Parenthood", e.PARKOUR = "Parkour", e.PARODY = "Parody", e.PHILOSOPHY = "Philosophy", e.PHOTOGRAPHY = "Photography", e.PIRATES = "Pirates", e.POKER = "Poker", e.POLICE = "Police", e.POLITICS = "Politics", e.POLYAMOROUS = "Polyamorous", e.POST_APOCALYPTIC = "Post-Apocalyptic", e.POV = "POV", e.PRIMARILY_ADULT_CAST = "Primarily Adult Cast", e.PRIMARILY_ANIMAL_CAST = "Primarily Animal Cast", e.PRIMARILY_CHILD_CAST = "Primarily Child Cast", e.PRIMARILY_FEMALE_CAST = "Primarily Female Cast", e.PRIMARILY_MALE_CAST = "Primarily Male Cast", e.PRIMARILY_TEEN_CAST = "Primarily Teen Cast", e.PRISON = "Prison", e.PROXY_BATTLE = "Proxy Battle", e.PUPPETRY = "Puppetry", e.RAKUGO = "Rakugo", e.REAL_ROBOT = "Real Robot", e.REHABILITATION = "Rehabilitation", e.REINCARNATION = "Reincarnation", e.RELIGION = "Religion", e.RESTAURANT = "Restaurant", e.REVENGE = "Revenge", e.ROBOTS = "Robots", e.ROCK_MUSIC = "Rock Music", e.ROTOSCOPING = "Rotoscoping", e.ROYAL_AFFAIRS = "Royal Affairs", e.RUGBY = "Rugby", e.RURAL = "Rural", e.SAMURAI = "Samurai", e.SATIRE = "Satire", e.SCHOOL = "School", e.SCHOOL_CLUB = "School Club", e.SCUBA_DIVING = "Scuba Diving", e.SEINEN = "Seinen", e.SHAPESHIFTING = "Shapeshifting", e.SHIPS = "Ships", e.SHOGI = "Shogi", e.SHOUJO = "Shoujo", e.SHOUNEN = "Shounen", e.SHRINE_MAIDEN = "Shrine Maiden", e.SKATEBOARDING = "Skateboarding", e.SKELETON = "Skeleton", e.SLAPSTICK = "Slapstick", e.SLAVERY = "Slavery", e.SNOWSCAPE = "Snowscape", e.SOFTWARE_DEVELOPMENT = "Software Development", e.SPACE = "Space", e.SPACE_OPERA = "Space Opera", e.SPEARPLAY = "Spearplay", e.STEAMPUNK = "Steampunk", e.STOP_MOTION = "Stop Motion", e.SUCCUBUS = "Succubus", e.SUICIDE = "Suicide", e.SUMO = "Sumo", e.SUPER_POWER = "Super Power", e.SUPER_ROBOT = "Super Robot", e.SUPERHERO = "Superhero", e.SURFING = "Surfing", e.SURREAL_COMEDY = "Surreal Comedy", e.SURVIVAL = "Survival", e.SWIMMING = "Swimming", e.SWORDPLAY = "Swordplay", e.TABLE_TENNIS = "Table Tennis", e.TANKS = "Tanks", e.TANNED_SKIN = "Tanned Skin", e.TEACHER = "Teacher", e.TEENS_LOVE = "Teens Love", e.TENNIS = "Tennis", e.TERRORISM = "Terrorism", e.TIME_LOOP = "Time Loop", e.TIME_MANIPULATION = "Time Manipulation", e.TIME_SKIP = "Time Skip", e.TOKUSATSU = "Tokusatsu", e.TOMBOY = "Tomboy", e.TORTURE = "Torture", e.TRAGEDY = "Tragedy", e.TRAINS = "Trains", e.TRANSGENDER = "Transgender", e.TRAVEL = "Travel", e.TRIADS = "Triads", e.TSUNDERE = "Tsundere", e.TWINS = "Twins", e.UNREQUITED_LOVE = "Unrequited Love", e.URBAN = "Urban", e.URBAN_FANTASY = "Urban Fantasy", e.VAMPIRE = "Vampire", e.VETERINARIAN = "Veterinarian", e.VIDEO_GAMES = "Video Games", e.VIKINGS = "Vikings", e.VILLAINESS = "Villainess", e.VIRTUAL_WORLD = "Virtual World", e.VOLLEYBALL = "Volleyball", e.VTUBER = "VTuber", e.WAR = "War", e.WEREWOLF = "Werewolf", e.WITCH = "Witch", e.WORK = "Work", e.WRESTLING = "Wrestling", e.WRITING = "Writing", e.WUXIA = "Wuxia", e.YAKUZA = "Yakuza", e.YANDERE = "Yandere", e.YOUKAI = "Youkai", e.YURI = "Yuri", e.ZOMBIE = "Zombie", e))(Ys || {}),
    Js = (e => (e.CURRENT = "Watching", e.PLANNING = "Planning", e.COMPLETED = "Completed", e.REPEATING = "Re-watching", e.PAUSED = "Paused", e.DROPPED = "Dropped", e))(Js || {});
async function Zs(e, t) {
    try {
        return await Us.request(`info/${e}`, {
            method: "GET",
            cache: !0
        })
    } catch (r) {
        throw new Error(`Failed to fetch merged info for AniList ID ${e}: ${r.message}`)
    }
}
async function Qs(e, t) {
    try {
        return await Us.request(`info/anilist/${e}`, {
            method: "GET",
            cache: !0
        })
    } catch (r) {
        throw new Error(`Failed to fetch AniList info for ID ${e}: ${r.message}`)
    }
}
async function Xs(e, t, r) {
    try {
        return await Us.request("episodes", {
            method: "GET",
            query: {
                malId: e,
                ongoing: t
            },
            cache: !0
        })
    } catch (a) {
        throw new Error(`Failed to fetch episodes for malId=${e}: ${a.message}`)
    }
}
async function ei(e, t) {
    try {
        return await Us.request("sources", {
            method: "GET",
            query: {
                episodeId: e.episodeId,
                provider: e.provider,
                fetchType: e.fetchType || "",
                category: e.category || "",
                ongoing: e.ongoing ? "true" : "false"
            },
            cache: !0
        })
    } catch (r) {
        throw new Error(`Failed to fetch episode sources for ${e.episodeId}: ${r.message}`)
    }
}
async function ti(e) {
    try {
        const t = Object.fromEntries(Object.entries(e).filter(([, e]) => void 0 !== e));
        return await Us.request("search/browse", {
            method: "GET",
            query: t,
            cache: !0
        })
    } catch (t) {
        throw new Error(`Browse search failed: ${t.message}`)
    }
}
const ri = (async () => {
    let e = null;
    return async () => {
        const t = await async function() {
            if (e) return e;
            try {
                const t = await fetch("/anilist-dead.json");
                if (!t.ok) throw new Error(`HTTP error! status: ${t.status}`);
                const r = await t.json();
                return e = new Set(r.deadEntries), e
            } catch (t) {
                return new Set
            }
        }();
        let r;
        do {
            r = Math.floor(99999 * Math.random()) + 1
        } while (t.has(r.toString()));
        return r
    }
})();
async function ai(e = {}) {
    try {
        const t = Object.fromEntries(Object.entries(e).filter(([, e]) => void 0 !== e));
        return await Us.request("schedule", {
            method: "GET",
            query: t,
            cache: !0
        })
    } catch (t) {
        throw new Error(`Failed to fetch airing schedule: ${t.message}`)
    }
}
async function ni(e) {
    try {
        return await Us.request("reports", {
            method: "POST",
            body: e
        })
    } catch (t) {
        if (409 === t.response?.status) throw new Error("409");
        const e = t.response?.status || 500;
        throw new Error(String(e))
    }
}

function si() {
    return ae({
        queryKey: st.system.health(),
        queryFn: () => async function() {
            return (await ce.get("/health", {
                params: {
                    _t: Date.now()
                }
            })).data
        }(),
        staleTime: 3e5,
        gcTime: 9e5,
        refetchInterval: 6e4,
        refetchOnWindowFocus: !0,
        refetchOnMount: "always"
    })
}
const ii = new se({
        defaultOptions: {
            queries: {
                staleTime: 9e5,
                gcTime: 864e5,
                retry: (e, t) => !(t?.response?.status >= 400 && t?.response?.status < 500) && e < 3,
                refetchOnWindowFocus: !1,
                refetchOnReconnect: !0,
                refetchOnMount: !1
            },
            mutations: {
                retry: !1,
                onError: e => {
                    401 === e?.response?.status ? We.error("Authentication required. Please log in again.") : 429 === e?.response?.status ? We.error("Too many requests. Please wait a moment.") : e?.message && We.error(e.message)
                }
            }
        }
    }),
    oi = ie({
        storage: window.localStorage,
        key: Ee.ANILIST_QUERY_CACHE,
        throttleTime: 1e3,
        serialize: JSON.stringify,
        deserialize: JSON.parse
    }),
    li = U.createContext(void 0);

function ci({
    children: e
}) {
    const [t, r] = U.useState(navigator.onLine);
    return U.useEffect(() => {
        const e = () => r(!0),
            t = () => r(!1);
        return window.addEventListener("online", e), window.addEventListener("offline", t), () => {
            window.removeEventListener("online", e), window.removeEventListener("offline", t)
        }
    }, []), U.useEffect(() => {
        t || ii.cancelQueries()
    }, [t]), $.jsxs(oe, {
        client: ii,
        persistOptions: {
            persister: oi,
            maxAge: 864e5,
            dehydrateOptions: {
                shouldDehydrateQuery: e => {
                    const t = e.queryKey[0];
                    if ("error" === e.state.status) return !1;
                    return ["system", "auth", "anilist", "episodes", "info", "search", "schedule", "mappings"].includes(t)
                }
            }
        },
        onSuccess: () => {},
        onError: () => {
            try {
                xe.remove(Ee.ANILIST_QUERY_CACHE)
            } catch {}
        },
        children: [$.jsxs(di, {
            queryClient: ii,
            isOnline: t,
            children: [e, !1]
        }), $.jsx(ui, {})]
    })
}

function di({
    children: e,
    queryClient: t,
    isOnline: r
}) {
    const a = ot();
    U.useEffect(() => {
        if (a.error) {
            xe.get(Ee.ACCESS_TOKEN) && We.error("Authentication error. Please log in again.")
        }
    }, [a.error]), U.useEffect(() => {
        a.isLoggedIn || a.isLoading || t.removeQueries({
            predicate: e => {
                const t = e.queryKey[0];
                return "auth" === t || "anilist" === t
            }
        })
    }, [a.isLoggedIn, a.isLoading, t]), U.useEffect(() => {
        r || We.warning("You are offline. Some features may not work.")
    }, [r]);
    const n = {
        user: a.user,
        isLoggedIn: a.isLoggedIn,
        isLoading: a.isLoading,
        login: a.login,
        logout: a.logout,
        loginWithCode: a.loginWithCode,
        isOnline: r,
        queryClient: t
    };
    return $.jsx(li.Provider, {
        value: n,
        children: e
    })
}

function ui() {
    const {
        data: e,
        isSuccess: t,
        isError: r
    } = si(), a = H.useRef(!1);
    return U.useEffect(() => {
        const e = a.current;
        r ? We.loading("Server unreachable...", {
            id: "health-unreachable",
            duration: 1 / 0
        }) : (We.dismiss("health-unreachable"), e && We.success("Server back online.", {
            id: "health-back-online"
        })), a.current = r
    }, [r]), U.useEffect(() => {
        if (!t || !e?.version) return;
        const r = e.version;
        xe.get(Ee.APP_VERSION) !== r && "1.1.2" !== r && ("serviceWorker" in navigator && navigator.serviceWorker.getRegistrations().then(e => {
            e.forEach(e => e.update())
        }), xe.set(Ee.APP_VERSION, r), We.info(`Version ${r} is out!`, {
            description: "New update available. Refresh to apply it.",
            action: {
                label: "Update Now",
                onClick: () => window.location.reload()
            },
            duration: 36e5
        }))
    }, [t, e?.version]), null
}
const hi = {
        int(e, t) {
            if (!e) return null;
            const r = Number(e);
            if (!Number.isFinite(r)) return null;
            const a = Math.floor(r);
            return void 0 !== t?.min && a < t.min || void 0 !== t?.max && a > t.max ? null : a
        },
        float(e, t) {
            if (!e) return null;
            const r = Number(e);
            return Number.isFinite(r) ? void 0 !== t?.min && r < t.min || void 0 !== t?.max && r > t.max ? null : r : null
        },
        enum(e, t, r) {
            if (!e) return r ?? null;
            const a = e.toLowerCase();
            return t.includes(a) ? a : r ?? null
        },
        token(e, t) {
            if (!e) return null;
            const r = e.trim(),
                a = t?.maxLen ?? 200;
            return !r || r.length > a ? null : /^[A-Za-z0-9._:\/-]+$/.test(r) ? r : null
        }
    },
    pi = {
        info: e => null !== hi.int(e, {
            min: 1
        }),
        watch(e) {
            const t = e.get("id");
            if (!t || null === hi.int(t, {
                    min: 1
                })) return !1;
            const r = e.get("ep");
            return null === r || "latest" === r || null !== hi.float(r, {
                min: 0,
                max: 1e4
            })
        },
        searchResult(e) {
            const t = new URLSearchParams,
                r = e.get("query");
            if (r && r.length > 0) {
                const e = r.slice(0, 200);
                t.set("query", e)
            }
            const a = (e, t, r, a) => {
                    if (null === e) return a;
                    const n = Number(e);
                    if (!Number.isFinite(n)) return a;
                    const s = Math.floor(n);
                    return Math.min(r, Math.max(t, s))
                },
                n = a(e.get("averageScoreMin"), 0, 100),
                s = a(e.get("averageScoreMax"), 0, 100);
            if (null != n || null != s) {
                const e = n ?? 0,
                    r = s ?? 100;
                e > r ? (t.set("averageScoreMin", String(r)), t.set("averageScoreMax", String(e))) : (null != n && t.set("averageScoreMin", String(e)), null != s && t.set("averageScoreMax", String(r)))
            }
            "true" === e.get("isAdult") && t.set("isAdult", "true");
            const i = (e, r, a) => {
                var n, s;
                r && (s = a, !(n = r) || s.includes(n)) && t.set(e, r)
            };
            i("type", e.get("type"), ["ANIME", "MANGA"]), i("season", e.get("season"), ["WINTER", "SPRING", "SUMMER", "FALL"]), i("source", e.get("source"), ["ANIME", "COMIC", "DOUJINSHI", "GAME", "LIGHT_NOVEL", "LIVE_ACTION", "MANGA", "MULTIMEDIA_PROJECT", "NOVEL", "ORIGINAL", "OTHER", "PICTURE_BOOK", "VIDEO_GAME", "VISUAL_NOVEL", "WEB_NOVEL"]), i("status", e.get("status"), ["FINISHED", "RELEASING", "NOT_YET_RELEASED", "CANCELLED", "HIATUS"]), i("format", e.get("format"), ["TV", "TV_SHORT", "MOVIE", "SPECIAL", "OVA", "ONA", "MUSIC", "MANGA", "NOVEL", "ONE_SHOT"]), i("countryOfOrigin", e.get("countryOfOrigin"), ["JP", "KR", "CN", "TW"]);
            const o = e.get("sort");
            if (o) {
                const e = o.split(",").filter(Boolean),
                    r = /^[A-Z_]+$/,
                    a = e.filter(e => r.test(e));
                a.length && t.set("sort", a.join(","))
            }
            const l = /^[A-Za-z0-9._:\/\- ]+$/,
                c = e.get("startDate_like");
            if (c) {
                const e = c.match(/^(\d{4})%?$/);
                if (e) {
                    let r = parseInt(e[1], 10);
                    Number.isFinite(r) && (r = Math.min(2100, Math.max(1900, r)), t.set("startDate_like", `${r}%`))
                }
            }
            const d = e.get("dubLanguage");
            d && /^[A-Za-z0-9._:\/-]+$/.test(d) && t.set("dubLanguage", d);
            const u = r => {
                const a = e.get(r);
                if (!a) return;
                const n = a.split(",").map(e => e.trim()).filter(Boolean).filter(e => l.test(e));
                n.length && t.set(r, n.join(","))
            };
            u("tags"), u("genres");
            const h = e.toString(),
                p = t.toString();
            return 0 === p.length || h === p ? {
                valid: !0
            } : {
                valid: !1,
                canonical: t
            }
        }
    };

function mi(e) {
    const t = e.startsWith("/info"),
        r = e.startsWith("/watch"),
        a = e.match(/^\/(?:watch|info)\/(\d+)\b/)?.[1] ?? null,
        n = e.match(/^\/(?:watch|info)\/\d+\/([^/]+)/)?.[1] ?? null,
        s = e.match(/\/episode-(\d+)(?:-[^/]+)?\b/);
    return {
        isInfo: t,
        isWatch: r,
        idFromPath: a,
        slugFromPath: n,
        epFromSeg: s ? Number(s[1]) : void 0
    }
}
const gi = ({
        children: e,
        paramName: t,
        redirectTo: r = "/",
        validate: a,
        validateAll: n,
        validateResultAll: s
    }) => {
        const i = z(),
            [o] = F(),
            l = W(),
            [c, d] = U.useState(!0);
        return U.useEffect(() => {
            const e = new URLSearchParams(o),
                {
                    idFromPath: c,
                    epFromSeg: u
                } = mi(i.pathname);
            !e.get("id") && c && e.set("id", c), e.get("ep") || "number" != typeof u || e.set("ep", String(u));
            let h = !0;
            if ("function" == typeof s) {
                const t = s(e);
                if (t && t.valid) return void d(!1);
                if (t && t.canonical) return void l(`${i.pathname}?${t.canonical.toString()}`, {
                    replace: !0
                });
                h = !1
            } else if ("function" == typeof n) h = n(e);
            else if (t) {
                const r = e.get(t);
                h = "string" == typeof r && r.length > 0 && (!a || a(r))
            }
            h ? d(!1) : l(r, {
                replace: !0
            })
        }, [o, l, t, r, a, n, i.pathname, s]), c ? null : $.jsx($.Fragment, {
            children: e
        })
    },
    fi = () => !0 === window.navigator.standalone || window.matchMedia("(display-mode: standalone)").matches,
    yi = () => U.useMemo(() => {
        if ("undefined" == typeof navigator) return !1;
        const e = navigator.userAgent;
        return /iPad|iPhone|iPod/.test(e)
    }, []),
    bi = () => U.useMemo(() => {
        if ("undefined" == typeof navigator) return !1;
        const e = navigator.userAgent;
        return /Mobi|Android|iPhone|iPad|iPod/.test(e)
    }, []),
    wi = () => {
        if ("undefined" == typeof window) return "portrait";
        const e = screen.orientation?.type;
        if (e) return e.startsWith("portrait") ? "portrait" : "landscape";
        const t = window;
        return "number" == typeof t.orientation ? 0 === t.orientation || 180 === t.orientation ? "portrait" : "landscape" : window.innerWidth > window.innerHeight ? "landscape" : "portrait"
    },
    vi = () => "landscape" === (() => {
        const [e, t] = U.useState(wi);
        return U.useEffect(() => {
            const e = () => t(wi());
            return screen.orientation?.addEventListener ? (screen.orientation.addEventListener("change", e), () => {
                screen.orientation.removeEventListener("change", e)
            }) : (window.addEventListener("orientationchange", e), window.addEventListener("resize", e), () => {
                window.removeEventListener("orientationchange", e), window.removeEventListener("resize", e)
            })
        }, []), e
    })(),
    Ei = he("div")({
        name: "PageWrapper",
        class: "pl71iap",
        propsAsIs: !1,
        vars: {
            "pl71iap-0": [e => e.$isPWA ? "1rem" : "0"]
        }
    }),
    Ai = he("footer")({
        name: "FooterBaseContainer",
        class: "f1q6e2c7",
        propsAsIs: !1,
        vars: {
            "f1q6e2c7-0": [e => e.$isSub ? "0" : "1rem 0 0.5rem"],
            "f1q6e2c7-1": [e => e.$isSub ? "0.125rem solid var(--global-secondary-bg)" : "none"]
        }
    }),
    _i = he("div")({
        name: "StyledLinkList",
        class: "sttls0t",
        propsAsIs: !1
    }),
    Si = he(G)({
        name: "FooterLink",
        class: "f1iti7ua",
        propsAsIs: !0
    }),
    xi = he("div")({
        name: "SocialIconsWrapper",
        class: "snxuhrl",
        propsAsIs: !1
    }),
    Ii = he("img")({
        name: "FooterLogoImage",
        class: "f1twnlhg",
        propsAsIs: !1
    }),
    Ti = he("div")({
        name: "Text",
        class: "tk8s225",
        propsAsIs: !1
    }),
    Ci = he("span")({
        name: "VersionBadge",
        class: "vus4la7",
        propsAsIs: !1
    }),
    ki = he("div")({
        name: "SocialThemeContainer",
        class: "sm9i5zb",
        propsAsIs: !1
    }),
    Oi = he("a")({
        name: "ShareButton",
        class: "sd1e9d9",
        propsAsIs: !1
    }),
    Ri = he("div")({
        name: "ThemeButtonWrapper",
        class: "t1b5jjdz",
        propsAsIs: !1
    }),
    Ni = he("button")({
        name: "ThemeButton",
        class: "te1696k",
        propsAsIs: !1
    });

function Li() {
    const [o, l] = U.useState(0), c = fi(), d = ["success", "error", "warning", "info", "default"], {
        setTheme: u,
        theme: h
    } = Le(), p = [{
        name: "light",
        icon: $.jsx(a, {})
    }, {
        name: "dark",
        icon: $.jsx(n, {})
    }, {
        name: "anilist",
        icon: $.jsx(s, {})
    }, {
        name: "catppuccin",
        icon: $.jsx(i, {})
    }];
    return $.jsx(Ei, {
        $isPWA: c,
        children: $.jsxs("footer", {
            children: [$.jsxs(Ai, {
                "aria-label": "Main Footer",
                $isSub: !1,
                children: [$.jsxs(Ti, {
                    as: "p",
                    "data-issub": "false",
                    children: [$.jsx(Ii, {
                        alt: "Footer Logo",
                        onClick: () => {
                            if (l(e => e + 1), o > 0 && o % 50 == 0) {
                                const e = `You clicked ${o} times!`;
                                switch (d[o % d.length]) {
                                    case "success":
                                        We.success(e);
                                        break;
                                    case "error":
                                        We.error(e);
                                        break;
                                    case "warning":
                                        We.warning(e);
                                        break;
                                    case "info":
                                        We.info(e);
                                        break;
                                    default:
                                        We(e)
                                }
                            }
                        }
                    }), "This website does not retain any files on its server. Rather, it solely provides links to media content hosted by third-party services."]
                }), $.jsx(_i, {
                    "aria-label": "Footer Links",
                    children: $.jsx(Si, {
                        to: "https://www.miruro.com/#domains",
                        target: "_blank",
                        title: "Domains",
                        children: "Domains"
                    })
                }), $.jsx(_i, {
                    "aria-label": "Footer Links",
                    children: $.jsx(Si, {
                        to: "https://status.miruro.com/status/miruro",
                        target: "_blank",
                        title: "Status",
                        children: "Status"
                    })
                }), $.jsx(_i, {
                    "aria-label": "Footer Links",
                    children: $.jsxs(Si, {
                        to: "/donate",
                        title: "Donate",
                        children: ["Donate ", "<3"]
                    })
                })]
            }), $.jsxs(Ai, {
                "aria-label": "Sub Footer",
                $isSub: !0,
                children: [$.jsxs(Ti, {
                    as: "p",
                    "data-issub": "true",
                    children: ["© ", (new Date).getFullYear(), " ", $.jsx("a", {
                        href: "https://www.miruro.com",
                        rel: "noopener noreferrer",
                        target: "_blank",
                        style: {
                            color: "var(--global-text-muted)"
                        },
                        children: "miruro.com"
                    }), " ", "| Website Made by ", $.jsx("strong", {
                        children: "Miruro no Kuon"
                    }), " ", $.jsxs(Ci, {
                        children: ["v", "1.1.2"]
                    })]
                }), $.jsxs(ki, {
                    children: [$.jsx(Ri, {
                        children: p.map(e => $.jsx(Ni, {
                            onClick: () => u(e.name),
                            title: `${e.name.toUpperCase()}`,
                            "aria-label": `Switch to ${e.name} theme`,
                            "data-current": String(h.name === e.name),
                            children: e.icon
                        }, e.name))
                    }), $.jsx("nav", {
                        "aria-label": "Social Links",
                        children: $.jsx(xi, {
                            children: [{
                                href: "https://www.reddit.com/r/miruro",
                                Icon: e,
                                label: "Reddit"
                            }, {
                                href: "https://discord.com/invite/pjsdJp96mY",
                                Icon: t,
                                label: "Discord"
                            }, {
                                href: "https://x.com/miruro_official",
                                Icon: r,
                                label: "X"
                            }].map(({
                                href: e,
                                Icon: t,
                                label: r
                            }) => $.jsx(Oi, {
                                href: e,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "aria-label": `Miruro on ${r}`,
                                children: $.jsx(t, {
                                    "aria-hidden": "true"
                                })
                            }, e))
                        })
                    })]
                })]
            })]
        })
    })
}
const Pi = he("img")({
        name: "StyledImage",
        class: "s1hiqp2h",
        propsAsIs: !1,
        vars: {
            "s1hiqp2h-0": [e => e.$isLoaded ? 1 : 0]
        }
    }),
    Di = ({
        src: e,
        alt: t,
        loaded: r,
        onLoad: a,
        placeholder: n,
        ...s
    }) => {
        const [i, o] = H.useState(!!r), l = H.useMemo(() => {
            const e = Object.entries(s).filter(([e]) => !e.startsWith("$"));
            return Object.fromEntries(e)
        }, [s]);
        return $.jsxs($.Fragment, {
            children: [!i && n && $.jsx($.Fragment, {
                children: n
            }), $.jsx(Pi, {
                src: e,
                alt: t ?? "",
                onLoad: e => {
                    o(!0), a && a(e)
                },
                $isLoaded: i,
                ...l
            })]
        })
    },
    ji = [];
let Mi = !1;
const Ui = e => {
        if ("Escape" === e.key && ji.length) try {
            ji[ji.length - 1].current()
        } catch {}
    },
    Hi = e => {
        ji.push(e), 1 === ji.length && (document.body.classList.add("overlay-open"), Mi || (window.addEventListener("keydown", Ui), Mi = !0))
    },
    $i = e => {
        const t = ji.indexOf(e); - 1 !== t && ji.splice(t, 1), 0 === ji.length && (document.body.classList.remove("overlay-open"), Mi && (window.removeEventListener("keydown", Ui), Mi = !1))
    },
    Bi = he("div")({
        name: "OverlayContainer",
        class: "o1s5vi7s",
        propsAsIs: !1,
        vars: {
            "o1s5vi7s-0": [({
                $zIndex: e
            }) => e ?? "var(--z-index-modal)"],
            "o1s5vi7s-1": [({
                $isVisible: e
            }) => e ? "auto" : "none"],
            "o1s5vi7s-2": [({
                $isVisible: e
            }) => e ? "visible" : "hidden"],
            "o1s5vi7s-3": [({
                $isVisible: e
            }) => e ? 1 : 0]
        }
    }),
    Ki = ({
        onClick: e,
        children: t,
        isVisible: r = !0,
        zIndex: a
    }) => {
        const n = U.useRef(e);
        U.useEffect(() => {
            n.current = e
        }, [e]), U.useEffect(() => {
            if (r) return Hi(n), () => {
                $i(n)
            }
        }, [r]);
        return B.createPortal($.jsx(Bi, {
            $isVisible: r,
            $zIndex: a,
            onMouseDown: e => {
                e.target === e.currentTarget && (e.preventDefault(), e.stopPropagation())
            },
            onClick: t => {
                t.target === t.currentTarget && (t.preventDefault(), t.stopPropagation(), e())
            },
            children: t
        }), document.body)
    },
    zi = he("div")({
        name: "SlideInMenu",
        class: "s79268c",
        propsAsIs: !1,
        vars: {
            "s79268c-0": [({
                $isOpen: e
            }) => e ? "auto" : "none"],
            "s79268c-1": [({
                $isOpen: e
            }) => e ? "translateX(0)" : "translateX(-100%)"]
        }
    }),
    Fi = he("div")({
        name: "Header",
        class: "h106k2wx",
        propsAsIs: !1
    }),
    Wi = he(G)({
        name: "LogoWrapper",
        class: "le5e4bs",
        propsAsIs: !0
    }),
    Gi = he("img")({
        name: "LogoImg",
        class: "lkqojt8",
        propsAsIs: !1
    }),
    Vi = he("button")({
        name: "CloseButton",
        class: "c13x5vlp",
        propsAsIs: !1
    }),
    qi = he(G)({
        name: "NavItem",
        class: "n1tmpms0",
        propsAsIs: !0
    }),
    Yi = he("span")({
        name: "NavItemText",
        class: "n1lbpkwd",
        propsAsIs: !1
    }),
    Ji = he("div")({
        name: "BottomSection",
        class: "buvwcav",
        propsAsIs: !1,
        vars: {
            "buvwcav-0": [e => e.$isPWA ? "1.5rem" : "0.5rem"]
        }
    }),
    Zi = he(G)({
        name: "ProfileRow",
        class: "p19x82zl",
        propsAsIs: !0
    }),
    Qi = he(Di)({
        name: "ProfileAvatar",
        class: "psb9cxz",
        propsAsIs: !0
    }),
    Xi = he("span")({
        name: "ProfileName",
        class: "p6kctgn",
        propsAsIs: !1
    }),
    eo = he(G)({
        name: "SettingsButton",
        class: "s11jc02d",
        propsAsIs: !0
    }),
    to = [{
        to: "/",
        icon: $.jsx(d, {}),
        text: "Home"
    }, {
        to: "/trending",
        icon: $.jsx(u, {}),
        text: "Trending"
    }, {
        to: "/schedule",
        icon: $.jsx(h, {}),
        text: "Schedule"
    }, {
        to: "/history",
        icon: $.jsx(p, {}),
        text: "History"
    }],
    ro = ({
        isOpen: e,
        onClose: t
    }) => {
        const {
            isLoggedIn: r,
            user: a
        } = ot(), n = fi();
        return $.jsxs($.Fragment, {
            children: [$.jsx(Ki, {
                isVisible: e,
                onClick: t,
                zIndex: "var(--z-index-modal-backdrop)",
                children: null
            }), $.jsxs(zi, {
                $isOpen: e,
                children: [$.jsxs(Fi, {
                    children: [$.jsx(Wi, {
                        title: "MIRURO",
                        to: "/",
                        onClick: () => {
                            t(), window.scrollTo(0, 0)
                        },
                        children: $.jsx(Gi, {
                            alt: "MIRUROtv",
                            style: {
                                content: "var(--logo-text-transparent)",
                                width: "7rem"
                            }
                        })
                    }), $.jsx(Vi, {
                        onClick: t,
                        "aria-label": "Close Menu",
                        tabIndex: -1,
                        children: $.jsx(o, {
                            size: "1rem"
                        })
                    })]
                }), $.jsx("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.5rem",
                        padding: "0.5rem"
                    },
                    children: to.map((e, r) => $.jsxs(qi, {
                        as: V,
                        to: e.to,
                        className: e.className,
                        tabIndex: -1,
                        onClick: () => {
                            t()
                        },
                        children: [e.icon, $.jsx(Yi, {
                            children: e.text
                        })]
                    }, r))
                }), $.jsxs(Ji, {
                    $isPWA: n,
                    children: [$.jsxs(Zi, {
                        to: "/profile",
                        onClick: () => {
                            t()
                        },
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem"
                        },
                        children: [r && a?.avatar?.large ? $.jsx(Qi, {
                            src: a.avatar.large,
                            alt: `${a.name}'s avatar`
                        }) : $.jsx(l, {
                            style: {
                                fontSize: "1.5rem"
                            }
                        }), $.jsx(Xi, {
                            children: a?.name || "Profile"
                        })]
                    }), $.jsx(eo, {
                        to: "/profile/settings",
                        onClick: () => {
                            t()
                        },
                        "aria-label": "Settings",
                        children: $.jsx(c, {
                            size: "1.25rem"
                        })
                    })]
                })]
            })]
        })
    },
    ao = (e, t) => {
        if (!e) return "No Title";
        switch (t) {
            case "English":
            default:
                return e.english || e.romaji || e.native || "No Title";
            case "Romaji":
                return e.romaji || e.english || e.native || "No Title";
            case "Native":
                return e.native || e.english || e.romaji || "No Title"
        }
    },
    no = e => {
        const {
            settings: t
        } = be();
        return U.useMemo(() => {
            try {
                return ao(e, t.langTitle)
            } catch (r) {
                return "No Title"
            }
        }, [e, t.langTitle])
    },
    so = ({
        title: e,
        maxLength: t
    }) => {
        const {
            settings: r
        } = be(), [a, n] = U.useState(!1);
        U.useEffect(() => {
            const e = () => {
                n(window.innerWidth > 850)
            };
            return e(), window.addEventListener("resize", e), () => {
                window.removeEventListener("resize", e)
            }
        }, []);
        const s = U.useMemo(() => {
            const n = ao(e, r.langTitle);
            return a && t && n.length > t ? `${n.slice(0,t)}...` : n
        }, [e, r.langTitle, t, a]);
        return $.jsx($.Fragment, {
            children: s
        })
    },
    io = ({
        name: e
    }) => {
        const {
            settings: t
        } = be(), r = U.useMemo(() => ((e, t) => {
            if (!e) return "No Name";
            switch (t) {
                case "Romaji":
                default:
                    return e.full || e.native || "No Name";
                case "Native":
                    return e.native || e.full || "No Name"
            }
        })(e, t.langCharacter), [e, t.langCharacter]);
        return $.jsx($.Fragment, {
            children: r
        })
    };

function oo(e) {
    return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-")
}

function lo(e, t) {
    const r = [e?.english, e?.romaji].map(e => e?.trim()).filter(Boolean);
    return r.length ? r.sort((e, t) => e.length - t.length)[0] : e?.native ?? String(t)
}

function co(e) {
    const t = oo(lo(e.title, e.id));
    return t && t !== String(e.id) ? `/info/${e.id}/${t}` : `/info/${e.id}`
}

function uo(e, t) {
    const r = oo(lo(e.title, e.id)),
        a = r && r !== String(e.id) ? `/watch/${e.id}/${r}` : `/watch/${e.id}`,
        n = t?.episodeNumber;
    if (null == n || 0 === String(n).length) return a;
    if ("latest" === String(n).toLowerCase()) return `${a}?ep=latest`;
    return `${a}/${`episode-${String(n)}`}`
}

function ho() {
    const {
        settings: e
    } = be();
    return (t, r, a) => "watch" === (a ?? e.watchOrInfo) ? uo(t, r) : co(t)
}
const po = he("div")({
        name: "Container",
        class: "c13kwacb",
        propsAsIs: !1,
        vars: {
            "c13kwacb-0": [({
                $isVisible: e
            }) => e ? "var(--z-index-dropdown)" : "var(--z-index-base)"],
            "c13kwacb-1": [({
                $isVisible: e
            }) => e ? "500px" : "0"],
            "c13kwacb-2": [({
                $isVisible: e
            }) => e ? 1 : 0]
        }
    }),
    mo = he("div")({
        name: "LoadingWrapper",
        class: "l11lajcr",
        propsAsIs: !1
    }),
    go = he("img")({
        name: "LoadingImage",
        class: "lnnpls8",
        propsAsIs: !1
    }),
    fo = he("div")({
        name: "Details",
        class: "dj0ra2a",
        propsAsIs: !1,
        vars: {
            "dj0ra2a-0": [({
                $isSelected: e,
                $index: t
            }) => e || t % 2 == 0 ? "var(--global-div-tr)" : "var(--global-div)"]
        }
    }),
    yo = he("div")({
        name: "Detail",
        class: "d1bhhud2",
        propsAsIs: !1,
        vars: {
            "d1bhhud2-0": [({
                $isSelected: e
            }) => e ? "var(--primary-accent)" : "var(--global-text-muted)"]
        }
    }),
    bo = he("div")({
        name: "Item",
        class: "inbl8y6",
        propsAsIs: !1,
        vars: {
            "inbl8y6-0": [({
                $isSelected: e
            }) => e ? "1rem" : "0.5rem"],
            "inbl8y6-1": [({
                $isSelected: e,
                $index: t
            }) => e ? "var(--primary-accent-dk-tr)" : t % 2 == 0 ? "var(--global-div)" : "var(--global-div-tr)"],
            "inbl8y6-2": [({
                $isSelected: e
            }) => e ? "var(--primary-accent)" : "transparent"]
        }
    }),
    wo = he(bo)({
        name: "ViewAllItem",
        class: "v1g5kzqs",
        propsAsIs: !0,
        vars: {
            "v1g5kzqs-0": [({
                $isSelected: e
            }) => e ? "var(--primary-accent)" : "var(--global-text-muted)"]
        }
    }),
    vo = he("div")({
        name: "Shorcuts",
        class: "srj8ure",
        propsAsIs: !1
    }),
    Eo = he("div")({
        name: "Shorcut",
        class: "s1eaucpf",
        propsAsIs: !1
    }),
    Ao = he(Di)({
        name: "ImageWrapper",
        class: "i332r9v",
        propsAsIs: !0
    }),
    _o = he("p")({
        name: "Title",
        class: "t16pdxb8",
        propsAsIs: !1
    }),
    So = he("div")({
        name: "FlexGrow",
        class: "f1wcjsv8",
        propsAsIs: !1
    }),
    xo = he("div")({
        name: "ViewAllLabel",
        class: "v18qvt4d",
        propsAsIs: !1
    }),
    Io = ({
        searchResults: e,
        onClose: t,
        isVisible: r,
        selectedIndex: a,
        setSelectedIndex: n,
        searchQuery: s,
        isLoading: i,
        error: l
    }) => {
        const c = W(),
            d = U.useRef(null),
            u = ho();
        U.useEffect(() => {
            l && We.error("Failed to load search results", {
                description: "Please try again later."
            })
        }, [l]);
        const h = e => {
            d.current && !d.current.contains(e.target) && t()
        };
        return U.useEffect(() => (r ? document.addEventListener("mousedown", h) : document.removeEventListener("mousedown", h), () => {
            document.removeEventListener("mousedown", h)
        }), [r, t]), U.useEffect(() => {
            r || n(null)
        }, [r, n]), U.useEffect(() => {
            if (i || l) return;
            const o = i => {
                if (!r) return;
                const o = e.length;
                let l = null !== a ? a : -1;
                "ArrowDown" === i.key ? (i.preventDefault(), l = (l + 1) % (o + 1)) : "ArrowUp" === i.key ? (i.preventDefault(), l = (l - 1 + o + 1) % (o + 1)) : "Enter" === i.key && null !== a && (i.preventDefault(), a < o ? (t(), c(u(e[a]))) : (c(`/search?query=${encodeURIComponent(s)}`), t())), n(l)
            };
            return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o)
        }, [r, e, a, c, t, u, s, n, i, l]), $.jsxs(po, {
            $isVisible: !(!r || !(i || l || e.length > 0)),
            ref: d,
            role: "list",
            children: [l ? $.jsx(mo, {
                children: $.jsx(go, {
                    alt: "pika"
                })
            }) : $.jsx($.Fragment, {
                children: e.map((e, r) => {
                    const n = e.characters?.edges?.some(e => e?.voiceActors?.some(e => "english" === e?.languageV2?.toLowerCase())) ?? !1;
                    return $.jsxs(bo, {
                        title: (e.title?.english || e.title?.romaji) ?? "",
                        $isSelected: r === a,
                        onClick: () => {
                            t(), c(u(e))
                        },
                        role: "listitem",
                        $index: r,
                        children: [$.jsx(Ao, {
                            src: e.coverImage?.medium ?? e.coverImage?.large ?? "",
                            alt: (e.title?.english || e.title?.romaji) ?? "n/a"
                        }), $.jsxs(So, {
                            children: [$.jsx(_o, {
                                children: $.jsx(so, {
                                    title: e.title ?? {
                                        english: "",
                                        romaji: ""
                                    }
                                })
                            }), $.jsxs(fo, {
                                $isSelected: r === a,
                                $index: r,
                                children: [$.jsx(yo, {
                                    $isSelected: r === a,
                                    children: e.startDate?.year ?? "?"
                                }), $.jsx(yo, {
                                    $isSelected: r === a,
                                    children: e.format ?? "?"
                                }), $.jsxs(yo, {
                                    $isSelected: r === a,
                                    children: [n && $.jsx(m, {}), $.jsx(g, {}), e.episodes ?? "?"]
                                }), $.jsxs(yo, {
                                    $isSelected: r === a,
                                    children: [$.jsx(f, {}), e.averageScore ?? "?"]
                                })]
                            })]
                        })]
                    }, e.id)
                })
            }), $.jsx("div", {
                children: $.jsxs(wo, {
                    $isSelected: a === e.length,
                    onClick: () => {
                        c(`/search?query=${encodeURIComponent(s)}`), t()
                    },
                    role: "listitem",
                    tabIndex: 0,
                    $index: e.length,
                    children: [$.jsxs(vo, {
                        children: [$.jsxs(Eo, {
                            children: [$.jsx(y, {}), " ", $.jsx(b, {}), $.jsx("div", {
                                children: "to navigate"
                            })]
                        }), $.jsxs(Eo, {
                            children: [$.jsx(w, {}), $.jsx("div", {
                                children: "to select"
                            })]
                        }), $.jsxs(Eo, {
                            children: [$.jsx(o, {}), " ", $.jsx("div", {
                                children: "Esc to exit"
                            })]
                        })]
                    }), $.jsxs(xo, {
                        children: ["VIEW ALL", $.jsx(v, {})]
                    })]
                })
            })]
        })
    },
    To = e => {
        if (!e || isNaN(e)) return null;
        try {
            return new Date(1e3 * e).toISOString().replace("T", " ").split(".")[0]
        } catch {
            return null
        }
    },
    Co = e => (e / 1440).toFixed(1),
    ko = e => {
        const t = Math.floor(e / 3600),
            r = Math.floor(e % 3600 / 60),
            a = Math.floor(e % 60);
        return t > 0 ? `${t.toString().padStart(2,"0")}:${r.toString().padStart(2,"0")}:${a.toString().padStart(2,"0")}` : `${r.toString().padStart(2,"0")}:${a.toString().padStart(2,"0")}`
    },
    Oo = e => null != e ? ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][e - 1] : "",
    Ro = () => {
        const e = (new Date).getMonth() + 1;
        if (e >= 1 && e <= 3) return Bs.Winter;
        if (e >= 4 && e <= 6) return Bs.Spring;
        if (e >= 7 && e <= 9) return Bs.Summer;
        if (e >= 10 && e <= 12) return Bs.Fall;
        throw new Error("Invalid month")
    },
    No = e => {
        const t = e.split(", ");
        let r = 0,
            a = 0,
            n = 0,
            s = 0;
        t.forEach(e => {
            e.includes("days") ? r = parseInt(e) : e.includes("hours") ? a = parseInt(e) : e.includes("minutes") ? n = parseInt(e) : e.includes("seconds") && (s = parseInt(e))
        });
        return new Date((new Date).getTime() + 864e5 * r + 36e5 * a + 6e4 * n + 1e3 * s)
    },
    Lo = e => {
        const [t, r] = U.useState("");
        return U.useEffect(() => {
            if (!e) return void r("");
            const t = () => {
                const t = e - Date.now();
                if (t < 0) return void r("Airing now or aired");
                const a = Math.floor(t / 864e5),
                    n = Math.floor(t % 864e5 / 36e5),
                    s = Math.floor(t % 36e5 / 6e4),
                    i = Math.floor(t % 6e4 / 1e3),
                    o = (e, t) => `${e} ${t}${1===e?"":"s"}`;
                r(a > 0 ? `${o(a,"day")}, ${o(n,"hour")}` : n > 0 ? `${o(n,"hour")}, ${o(s,"minute")}` : s > 0 ? `${o(s,"minute")}, ${o(i,"second")}` : `${o(i,"second")}`)
            };
            t();
            const a = setInterval(t, 1e3);
            return () => clearInterval(a)
        }, [e]), t
    },
    Po = e => {
        const t = new Date(e);
        return isNaN(t.getTime()) ? e : t.toLocaleDateString(void 0, {
            year: "numeric",
            month: "short",
            day: "2-digit"
        })
    };

function Do(e) {
    if (!e) return null;
    const t = Math.floor(Date.now() / 1e3),
        r = e.nextAiringEpisode?.airingAt,
        a = e.nextAiringEpisode?.episode || 0;
    if (r && r > t) return {
        airingAt: r,
        episode: a
    };
    const n = e.airingSchedule?.nodes?.filter(e => !!e && null != e.airingAt && e.airingAt > t).sort((e, t) => e.airingAt - t.airingAt) || [];
    return n.length > 0 ? {
        airingAt: n[0].airingAt,
        episode: n[0].episode || 0
    } : null
}
const jo = he("div")({
        name: "Title",
        class: "tv1qi9r",
        propsAsIs: !1
    }),
    Mo = he("div")({
        name: "EpisodeInfoContainer",
        class: "e1p3tffx",
        propsAsIs: !1
    }),
    Uo = he("p")({
        name: "EpisodeInfo",
        class: "e1v7fhki",
        propsAsIs: !1
    }),
    Ho = he("span")({
        name: "UnreadTag",
        class: "u12f0p97",
        propsAsIs: !1,
        vars: {
            "u12f0p97-0": [({
                isUnread: e
            }) => e ? "var(--primary-accent-bg)" : "var(--global-div-tr)"],
            "u12f0p97-1": [({
                isUnread: e
            }) => e ? "var(--primary-accent)" : "var(--global-border-color)"]
        }
    }),
    $o = he(G)({
        name: "CardLink",
        class: "c12tmibe",
        propsAsIs: !0,
        vars: {
            "c12tmibe-0": [({
                $isUnread: e
            }) => e ? "var(--primary-accent)" : "var(--global-border-color)"],
            "c12tmibe-1": [({
                $color: e
            }) => e || "var(--primary-accent)"]
        }
    }),
    Bo = he("div")({
        name: "DetailsContainer",
        class: "d19hkc2d",
        propsAsIs: !1
    }),
    Ko = he("div")({
        name: "ThumbnailContainer",
        class: "ttrkfx3",
        propsAsIs: !1
    }),
    zo = he(Di)({
        name: "Thumbnail",
        class: "t15sm7jz",
        propsAsIs: !0
    }),
    Fo = ({
        mediaId: e,
        episode: t,
        title: r,
        coverImage: a,
        color: n,
        createdAt: s,
        isUnread: i,
        onClose: o
    }) => {
        const l = e && t ? uo({
                id: e,
                title: r
            }, {
                episodeNumber: t
            }) : "#",
            c = U.useMemo(() => ue(new Date(1e3 * s), {
                addSuffix: !0
            }).replace(/^about\s/, ""), [s]);
        return $.jsxs($o, {
            to: l,
            $color: n,
            $isUnread: i,
            onClick: o,
            children: [$.jsxs(Bo, {
                children: [$.jsx(jo, {
                    children: $.jsx(so, {
                        title: r
                    })
                }), t && $.jsxs(Mo, {
                    children: [$.jsx(Ho, {
                        isUnread: !!i,
                        children: i ? $.jsx(E, {}) : $.jsx(A, {})
                    }), $.jsxs(Uo, {
                        children: ["Episode ", $.jsx("b", {
                            children: t
                        }), " aired ", $.jsx("b", {
                            children: c
                        }), "."]
                    })]
                })]
            }), a && $.jsx(Ko, {
                children: $.jsx(zo, {
                    src: a,
                    alt: "Anime Thumbnail",
                    onError: e => {
                        e.currentTarget.style.display = "none"
                    }
                })
            })]
        })
    },
    Wo = he("a")({
        name: "EditProfileLink",
        class: "e54nzf3",
        propsAsIs: !1
    }),
    Go = he("button")({
        name: "LoginButton",
        class: "l53wvc0",
        propsAsIs: !1
    }),
    Vo = he("div")({
        name: "ProfileWrapper",
        class: "p1614p2t",
        propsAsIs: !1
    }),
    qo = he("div")({
        name: "ProfileContent",
        class: "p7m72h",
        propsAsIs: !1
    }),
    Yo = he("div")({
        name: "UserProfileContainer",
        class: "u1l8xerc",
        propsAsIs: !1
    }),
    Jo = he(Yo)({
        name: "StickyWrapper",
        class: "sthw1zv",
        propsAsIs: !0
    }),
    Zo = he("div")({
        name: "UserBannerWrapper",
        class: "ufmwcni",
        propsAsIs: !1,
        vars: {
            "ufmwcni-0": [e => e.$hasBannerImage ? "transparent" : "var(--global-div-tr)"]
        }
    }),
    Qo = he("div")({
        name: "UserAboutSection",
        class: "u18vgoht",
        propsAsIs: !1,
        vars: {
            "u18vgoht-0": [e => e.$isExpanded ? "auto" : "8rem"],
            "u18vgoht-1": [e => e.$isExpanded ? "auto" : "4rem"]
        }
    }),
    Xo = he(Di)({
        name: "UserBannerImage",
        class: "utsppe5",
        propsAsIs: !0
    }),
    el = he("div")({
        name: "UserDataWrapper",
        class: "u9sy6go",
        propsAsIs: !1
    }),
    tl = he("div")({
        name: "UserDetailsWrapper",
        class: "uia6h1d",
        propsAsIs: !1
    }),
    rl = he("div")({
        name: "UserAvatarWrapper",
        class: "u1fs3g0f",
        propsAsIs: !1
    }),
    al = he(Di)({
        name: "UserAvatar",
        class: "u10xyxn5",
        propsAsIs: !0
    }),
    nl = he("div")({
        name: "UserInfoHeader",
        class: "uqahl1f",
        propsAsIs: !1
    }),
    sl = he("div")({
        name: "UserStatsAndEditWrapper",
        class: "uks7f3a",
        propsAsIs: !1
    }),
    il = he("div")({
        name: "UserInfoSection",
        class: "u1tiyem9",
        propsAsIs: !1
    }),
    ol = he("div")({
        name: "UsernameWrapper",
        class: "u1x6gogs",
        propsAsIs: !1
    }),
    ll = he("h2")({
        name: "UsernameText",
        class: "u32dnsp",
        propsAsIs: !1
    }),
    cl = he("div")({
        name: "UserStatisticsWrapper",
        class: "u9zwme0",
        propsAsIs: !1
    }),
    dl = he("div")({
        name: "UserStatistic",
        class: "u1v6g6j3",
        propsAsIs: !1
    }),
    ul = he(G)({
        name: "ProfileButton",
        class: "psv14mg",
        propsAsIs: !0,
        vars: {
            "psv14mg-0": [e => e.$active ? "var(--primary-accent)" : "var(--global-text-muted)"],
            "psv14mg-1": [e => e.$active ? "var(--primary-accent-tr)" : "var(--global-div-tr)"]
        }
    }),
    hl = he("div")({
        name: "ProfileButtonContainer",
        class: "p1jxh4jy",
        propsAsIs: !1
    });
let pl = class extends HTMLElement {
    _propsToUpgrade = {};
    shadow;
    template;
    defaultProps;
    isAttached = !1;
    constructor() {
        super(), this.shadow = this.attachShadow({
            mode: "open"
        }), this.template = document.createElement("template")
    }
    storePropsToUpgrade(e) {
        e.forEach(e => {
            this.hasOwnProperty(e) && void 0 !== this[e] && (this._propsToUpgrade[e] = this[e], delete this[e])
        })
    }
    upgradeStoredProps() {
        Object.entries(this._propsToUpgrade).forEach(([e, t]) => {
            this.setAttribute(e, t)
        })
    }
    reflect(e) {
        e.forEach(e => {
            Object.defineProperty(this, e, {
                set(t) {
                    "string,number".includes(typeof t) ? this.setAttribute(e, t.toString()) : this.removeAttribute(e)
                },
                get() {
                    return this.getAttribute(e)
                }
            })
        })
    }
    applyDefaultProps(e) {
        this.defaultProps = e, Object.entries(e).forEach(([e, t]) => {
            this[e] = this[e] || t.toString()
        })
    }
};
var ml = ":host{align-items:center;display:inline-flex;flex-shrink:0;height:var(--uib-size);justify-content:center;width:var(--uib-size)}:host([hidden]){display:none}.container{animation:rotate var(--uib-speed) linear infinite;height:var(--uib-size);overflow:visible;transform-origin:center;width:var(--uib-size);will-change:transform}.car{stroke:var(--uib-color);stroke-dasharray:1,200;stroke-dashoffset:0;stroke-linecap:round;animation:stretch calc(var(--uib-speed)*.75) ease-in-out infinite;will-change:stroke-dasharray,stroke-dashoffset}.car,.track{fill:none;transition:stroke .5s ease}.track{stroke:var(--uib-color);opacity:var(--uib-bg-opacity)}@keyframes rotate{to{transform:rotate(1turn)}}@keyframes stretch{0%{stroke-dasharray:0,150;stroke-dashoffset:0}50%{stroke-dasharray:75,150;stroke-dashoffset:-25}to{stroke-dashoffset:-99}}";
let gl = class extends pl {
    _attributes = ["size", "color", "speed", "stroke", "bg-opacity"];
    size;
    color;
    speed;
    stroke;
    "bg-opacity";
    static get observedAttributes() {
        return ["size", "color", "stroke", "speed", "bg-opacity"]
    }
    constructor() {
        super(), this.storePropsToUpgrade(this._attributes), this.reflect(this._attributes)
    }
    connectedCallback() {
        this.upgradeStoredProps(), this.applyDefaultProps({
            size: 40,
            color: "black",
            stroke: 5,
            speed: 2,
            "bg-opacity": 0
        });
        const e = parseInt(this.size),
            t = parseInt(this.stroke),
            r = e / 2,
            a = Math.max(0, e / 2 - t / 2);
        this.template.innerHTML = `\n      <svg\n        class="container"\n        viewBox="0 0 ${this.size} ${this.size}"\n        height="${this.size}"\n        width="${this.size}"\n      >\n        <circle \n          class="track"\n          cx="${r}" \n          cy="${r}" \n          r="${a}" \n          pathlength="100" \n          stroke-width="${this.stroke}px" \n          fill="none" \n        />\n        <circle \n          class="car"\n          cx="${r}" \n          cy="${r}" \n          r="${a}" \n          pathlength="100" \n          stroke-width="${this.stroke}px" \n          fill="none" \n        />\n      </svg>\n      <style>\n        :host{\n          --uib-size: ${this.size}px;\n          --uib-color: ${this.color};\n          --uib-speed: ${this.speed}s;\n          --uib-bg-opacity: ${this["bg-opacity"]};\n        }\n        ${ml}\n      </style>\n    `, this.shadow.replaceChildren(this.template.content.cloneNode(!0))
    }
    attributeChangedCallback() {
        const e = this.shadow.querySelector("style"),
            t = this.shadow.querySelector("svg"),
            r = this.shadow.querySelectorAll("circle");
        if (!e) return;
        const a = parseInt(this.size),
            n = parseInt(this.stroke),
            s = String(a / 2),
            i = String(Math.max(0, a / 2 - n / 2));
        t.setAttribute("height", this.stroke), t.setAttribute("width", this.stroke), t.setAttribute("viewBox", `0 0 ${a} ${a}`), r.forEach(e => {
            e.setAttribute("cx", s), e.setAttribute("cy", s), e.setAttribute("r", i), e.setAttribute("stroke-width", this.stroke)
        }), e.innerHTML = `\n      :host{\n        --uib-size: ${a}px;\n        --uib-color: ${this.color};\n        --uib-speed: ${this.speed}s;\n        --uib-bg-opacity: ${this["bg-opacity"]};\n      }\n      ${ml}\n    `
    }
};
var fl = (e = "l-ring") => {
        customElements.get(e) || customElements.define(e, class extends gl {})
    },
    yl = ':host{align-items:center;display:inline-flex;flex-shrink:0;height:var(--uib-stroke);justify-content:center;width:var(--uib-size)}:host([hidden]){display:none}.container{align-items:center;border-radius:calc(var(--uib-stroke)/2);display:flex;height:var(--uib-stroke);justify-content:center;overflow:hidden;position:relative;transform:translateZ(0);width:var(--uib-size)}.container:before{left:0;opacity:var(--uib-bg-opacity);position:absolute;top:0}.container:after,.container:before{background-color:var(--uib-color);content:"";height:100%;transition:background-color .3s ease;width:100%}.container:after{animation:zoom var(--uib-speed) ease-in-out infinite;border-radius:calc(var(--uib-stroke)/2);transform:translateX(-100%)}@keyframes zoom{0%{transform:translateX(-100%)}to{transform:translateX(100%)}}';
class bl extends pl {
    _attributes = ["size", "color", "speed", "stroke", "bg-opacity"];
    size;
    color;
    speed;
    stroke;
    "bg-opacity";
    static get observedAttributes() {
        return ["size", "color", "speed", "stroke", "bg-opacity"]
    }
    constructor() {
        super(), this.storePropsToUpgrade(this._attributes), this.reflect(this._attributes)
    }
    connectedCallback() {
        this.upgradeStoredProps(), this.applyDefaultProps({
            size: 80,
            color: "black",
            speed: 1.4,
            stroke: 5,
            "bg-opacity": .1
        }), this.template.innerHTML = `\n      <div class="container"></div>\n      <style>\n        :host{\n          --uib-size: ${this.size}px;\n          --uib-color: ${this.color};\n          --uib-speed: ${this.speed}s;\n          --uib-stroke: ${this.stroke}px;\n          --uib-bg-opacity: ${this["bg-opacity"]};\n        }\n        ${yl}\n      </style>\n    `, this.shadow.replaceChildren(this.template.content.cloneNode(!0))
    }
    attributeChangedCallback() {
        const e = this.shadow.querySelector("style");
        e && (e.innerHTML = `\n      :host{\n        --uib-size: ${this.size}px;\n        --uib-color: ${this.color};\n        --uib-speed: ${this.speed}s;\n        --uib-stroke: ${this.stroke}px;\n        --uib-bg-opacity: ${this["bg-opacity"]};\n      }\n      ${yl}\n    `)
    }
}
var wl = (e = "l-zoomies") => {
    customElements.get(e) || customElements.define(e, class extends bl {})
};
const vl = (e, t) => {
    void 0 === customElements.get(e) && t()
};
vl("l-ring", fl), vl("l-zoomies", wl);
const El = ({
        size: e = 80,
        stroke: t = 5,
        bgOpacity: r = .1,
        speed: a = 1.1,
        color: n = "var(--global-text)",
        loaderColor: s,
        loaderType: i = "zoomies"
    }) => {
        const o = {
            size: e.toString(),
            stroke: t.toString(),
            "bg-opacity": r.toString(),
            speed: a.toString(),
            color: s || n
        };
        return "zoomies" === i ? H.createElement("l-zoomies", {
            ...o
        }) : H.createElement("l-ring", {
            ...o
        })
    },
    Al = () => $.jsxs("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "20",
        fill: "none",
        viewBox: "0 0 41 30",
        style: {
            filter: "url(#drop-shadow)"
        },
        children: [$.jsxs("defs", {
            children: [$.jsx("filter", {
                id: "drop-shadow",
                x: "0",
                y: "0",
                width: "200%",
                height: "200%",
                children: $.jsx("feDropShadow", {
                    dx: "2",
                    dy: "2",
                    stdDeviation: "2",
                    floodColor: "rgba(0,0,0,0.5)"
                })
            }), $.jsx("clipPath", {
                id: "clip0_312_151",
                children: $.jsx("path", {
                    fill: "#fff",
                    d: "M0 0H40V29H0z",
                    transform: "translate(.957 .5)"
                })
            })]
        }), $.jsxs("g", {
            clipPath: "url(#clip0_312_151)",
            children: [$.jsx("path", {
                fill: "#00A8FF",
                d: "M27.825 21.773V2.977c0-1.077-.613-1.672-1.725-1.672h-3.795c-1.111 0-1.725.595-1.725 1.672v8.927c0 .251 2.5 1.418 2.565 1.665 1.904 7.21.414 12.982-1.392 13.251 2.952.142 3.277 1.517 1.078.578.337-3.848 1.65-3.84 5.422-.142.032.032.774 1.539.82 1.539h8.91c1.113 0 1.726-.594 1.726-1.672v-3.677c0-1.078-.614-1.672-1.725-1.672H27.825z"
            }), $.jsx("path", {
                fill: "#fff",
                d: "M12.07 1.306l-9.966 27.49h7.743l1.687-4.756h8.433l1.649 4.755h7.705l-9.929-27.49H12.07zm1.227 16.642l2.415-7.615 2.645 7.615h-5.06z"
            })]
        })]
    }),
    _l = ce.create({
        baseURL: "https://graphql.anilist.co",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
        }
    });
async function Sl(e, t, r) {
    try {
        const a = {
            "Content-Type": "application/json"
        };
        r && (a.Authorization = `Bearer ${r}`);
        const n = await _l.post("", {
            query: e,
            variables: t
        }, {
            headers: a
        });
        if (n.data.errors) {
            const e = n.data.errors[0].message || "GraphQL error occurred";
            if ("Private User" === e) throw new Error("This user's anime list is private and cannot be accessed");
            throw new Error(e)
        }
        return n.data.data
    } catch (a) {
        if (401 === a.response?.status) throw new Error("Authentication required");
        if (429 === a.response?.status) throw new Error("Rate limit exceeded. Please wait before trying again.");
        throw a
    }
}

function xl() {
    return xe.get(Ee.ACCESS_TOKEN)
}

function Il() {
    const e = xl();
    return ae({
        queryKey: st.anilist.notifications.count(),
        queryFn: () => async function(e) {
            const t = await Sl("\n    query GetUnreadCount {\n      Viewer { unreadNotificationCount }\n    }\n  ", {}, e);
            return t?.Viewer?.unreadNotificationCount ?? 0
        }(e),
        enabled: !!e,
        staleTime: 12e4,
        gcTime: 36e5,
        refetchInterval: 9e5
    })
}

function Tl(e) {
    const t = xe.get(Ee.ACCESS_TOKEN);
    return ae({
        queryKey: st.anilist.userList(e),
        queryFn: () => {
            if (!t) throw new Error("Authentication required");
            return async function(e, t) {
                const r = await Sl("\n    query GetUserAnimeListAll($username: String!) {\n      MediaListCollection(\n        userName: $username\n        type: ANIME\n      ) {\n        hasNextChunk\n        lists {\n          status\n          entries {\n            id\n            status\n            progress\n            score\n            repeat\n            notes\n            updatedAt\n            mediaId\n            startedAt { year month day }\n            completedAt { year month day }\n            media {\n              id\n              format\n              title { romaji english native }\n              coverImage { extraLarge large color }\n              description\n              idMal\n              popularity\n              status\n              updatedAt\n              episodes\n              bannerImage\n              startDate { year month day }\n              endDate { year month day }\n              averageScore\n              genres\n              streamingEpisodes { title thumbnail url site }\n              nextAiringEpisode { episode airingAt timeUntilAiring }\n            }\n          }\n        }\n      }\n    }\n  ", {
                    username: e
                }, t || void 0);
                if (!r.MediaListCollection) throw new Error("User not found or list is private");
                return r.MediaListCollection
            }(e, t)
        },
        enabled: !!e && !!t,
        staleTime: 9e5,
        gcTime: 432e5,
        refetchOnWindowFocus: !0,
        refetchOnReconnect: !0,
        refetchInterval: 36e5,
        refetchIntervalInBackground: !0,
        retry: (e, t) => t?.message?.includes("Too many requests") ? e < 3 : e < 2
    })
}

function Cl(e) {
    const {
        data: t
    } = Tl(e);
    return (t?.lists ?? []).reduce((e, t) => ((t?.entries ?? []).forEach(t => {
        const r = t?.media?.id;
        r && t?.media && (e[r] = {
            entry: t,
            media: t.media
        })
    }), e), {})
}

function kl() {
    const e = te(),
        t = xl();
    return ne({
        mutationFn: e => {
            if (!t) throw new Error("Authentication required");
            return async function(e, t) {
                return (await Sl("\n    mutation UpdateAnimeListEntry(\n      $mediaId: Int!\n      $progress: Int\n      $status: MediaListStatus\n      $repeat: Int\n      $score: Float\n      $notes: String\n      $startedAt: FuzzyDateInput\n      $completedAt: FuzzyDateInput\n    ) {\n      SaveMediaListEntry(\n        mediaId: $mediaId\n        progress: $progress\n        status: $status\n        repeat: $repeat\n        score: $score\n        notes: $notes\n        startedAt: $startedAt\n        completedAt: $completedAt\n      ) {\n        id\n        mediaId\n        progress\n        status\n        repeat\n        score\n        notes\n        startedAt {\n          year\n          month\n          day\n        }\n        completedAt {\n          year\n          month\n          day\n        }\n        media {\n          id\n          title {\n            romaji\n            english\n            native\n          }\n        }\n      }\n    }\n  ", e, t)).SaveMediaListEntry
            }(e, t)
        },
        onSuccess: (t, r) => {
            e.invalidateQueries({
                predicate: e => {
                    const [t, a, n] = e.queryKey;
                    return "anilist" === t && "info" === a && n === r.mediaId
                }
            }), e.invalidateQueries({
                predicate: e => Array.isArray(e.queryKey) && "anilist" === e.queryKey[0] && "user-list" === e.queryKey[1]
            }), e.invalidateQueries({
                queryKey: st.auth.currentUser()
            }), We.success("List updated successfully")
        },
        onError: e => {
            We.error("Failed to update list. Please try again.")
        }
    })
}

function Ol() {
    const e = te(),
        t = xl();
    return ne({
        mutationFn: e => {
            if (!t) throw new Error("Authentication required");
            return async function(e, t) {
                return (await Sl("\n    mutation DeleteAnimeListEntry($id: Int!) {\n      DeleteMediaListEntry(id: $id) {\n        deleted\n      }\n    }\n  ", {
                    id: e
                }, t)).DeleteMediaListEntry
            }(e, t)
        },
        onSuccess: () => {
            e.invalidateQueries({
                predicate: e => Array.isArray(e.queryKey) && "anilist" === e.queryKey[0] && "user-list" === e.queryKey[1]
            }), e.invalidateQueries({
                predicate: e => {
                    const [t, r] = e.queryKey;
                    return "anilist" === t && "info" === r
                }
            }), e.invalidateQueries({
                queryKey: st.auth.currentUser()
            }), We.success("Entry deleted successfully")
        },
        onError: e => {
            We.error("Failed to delete entry. Please try again.")
        }
    })
}

function Rl(e = 10, t) {
    const r = xl();
    return le({
        queryKey: st.anilist.notifications.infinite(e),
        queryFn: ({
            pageParam: t = 1
        }) => async function(e, t = 1, r = 10) {
            if (!e) throw new Error("Authentication token is required for fetching notifications");
            try {
                const a = await Sl("\n    query GetNotifications($page: Int, $perPage: Int) {\n      Page(page: $page, perPage: $perPage) {\n        pageInfo {\n          hasNextPage\n          total\n          currentPage\n          lastPage\n          perPage\n        }\n        notifications {\n          ... on AiringNotification {\n            __typename\n            id\n            type\n            episode\n            createdAt\n            contexts\n            media {\n              id\n              title {\n                romaji\n                english\n                native\n              }\n              coverImage {\n                large\n                color\n              }\n              siteUrl\n            }\n          }\n          ... on FollowingNotification {\n            __typename\n            id\n            type\n            userId\n            createdAt\n            context\n            user {\n              id\n              name\n              avatar {\n                large\n              }\n              siteUrl\n            }\n          }\n        }\n      }\n    }\n  ", {
                    page: t,
                    perPage: r
                }, e);
                return a.Page ? (a.Page.notifications && (a.Page.notifications = a.Page.notifications.filter(Boolean)), {
                    ...a,
                    unreadCount: a.Viewer?.unreadNotificationCount || 0
                }) : {
                    Page: {
                        pageInfo: {
                            hasNextPage: !1,
                            total: 0,
                            currentPage: t,
                            lastPage: t,
                            perPage: r
                        },
                        notifications: []
                    },
                    Viewer: a.Viewer,
                    unreadCount: 0
                }
            } catch (a) {
                if (a.message?.includes("Private User")) throw new Error("Unable to access notifications - user profile may be private");
                if (401 === a.response?.status) throw new Error("Authentication failed - please log in again");
                if (429 === a.response?.status) throw new Error("Too many requests - please wait before trying again");
                throw a
            }
        }(r, t, e),
        enabled: !!r && (t?.enabled ?? !0),
        staleTime: 6e5,
        gcTime: 144e5,
        refetchOnWindowFocus: !1,
        retry: 2,
        getNextPageParam: e => {
            if (e?.Page?.pageInfo?.hasNextPage) return (e.Page.pageInfo.currentPage || 0) + 1
        },
        initialPageParam: 1
    })
}

function Nl() {
    const e = te(),
        t = xl();
    return ne({
        mutationFn: () => {
            if (!t) throw new Error("Authentication required");
            return async function(e) {
                await Sl("\n    query ResetNotificationCount {\n      Page {\n        notifications(resetNotificationCount: true) {\n          ... on AiringNotification {\n            id\n          }\n          ... on FollowingNotification {\n            id\n          }\n        }\n      }\n    }\n  ", {}, e)
            }(t)
        },
        onMutate: async () => {
            await e.cancelQueries({
                queryKey: st.anilist.notifications.count()
            });
            const t = e.getQueryData(st.anilist.notifications.count());
            return e.setQueryData(st.anilist.notifications.count(), 0), {
                previousCount: t
            }
        },
        onError: (t, r, a) => {
            void 0 !== a?.previousCount && e.setQueryData(st.anilist.notifications.count(), a.previousCount)
        },
        onSettled: () => {
            e.invalidateQueries({
                queryKey: st.anilist.notifications.count()
            })
        }
    })
}
const Ll = he("div")({
        name: "SlideInMenu",
        class: "s1a5gx53",
        propsAsIs: !1,
        vars: {
            "s1a5gx53-0": [({
                $isOpen: e
            }) => e ? "auto" : "none"],
            "s1a5gx53-1": [({
                $isOpen: e
            }) => e ? "translateX(0)" : "translateX(100%)"]
        }
    }),
    Pl = he("div")({
        name: "Header",
        class: "hel2x7s",
        propsAsIs: !1
    }),
    Dl = he("div")({
        name: "ButtonsContainer",
        class: "b1mk6404",
        propsAsIs: !1
    }),
    jl = he("button")({
        name: "IconButton",
        class: "im252uv",
        propsAsIs: !1
    }),
    Ml = he(jl)({
        name: "MarkAllButton",
        class: "m1j2lbaj",
        propsAsIs: !0
    }),
    Ul = he("div")({
        name: "NotificationList",
        class: "n1idu781",
        propsAsIs: !1
    }),
    Hl = he("button")({
        name: "LoadMoreButton",
        class: "lxlultf",
        propsAsIs: !1,
        vars: {
            "lxlultf-0": [({
                $loading: e
            }) => e ? "var(--global-border-color)" : "var(--global-text)"]
        }
    }),
    $l = he("div")({
        name: "CenteredContainer",
        class: "c1ejqy3n",
        propsAsIs: !1
    }),
    Bl = ({
        isOpen: e,
        onClose: t
    }) => {
        const {
            isLoggedIn: r,
            login: a
        } = ot(), {
            data: n,
            isLoading: s,
            error: i,
            fetchNextPage: l,
            hasNextPage: c,
            isFetchingNextPage: d,
            refetch: u
        } = Rl(10, {
            enabled: e
        }), {
            data: h = 0
        } = Il(), p = Nl(), m = U.useRef(null);
        U.useEffect(() => {
            i && We.error("Failed to load notifications", {
                description: "Please try again later."
            })
        }, [i]);
        const {
            notifications: g,
            hasMorePages: f
        } = U.useMemo(() => {
            if (!n?.pages?.length) return {
                notifications: [],
                hasNextPage: !1
            };
            const e = [];
            n.pages.forEach(t => {
                t?.Page?.notifications && t.Page.notifications.forEach(t => {
                    (e => !!(e && "object" == typeof e && ("AiringNotification" === e.__typename || "type" in e && "AIRING" === e.type) && "media" in e && "episode" in e && "id" in e))(t) && t.media?.title && t.media?.id && e.push(t)
                })
            });
            return {
                notifications: e.map((e, t) => ({
                    ...e,
                    isUnread: t < h
                })),
                hasMorePages: c || !1
            }
        }, [n, c, h]), y = U.useCallback(() => {
            r ? We.promise(p.mutateAsync(), {
                loading: "Marking notifications as read...",
                success: "All notifications marked as read.",
                error: "Failed to mark notifications as read."
            }) : We.warning("Please log in to mark notifications as read.")
        }, [r, p]), b = U.useCallback(() => {
            r ? f && !d && l() : We.warning("Please log in to load more notifications.")
        }, [r, f, d, l]), w = U.useCallback(async () => {
            r ? await u() : We.warning("Please log in to refresh notifications.")
        }, [r, u]);
        return U.useEffect(() => {
            const r = e => {
                m.current && !m.current.contains(e.target) && t()
            };
            return e && document.addEventListener("mousedown", r), () => {
                document.removeEventListener("mousedown", r)
            }
        }, [e, t]), $.jsxs($.Fragment, {
            children: [$.jsx(Ki, {
                isVisible: e,
                onClick: t,
                zIndex: "var(--z-index-modal-backdrop)",
                children: null
            }), B.createPortal($.jsxs(Ll, {
                $isOpen: e,
                ref: m,
                children: [$.jsxs(Pl, {
                    children: [$.jsx("span", {
                        children: "Notifications"
                    }), $.jsxs(Dl, {
                        children: [$.jsx(jl, {
                            onClick: w,
                            "aria-label": "Reload Notifications",
                            tabIndex: -1,
                            children: $.jsx(_, {
                                size: "1rem"
                            })
                        }), $.jsxs(Ml, {
                            onClick: y,
                            "aria-label": "Mark all as read",
                            tabIndex: -1,
                            children: [$.jsx(S, {
                                size: "0.75rem"
                            }), "Mark all as read"]
                        }), $.jsx(jl, {
                            onClick: t,
                            "aria-label": "Close Menu",
                            tabIndex: -1,
                            children: $.jsx(o, {
                                size: "1rem"
                            })
                        })]
                    })]
                }), r ? $.jsx(Ul, {
                    children: s || i ? $.jsx($l, {
                        children: $.jsx(El, {})
                    }) : 0 === g.length ? $.jsx($l, {
                        children: $.jsx("p", {
                            children: "No notifications to display"
                        })
                    }) : $.jsxs($.Fragment, {
                        children: [g.map(e => $.jsx(Fo, {
                            mediaId: e.media?.id,
                            episode: e.episode,
                            title: e.media?.title,
                            coverImage: e.media?.coverImage?.large,
                            createdAt: e.createdAt,
                            isUnread: e.isUnread,
                            onClose: t
                        }, e.id)), f && $.jsx(Hl, {
                            onClick: b,
                            $loading: d,
                            children: d ? $.jsx(El, {
                                loaderType: "ring",
                                size: 25,
                                stroke: 3,
                                speed: 1.5
                            }) : $.jsx(x, {
                                size: 25
                            })
                        })]
                    })
                }) : $.jsx($l, {
                    children: $.jsx("a", {
                        onClick: a,
                        children: $.jsxs(Go, {
                            tabIndex: -1,
                            children: ["Log in with", $.jsx(Al, {})]
                        })
                    })
                })]
            }), document.body)]
        })
    },
    Kl = he("div")({
        name: "DropdownMenuContainer",
        class: "dtxw54y",
        propsAsIs: !1,
        vars: {
            "dtxw54y-0": [({
                $isSide: e
            }) => "right" === e ? 0 : "auto"],
            "dtxw54y-1": [({
                $isSide: e
            }) => "left" === e ? 0 : "auto"],
            "dtxw54y-2": [({
                $isOpen: e
            }) => e ? "auto" : "none"],
            "dtxw54y-3": [({
                $isOpen: e
            }) => e ? "visible" : "hidden"],
            "dtxw54y-4": [({
                $isOpen: e
            }) => e ? "1" : "0"],
            "dtxw54y-5": [({
                $isOpen: e
            }) => e ? "scale(1)" : "scale(0.95)"],
            "dtxw54y-6": [({
                $isSide: e
            }) => "left" === e ? "top left" : "top right"]
        }
    }),
    zl = he(G)({
        name: "ProfileButton",
        class: "pm60ojk",
        propsAsIs: !0,
        vars: {
            "pm60ojk-0": [({
                $color: e
            }) => e || "var(--primary-accent)"],
            "pm60ojk-1": [({
                $color: e
            }) => "#a12525" === e ? "rgba(255, 0, 0, 0.1)" : "var(--primary-accent-tr)"]
        }
    }),
    Fl = H.memo(({
        isOpen: e,
        toggleMenu: t,
        isSide: r = "right"
    }) => {
        const {
            isLoggedIn: a,
            user: n,
            login: i,
            logout: o
        } = ot(), l = U.useRef(null);
        return U.useEffect(() => {
            const r = e => {
                l.current && !l.current.contains(e.target) && t()
            };
            return e ? document.addEventListener("mouseup", r) : document.removeEventListener("mouseup", r), () => {
                document.removeEventListener("mouseup", r)
            }
        }, [e, t]), $.jsxs(Kl, {
            $isOpen: e,
            $isSide: r,
            ref: l,
            id: `${r}DropdownMenu`,
            children: [a || n ? null : $.jsxs(zl, {
                to: location,
                onClick: i,
                replace: !0,
                children: [$.jsx(I, {}), "Log in with", " ", $.jsx(s, {
                    style: {
                        fontSize: "0.95rem"
                    }
                })]
            }), $.jsxs("div", {
                style: {
                    display: "flex",
                    gap: "0.25rem"
                },
                children: [$.jsxs(zl, {
                    to: "/profile",
                    style: {
                        width: "100%"
                    },
                    children: [$.jsx(T, {}), "Profile"]
                }), $.jsx(zl, {
                    to: "/profile/settings",
                    children: $.jsx(C, {})
                })]
            }), a && n ? $.jsxs(zl, {
                to: location,
                onClick: o,
                style: {
                    color: "#a12525"
                },
                $color: "#a12525",
                children: [$.jsx(k, {}), "Logout"]
            }) : null]
        })
    }),
    Wl = he("div")({
        name: "RightContent",
        class: "rpiw81p",
        propsAsIs: !1
    }),
    Gl = he("button")({
        name: "StyledNavButton",
        class: "s11jvryo",
        propsAsIs: !1,
        vars: {
            "s11jvryo-0": [({
                $isInputToggle: e
            }) => "0"]
        }
    }),
    Vl = he("div")({
        name: "UnreadDot",
        class: "u12rpcg4",
        propsAsIs: !1
    }),
    ql = ({
        setIsPaddingExtended: e
    }) => {
        const {
            isLoggedIn: t,
            user: r
        } = ot(), {
            data: a = 0
        } = Il(), [n, s] = U.useState(!1), [i, o] = U.useState(window.innerWidth < 501), [c, d] = U.useState(!1), u = z(), h = U.useRef(null), p = U.useRef(null), m = () => s(!n), g = () => d(!c);
        U.useEffect(() => {
            n && s(!1)
        }, [u.pathname]), U.useEffect(() => {
            const e = e => {
                const t = e.target;
                p.current && h.current && !p.current.contains(t) && !h.current.contains(t) && s(!1)
            };
            return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e)
        }, []), U.useEffect(() => {
            const e = () => o(window.innerWidth < 501);
            return window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
        }, []), U.useEffect(() => {
            const e = () => d(e => !e),
                t = () => d(!1);
            return window.addEventListener("global-shortcuts:open-notifications", e), window.addEventListener("global-shortcuts:close-notifications", t), () => {
                window.removeEventListener("global-shortcuts:open-notifications", e), window.removeEventListener("global-shortcuts:close-notifications", t)
            }
        }, []);
        const f = U.useCallback(() => {
                e(e => !e)
            }, [e]),
            y = a > 0 ? "1px solid var(--primary-accent)" : "1px solid var(--global-border-color)",
            b = a > 99 ? "0.5rem" : a > 9 ? "0.6rem" : "0.7rem",
            w = {
                padding: t && r ? "0" : "1.2rem 0.6rem",
                border: t && r ? "none" : "1px solid var(--global-border-color)"
            },
            v = r?.avatar?.large ?? "";
        return $.jsxs(Wl, {
            children: [i && $.jsx(Gl, {
                onClick: f,
                $isInputToggle: !0,
                children: $.jsx(O, {})
            }), $.jsxs(Gl, {
                "aria-label": "Notifications",
                onClick: g,
                style: {
                    border: y
                },
                children: [$.jsx(R, {}), a > 0 && $.jsx(Vl, {
                    style: {
                        fontSize: b
                    },
                    children: a > 999 ? "999+" : a
                })]
            }), $.jsx(Bl, {
                isOpen: c,
                onClose: g
            }), $.jsxs(Gl, {
                ref: h,
                onClick: m,
                style: w,
                children: [t && r ? $.jsx(Di, {
                    src: v,
                    alt: `${r.name}'s avatar`,
                    style: {
                        width: "37px",
                        height: "37px",
                        border: "1px solid var(--global-border-color)",
                        backgroundColor: "var(--global-div)",
                        borderRadius: "var(--global-border-radius)",
                        objectFit: "cover"
                    }
                }) : $.jsx(l, {}), $.jsx(Fl, {
                    isOpen: n,
                    toggleMenu: m,
                    isSide: "right"
                })]
            })]
        })
    };

function Yl(e) {
    const {
        enabled: t,
        ...r
    } = e || {}, a = r?.search, n = ("string" != typeof a || a.trim().length >= 3) && !1 !== t;
    return ae({
        queryKey: st.search.browse(r),
        queryFn: () => ti(r),
        staleTime: 9e5,
        gcTime: 36e5,
        enabled: n
    })
}

function Jl(e) {
    const t = Yl(e),
        {
            data: r
        } = t,
        a = Array.isArray(r) ? r : r?.media || [],
        n = Array.isArray(r) ? {
            currentPage: e.page,
            hasNextPage: a.length === e.perPage,
            total: void 0,
            perPage: e.perPage,
            lastPage: void 0
        } : r?.pageInfo || {
            currentPage: e.page,
            hasNextPage: a.length === e.perPage,
            total: void 0,
            perPage: e.perPage,
            lastPage: void 0
        };
    return {
        ...t,
        displayedAnime: a,
        pageInfo: n
    }
}

function Zl(e) {
    return ae({
        queryKey: st.search.topAiring(e),
        queryFn: () => async function(e = {}) {
            return ti({
                type: Ws.Anime,
                status: Fs.Releasing,
                sort: Ks.TrendingDesc,
                ...e
            })
        }(e),
        staleTime: 3e5,
        gcTime: 18e5
    })
}

function Ql(e) {
    return ae({
        queryKey: st.search.upcoming(e),
        queryFn: () => async function(e = {}) {
            return ti({
                type: Ws.Anime,
                status: Fs.NotYetReleased,
                sort: Ks.PopularityDesc,
                ...e
            })
        }(e),
        staleTime: 36e5,
        gcTime: 216e5
    })
}

function Xl(e) {
    return ae({
        queryKey: st.search.top(e),
        queryFn: () => async function(e = {}) {
            return ti({
                type: Ws.Anime,
                sort: Ks.ScoreDesc,
                ...e
            })
        }(e),
        staleTime: 18e5,
        gcTime: 72e5
    })
}

function ec(e) {
    return ae({
        queryKey: st.search.popular(e),
        queryFn: () => async function(e = {}) {
            return ti({
                type: Ws.Anime,
                sort: Ks.PopularityDesc,
                ...e
            })
        }(e),
        staleTime: 18e5,
        gcTime: 72e5
    })
}

function tc(e, t, r = 15) {
    return le({
        queryKey: st.search.infiniteAdvanced({
            search: e,
            filters: t,
            perPage: r
        }),
        queryFn: ({
            pageParam: a
        }) => {
            const n = function(e, t, r, a) {
                return {
                    search: e || void 0,
                    page: r,
                    perPage: a,
                    sort: t.sort,
                    genre_in: t.genres,
                    tag_in: t.tags,
                    type: t.type,
                    format: t.format,
                    status: t.status,
                    countryOfOrigin: t.countryOfOrigin,
                    isAdult: t.isAdult,
                    season: t.season,
                    startDate_like: t.startDate_like,
                    source: t.source,
                    averageScore_greater: "NOT_YET_RELEASED" !== t.status && `${t.startDate_like}` != `${(new Date).getFullYear()+1}%` && 0 !== t.averageScore?.min ? t.averageScore?.min : void 0,
                    averageScore_lesser: "NOT_YET_RELEASED" !== t.status && `${t.startDate_like}` != `${(new Date).getFullYear()}%` && 100 !== t.averageScore?.max ? t.averageScore?.max : void 0,
                    dubLanguage: t.dubLanguage
                }
            }(e, t, a, r);
            return async function(e) {
                const t = {
                        page: e.page,
                        perPage: e.perPage,
                        sort: e.sort,
                        search: e.search || void 0,
                        genre_in: e.genre_in?.length ? e.genre_in : void 0,
                        tag_in: e.tag_in?.length ? e.tag_in : void 0,
                        type: e.type,
                        format: e.format,
                        status: e.status,
                        countryOfOrigin: e.countryOfOrigin,
                        isAdult: e.isAdult,
                        season: e.season,
                        startDate_like: e.startDate_like,
                        source: e.source,
                        averageScore_greater: e.averageScore_greater,
                        averageScore_lesser: e.averageScore_lesser
                    },
                    r = await ce.post("https://graphql.anilist.co", {
                        query: "\n    query (\n      $search: String,\n      $page: Int,\n      $perPage: Int,\n      $sort: [MediaSort],\n      $genre_in: [String],\n      $tag_in: [String],\n      $type: MediaType,\n      $format: MediaFormat,\n      $status: MediaStatus,\n      $countryOfOrigin: CountryCode,\n      $isAdult: Boolean,\n      $season: MediaSeason,\n      $startDate_like: String,\n      $source: MediaSource,\n      $averageScore_greater: Int,\n      $averageScore_lesser: Int\n    ) {\n      Page(page: $page, perPage: $perPage) {\n        media(\n          search: $search,\n          type: $type,\n          sort: $sort,\n          genre_in: $genre_in,\n          tag_in: $tag_in,\n          format: $format,\n          status: $status,\n          countryOfOrigin: $countryOfOrigin,\n          isAdult: $isAdult,\n          season: $season,\n          startDate_like: $startDate_like,\n          source: $source,\n          averageScore_greater: $averageScore_greater,\n          averageScore_lesser: $averageScore_lesser\n        ) {\n          id\n          idMal\n          averageScore\n          title {\n            romaji\n            english\n            native\n          }\n          episodes\n          nextAiringEpisode {\n            airingAt\n            timeUntilAiring\n            episode\n          }\n          status\n          genres\n          format\n          description\n          startDate {\n            year\n            month\n            day\n          }\n          endDate {\n            year\n            month\n            day\n          }\n          popularity\n          coverImage {\n            color\n            large\n            extraLarge\n          }\n          characters(perPage: 10, sort: [ROLE, RELEVANCE, ID]) {\n            edges {\n              id\n              role\n              node {\n                id\n              }\n              voiceActors(sort: [RELEVANCE, ID]) {\n                id\n                languageV2\n              }\n            }\n          }\n        }\n      }\n    }\n  ",
                        variables: t
                    }, {
                        headers: {
                            "Content-Type": "application/json",
                            Accept: "application/json"
                        }
                    }),
                    {
                        data: a
                    } = r.data;
                let n = a.Page.media;
                return e.dubLanguage && (n = n.filter(t => (t.characters?.edges?.flatMap(e => e.voiceActors || []) || []).some(t => t.languageV2 && t.languageV2.toLowerCase() === e.dubLanguage.toLowerCase()))), n
            }(n)
        },
        initialPageParam: 1,
        getNextPageParam: (e, t) => {
            if (!(e.length < r)) return t.length + 1
        },
        staleTime: 9e5,
        gcTime: 36e5,
        enabled: !!e.trim() || Object.values(t).some(e => Array.isArray(e) ? e.length > 0 : !!e)
    })
}
const rc = he("div")({
        name: "StyledNavbar",
        class: "s18h51mk",
        propsAsIs: !1,
        vars: {
            "s18h51mk-0": [({
                $isScrolled: e
            }) => e ? "0px 10px 20px var(--global-shadow)" : "none"]
        }
    }),
    ac = he("div")({
        name: "NavbarWrapper",
        class: "n1e5sbxa",
        propsAsIs: !1
    }),
    nc = he("div")({
        name: "TopContainer",
        class: "t1hnatyj",
        propsAsIs: !1
    }),
    sc = he(G)({
        name: "LogoWrapper",
        class: "l1jn48hv",
        propsAsIs: !0
    }),
    ic = he("img")({
        name: "LogoImg",
        class: "l1f1y95u",
        propsAsIs: !1
    }),
    oc = he("div")({
        name: "InputContainer",
        class: "ie60g7s",
        propsAsIs: !1,
        vars: {
            "ie60g7s-0": [({
                $isVisible: e
            }) => e ? "flex" : "none"]
        }
    }),
    lc = he("div")({
        name: "Icon",
        class: "i1qq5r03",
        propsAsIs: !1,
        vars: {
            "i1qq5r03-0": [({
                $isFocused: e
            }) => e ? 1 : .5]
        }
    }),
    cc = he("input")({
        name: "SearchInput",
        class: "s1hfkq4t",
        propsAsIs: !1
    }),
    dc = he("button")({
        name: "ClearButton",
        class: "cbf48gm",
        propsAsIs: !1,
        vars: {
            "cbf48gm-0": [({
                $query: e
            }) => e ? "visible" : "hidden"],
            "cbf48gm-1": [({
                $query: e
            }) => e ? .5 : 0]
        }
    }),
    uc = he("div")({
        name: "SlashToggleBtn",
        class: "s4edt09",
        propsAsIs: !1,
        vars: {
            "s4edt09-0": [({
                $isFocused: e
            }) => e ? 1 : .5]
        }
    }),
    hc = () => {
        const e = ho(),
            [t] = U.useState(!1),
            [r, a] = U.useState(!1),
            n = W(),
            s = z(),
            [i, o] = F(),
            l = U.useRef(null),
            c = U.useRef(null),
            [d, u] = U.useState(null),
            [h, p] = U.useState({
                isSearchFocused: !1,
                searchQuery: i.get("query") || "",
                isDropdownOpen: !1
            }),
            [m, g] = U.useState(!1),
            [f, y] = U.useState(!1),
            [b, w] = U.useState(window.innerWidth < 501),
            [v, E] = U.useState(!1),
            A = function(e, t) {
                const [r, a] = U.useState(e);
                return U.useEffect(() => {
                    const r = setTimeout(() => a(e), t);
                    return () => clearTimeout(r)
                }, [e, t]), r
            }(h.searchQuery, 350),
            {
                data: _,
                isLoading: S,
                isFetching: x,
                error: I
            } = Yl({
                search: A,
                page: 1,
                perPage: 5,
                type: Ws.Anime,
                sort: Ks.SearchMatch,
                enabled: !!A.trim()
            }),
            T = Array.isArray(_) ? _ : _?.media || [],
            C = () => {
                p(e => ({
                    ...e,
                    isDropdownOpen: !1
                }))
            };
        U.useEffect(() => {
            p({
                ...h,
                searchQuery: i.get("query") || ""
            })
        }, [i]);
        const k = U.useCallback(e => {
                if ("/search" === s.pathname) {
                    const t = new URLSearchParams(i);
                    e ? t.set("query", e) : t.delete("query");
                    const r = t.get("query");
                    t.delete("query");
                    const a = new URLSearchParams;
                    r && a.set("query", r), t.forEach((e, t) => {
                        a.append(t, e)
                    }), o(a, {
                        replace: !0
                    })
                } else {
                    const t = new URLSearchParams;
                    e && t.set("query", e), t.set("sort", "POPULARITY_DESC"), t.set("type", "ANIME"), n(`/search?${t.toString()}`)
                }
            }, [n, s.pathname, o, i]),
            R = e => {
                const t = e.target.value;
                p({
                    ...h,
                    searchQuery: t,
                    isDropdownOpen: !0
                })
            },
            j = t => {
                if ("Enter" === t.key) {
                    if (t.preventDefault(), null !== d && T[d]) {
                        const t = T[d];
                        n(e(t)), C()
                    } else k(h.searchQuery);
                    p(e => ({
                        ...e,
                        isDropdownOpen: !1
                    })), l.current && l.current.blur()
                }
            };
        U.useEffect(() => {
            b && y(!1)
        }, [s.pathname, b]);
        const M = () => {
            p(e => ({
                ...e,
                searchQuery: "",
                isDropdownOpen: !1
            })), l.current && l.current.focus()
        };
        U.useEffect(() => {
            function e() {
                w(window.innerWidth < 501)
            }
            return window.addEventListener("resize", e), e(), () => window.removeEventListener("resize", e)
        }, []);
        const {
            refetch: H
        } = ae({
            queryKey: st.random.anime(),
            queryFn: async () => (await ri)(),
            enabled: !1,
            staleTime: 0,
            gcTime: 864e5
        });
        return U.useEffect(() => {
            b && f && l.current && l.current.focus()
        }, [b, f]), U.useEffect(() => {
            const e = () => {
                a(window.scrollY > 10)
            };
            return window.addEventListener("scroll", e), e(), () => {
                window.removeEventListener("scroll", e)
            }
        }, []), U.useEffect(() => {
            y(!1), C()
        }, [s.pathname, s.search]), U.useEffect(() => {
            const e = () => {
                    l.current && document.activeElement !== l.current && (l.current.focus(), p(e => ({
                        ...e,
                        isSearchFocused: !0
                    })))
                },
                t = e => {
                    "Escape" === e.key && l.current && (l.current.blur(), p(e => ({
                        ...e,
                        isSearchFocused: !1,
                        searchQuery: ""
                    })), C())
                },
                r = () => E(e => !e),
                a = () => E(!1);
            return window.addEventListener("global-shortcuts:focus-search", e), document.addEventListener("keydown", t), window.addEventListener("global-shortcuts:open-sidemenu", r), window.addEventListener("global-shortcuts:close-sidemenu", a), () => {
                window.removeEventListener("global-shortcuts:focus-search", e), document.removeEventListener("keydown", t), window.removeEventListener("global-shortcuts:open-sidemenu", r), window.removeEventListener("global-shortcuts:close-sidemenu", a)
            }
        }, []), $.jsxs($.Fragment, {
            children: [$.jsx(rc, {
                $isExtended: t,
                $isScrolled: r,
                ref: c,
                tabIndex: -1,
                children: $.jsxs(ac, {
                    tabIndex: -1,
                    children: [$.jsxs(nc, {
                        children: [$.jsxs("div", {
                            style: {
                                display: "flex",
                                height: "2rem",
                                gap: "0.5rem",
                                alignItems: "center"
                            },
                            children: [$.jsx(Gl, {
                                onClick: () => {
                                    E(!0)
                                },
                                children: $.jsx(N, {})
                            }), $.jsx(sc, {
                                title: "MIRURO",
                                to: "/",
                                onClick: () => window.scrollTo(0, 0),
                                children: $.jsx(ic, {
                                    alt: "MIRUROtv",
                                    style: {
                                        content: "var(--logo-text-transparent)",
                                        width: "7rem"
                                    }
                                })
                            })]
                        }), !b && $.jsxs("div", {
                            style: {
                                display: "flex",
                                flex: 1,
                                gap: "0.5rem",
                                maxWidth: "35rem",
                                alignItems: "center"
                            },
                            children: [$.jsxs(oc, {
                                $isVisible: f,
                                children: [$.jsx(lc, {
                                    $isFocused: h.isSearchFocused,
                                    children: $.jsx(O, {})
                                }), $.jsx(cc, {
                                    type: "text",
                                    placeholder: "Search Anime",
                                    value: h.searchQuery,
                                    onChange: R,
                                    onKeyDown: j,
                                    onFocus: () => {
                                        p(e => ({
                                            ...e,
                                            isDropdownOpen: !0,
                                            isSearchFocused: !0
                                        }))
                                    },
                                    ref: l,
                                    "aria-label": "Search Anime"
                                }), $.jsx(Io, {
                                    searchResults: T,
                                    onClose: C,
                                    isVisible: h.isDropdownOpen,
                                    selectedIndex: d,
                                    setSelectedIndex: u,
                                    searchQuery: h.searchQuery,
                                    isLoading: S || x,
                                    error: I
                                }), $.jsx(dc, {
                                    $query: h.searchQuery,
                                    onClick: M,
                                    "aria-label": "Clear Search",
                                    children: $.jsx(L, {})
                                }), $.jsx(lc, {
                                    $isFocused: h.isSearchFocused,
                                    children: $.jsx(P, {})
                                })]
                            }), $.jsxs("div", {
                                style: {
                                    display: "flex",
                                    height: "2rem",
                                    gap: "0.5rem",
                                    alignItems: "center"
                                },
                                children: [$.jsx(Gl, {
                                    onClick: () => k(h.searchQuery),
                                    children: $.jsx(O, {})
                                }), $.jsx(Gl, {
                                    onClick: () => {
                                        (async () => {
                                            if (!m) {
                                                g(!0);
                                                try {
                                                    const {
                                                        data: t
                                                    } = await H();
                                                    t && n(e({
                                                        id: Number(t)
                                                    }))
                                                } catch (t) {} finally {
                                                    setTimeout(() => g(!1), 1e3)
                                                }
                                            }
                                        })()
                                    },
                                    disabled: m,
                                    children: $.jsx(D, {})
                                })]
                            })]
                        }), $.jsx(ql, {
                            setIsPaddingExtended: y
                        })]
                    }), b && f && $.jsxs(oc, {
                        $isVisible: f,
                        children: [$.jsx(lc, {
                            $isFocused: h.isSearchFocused,
                            children: $.jsx(O, {})
                        }), $.jsx(cc, {
                            type: "text",
                            placeholder: "Search Anime",
                            value: h.searchQuery,
                            onChange: R,
                            onKeyDown: j,
                            onFocus: () => {
                                p(e => ({
                                    ...e,
                                    isDropdownOpen: !0,
                                    isSearchFocused: !0
                                }))
                            },
                            ref: l
                        }), $.jsx(Io, {
                            searchResults: T,
                            onClose: C,
                            isVisible: h.isDropdownOpen,
                            selectedIndex: d,
                            setSelectedIndex: u,
                            searchQuery: h.searchQuery,
                            isLoading: S || x,
                            error: I
                        }), $.jsx(dc, {
                            $query: h.searchQuery,
                            onClick: M,
                            children: $.jsx(L, {})
                        }), $.jsx(uc, {
                            $isFocused: h.isSearchFocused,
                            children: $.jsx(P, {})
                        })]
                    })]
                })
            }), $.jsx(ro, {
                isOpen: v,
                onClose: () => {
                    E(!1)
                }
            })]
        })
    },
    pc = ({
        scope: e = "app"
    }) => (U.useEffect(() => {
        const t = [{
                key: "monetag",
                enabled: !0,
                scope: "app",
                delay: 3e3,
                src: "https://paupsoborofoow.net/tag.min.js",
                options: {
                    attrs: {
                        "data-zone": "9065428"
                    }
                },
                requireNoFullscreen: !0
            }, {
                key: "adcash",
                enabled: !1,
                scope: "player",
                delay: 0,
                inlineScript: "(function(){try{var run=function(){if(window.aclib&&typeof window.aclib.runPop==='function'){window.aclib.runPop({ zoneId: '9576886' });}};var existing=document.getElementById('aclib');if(existing){run();return;}var s=document.createElement('script');s.id='aclib';s.src='//acscdn.com/script/aclib.js';s.async=true;s.onload=run;(document.head||document.documentElement).appendChild(s);}catch(e){}})();",
                options: {
                    type: "text/javascript"
                },
                requireNoFullscreen: !0
            }, {
                key: "galas",
                enabled: !0,
                scope: "player",
                delay: 0,
                src: "//ds.recrampwiped.com/rFuK25M52PCc0Bm/118797",
                options: {
                    async: !0,
                    type: "text/javascript",
                    attrs: {
                        "data-cfasync": "false"
                    }
                },
                requireNoFullscreen: !0
            }, {
                key: "admaven",
                enabled: !1,
                scope: "player",
                delay: 5e3,
                src: "//d3boleenfhg2gk.cloudfront.net/?elobd=1159787",
                options: {
                    async: !0,
                    type: "text/javascript",
                    attrs: {
                        "data-cfasync": "false"
                    }
                },
                requireNoFullscreen: !0
            }, {
                key: "clickadu",
                enabled: !1,
                scope: "app",
                delay: 6e3,
                src: "//nappyonsetstiffness.com/on.js",
                options: {
                    async: !0,
                    type: "text/javascript",
                    attrs: {
                        "data-cfasync": "false",
                        "data-clocid": "2082030"
                    }
                },
                requireNoFullscreen: !0
            }, {
                key: "popads.net",
                enabled: !1,
                scope: "player",
                delay: 3e3,
                inlineScript: '<script type="text/javascript" data-cfasync="false">\n/*<![CDATA[/* */\n(function(){var c=window,m="d604c1b877eb2b2318229221b05f2028",f=[["siteId",273*975-618+4970820],["minBid",0],["popundersPerIP","0"],["delayBetween",0],["default",false],["defaultPerDay",0],["topmostLayer","auto"]],l=["d3d3LmludGVsbGlwb3B1cC5jb20veGpxdWVyeS5kYXRhVGFibGVzLm1pbi5jc3M=","ZDNtcjd5MTU0ZDJxZzUuY2xvdWRmcm9udC5uZXQvb2JDaC9rYzMtYW5ndWxhci5taW4uanM="],j=-1,a,z,i=function(){clearTimeout(z);j++;if(l[j]&&!(1783526939000<(new Date).getTime()&&1<j)){a=c.document.createElement("script");a.type="text/javascript";a.async=!0;var b=c.document.getElementsByTagName("script")[0];a.src="https://"+atob(l[j]);a.crossOrigin="anonymous";a.onerror=i;a.onload=function(){clearTimeout(z);c[m.slice(0,16)+m.slice(0,16)]||i()};z=setTimeout(i,5E3);b.parentNode.insertBefore(a,b)}};if(!c[m]){try{Object.freeze(c[m]=f)}catch(e){}i()}})();\n/*]]>/* */\n<\/script>',
                options: {
                    type: "text/javascript",
                    attrs: {
                        "data-cfasync": "false"
                    }
                },
                requireNoFullscreen: !0
            }].filter(t => t.scope === e || "global" === t.scope),
            r = [],
            a = e => {
                e.requireNoFullscreen && document.fullscreenElement || ((e, t, r, a) => {
                    if (document.getElementById(e)) return;
                    const n = document.createElement("script");
                    n.id = e, t && (n.src = t), a && (n.textContent = a), r?.type && (n.type = r.type), r?.async && (n.async = !0), r?.attrs && Object.entries(r.attrs).forEach(([e, t]) => {
                        void 0 !== t && n.setAttribute(e, t)
                    }), (document.body || document.documentElement).appendChild(n)
                })(`ad-script-${e.key}`, e.src, e.options, e.inlineScript)
            },
            n = () => t.forEach(e => e.enabled && a(e));
        if ("app" === e) return t.forEach(e => {
            e.enabled && r.push(window.setTimeout(() => a(e), e.delay))
        }), () => r.forEach(clearTimeout);
        const s = document.getElementById("player-container"),
            i = s || document,
            o = n;
        i.addEventListener("pointerdown", o, {
            once: !0,
            capture: !0
        });
        const l = () => {
            const e = s?.querySelector("iframe");
            if (!e) return null;
            const t = () => n();
            return e.addEventListener("pointerdown", t, {
                once: !0
            }), e.addEventListener("mouseenter", t, {
                once: !0
            }), () => {
                e.removeEventListener("pointerdown", t), e.removeEventListener("mouseenter", t)
            }
        };
        let c = l(),
            d = null;
        return !c && s && (d = new MutationObserver(() => {
            c || (c = l(), c && d?.disconnect())
        }), d.observe(s, {
            childList: !0,
            subtree: !0
        })), () => {
            r.forEach(clearTimeout), i.removeEventListener("pointerdown", o, !0), c?.(), d?.disconnect()
        }
    }, [e]), $.jsx("div", {
        id: "bg_86121710378"
    })),
    mc = () => {
        const {
            theme: e
        } = Le();
        return $.jsx(Xe, {
            theme: e.mode,
            position: "bottom-right",
            offset: {
                bottom: "24px",
                right: "16px",
                left: "16px"
            },
            gap: 8,
            richColors: !1,
            swipeDirections: ["left"],
            toastOptions: {
                style: {
                    backgroundColor: "var(--global-secondary-bg)",
                    color: "var(--global-text)",
                    borderColor: "var(--global-border-color)",
                    borderRadius: "var(--global-border-radius)"
                }
            },
            mobileOffset: {
                bottom: "1.25rem"
            }
        })
    },
    gc = {
        label: "[Shift+?]",
        match: e => e.shiftKey && "?" === e.key
    },
    fc = {
        label: "[⌃ or ⌘ or ⇧ + ,]",
        match: e => (e.metaKey || e.ctrlKey || e.shiftKey) && "," === e.key
    },
    yc = {
        primaryLabel: "[/]",
        alternateLabel: "[⌃ or ⌘ + S]",
        match: e => "/" === e.key || (e.ctrlKey || e.metaKey) && "s" === e.key.toLowerCase()
    },
    bc = {
        label: "[Shift+M]",
        match: e => e.shiftKey && "m" === e.key.toLowerCase() && !e.ctrlKey && !e.altKey && !e.metaKey
    },
    wc = {
        label: "[Shift+T or V]",
        match: e => e.shiftKey && ["t", "v"].includes(e.key.toLowerCase()) && !e.ctrlKey && !e.altKey && !e.metaKey
    },
    vc = {
        label: "[Shift+D]",
        match: e => e.shiftKey && "d" === e.key.toLowerCase()
    },
    Ec = {
        label: "[Shift+N]",
        match: e => e.shiftKey && "n" === e.key.toLowerCase() && !e.ctrlKey && !e.altKey && !e.metaKey
    },
    Ac = {
        label: "[Shift+P] or [Shift+B]",
        match: e => e.shiftKey && ["p", "b"].includes(e.key.toLowerCase()) && !e.ctrlKey && !e.altKey && !e.metaKey
    },
    _c = () => {
        const e = W(),
            t = z(),
            {
                toggleTheme: r
            } = Le();
        return U.useEffect(() => {
            const a = a => {
                if (!(e => {
                        const t = e.target;
                        if (!t) return !1;
                        const r = t.tagName?.toLowerCase();
                        if ("input" === r || "textarea" === r || "select" === r) return !0;
                        if (t.isContentEditable) return !0;
                        if (t.closest("[contenteditable=''], [contenteditable='true']")) return !0;
                        const a = t.getAttribute("role");
                        if (a && ["textbox", "combobox", "searchbox"].includes(a)) return !0;
                        if (t.closest("#anime-community-comment-section")) return !0;
                        const n = document.activeElement;
                        return !(!n || "iframe" !== n.tagName?.toLowerCase() || !n.closest("#anime-community-comment-section"))
                    })(a)) {
                    if (vc.match(a)) return a.preventDefault(), void r();
                    if (gc.match(a)) return a.preventDefault(), void window.dispatchEvent(new Event("global-shortcuts:toggle-shortcuts-popup"));
                    if (!fc.match(a)) return yc.match(a) ? (a.preventDefault(), void window.dispatchEvent(new Event("global-shortcuts:focus-search"))) : bc.match(a) ? (a.preventDefault(), window.dispatchEvent(new Event("global-shortcuts:open-notifications")), void window.dispatchEvent(new Event("global-shortcuts:close-sidemenu"))) : wc.match(a) ? (a.preventDefault(), window.dispatchEvent(new Event("global-shortcuts:open-sidemenu")), void window.dispatchEvent(new Event("global-shortcuts:close-notifications"))) : Ec.match(a) ? (a.preventDefault(), void window.dispatchEvent(new Event("global-shortcuts:watch-next"))) : Ac.match(a) ? (a.preventDefault(), void window.dispatchEvent(new Event("global-shortcuts:watch-prev"))) : void 0;
                    "/profile/settings" !== t.pathname && (a.preventDefault(), e("/profile/settings"))
                }
            };
            return document.addEventListener("keydown", a), () => document.removeEventListener("keydown", a)
        }, [e, t.pathname, r]), null
    },
    Sc = he("div")({
        name: "PopUp",
        class: "pbbomq0",
        propsAsIs: !1
    }),
    xc = he("div")({
        name: "Header",
        class: "hm7rb0x",
        propsAsIs: !1
    }),
    Ic = he("button")({
        name: "CloseButton",
        class: "c1jqu3md",
        propsAsIs: !1
    }),
    Tc = he("div")({
        name: "ScrollableContent",
        class: "s17vwety",
        propsAsIs: !1
    }),
    Cc = he("div")({
        name: "Container",
        class: "c1bpelud",
        propsAsIs: !1
    }),
    kc = he("div")({
        name: "SectionTitle",
        class: "s1yj5rqc",
        propsAsIs: !1
    }),
    Oc = he("table")({
        name: "Table",
        class: "tkc7lk3",
        propsAsIs: !1
    }),
    Rc = he("td")({
        name: "TableCell",
        class: "t1fwsqnv",
        propsAsIs: !1
    }),
    Nc = he(Rc)({
        name: "Column1",
        class: "c1t5xtu3",
        propsAsIs: !0
    }),
    Lc = he(Rc)({
        name: "Column2",
        class: "cmqu3p6",
        propsAsIs: !0
    }),
    Pc = he("kbd")({
        name: "Key",
        class: "kq6am29",
        propsAsIs: !1
    }),
    Dc = ({
        onClose: e,
        isVisible: t
    }) => {
        const r = [{
                title: "Global / App",
                items: [{
                    description: "Open Shortcuts",
                    keys: gc.label
                }, {
                    description: "Open Settings",
                    keys: fc.label
                }, {
                    description: "Focus Search",
                    keys: `${yc.primaryLabel} / ${yc.alternateLabel}`
                }, {
                    description: "Open Notifications",
                    keys: bc.label
                }, {
                    description: "Open Side Menu",
                    keys: wc.label
                }, {
                    description: "Toggle Theme",
                    keys: vc.label
                }]
            }, {
                title: "Watching / Episodes",
                items: [{
                    description: "Previous Episode",
                    keys: "[Shift+P or B]"
                }, {
                    description: "Next Episode",
                    keys: "[Shift+N]"
                }]
            }, {
                title: "Player Controls",
                items: [{
                    description: "Play/Pause Toggle",
                    keys: "K / Space"
                }, {
                    description: "Seek Backward 10 Seconds",
                    keys: "J"
                }, {
                    description: "Seek Forward 10 Seconds",
                    keys: "L"
                }, {
                    description: "Toggle Fullscreen",
                    keys: "F"
                }, {
                    description: "Toggle Theater Mode",
                    keys: "T"
                }, {
                    description: "Toggle Mute",
                    keys: "M"
                }, {
                    description: "Screenshot Player",
                    keys: "[Shift+S]"
                }, {
                    description: "Skip Intro/Outro (otherwise skip 85s)",
                    keys: "[Shift+⏎]"
                }, {
                    description: "Increase Volume",
                    keys: "↑"
                }, {
                    description: "Decrease Volume",
                    keys: "↓"
                }, {
                    description: "Seek Forward 5 Seconds",
                    keys: "→"
                }, {
                    description: "Seek Backward 5 Seconds",
                    keys: "←"
                }, {
                    description: "Increase Playback Speed",
                    keys: ","
                }, {
                    description: "Decrease Playback Speed",
                    keys: "."
                }, {
                    description: "Jump to Percentage (0-90%)",
                    keys: "0-9"
                }]
            }],
            a = e => {
                const t = [],
                    r = e => {
                        const t = e.trim(),
                            r = t.toLowerCase();
                        return "cmd" === r || "command" === r || "⌘" === t ? "⌘" : "ctrl" === r || "control" === r || "⌃" === t ? "⌃" : "shift" === r || "⇧" === t ? "⇧" : t
                    };
                return e.split(/(\[[^\]]+\])/).filter(Boolean).forEach((e, a) => {
                    if (e.startsWith("[") && e.endsWith("]")) {
                        e.slice(1, -1).split("+").map(e => e.trim()).filter(Boolean).forEach((e, n) => {
                            if (n > 0 && t.push($.jsx("span", {
                                    style: {
                                        margin: "0 0.2rem"
                                    },
                                    children: "+"
                                }, `plus-${a}-${n}`)), "/" === e) t.push($.jsx(Pc, {
                                children: "/"
                            }, `key-${a}-${n}`));
                            else if (e.includes("/")) {
                                const s = e.split("/").map(e => e.trim()).filter(Boolean);
                                s.forEach((e, i) => {
                                    t.push($.jsx(Pc, {
                                        children: r(e)
                                    }, `key-${a}-${n}-${i}`)), i < s.length - 1 && t.push($.jsx("span", {
                                        style: {
                                            margin: "0 0.2rem"
                                        },
                                        children: "/"
                                    }, `slash-${a}-${n}-${i}`))
                                })
                            } else t.push($.jsx(Pc, {
                                children: r(e)
                            }, `key-${a}-${n}`))
                        })
                    } else {
                        e.split(/(\s*\/\s*|\s+or\s+)/i).filter(Boolean).forEach((e, n) => {
                            const s = e.trim();
                            s && ("or" === s.toLowerCase() || "/" === s ? t.push($.jsx("span", {
                                style: {
                                    margin: "0 0.2rem"
                                },
                                children: "or" === s.toLowerCase() ? "or" : "/"
                            }, `sep-${a}-${n}`)) : t.push($.jsx(Pc, {
                                children: r(s)
                            }, `keytext-${a}-${n}`)))
                        })
                    }
                }), t
            };
        return $.jsx(Ki, {
            isVisible: t,
            onClick: e,
            children: $.jsxs(Sc, {
                onClick: e => e.stopPropagation(),
                children: [$.jsxs(xc, {
                    children: [$.jsxs("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            fontWeight: "bold"
                        },
                        children: [$.jsx(j, {}), " Keyboard Shortcuts"]
                    }), $.jsx(Ic, {
                        onClick: e,
                        children: $.jsx(o, {
                            size: "1rem"
                        })
                    })]
                }), $.jsx(Tc, {
                    children: $.jsx(Cc, {
                        children: r.map((e, t) => $.jsxs("div", {
                            children: [$.jsx(kc, {
                                children: e.title
                            }), $.jsx(Oc, {
                                children: $.jsx("tbody", {
                                    children: e.items.map((e, r) => $.jsxs("tr", {
                                        children: [$.jsx(Nc, {
                                            children: e.description
                                        }), $.jsx(Lc, {
                                            children: a(e.keys)
                                        })]
                                    }, `${t}-${r}`))
                                })
                            })]
                        }, t))
                    })
                })]
            })
        })
    },
    jc = () => {
        const [e, t] = U.useState(!1);
        U.useEffect(() => {
            const e = () => t(e => !e);
            return window.addEventListener("global-shortcuts:toggle-shortcuts-popup", e), () => {
                window.removeEventListener("global-shortcuts:toggle-shortcuts-popup", e)
            }
        }, []);
        return $.jsx("div", {
            className: "App",
            children: $.jsx(Dc, {
                onClose: () => t(!e),
                isVisible: e
            })
        })
    };

function Mc() {
    return $.jsxs("div", {
        className: "shell",
        children: [$.jsx(hc, {}), $.jsx(jc, {}), $.jsx(_c, {}), $.jsx(q, {
            getKey: e => {
                const {
                    pathname: t,
                    search: r,
                    key: a
                } = e, n = t.match(/^\/watch\/\d+(?:\/[^/]+)?/);
                return n ? n[0] : t + r || a
            }
        }), $.jsx("div", {
            className: "otc",
            children: $.jsx(Y, {})
        }), $.jsx(Li, {}), $.jsx(mc, {}), $.jsx(pc, {
            scope: "app"
        })]
    })
}
pe();
const Uc = he("div")({
        name: "Container",
        class: "cxysrcj",
        propsAsIs: !1
    }),
    Hc = he("h1")({
        name: "Title",
        class: "t1l9mtna",
        propsAsIs: !1
    }),
    $c = he("p")({
        name: "Message",
        class: "mg5eb1n",
        propsAsIs: !1
    }),
    Bc = he("p")({
        name: "Meta",
        class: "m7nbpt0",
        propsAsIs: !1
    }),
    Kc = he("div")({
        name: "Actions",
        class: "a1xnpian",
        propsAsIs: !1
    });

function zc() {
    const e = J();
    U.useEffect(() => {
        const t = "miruro:once-reload";
        if (function(e) {
                const t = e,
                    r = String(t?.message || t?.reason || ""),
                    a = String(t?.name || ""),
                    n = String(t?.stack || "");
                return /ChunkLoadError|Loading chunk|Unable to preload CSS|preload|CSS chunk|dynamically imported module/i.test(`${r} ${a} ${n}`)
            }(e) && !sessionStorage.getItem(t)) {
            try {
                sessionStorage.setItem(t, "1")
            } catch {}
            location.reload()
        }
    }, [e]);
    let t, r = "Something went wrong",
        a = "Please try again.";
    Z(e) ? (t = e.status, r = e.statusText || r, a = e.data && (e.data.message || e.data) || a) : e?.message && (a = String(e.message));
    return $.jsxs(Uc, {
        children: [$.jsx(Hc, {
            children: r
        }), $.jsx($c, {
            children: a
        }), t && $.jsxs(Bc, {
            children: ["Status: ", t]
        }), $.jsxs(Kc, {
            children: [$.jsx("button", {
                onClick: () => location.reload(),
                children: "Reload"
            }), $.jsx(G, {
                to: "/",
                children: "Go Home"
            })]
        }), !1]
    })
}
const Fc = new Set(["og:title", "og:description", "og:image", "og:url", "twitter:title", "twitter:description", "description"]);
const Wc = H.lazy(() => M(() => import("./Home-BdLp9agE.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32]))),
    Gc = H.lazy(() => M(() => import("./Search-Dnsiuw-4.js"), __vite__mapDeps([33, 1, 2, 3, 4, 5, 17, 12, 13, 14, 8, 11, 15, 16, 18, 19, 20, 21, 22, 23, 24, 28, 31, 34]))),
    Vc = H.lazy(() => M(() => import("./Info-BeAYduBr.js"), __vite__mapDeps([35, 1, 2, 3, 4, 5, 7, 36, 31, 17, 8, 11, 28, 37, 22, 14, 15, 16, 18, 19, 20, 23, 10, 38]))),
    qc = H.lazy(() => M(() => import("./Watch-BIJWtPJW.js"), __vite__mapDeps([39, 1, 2, 29, 3, 4, 5, 11, 16, 17, 18, 19, 8, 20, 30, 36, 31, 28, 37, 10, 40]))),
    Yc = H.lazy(() => M(() => import("./Trending-CJxdobDX.js"), __vite__mapDeps([41, 1, 2, 3, 4, 5, 31, 13, 14, 8, 11, 15, 16, 17, 18, 19, 20, 21, 25, 26, 28, 42]))),
    Jc = H.lazy(() => M(() => import("./History-C33MbKm8.js"), __vite__mapDeps([43, 1, 2, 6, 3, 4, 5, 7, 8, 9, 17, 25, 26, 44, 45, 28, 31, 46]))),
    Zc = H.lazy(() => M(() => import("./AiringSchedule-Cg7S3J1-.js"), __vite__mapDeps([47, 1, 2, 3, 4, 5, 11, 8, 31, 27, 28, 48]))),
    Qc = H.lazy(() => M(() => import("./Profile-Cm_iiHpF.js"), __vite__mapDeps([49, 1, 2, 3, 4, 5, 16, 17, 18, 44, 45, 8, 28, 31, 50]))),
    Xc = H.lazy(() => M(() => import("./Donate-BOcYDn6s.js"), __vite__mapDeps([51, 1, 2, 3, 4, 5, 31, 52]))),
    ed = H.lazy(() => M(() => import("./Callback-DRmUQns3.js"), __vite__mapDeps([53, 1, 2, 3, 4, 5, 8, 28, 31, 54]))),
    td = H.lazy(() => M(() => import("./404-DZX33361.js"), __vite__mapDeps([55, 1, 2, 3, 4, 5, 56]))),
    rd = Q([{
        path: "/",
        element: $.jsx(Mc, {}),
        errorElement: $.jsx(zc, {}),
        children: [{
            index: !0,
            element: $.jsx(Wc, {})
        }, {
            path: "search",
            element: $.jsx(gi, {
                validateResultAll: pi.searchResult,
                children: $.jsx(Gc, {})
            })
        }, {
            path: "info",
            element: $.jsx(gi, {
                paramName: "id",
                validate: pi.info,
                children: $.jsx(Vc, {})
            })
        }, {
            path: "info/:id",
            element: $.jsx(gi, {
                paramName: "id",
                validate: pi.info,
                children: $.jsx(Vc, {})
            })
        }, {
            path: "info/:id/:slug",
            element: $.jsx(gi, {
                paramName: "id",
                validate: pi.info,
                children: $.jsx(Vc, {})
            })
        }, {
            path: "watch",
            element: $.jsx(gi, {
                validateAll: pi.watch,
                children: $.jsx(qc, {})
            })
        }, {
            path: "watch/:id",
            element: $.jsx(gi, {
                validateAll: pi.watch,
                children: $.jsx(qc, {})
            })
        }, {
            path: "watch/:id/:episode",
            element: $.jsx(gi, {
                validateAll: pi.watch,
                children: $.jsx(qc, {})
            })
        }, {
            path: "watch/:id/:slug",
            element: $.jsx(gi, {
                validateAll: pi.watch,
                children: $.jsx(qc, {})
            })
        }, {
            path: "watch/:id/:slug/:episode",
            element: $.jsx(gi, {
                validateAll: pi.watch,
                children: $.jsx(qc, {})
            })
        }, {
            path: "trending",
            element: $.jsx(Yc, {})
        }, {
            path: "history",
            element: $.jsx(Jc, {})
        }, {
            path: "schedule",
            element: $.jsx(Zc, {})
        }, {
            path: "airing-schedule",
            element: $.jsx(ee, {
                to: "/schedule"
            })
        }, {
            path: "profile",
            element: $.jsx(Qc, {})
        }, {
            path: "profile/settings",
            element: $.jsx(Qc, {})
        }, {
            path: "donate",
            element: $.jsx(Xc, {})
        }, {
            path: "callback",
            element: $.jsx(ed, {})
        }, {
            path: "home",
            element: $.jsx(ee, {
                to: "/"
            })
        }, {
            path: "settings",
            element: $.jsx(ee, {
                to: "/profile/settings"
            })
        }, {
            path: "*",
            element: $.jsx(td, {})
        }]
    }]);
! function() {
    if ("undefined" == typeof document) return;
    const e = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function(t, r) {
        if ("META" === this.tagName && "content" === t) {
            const e = this.getAttribute("property") || this.getAttribute("name");
            if (e && Fc.has(e)) return
        }
        return e.call(this, t, r)
    }
}();
K.createRoot(document.getElementById("root")).render($.jsx(U.StrictMode, {
    children: $.jsx(Ne, {
        children: $.jsx(Ce, {
            children: $.jsx(ci, {
                children: $.jsx(X, {
                    router: rd
                })
            })
        })
    })
}));
export {
    yi as $, ni as A, st as B, fe as C, No as D, Po as E, Al as F, ot as G, Cl as H, Di as I, kl as J, $s as K, El as L, qs as M, tt as N, Ki as O, ge as P, bi as Q, Le as R, Ee as S, Ie as T, ko as U, Dc as V, Oo as W, co as X, vi as Y, Do as Z, pc as _, Lo as a, me as a0, Xs as a1, ei as a2, Zs as a3, Qs as a4, Te as a5, Ro as a6, Jl as a7, Js as a8, Tl as a9, ai as aa, Vo as ab, qo as ac, Yo as ad, Zo as ae, Xo as af, el as ag, tl as ah, ol as ai, rl as aj, al as ak, nl as al, ll as am, sl as an, il as ao, Wo as ap, Go as aq, Qo as ar, cl as as, dl as at, Co as au, Jo as av, hl as aw, ul as ax, Ol as ay, lt as az, so as b, ec as c, Xl as d, be as e, Zl as f, Ql as g, Ws as h, Gs as i, Hs as j, Fs as k, Bs as l, zs as m, Vs as n, Ys as o, Ks as p, tc as q, io as r, xe as s, uo as t, ho as u, To as v, hi as w, mi as x, no as y, We as z
};