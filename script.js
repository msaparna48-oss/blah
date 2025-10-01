// Extracted from original HTML inline <script> blocks
if (!window.Intl || !window.Intl.Segmenter) {
            (function() {
                var script = document.createElement('script');
                script.src = 'https://static.parastorage.com/unpkg/@formatjs/intl-segmenter@11.7.10/polyfill.iife.js';
                document.head.appendChild(script);
            })();
        }

(function() {
            var noop = function noop() {};
            if ("performance" in window === false) {
                window.performance = {};
            }
            window.performance.mark = performance.mark || noop;
            window.performance.measure = performance.measure || noop;
            if ("now" in window.performance === false) {
                var nowOffset = Date.now();
                if (performance.timing && performance.timing.navigationStart) {
                    nowOffset = performance.timing.navigationStart;
                }
                window.performance.now = function now() {
                    return Date.now() - nowOffset;
                };
            }
        })();

(function() {
            var now = Date.now()
            window.initialTimestamps = {
                initialTimestamp: now,
                initialRequestTimestamp: Math.round(performance.timeOrigin ? performance.timeOrigin : now - performance.now())
            }

            window.thunderboltTag = "libs-releases-GA-local"
            window.thunderboltVersion = "1.16350.0"
        })();

{
            "fleetConfig": {
                "fleetName": "wix-thunderbolt",
                "type": "GA",
                "code": 0
            },
            "mode": {
                "qa": false,
                "enableTestApi": false,
                "debug": false,
                "ssrIndicator": false,
                "ssrOnly": false,
                "siteAssetsFallback": "enable",
                "versionIndicator": false
            },
            "componentsLibrariesTopology": [{
                "artifactId": "editor-elements",
                "namespace": "wixui",
                "url": "https:\/\/static.parastorage.com\/services\/editor-elements\/1.14399.0"
            }, {
                "artifactId": "editor-elements",
                "namespace": "dsgnsys",
                "url": "https:\/\/static.parastorage.com\/services\/editor-elements\/1.14399.0"
            }],
            "siteFeaturesConfigs": {
                "sessionManager": {
                    "isRunningInDifferentSiteContext": false
                }
            },
            "language": {
                "userLanguage": "en"
            },
            "siteAssets": {
                "clientTopology": {
                    "mediaRootUrl": "https:\/\/static.wixstatic.com",
                    "staticMediaUrl": "https:\/\/static.wixstatic.com\/media",
                    "moduleRepoUrl": "https:\/\/static.parastorage.com\/unpkg",
                    "fileRepoUrl": "https:\/\/static.parastorage.com\/services",
                    "viewerAppsUrl": "https:\/\/viewer-apps.parastorage.com",
                    "siteAssetsUrl": "https:\/\/siteassets.parastorage.com",
                    "pageJsonServerUrls": ["https:\/\/pages.parastorage.com", "https:\/\/staticorigin.wixstatic.com", "https:\/\/fallback.wix.com\/wix-html-editor-pages-webapp\/page"],
                    "pathOfTBModulesInFileRepoForFallback": "wix-thunderbolt\/dist\/"
                }
            },
            "siteFeatures": ["appMonitoring", "assetsLoader", "businessLogger", "captcha", "clickHandlerRegistrar", "commonConfig", "componentsLoader", "componentsRegistry", "consentPolicy", "cyclicTabbing", "domStore", "environmentWixCodeSdk", "environment", "lightbox", "locationWixCodeSdk", "mpaNavigation", "navigationManager", "navigationPhases", "ooi", "pages", "panorama", "renderer", "reporter", "routerFetch", "router", "scrollRestoration", "seoWixCodeSdk", "seo", "sessionManager", "siteMembersWixCodeSdk", "siteMembers", "siteScrollBlocker", "siteWixCodeSdk", "speculationRules", "ssrCache", "stores", "structureApi", "thunderboltInitializer", "tpaCommons", "translations", "usedPlatformApis", "warmupData", "windowMessageRegistrar", "windowWixCodeSdk", "wixCustomElementComponent", "wixEmbedsApi", "componentsReact", "platform"],
            "site": {
                "externalBaseUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                "isSEO": false
            },
            "media": {
                "staticMediaUrl": "https:\/\/static.wixstatic.com\/media",
                "mediaRootUrl": "https:\/\/static.wixstatic.com\/",
                "staticVideoUrl": "https:\/\/video.wixstatic.com\/"
            },
            "requestUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
            "rollout": {
                "siteAssetsVersionsRollout": false,
                "isDACRollout": 0,
                "isTBRollout": false
            },
            "commonConfig": {
                "brand": "wix",
                "host": "VIEWER",
                "bsi": "",
                "consentPolicy": {},
                "consentPolicyHeader": {},
                "siteRevision": "85",
                "renderingFlow": "NONE",
                "language": "en",
                "locale": "en-in"
            },
            "interactionSampleRatio": 0.01,
            "dynamicModelUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol\/_api\/v2\/dynamicmodel",
            "accessTokensUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol\/_api\/v1\/access-tokens",
            "isExcludedFromSecurityExperiments": false,
            "experiments": {
                "specs.thunderbolt.hardenFetchAndXHR": true
            }
        }

window.viewerModel = JSON.parse(document.getElementById('wix-essential-viewer-model').textContent)

window.commonConfig = viewerModel.commonConfig

(() => {
            "use strict";
            const e = e => "string" == typeof e ? decodeURIComponent(e).toLowerCase().trimStart() : e,
                o = "client-session-bind",
                t = new Set([o, "client-binding", "svSession", "smSession", "server-session-bind", "wixSession2"].map(e => e.toLowerCase())),
                i = Object.getOwnPropertyDescriptor(Document.prototype, "cookie"),
                n = (e = "") => `${o}=; ${e} max-age=0; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT`,
                r = o => {
                    const i = "string" == typeof o ? o.split("=")[0].trim() : o.name,
                        n = e(i).toLowerCase();
                    return t.has(n)
                },
                s = e => {
                    let o;
                    return o = "string" == typeof e ? e.split(";").map(e => e.trim()) : e, o.filter(e => !r(e))
                },
                l = "tbReady",
                a = "security_overrideGlobals",
                {
                    experiments: c,
                    siteFeaturesConfigs: d,
                    accessTokensUrl: g
                } = window.viewerModel,
                b = g,
                u = {},
                m = (() => {
                    const e = document.cookie.split(";").map(e => e.trim()).filter(e => e ? .startsWith(o))[0] ? .split("=")[1];
                    return (() => {
                        const e = `domain=${location.hostname};`,
                            o = n(),
                            t = n(e);
                        i.set.call(document, o), i.set.call(document, t)
                    })(), e
                })();
            m && (u["client-binding"] = m);
            let h = fetch;
            addEventListener(l, function e(o) {
                const {
                    logger: t
                } = o.detail;
                try {
                    window.tb.init({
                        fetch: h,
                        fetchHeaders: u
                    })
                } catch (e) {
                    const o = new Error("TB003");
                    t.meter(`${a}_${o.message}`, {
                        paramsOverrides: {
                            errorType: a,
                            eventString: o.message
                        }
                    }), window ? .viewerModel ? .mode.debug && console.error(e)
                } finally {
                    removeEventListener(l, e), h = fetch
                }
            }), c["specs.thunderbolt.hardenFetchAndXHR"] || (window.fetchDynamicModel = () => d.sessionManager.isRunningInDifferentSiteContext ? Promise.resolve({}) : fetch(b, {
                credentials: "same-origin",
                headers: u
            }).then(function(e) {
                if (!e.ok) throw new Error(`[${e.status}]${e.statusText}`);
                return e.json()
            }), window.dynamicModelPromise = window.fetchDynamicModel()), Object.defineProperty(document, "cookie", {
                get() {
                    const e = i.get.call(document);
                    return s(e).join("; ")
                },
                set(o) {
                    const n = e(o.split(";")[0]);
                    [...t].every(e => !n ? .startsWith(e.toLowerCase())) && i.set.call(document, o)
                },
                enumerable: !0,
                configurable: !1
            }), (() => {
                if (!globalThis.cookieStore) return;
                const e = globalThis.cookieStore.get.bind(globalThis.cookieStore),
                    o = globalThis.cookieStore.getAll.bind(globalThis.cookieStore),
                    i = globalThis.cookieStore.set.bind(globalThis.cookieStore),
                    n = globalThis.cookieStore.delete.bind(globalThis.cookieStore);
                Object.defineProperty(globalThis.CookieStore.prototype, "get", {
                    value: async o => t.has(o.toLowerCase()) ? null : e.call(void 0, o),
                    enumerable: !0,
                    configurable: !1
                }), Object.defineProperty(globalThis.CookieStore.prototype, "getAll", {
                    value: async () => {
                        const e = await o.call(void 0);
                        return s(e)
                    },
                    enumerable: !0,
                    configurable: !1
                }), Object.defineProperty(globalThis.CookieStore.prototype, "set", {
                    value: async (...e) => {
                        const o = 1 === e.length ? e[0].name : e[0];
                        if (!r(o)) return i.call(void 0, ...e)
                    },
                    enumerable: !0,
                    configurable: !1
                }), Object.defineProperty(globalThis.CookieStore.prototype, "delete", {
                    value: async (...e) => {
                        const o = 1 === e.length ? e[0].name : e[0];
                        if (!r(o)) return n.call(void 0, ...e)
                    },
                    enumerable: !0,
                    configurable: !1
                })
            })()
        })();
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/handleAccessTokens.inline.9b374162.bundle.min.js.map

(() => {
            "use strict";
            const {
                ownKeys: e
            } = Reflect, t = ["toString", "toLocaleString", "valueOf"], r = (r, o) => {
                const n = o[r];
                if (!n) return;
                let i = !1;
                try {
                    const e = Object.getOwnPropertyDescriptor(o, r);
                    e && (i = e.enumerable || !1)
                } catch (e) {
                    console.warn(`Failed to get property descriptor for key "${r}":`, e)
                }
                globalThis.defineStrictProperty(r, n, o, i);
                const c = n ? .prototype;
                if (c) {
                    const e = Object.getOwnPropertyDescriptors(c);
                    Object.keys(e).forEach(r => {
                        const o = e[r];
                        o && ((e, r, o) => {
                            if ("constructor" !== r && "value" in o && o.configurable && !t.includes(String(r))) {
                                const {
                                    value: t,
                                    enumerable: n,
                                    get: i,
                                    set: c
                                } = o, s = {
                                    enumerable: n,
                                    configurable: !1,
                                    ...t ? {
                                        value: t,
                                        writable: !1
                                    } : {
                                        get: i,
                                        set: c
                                    }
                                };
                                Object.defineProperty(e, r, s)
                            }
                        })(c, r, o)
                    })
                }
                e(n).forEach(e => {
                    const t = Object.getOwnPropertyDescriptor(n, e);
                    t && (t.writable || t.configurable) && globalThis.defineStrictProperty(e.toString(), n[e], n, t.enumerable)
                })
            }, o = e => "string" == typeof e ? decodeURIComponent(e).toLowerCase().trimStart() : e, n = (e, t, r, o) => {
                (e => e ? .set && e ? .get && "function" == typeof e.set && "function" == typeof e.get && !e.get.toString().includes("[native code]") && !e.set.toString().includes("[native code]"))(t) ? Object.defineProperty(r || globalThis, e, {
                    get: t.get,
                    set: t.set,
                    configurable: !1,
                    enumerable: o || !1
                }): Object.defineProperty(r || globalThis, e, {
                    value: t,
                    writable: !1,
                    configurable: !1,
                    enumerable: o || !1
                })
            }, i = () => {
                const e = globalThis.open,
                    t = document.open,
                    r = (t, r, o) => {
                        const n = "string" != typeof t,
                            i = e.call(window, t, r, o);
                        return n || ((c = t).startsWith("//") && /(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]/g.test(`${location.protocol}:${c}`) && (c = `${location.protocol}${c}`), !c.startsWith("http") || new URL(c).hostname === location.hostname) ? {} : i;
                        var c
                    };
                defineStrictProperty("open", r, globalThis, !0), defineStrictProperty("open", (e, o, n) => e ? r(e, o, n) : t.call(document, e, o, n), document, !0)
            }, c = document.createElement, s = (e, t) => {
                const r = c.call(document, e, t),
                    n = Element.prototype.setAttribute,
                    i = Element.prototype.setAttributeNS;
                if ("iframe" === o(e)) {
                    globalThis.defineStrictProperty("srcdoc", {
                        get: () => {},
                        set: () => {
                            console.error("`srcdoc` is not allowed in iframe elements.")
                        }
                    }, r, !1);
                    const e = function(e, t) {
                            "srcdoc" !== e.toLowerCase() ? n.call(r, e, t) : console.error("`srcdoc` attribute is not allowed to be set.")
                        },
                        t = function(e, t, o) {
                            "srcdoc" !== t.toLowerCase() ? i.call(r, e, t, o) : console.error("`srcdoc` attribute is not allowed to be set.")
                        };
                    r.setAttribute = e, r.setAttributeNS = t
                }
                return r
            }, a = "client-binding", l = "security_overrideGlobals", d = ["/_api/v1/access-tokens", "/_api/v2/dynamicmodel", "/_api/one-app-session-web/v3/businesses"], p = e => (e instanceof Headers ? e.forEach((t, r) => {
                decodeURIComponent(r).toLowerCase() === a && e.delete(r)
            }) : Object.keys(e).forEach(t => {
                decodeURIComponent(t).toLowerCase() === a && delete e[t]
            }), e), u = e => {
                let t = !0;
                const r = (e => {
                        let t, r;
                        if (globalThis.Request && e instanceof Request) t = e.url;
                        else {
                            if ("function" != typeof e ? .toString) throw new Error("Unsupported type for url");
                            t = e.toString()
                        }
                        try {
                            return new URL(t).pathname
                        } catch (e) {
                            return r = t.replace(/#.+/gi, "").split("?").shift(), r.startsWith("/") ? r : `/${r}`
                        }
                    })(e),
                    n = o(r);
                return d.some(e => n.includes(e)) && (t = !1), t
            }, f = (e = globalThis) => {
                const t = fetch;
                e.defineStrictProperty("fetch", function() {
                    const r = (o = arguments, globalThis.Request && o[0] instanceof Request && o[0] ? .headers ? p(o[0].headers) : o[1] ? .headers && p(o[1].headers), o);
                    var o;
                    return u(arguments[0]) ? t.apply(e, Array.from(r)) : new Promise((e, t) => {
                        const r = new Error("TB002");
                        window.fedops ? .interactionStarted(r, l), t(r)
                    })
                })
            };
            performance.mark("overrideGlobals started");
            const {
                isExcludedFromSecurityExperiments: g,
                experiments: b
            } = window.viewerModel, m = !g && b["specs.thunderbolt.securityExperiments"];
            try {
                ((e = globalThis) => {
                    Object.defineProperty(e, "defineStrictProperty", {
                        value: n,
                        writable: !1,
                        enumerable: !1,
                        configurable: !1
                    })
                })(), i(), m && globalThis.defineStrictProperty("createElement", s, document, !0), b["specs.thunderbolt.hardenFetchAndXHR"] && m && (f(), ((e = globalThis) => {
                    const t = XMLHttpRequest;

                    function r() {
                        const e = new t,
                            r = e.open,
                            o = e.setRequestHeader;
                        return e.open = function() {
                            if (arguments.length < 2 || u(arguments[1])) return r.apply(e, Array.from(arguments)); {
                                const e = new Error("TB002");
                                throw window.fedops ? .interactionStarted(e, l), e
                            }
                        }, e.setRequestHeader = function(t, r) {
                            decodeURIComponent(t).toLowerCase() !== a && o.call(e, t, r)
                        }, e
                    }
                    Object.keys(t).forEach(e => {
                        r[e] = t[e]
                    }), e.defineStrictProperty("XMLHttpRequest", r)
                })()), (() => {
                    if (navigator && "serviceWorker" in navigator) navigator.serviceWorker.register = () => console.log("Service worker registration is not allowed"), Promise.resolve()
                })(), (e => {
                    let t = [],
                        o = [];
                    o = o.concat(["TextEncoder", "TextDecoder"]), e && (o = o.concat(["XMLHttpRequestEventTarget", "EventTarget"])), o = o.concat(["URL", "JSON"]), e && (t = t.concat(["addEventListener", "removeEventListener"])), t = t.concat(["encodeURI", "encodeURIComponent", "decodeURI", "decodeURIComponent"]), o = o.concat(["String", "Number"]), e && o.push("Object"), o = o.concat(["Reflect"]), t.forEach(e => {
                        Object.freeze(globalThis[e]), ["addEventListener", "removeEventListener"].includes(e) && globalThis.defineStrictProperty(e, document[e], document, !0), globalThis.defineStrictProperty(e, globalThis[e], globalThis, !0)
                    }), o.forEach(e => {
                        r(e, globalThis)
                    })
                })(m), m && (defineStrictProperty("preventStringArgument", (e, t, r) => {
                    const o = r || globalThis,
                        n = o[e];
                    defineStrictProperty(e, function() {
                        const r = Array.from(arguments);
                        if ("string" != typeof r[t]) return n.apply(o, r);
                        console.warn(`Calling ${e} with a String Argument at index ${t} is not allowed`)
                    }, o)
                }), preventStringArgument("setTimeout", 0), preventStringArgument("setInterval", 0))
            } catch (e) {
                window ? .viewerModel ? .mode.debug && console.error(e);
                const t = new Error("TB006");
                window.fedops ? .reportError(t, "security_overrideGlobals"), window.Sentry ? window.Sentry.captureException(t) : globalThis.defineStrictProperty("sentryBuffer", [t], window, !1)
            }
            performance.mark("overrideGlobals ended")
        })();
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/overrideGlobals.inline.68e65733.bundle.min.js.map

window.commonConfig = viewerModel.commonConfig





[]

{
            "namedChunks": []
        }

[]

{
            "namedChunks": []
        }

[1693, 8455, 778, 7017]

{
            "namedChunks": ["form-app-header", "form-app-wix-ricos-viewer", "form-app-text-area"]
        }

var bodyCacheable = true;

        var exclusionReason = {
            "shouldRender": true,
            "forced": false
        };
        var ssrInfo = {
            "cacheExclusionReason": "",
            "renderBodyTime": 2725,
            "renderTimeStamp": 1759291747701
        }





if (window.ResizeObserver &&
            (!window.PerformanceObserver || !PerformanceObserver.supportedEntryTypes || PerformanceObserver.supportedEntryTypes.indexOf('paint') === -1)) {
            new ResizeObserver(function(entries, observer) {
                entries.some(function(entry) {
                    var contentRect = entry.contentRect;
                    if (contentRect.width > 0 && contentRect.height > 0) {
                        requestAnimationFrame(function(now) {
                            window.wixFirstPaint = now;
                            dispatchEvent(new CustomEvent('wixFirstPaint'));
                        });
                        observer.disconnect();
                        return true;
                    }
                });
            }).observe(document.body);
        }

{
            "data": {
                "site": {
                    "metaSiteId": "a67fa2d8-2b2a-42b7-9db8-139b5b3e5995",
                    "userId": "e841826c-2b18-4d19-bc7a-bba8bee5422c",
                    "siteId": "37bceed9-a1db-43ad-b134-07be825b0b36",
                    "externalBaseUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                    "siteRevision": 85,
                    "siteType": "UGC",
                    "dc": "uw2-pub-1",
                    "isResponsive": false,
                    "editorName": "Unknown",
                    "sessionId": "8cee2227-58c6-48fa-875f-3750d436d672",
                    "isSEO": false,
                    "appNameForBiEvents": "thunderbolt"
                },
                "rollout": {
                    "siteAssetsVersionsRollout": false,
                    "isDACRollout": 0,
                    "isTBRollout": false
                },
                "fleetConfig": {
                    "fleetName": "wix-thunderbolt",
                    "type": "GA",
                    "code": 0
                },
                "requestUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                "isInSEO": false,
                "platformOnSite": true
            }
        }

window.fedops = JSON.parse(document.getElementById('wix-fedops').textContent)

(() => {
            "use strict";
            const e = "unknown",
                r = r => {
                    const t = (o = r.cache, s = r.varnish, `${o||e},${s||e}`);
                    var o, s;
                    return {
                        caching: t,
                        isCached: t.includes("hit"),
                        ...r.microPop ? {
                            microPop: r.microPop
                        } : {}
                    }
                },
                t = (t, o) => {
                    const s = (e => {
                        let r;
                        try {
                            r = e()
                        } catch (e) {
                            r = []
                        }
                        const t = r.reduce((e, r) => (e[r.name] = r.description, e), {});
                        return {
                            cache: t.cache,
                            varnish: t.varnish,
                            microPop: t.dc
                        }
                    })(o);
                    if (s.cache || s.varnish) return r({
                        cache: s.cache || e,
                        varnish: s.varnish || e,
                        microPop: s.microPop
                    });
                    const n = (r => {
                        const t = r.match(/ssr-caching="?cache[,#]\s*desc=([\w-]+)(?:[,#]\s*varnish=(\w+))?(?:[,#]\s*dc[,#]\s*desc=([\w-]+))?(?:"|;|$)/);
                        return t && t.length ? {
                            cache: t[1],
                            varnish: t[2] || e,
                            microPop: t[3]
                        } : null
                    })(t);
                    return n ? r(n) : {
                        caching: e,
                        isCached: !1
                    }
                };

            function o() {
                return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, e => {
                    const r = 16 * Math.random() | 0;
                    return ("x" === e ? r : 3 & r | 8).toString(16)
                })
            }
            const s = e => {
                let r = !1;
                if (!/\(iP(hone|ad|od);/i.test(window ? .navigator ? .userAgent)) try {
                    r = navigator.sendBeacon(e)
                } catch (e) {}
                r || ((new Image).src = e)
            };
            ! function() {
                const {
                    site: e,
                    rollout: r,
                    fleetConfig: n,
                    requestUrl: i,
                    isInSEO: a,
                    shouldReportErrorOnlyInPanorama: c
                } = window.fedops.data, d = (e => {
                    const {
                        userAgent: r
                    } = e.navigator;
                    return /instagram.+google\/google/i.test(r) ? "" : /bot|google(?!play)|phantom|crawl|spider|headless|slurp|facebookexternal|Lighthouse|PTST|^mozilla\/4\.0$|^\s*$/i.test(r) ? "ua" : ""
                })(window) || (() => {
                    try {
                        if (window.self === window.top) return ""
                    } catch (e) {}
                    return "iframe"
                })() || (() => {
                    if (!Function.prototype.bind) return "bind";
                    const {
                        document: e,
                        navigator: r
                    } = window;
                    if (!e || !r) return "document";
                    const {
                        webdriver: t,
                        userAgent: o,
                        plugins: s,
                        languages: n
                    } = r;
                    if (t) return "webdriver";
                    if (!s || Array.isArray(s)) return "plugins";
                    if (Object.getOwnPropertyDescriptor(s, "0") ? .writable) return "plugins-extra";
                    if (!o) return "userAgent";
                    if (o.indexOf("Snapchat") > 0 && e.hidden) return "Snapchat";
                    if (!n || 0 === n.length || !Object.isFrozen(n)) return "languages";
                    try {
                        throw Error()
                    } catch (e) {
                        if (e instanceof Error) {
                            const {
                                stack: r
                            } = e;
                            if (r && / (\(internal\/)|(\(?file:\/)/.test(r)) return "stack"
                        }
                    }
                    return ""
                })() || (a ? "seo" : ""), p = !!d, {
                    isCached: m,
                    caching: l,
                    microPop: u
                } = t(document.cookie, () => performance.getEntriesByType("navigation")[0].serverTiming || []), w = {
                    WixSite: 1,
                    UGC: 2,
                    Template: 3
                }[e.siteType] || 0, h = e.appNameForBiEvents, {
                    isDACRollout: g,
                    siteAssetsVersionsRollout: f
                } = r, x = g ? 1 : 0, v = f ? 1 : 0, S = 0 === n.code || 1 === n.code ? n.code : null, y = 2 === n.code, I = Date.now() - window.initialTimestamps.initialTimestamp, b = Math.round(performance.now()), {
                    visibilityState: $
                } = document, _ = $, {
                    fedops: O,
                    addEventListener: T,
                    thunderboltVersion: A
                } = window;
                O.apps = O.apps || {}, O.apps[h] = {
                    startLoadTime: b
                }, O.sessionId = e.sessionId, O.vsi = o(), O.is_cached = m, O.phaseStarted = E(28), O.phaseEnded = E(22), performance.mark("[cache] " + l + (u ? " [" + u + "]" : "")), O.reportError = (e, r = "load") => {
                    const t = e ? .reason || e ? .message;
                    t ? (c || k(26, `&errorInfo=${t}&errorType=${r}`), R({
                        error: {
                            name: r,
                            message: t,
                            stack: e ? .stack
                        }
                    })) : e.preventDefault()
                }, T("error", O.reportError), T("unhandledrejection", O.reportError);
                let P = !1;

                function k(r, t = "") {
                    if (i.includes("suppressbi=true")) return;
                    const o = "//frog.wix.com/bolt-performance?src=72&evid=" + r + "&appName=" + h + "&is_rollout=" + S + "&is_company_network=" + y + "&is_sav_rollout=" + v + "&is_dac_rollout=" + x + "&dc=" + e.dc + (u ? "&microPop=" + u : "") + "&is_cached=" + m + "&msid=" + e.metaSiteId + "&session_id=" + window.fedops.sessionId + "&ish=" + p + "&isb=" + p + (p ? "&isbr=" + d : "") + "&vsi=" + window.fedops.vsi + "&caching=" + l + (P ? ",browser_cache" : "") + "&pv=" + _ + "&pn=1&v=" + A + "&url=" + encodeURIComponent(i) + "&st=" + w + `&ts=${I}&tsn=${b}` + t;
                    s(o)
                }

                function R({
                    transaction: r,
                    error: t
                }) {
                    const o = [{
                        fullArtifactId: "com.wixpress.html-client.wix-thunderbolt",
                        componentId: "" + ("Studio" === window.fedops.data.site.editorName ? "wix-studio" : "thunderbolt" + (window.fedops.data.site.isResponsive ? "-responsive" : "")),
                        platform: "viewer",
                        msid: window.fedops.data.site.metaSiteId,
                        sessionId: window.fedops.vsi,
                        sessionTime: Date.now() - window.initialTimestamps.initialTimestamp,
                        logLevel: t ? "ERROR" : "INFO",
                        message: t ? .message ? ? (r ? .name && `${r.name} START`),
                        errorName: t ? .name,
                        errorStack: t ? .stack,
                        transactionName: r ? .name,
                        transactionAction: r && "START",
                        isSsr: !1,
                        dataCenter: e.dc,
                        isCached: !!m,
                        isRollout: !!S,
                        isHeadless: !!p,
                        isDacRollout: !!x,
                        isSavRollout: !!v,
                        isCompanyNetwork: !!y
                    }];
                    try {
                        const e = JSON.stringify({
                            messages: o
                        });
                        return navigator.sendBeacon("https://panorama.wixapps.net/api/v1/bulklog", e)
                    } catch (e) {
                        console.error(e)
                    }
                }

                function E(e) {
                    return (r, t) => {
                        const o = `&name=${r}&duration=${Date.now()-I}`,
                            s = t && t.paramsOverrides ? Object.keys(t.paramsOverrides).map(e => e + "=" + t.paramsOverrides[e]).join("&") : "";
                        k(e, s ? `${o}&${s}` : o)
                    }
                }
                if (T("pageshow", ({
                        persisted: e
                    }) => {
                        e && (P || (P = !0, O.is_cached = !0))
                    }, !0), window.__browser_deprecation__) return;
                const C = document.referrer ? `&document_referrer=${document.referrer}` : "",
                    N = window.sessionStorage.getItem("isMpa"),
                    D = N ? `&isMpa=${N}` : "";
                N && window.sessionStorage.removeItem("isMpa");
                let M = window.sessionStorage.getItem("mpaSessionId");
                M || (M = o(), window.sessionStorage.setItem("mpaSessionId", M)), window.fedops.mpaSessionId = M, k(21, `&platformOnSite=${window.fedops.data.platformOnSite}&mpaSessionId=${M}${C}${D}`), R({
                    transaction: {
                        name: "PANORAMA_COMPONENT_LOAD"
                    }
                })
            }()
        })();
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/sendFedopsLoadStarted.inline.1c036eb1.bundle.min.js.map

if (
            typeof Promise === 'undefined' ||
            typeof Set === 'undefined' ||
            typeof Object.assign === 'undefined' ||
            typeof Array.from === 'undefined' ||
            typeof Symbol === 'undefined'
        ) {
            // send bi in order to detect the browsers in which polyfills are not working
            window.fedops.phaseStarted('missing_polyfills')
        }

(() => {
            "use strict";
            var e, o, r, a, i, t = {},
                n = {};

            function d(e) {
                var o = n[e];
                if (void 0 !== o) return o.exports;
                var r = n[e] = {
                    id: e,
                    loaded: !1,
                    exports: {}
                };
                return t[e].call(r.exports, r, r.exports, d), r.loaded = !0, r.exports
            }
            d.m = t, e = [], d.O = (o, r, a, i) => {
                if (!r) {
                    var t = 1 / 0;
                    for (f = 0; f < e.length; f++) {
                        for (var [r, a, i] = e[f], n = !0, c = 0; c < r.length; c++)(!1 & i || t >= i) && Object.keys(d.O).every(e => d.O[e](r[c])) ? r.splice(c--, 1) : (n = !1, i < t && (t = i));
                        if (n) {
                            e.splice(f--, 1);
                            var s = a();
                            void 0 !== s && (o = s)
                        }
                    }
                    return o
                }
                i = i || 0;
                for (var f = e.length; f > 0 && e[f - 1][2] > i; f--) e[f] = e[f - 1];
                e[f] = [r, a, i]
            }, d.n = e => {
                var o = e && e.__esModule ? () => e.default : () => e;
                return d.d(o, {
                    a: o
                }), o
            }, r = Object.getPrototypeOf ? e => Object.getPrototypeOf(e) : e => e.__proto__, d.t = function(e, a) {
                if (1 & a && (e = this(e)), 8 & a) return e;
                if ("object" == typeof e && e) {
                    if (4 & a && e.__esModule) return e;
                    if (16 & a && "function" == typeof e.then) return e
                }
                var i = Object.create(null);
                d.r(i);
                var t = {};
                o = o || [null, r({}), r([]), r(r)];
                for (var n = 2 & a && e;
                    "object" == typeof n && !~o.indexOf(n); n = r(n)) Object.getOwnPropertyNames(n).forEach(o => t[o] = () => e[o]);
                return t.default = () => e, d.d(i, t), i
            }, d.d = (e, o) => {
                for (var r in o) d.o(o, r) && !d.o(e, r) && Object.defineProperty(e, r, {
                    enumerable: !0,
                    get: o[r]
                })
            }, d.f = {}, d.e = e => Promise.all(Object.keys(d.f).reduce((o, r) => (d.f[r](e, o), o), [])), d.u = e => 671 === e ? "thunderbolt-commons.f74bb82c.bundle.min.js" : 592 === e ? "fastdom.inline.fbeb22f8.bundle.min.js" : 8398 === e ? "custom-element-utils.inline.99b3e2dc.bundle.min.js" : 996 === e ? "render-indicator.inline.94466dbe.bundle.min.js" : 7122 === e ? "version-indicator.inline.3b8bb11b.bundle.min.js" : 507 === e ? "bi-common.inline.0e45a9ad.bundle.min.js" : ({
                34: "FontFaces",
                40: "wixEcomFrontendWixCodeSdk",
                45: "sdkStateService",
                46: "TPAPopup",
                130: "styleUtilsService",
                161: "wix-seo-events-page-structured-data-index",
                200: "wix-seo-reviews-component-index",
                249: "membersService",
                255: "sessionManagerService",
                266: "group_3",
                314: "customUrlMapper",
                316: "windowScroll",
                349: "wix-seo-breadcrumbs-component-index",
                350: "namedSignalsService",
                359: "group_48",
                407: "wix-seo-SEO_DEFAULT",
                481: "wix-seo-forum-category-index",
                488: "interactions",
                541: "TPAUnavailableMessageOverlay",
                569: "assetsLoader",
                572: "domStore",
                622: "siteThemeService",
                693: "triggersAndReactions",
                695: "animationsWixCodeSdk",
                711: "passwordProtectedPage",
                740: "group_43",
                789: "wix-seo-images-component-index",
                851: "group_2",
                970: "tpaWidgetNativeDeadComp",
                974: "animations",
                1021: "wix-seo-portfolio-collections-index",
                1141: "consentPolicy",
                1171: "platformPubsub",
                1184: "group_18",
                1232: "group_9",
                1274: "ooi",
                1305: "seo-api",
                1494: "wix-seo-groups-post-index",
                1499: "wix-seo-protected-page-index",
                1501: "builderComponent",
                1525: "topologyService",
                1530: "wix-seo-bookings-form-index",
                1560: "TPABaseComponent",
                1573: "platformNamedSignalsService",
                1579: "wix-seo-services-component-index",
                1582: "consentPolicyService",
                1617: "fedopsLoggerService",
                1632: "SiteStyles",
                1643: "linkUtilsService",
                1922: "widgetWixCodeSdk",
                1991: "tpaModuleProvider",
                2040: "debug",
                2077: "wix-seo-search-page-index",
                2177: "group_11",
                2179: "AppPart2",
                2305: "serviceRegistrar",
                2313: "group_46",
                2338: "businessLoggerService",
                2342: "imagePlaceholderService",
                2358: "wix-seo-blog-post-index",
                2396: "merge-mappers",
                2545: "thunderbolt-components-registry",
                2563: "environmentService",
                2624: "group_21",
                2635: "group_22",
                2646: "platform",
                2694: "group_38",
                2705: "group_37",
                2774: "platformEnvironmentService",
                2816: "wix-seo-blog-category-index",
                2821: "siteScrollBlocker",
                2865: "Repeater_FixedColumns",
                2970: "renderer",
                3002: "svgLoader",
                3006: "wix-seo-paginated-component-index",
                3092: "group_50",
                3096: "wix-seo-stores-gallery-component-index",
                3097: "lightboxService",
                3119: "Repeater_FluidColumns",
                3272: "FontRulersContainer",
                3286: "wix-seo-stores-product-schema-presets-index",
                3324: "testService",
                3369: "platformStyleUtilsService",
                3370: "platformFedopsLoggerService",
                3470: "cyclicTabbingService",
                3495: "wix-seo-blog-tags-index",
                3499: "wix-seo-restaurants-menu-component-index",
                3511: "environmentWixCodeSdk",
                3542: "dynamicPages",
                3605: "cyclicTabbing",
                3617: "contentReflow",
                3659: "componentsqaapi",
                3660: "group_5",
                3671: "group_6",
                3682: "TPAWorker",
                3689: "seo-api-converters",
                3724: "versionIndicator",
                3769: "platformPageContextService",
                3780: "wix-seo-schedule-page-index",
                3795: "canvas",
                3831: "ContentReflowBanner",
                3909: "motion",
                3930: "mobileFullScreen",
                3993: "group_19",
                4047: "wix-seo-events-list-component-index",
                4066: "TPAPreloaderOverlay",
                4134: "group_41",
                4206: "santa-platform-utils",
                4214: "platformSdkStateService",
                4245: "testApi",
                4303: "widget",
                4334: "platformTopologyService",
                4391: "wix-seo-media-component-index",
                4456: "group_29",
                4493: "remoteStructureRenderer",
                4526: "group_30",
                4551: "wix-seo-members-area-profile-tabs-index",
                4655: "reporter-api",
                4676: "wix-seo-events-page-index",
                4708: "routerFetch",
                4773: "quickActionBar",
                4874: "wix-seo-stores-category-index",
                4937: "businessLogger",
                5114: "wix-seo-bookings-calendar-index",
                5116: "wix-seo-wix-data-page-item-index",
                5122: "group_45",
                5133: "group_42",
                5148: "router",
                5168: "wixDomSanitizer",
                5181: "imagePlaceholder",
                5219: "wix-seo-static-page-index",
                5221: "stores",
                5294: "environment",
                5307: "wix-seo-blog-hashtags-index",
                5363: "mappersLegacyService",
                5377: "onloadCompsBehaviors",
                5391: "platformConsentPolicyService",
                5412: "containerSliderService",
                5433: "group_20",
                5444: "group_25",
                5445: "protectedPages",
                5503: "group_39",
                5625: "group_8",
                5648: "wix-seo-members-area-profile-index",
                5652: "multilingual",
                5662: "platformLinkUtilsService",
                5679: "urlService",
                5728: "pageContextService",
                5739: "externalComponent",
                5901: "group_51",
                5966: "group_49",
                5998: "stickyToComponent",
                6055: "mpaNavigation",
                6099: "group_35",
                6178: "searchBox",
                6222: "siteScrollBlockerService",
                6304: "wix-seo-gift-card-index",
                6364: "provideCssService",
                6384: "dashboardWixCodeSdk",
                6441: "wix-seo-restaurants-menu-page-index",
                6469: "group_4",
                6505: "editorElementsDynamicTheme",
                6510: "tslib.inline",
                6521: "navigation",
                6578: "renderIndicator",
                6711: "platformSiteThemeService",
                6821: "becky-css",
                6823: "platformMembersService",
                6850: "componentsLoader",
                6851: "wix-seo-forum-post-index",
                6935: "module-executor",
                6943: "group_40",
                7030: "feedback",
                7116: "scrollToAnchor",
                7148: "provideComponentService",
                7171: "siteMembers",
                7203: "platformTranslationsService",
                7230: "popups",
                7265: "group_28",
                7331: "RemoteRefDeadComp",
                7393: "vsm-css",
                7457: "group_0",
                7471: "wix-seo-bookings-service-index",
                7513: "wix-seo-stores-sub-category-index",
                7547: "AppPart",
                7562: "usedPlatformApis",
                7882: "appMonitoring",
                7920: "group_47",
                7931: "group_44",
                7969: "wix-seo-static-page-v2-index",
                8039: "containerSlider",
                8104: "tpa",
                8149: "GhostComp",
                8212: "translationsService",
                8242: "group_23",
                8253: "group_24",
                8380: "group_14",
                8423: "customCss",
                8507: "platformTestService",
                8519: "qaApi",
                8595: "wix-seo-challenges-page-index",
                8735: "wix-seo-static-page-v2-schema-presets-index",
                8791: "wix-seo-events-page-calculated-index",
                8838: "group_27",
                8840: "ByocStyles",
                8866: "platformInteractionsService",
                8908: "group_32",
                8919: "group_31",
                8934: "panorama",
                8981: "wix-seo-groups-page-index",
                9040: "wix-seo-restaurants-order-page-index",
                9045: "ssrCache",
                9090: "clientSdk",
                9098: "wix-seo-video-component-index",
                9131: "wix-seo-payment-page-index",
                9141: "wix-seo-pro-gallery-item-index",
                9166: "wix-seo-portfolio-projects-index",
                9203: "wix-seo-thank-you-page-index",
                9204: "pageAnchors",
                9278: "group_7",
                9341: "editorWixCodeSdk",
                9368: "group_10",
                9404: "anchorsService",
                9497: "speculationRules",
                9506: "wix-seo-members-area-author-profile-index",
                9507: "TPAModal",
                9533: "wix-seo-stores-product-index",
                9737: "servicesManagerReact",
                9764: "wix-seo-pricing-plans-index",
                9798: "platformMappersLegacyService",
                9822: "businessManager",
                9896: "group_36",
                9948: "wix-seo-blog-archive-index"
            }[e] || e) + "." + {
                34: "42825314",
                40: "1389213b",
                45: "34fdd5c4",
                46: "c2744a36",
                130: "52991bb6",
                161: "8b1a0fa5",
                200: "b1039930",
                249: "d98ff0b0",
                255: "eb6df625",
                266: "11d7106e",
                314: "62a03c68",
                316: "5c63c8a0",
                349: "dd205450",
                350: "ba346a65",
                359: "64f5d925",
                407: "90df952e",
                481: "f8e2d255",
                488: "dee7fbd0",
                490: "3a9221eb",
                541: "19bb319e",
                569: "a3c7894b",
                572: "04cfc21d",
                622: "361c37b6",
                693: "6c2cb1df",
                695: "fe9dd88b",
                711: "7132f226",
                740: "288105c9",
                789: "44c2e7d7",
                851: "1e2258dd",
                970: "264775c2",
                974: "fe227e62",
                993: "6a1dadc0",
                1021: "271474d9",
                1141: "3e2d180a",
                1171: "8ac62268",
                1184: "6dcc8019",
                1232: "c6f875fb",
                1274: "f864528d",
                1305: "c3edcb9d",
                1494: "9421e5b1",
                1499: "d97840e9",
                1501: "15ad7aab",
                1525: "6de9be1f",
                1530: "9c7a1881",
                1560: "ccac23f8",
                1573: "4070d157",
                1579: "c56f42b5",
                1582: "d86d12d1",
                1617: "5a17af70",
                1619: "652e6cd3",
                1632: "9071ae79",
                1643: "7258b379",
                1922: "eb67d5db",
                1991: "ffa4e97e",
                2040: "4f3e35f9",
                2077: "464b6933",
                2177: "81d8ddf9",
                2179: "568362fa",
                2305: "1cb27e00",
                2313: "4b69ed65",
                2338: "0869b7ab",
                2342: "3d78cac6",
                2358: "8c9de686",
                2396: "779f97ba",
                2545: "21ed6fa5",
                2563: "ee5520f4",
                2624: "22ec2175",
                2635: "5d6c785e",
                2646: "ed9ec77f",
                2694: "593bb99d",
                2705: "ae4cde9d",
                2774: "839c6ed0",
                2816: "4d0be705",
                2821: "4ed9f98f",
                2865: "f3375127",
                2970: "c8b140a5",
                3002: "d558e871",
                3006: "cf05d182",
                3092: "1e162d98",
                3096: "5f33d809",
                3097: "21d2e6d8",
                3119: "c79bfe86",
                3272: "901c5e7f",
                3286: "f9040bda",
                3324: "2b20620e",
                3369: "8624c547",
                3370: "bc2413a0",
                3470: "1f580e82",
                3495: "04ce710a",
                3499: "9213f568",
                3511: "f712152b",
                3520: "9bb91878",
                3542: "d7fc0274",
                3605: "e1f295d3",
                3616: "8c1a789d",
                3617: "e425d9d6",
                3659: "163131fa",
                3660: "6476f15b",
                3671: "2493bf42",
                3682: "d3c73ed6",
                3689: "42812798",
                3724: "021843c8",
                3769: "2cff4bc8",
                3780: "c52e90cd",
                3795: "3ee3ff62",
                3831: "385d4e90",
                3909: "fddd10ce",
                3930: "fd421ddc",
                3993: "198f5eff",
                4047: "886b0b8e",
                4065: "7adc82a3",
                4066: "3dedf657",
                4134: "4d631571",
                4206: "06493307",
                4214: "b0a71841",
                4245: "a6b2591b",
                4303: "ea5e131c",
                4334: "70f0d197",
                4391: "edc44a67",
                4456: "a4ae3cd3",
                4493: "3fe3f45d",
                4526: "8858836b",
                4551: "6afe659c",
                4655: "1aec42ad",
                4676: "20dbc4af",
                4708: "d1be64c2",
                4773: "289a37be",
                4873: "09c5a5e9",
                4874: "1344ec61",
                4937: "abd6b150",
                5114: "63c127fe",
                5116: "57e58e0a",
                5122: "4cc6d4e1",
                5133: "6f45491b",
                5148: "e2ac9281",
                5168: "47c25160",
                5181: "2980857a",
                5185: "5d4b1768",
                5219: "11dd6fc3",
                5221: "7c7bd98d",
                5294: "a5b0458b",
                5307: "c91b2e67",
                5363: "26a9c289",
                5377: "a5af195f",
                5391: "e25801b1",
                5412: "4d9af615",
                5433: "fa16e21d",
                5444: "4be8e31c",
                5445: "04f8dc57",
                5503: "8e906ccc",
                5625: "90eb25c0",
                5648: "f27bd307",
                5652: "34662810",
                5662: "12d3d91a",
                5679: "ed54bb89",
                5728: "2b76d8ef",
                5739: "d0aa2a3b",
                5901: "0b095fb6",
                5966: "9eb60cb8",
                5998: "712e63b7",
                6055: "1a3b9d58",
                6099: "e1bb42ae",
                6178: "fd111d20",
                6222: "6cad674f",
                6304: "f9d0a2de",
                6315: "bcaeae63",
                6364: "cd4b8d6a",
                6384: "0225577e",
                6441: "3ed7f632",
                6469: "46e83445",
                6505: "cc70e187",
                6510: "79623d43",
                6521: "6ed82614",
                6578: "440476d9",
                6627: "e47c09eb",
                6711: "191d3d89",
                6821: "33cc01ae",
                6823: "cd64fc95",
                6850: "8acadaf2",
                6851: "7ce8bb2b",
                6935: "34d34950",
                6943: "2661cc18",
                7030: "0cdd50a6",
                7116: "9c0513a5",
                7148: "a5b95acf",
                7171: "3c45c8a0",
                7203: "920743ae",
                7230: "9fb8f288",
                7265: "a74cf8a9",
                7331: "7984a796",
                7393: "dcff0e75",
                7457: "45d409e0",
                7471: "0c3e9c9d",
                7513: "7daf5526",
                7547: "916b35c9",
                7562: "e4a6b8da",
                7882: "88a16f37",
                7920: "579e127b",
                7931: "9452c0fc",
                7969: "ec385986",
                8039: "a7fb2d88",
                8104: "5e96f85c",
                8149: "290fde46",
                8212: "74b4967f",
                8242: "ca3a6954",
                8253: "7cc0a3fc",
                8380: "2a2b6976",
                8423: "8de363ad",
                8507: "d04130f8",
                8519: "125e811f",
                8595: "58c30095",
                8735: "966f10b8",
                8791: "1fad9db0",
                8838: "dcf624a4",
                8840: "2d3bb0dd",
                8866: "23870f71",
                8869: "f0d25040",
                8908: "72f6fd29",
                8919: "c3a6bfbb",
                8934: "e29a097c",
                8981: "0c2dbc1e",
                9040: "1ef6dd9e",
                9045: "62f46b63",
                9090: "ff93632a",
                9098: "d3039fff",
                9131: "63e88a5f",
                9141: "45cfa286",
                9166: "e07f2e7b",
                9203: "5f6bebbf",
                9204: "cd8fccca",
                9278: "68ffcfe5",
                9341: "2423676e",
                9368: "e865f0f8",
                9404: "ac17ab5d",
                9497: "c2afe601",
                9506: "518ed211",
                9507: "5101f51d",
                9519: "9b5eb640",
                9533: "5881d4d1",
                9622: "ef4dd8f3",
                9651: "95967056",
                9737: "1fd638a8",
                9764: "d1f52483",
                9798: "bc4e9101",
                9822: "26c48525",
                9839: "b1afc1c7",
                9896: "359d78f4",
                9948: "82ca9dbc"
            }[e] + ".chunk.min.js", d.miniCssF = e => 996 === e ? "render-indicator.inline.044c11cb.min.css" : 7122 === e ? "version-indicator.inline.004341ff.min.css" : {
                46: "TPAPopup",
                541: "TPAUnavailableMessageOverlay",
                970: "tpaWidgetNativeDeadComp",
                1501: "builderComponent",
                1560: "TPABaseComponent",
                2179: "AppPart2",
                2865: "Repeater_FixedColumns",
                3119: "Repeater_FluidColumns",
                3272: "FontRulersContainer",
                3831: "ContentReflowBanner",
                4066: "TPAPreloaderOverlay",
                7547: "AppPart",
                9278: "group_7",
                9507: "TPAModal"
            }[e] + "." + {
                46: "7e7f441d",
                541: "fb1e5320",
                970: "edad7c2d",
                1501: "64fd60e7",
                1560: "27e1e284",
                2179: "0a2601ec",
                2865: "3e2ab597",
                3119: "287f6d9f",
                3272: "2b93f1ca",
                3831: "d7e07a05",
                4066: "6dbffa0c",
                7547: "34a92bc1",
                9278: "bae0ce0c",
                9507: "1b4dd679"
            }[e] + ".chunk.min.css", d.g = function() {
                if ("object" == typeof globalThis) return globalThis;
                try {
                    return this || new Function("return this")()
                } catch (e) {
                    if ("object" == typeof window) return window
                }
            }(), d.o = (e, o) => Object.prototype.hasOwnProperty.call(e, o), a = {}, i = "_wix_thunderbolt_app:", d.l = (e, o, r, t) => {
                if (a[e]) a[e].push(o);
                else {
                    var n, c;
                    if (void 0 !== r)
                        for (var s = document.getElementsByTagName("script"), f = 0; f < s.length; f++) {
                            var p = s[f];
                            if (p.getAttribute("src") == e || p.getAttribute("data-webpack") == i + r) {
                                n = p;
                                break
                            }
                        }
                    n || (c = !0, (n = document.createElement("script")).charset = "utf-8", n.timeout = 120, d.nc && n.setAttribute("nonce", d.nc), n.setAttribute("data-webpack", i + r), n.src = e, 0 !== n.src.indexOf(window.location.origin + "/") && (n.crossOrigin = "anonymous")), a[e] = [o];
                    var b = (o, r) => {
                            n.onerror = n.onload = null, clearTimeout(l);
                            var i = a[e];
                            if (delete a[e], n.parentNode && n.parentNode.removeChild(n), i && i.forEach(e => e(r)), o) return o(r)
                        },
                        l = setTimeout(b.bind(null, void 0, {
                            type: "timeout",
                            target: n
                        }), 12e4);
                    n.onerror = b.bind(null, n.onerror), n.onload = b.bind(null, n.onload), c && document.head.appendChild(n)
                }
            }, d.r = e => {
                "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
                    value: "Module"
                }), Object.defineProperty(e, "__esModule", {
                    value: !0
                })
            }, d.nmd = e => (e.paths = [], e.children || (e.children = []), e), d.p = "https://static.parastorage.com/services/wix-thunderbolt/dist/", (() => {
                if ("undefined" != typeof document) {
                    var e = e => new Promise((o, r) => {
                            var a = d.miniCssF(e),
                                i = d.p + a;
                            if (((e, o) => {
                                    for (var r = document.getElementsByTagName("link"), a = 0; a < r.length; a++) {
                                        var i = (n = r[a]).getAttribute("data-href") || n.getAttribute("href");
                                        if ("stylesheet" === n.rel && (i === e || i === o)) return n
                                    }
                                    var t = document.getElementsByTagName("style");
                                    for (a = 0; a < t.length; a++) {
                                        var n;
                                        if ((i = (n = t[a]).getAttribute("data-href")) === e || i === o) return n
                                    }
                                })(a, i)) return o();
                            ((e, o, r, a, i) => {
                                var t = document.createElement("link");
                                t.rel = "stylesheet", t.type = "text/css", t.onerror = t.onload = r => {
                                    if (t.onerror = t.onload = null, "load" === r.type) a();
                                    else {
                                        var n = r && ("load" === r.type ? "missing" : r.type),
                                            d = r && r.target && r.target.href || o,
                                            c = new Error("Loading CSS chunk " + e + " failed.\n(" + d + ")");
                                        c.code = "CSS_CHUNK_LOAD_FAILED", c.type = n, c.request = d, t.parentNode && t.parentNode.removeChild(t), i(c)
                                    }
                                }, t.href = o, 0 !== t.href.indexOf(window.location.origin + "/") && (t.crossOrigin = "anonymous"), r ? r.parentNode.insertBefore(t, r.nextSibling) : document.head.appendChild(t)
                            })(e, i, null, o, r)
                        }),
                        o = {
                            7311: 0
                        };
                    d.f.miniCss = (r, a) => {
                        o[r] ? a.push(o[r]) : 0 !== o[r] && {
                            46: 1,
                            541: 1,
                            970: 1,
                            996: 1,
                            1501: 1,
                            1560: 1,
                            2179: 1,
                            2865: 1,
                            3119: 1,
                            3272: 1,
                            3831: 1,
                            4066: 1,
                            7122: 1,
                            7547: 1,
                            9278: 1,
                            9507: 1
                        }[r] && a.push(o[r] = e(r).then(() => {
                            o[r] = 0
                        }, e => {
                            throw delete o[r], e
                        }))
                    }
                }
            })(), (() => {
                var e = {
                    7311: 0
                };
                d.f.j = (o, r) => {
                    var a = d.o(e, o) ? e[o] : void 0;
                    if (0 !== a)
                        if (a) r.push(a[2]);
                        else if (7311 != o) {
                        var i = new Promise((r, i) => a = e[o] = [r, i]);
                        r.push(a[2] = i);
                        var t = d.p + d.u(o),
                            n = new Error;
                        d.l(t, r => {
                            if (d.o(e, o) && (0 !== (a = e[o]) && (e[o] = void 0), a)) {
                                var i = r && ("load" === r.type ? "missing" : r.type),
                                    t = r && r.target && r.target.src;
                                n.message = "Loading chunk " + o + " failed.\n(" + i + ": " + t + ")", n.name = "ChunkLoadError", n.type = i, n.request = t, a[1](n)
                            }
                        }, "chunk-" + o, o)
                    } else e[o] = 0
                }, d.O.j = o => 0 === e[o];
                var o = (o, r) => {
                        var a, i, [t, n, c] = r,
                            s = 0;
                        if (t.some(o => 0 !== e[o])) {
                            for (a in n) d.o(n, a) && (d.m[a] = n[a]);
                            if (c) var f = c(d)
                        }
                        for (o && o(r); s < t.length; s++) i = t[s], d.o(e, i) && e[i] && e[i][0](), e[i] = 0;
                        return d.O(f)
                    },
                    r = self.webpackJsonp__wix_thunderbolt_app = self.webpackJsonp__wix_thunderbolt_app || [];
                r.forEach(o.bind(null, 0)), r.push = o.bind(null, r.push.bind(r))
            })()
        })();
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/webpack-runtime.b3a6f014.bundle.min.js.map

(self.webpackJsonp__wix_thunderbolt_app = self.webpackJsonp__wix_thunderbolt_app || []).push([
            [592], {
                17709: function(t, e, n) {
                    var i;
                    ! function(e) {
                        "use strict";
                        var r = function() {},
                            s = e.requestAnimationFrame || e.webkitRequestAnimationFrame || e.mozRequestAnimationFrame || e.msRequestAnimationFrame || function(t) {
                                return setTimeout(t, 16)
                            };

                        function a() {
                            var t = this;
                            t.reads = [], t.writes = [], t.raf = s.bind(e), r("initialized", t)
                        }

                        function u(t) {
                            t.scheduled || (t.scheduled = !0, t.raf(o.bind(null, t)), r("flush scheduled"))
                        }

                        function o(t) {
                            r("flush");
                            var e, n = t.writes,
                                i = t.reads;
                            try {
                                r("flushing reads", i.length), t.runTasks(i), r("flushing writes", n.length), t.runTasks(n)
                            } catch (t) {
                                e = t
                            }
                            if (t.scheduled = !1, (i.length || n.length) && u(t), e) {
                                if (r("task errored", e.message), !t.catch) throw e;
                                t.catch(e)
                            }
                        }

                        function c(t, e) {
                            var n = t.indexOf(e);
                            return !!~n && !!t.splice(n, 1)
                        }
                        a.prototype = {
                            constructor: a,
                            runTasks: function(t) {
                                var e;
                                for (r("run tasks"); e = t.shift();) e()
                            },
                            measure: function(t, e) {
                                r("measure");
                                var n = e ? t.bind(e) : t;
                                return this.reads.push(n), u(this), n
                            },
                            mutate: function(t, e) {
                                r("mutate");
                                var n = e ? t.bind(e) : t;
                                return this.writes.push(n), u(this), n
                            },
                            clear: function(t) {
                                return r("clear", t), c(this.reads, t) || c(this.writes, t)
                            },
                            extend: function(t) {
                                if (r("extend", t), "object" != typeof t) throw new Error("expected object");
                                var e = Object.create(this);
                                return function(t, e) {
                                    for (var n in e) e.hasOwnProperty(n) && (t[n] = e[n])
                                }(e, t), e.fastdom = this, e.initialize && e.initialize(), e
                            },
                            catch: null
                        };
                        var h = e.fastdom = e.fastdom || new a;
                        void 0 === (i = function() {
                            return h
                        }.call(h, n, h, t)) || (t.exports = i)
                    }("undefined" != typeof window ? window : void 0 !== this ? this : globalThis)
                }
            }
        ]);
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/fastdom.inline.fbeb22f8.bundle.min.js.map

"use strict";
        (self.webpackJsonp__wix_thunderbolt_app = self.webpackJsonp__wix_thunderbolt_app || []).push([
            [8398], {
                22538: (e, t, i) => {
                    i.r(t), i.d(t, {
                        STATIC_MEDIA_URL: () => Xe,
                        alignTypes: () => d,
                        fileType: () => v,
                        fittingTypes: () => h,
                        getData: () => $e,
                        getFileExtension: () => $,
                        getPlaceholder: () => He,
                        getResponsiveImageProps: () => Ze,
                        htmlTag: () => g,
                        isWEBP: () => G,
                        populateGlobalFeatureSupport: () => Q,
                        sdk: () => Je,
                        upscaleMethods: () => p
                    });
                    const n = "v1",
                        r = 2,
                        o = 1920,
                        s = 1920,
                        a = 1e3,
                        c = 1e3,
                        h = {
                            SCALE_TO_FILL: "fill",
                            SCALE_TO_FIT: "fit",
                            STRETCH: "stretch",
                            ORIGINAL_SIZE: "original_size",
                            TILE: "tile",
                            TILE_HORIZONTAL: "tile_horizontal",
                            TILE_VERTICAL: "tile_vertical",
                            FIT_AND_TILE: "fit_and_tile",
                            LEGACY_STRIP_TILE: "legacy_strip_tile",
                            LEGACY_STRIP_TILE_HORIZONTAL: "legacy_strip_tile_horizontal",
                            LEGACY_STRIP_TILE_VERTICAL: "legacy_strip_tile_vertical",
                            LEGACY_STRIP_SCALE_TO_FILL: "legacy_strip_fill",
                            LEGACY_STRIP_SCALE_TO_FIT: "legacy_strip_fit",
                            LEGACY_STRIP_FIT_AND_TILE: "legacy_strip_fit_and_tile",
                            LEGACY_STRIP_ORIGINAL_SIZE: "legacy_strip_original_size",
                            LEGACY_ORIGINAL_SIZE: "actual_size",
                            LEGACY_FIT_WIDTH: "fitWidth",
                            LEGACY_FIT_HEIGHT: "fitHeight",
                            LEGACY_FULL: "full",
                            LEGACY_BG_FIT_AND_TILE: "legacy_tile",
                            LEGACY_BG_FIT_AND_TILE_HORIZONTAL: "legacy_tile_horizontal",
                            LEGACY_BG_FIT_AND_TILE_VERTICAL: "legacy_tile_vertical",
                            LEGACY_BG_NORMAL: "legacy_normal"
                        },
                        l = {
                            FIT: "fit",
                            FILL: "fill",
                            FILL_FOCAL: "fill_focal",
                            CROP: "crop",
                            LEGACY_CROP: "legacy_crop",
                            LEGACY_FILL: "legacy_fill"
                        },
                        d = {
                            CENTER: "center",
                            TOP: "top",
                            TOP_LEFT: "top_left",
                            TOP_RIGHT: "top_right",
                            BOTTOM: "bottom",
                            BOTTOM_LEFT: "bottom_left",
                            BOTTOM_RIGHT: "bottom_right",
                            LEFT: "left",
                            RIGHT: "right"
                        },
                        u = {
                            [d.CENTER]: {
                                x: .5,
                                y: .5
                            },
                            [d.TOP_LEFT]: {
                                x: 0,
                                y: 0
                            },
                            [d.TOP_RIGHT]: {
                                x: 1,
                                y: 0
                            },
                            [d.TOP]: {
                                x: .5,
                                y: 0
                            },
                            [d.BOTTOM_LEFT]: {
                                x: 0,
                                y: 1
                            },
                            [d.BOTTOM_RIGHT]: {
                                x: 1,
                                y: 1
                            },
                            [d.BOTTOM]: {
                                x: .5,
                                y: 1
                            },
                            [d.RIGHT]: {
                                x: 1,
                                y: .5
                            },
                            [d.LEFT]: {
                                x: 0,
                                y: .5
                            }
                        },
                        m = {
                            center: "c",
                            top: "t",
                            top_left: "tl",
                            top_right: "tr",
                            bottom: "b",
                            bottom_left: "bl",
                            bottom_right: "br",
                            left: "l",
                            right: "r"
                        },
                        g = {
                            BG: "bg",
                            IMG: "img",
                            SVG: "svg"
                        },
                        p = {
                            AUTO: "auto",
                            CLASSIC: "classic",
                            SUPER: "super"
                        },
                        f = {
                            classic: 1,
                            super: 2
                        },
                        _ = {
                            radius: "0.66",
                            amount: "1.00",
                            threshold: "0.01"
                        },
                        b = {
                            uri: "",
                            css: {
                                img: {},
                                container: {}
                            },
                            attr: {
                                img: {},
                                container: {}
                            },
                            transformed: !1
                        },
                        T = 25e6,
                        I = [1.5, 2, 4],
                        E = {
                            HIGH: {
                                size: 196e4,
                                quality: 90,
                                maxUpscale: 1
                            },
                            MEDIUM: {
                                size: 36e4,
                                quality: 85,
                                maxUpscale: 1
                            },
                            LOW: {
                                size: 16e4,
                                quality: 80,
                                maxUpscale: 1.2
                            },
                            TINY: {
                                size: 0,
                                quality: 80,
                                maxUpscale: 1.4
                            }
                        },
                        w = {
                            HIGH: "HIGH",
                            MEDIUM: "MEDIUM",
                            LOW: "LOW",
                            TINY: "TINY"
                        },
                        L = {
                            CONTRAST: "contrast",
                            BRIGHTNESS: "brightness",
                            SATURATION: "saturation",
                            HUE: "hue",
                            BLUR: "blur"
                        },
                        v = {
                            JPG: "jpg",
                            JPEG: "jpeg",
                            JPE: "jpe",
                            PNG: "png",
                            WEBP: "webp",
                            WIX_ICO_MP: "wix_ico_mp",
                            WIX_MP: "wix_mp",
                            GIF: "gif",
                            SVG: "svg",
                            AVIF: "avif",
                            UNRECOGNIZED: "unrecognized"
                        },
                        A = {
                            AVIF: "AVIF",
                            PAVIF: "PAVIF"
                        };
                    v.JPG, v.JPEG, v.JPE, v.PNG, v.GIF, v.WEBP;

                    function y(e, ...t) {
                        return function(...i) {
                            const n = i[i.length - 1] || {},
                                r = [e[0]];
                            return t.forEach(function(t, o) {
                                const s = Number.isInteger(t) ? i[t] : n[t];
                                r.push(s, e[o + 1])
                            }), r.join("")
                        }
                    }

                    function C(e) {
                        return e[e.length - 1]
                    }
                    const O = [v.PNG, v.JPEG, v.JPG, v.JPE, v.WIX_ICO_MP, v.WIX_MP, v.WEBP, v.AVIF],
                        R = [v.JPEG, v.JPG, v.JPE];

                    function M(e, t, i) {
                        return i && t && !(!(n = t.id) || !n.trim() || "none" === n.toLowerCase()) && Object.values(h).includes(e);
                        var n
                    }

                    function S(e, t, i) {
                        return function(e, t, i = !1) {
                            return !((G(e) || P(e)) && t && !i)
                        }(e, t, i) && (function(e) {
                            return O.includes($(e))
                        }(e) || function(e, t = !1) {
                            return F(e) && t
                        }(e, i)) && !/(^https?)|(^data)|(^\/\/)/.test(e)
                    }

                    function x(e) {
                        return $(e) === v.PNG
                    }

                    function G(e) {
                        return $(e) === v.WEBP
                    }

                    function F(e) {
                        return $(e) === v.GIF
                    }

                    function P(e) {
                        return $(e) === v.AVIF
                    }
                    const N = ["/", "\\", "?", "<", ">", "|", "\u201c", ":", '"'].map(encodeURIComponent),
                        k = ["\\.", "\\*"],
                        B = "_";

                    function H(e) {
                        return function(e) {
                            return R.includes($(e))
                        }(e) ? v.JPG : x(e) ? v.PNG : G(e) ? v.WEBP : F(e) ? v.GIF : P(e) ? v.AVIF : v.UNRECOGNIZED
                    }

                    function $(e) {
                        return (/[.]([^.]+)$/.exec(e) && /[.]([^.]+)$/.exec(e)[1] || "").toLowerCase()
                    }

                    function U(e, t, i, n, r) {
                        let o;
                        return o = r === l.FILL ? function(e, t, i, n) {
                            return Math.max(i / e, n / t)
                        }(e, t, i, n) : r === l.FIT ? function(e, t, i, n) {
                            return Math.min(i / e, n / t)
                        }(e, t, i, n) : 1, o
                    }

                    function W(e, t, i, n, r, o) {
                        e = e || n.width, t = t || n.height;
                        const {
                            scaleFactor: s,
                            width: a,
                            height: c
                        } = function(e, t, i, n, r) {
                            let o, s = i,
                                a = n;
                            if (o = U(e, t, i, n, r), r === l.FIT && (s = e * o, a = t * o), s && a && s * a > T) {
                                const i = Math.sqrt(T / (s * a));
                                s *= i, a *= i, o = U(e, t, s, a, r)
                            }
                            return {
                                scaleFactor: o,
                                width: s,
                                height: a
                            }
                        }(e, t, n.width * r, n.height * r, i);
                        return function(e, t, i, n, r, o, s) {
                            const {
                                optimizedScaleFactor: a,
                                upscaleMethodValue: c,
                                forceUSM: h
                            } = function(e, t, i, n) {
                                if ("auto" === n) return function(e, t) {
                                    const i = V(e, t);
                                    return {
                                        optimizedScaleFactor: E[i].maxUpscale,
                                        upscaleMethodValue: f.classic,
                                        forceUSM: !1
                                    }
                                }(e, t);
                                if ("super" === n) return function(e) {
                                    return {
                                        optimizedScaleFactor: C(I),
                                        upscaleMethodValue: f.super,
                                        forceUSM: !(I.includes(e) || e > C(I))
                                    }
                                }(i);
                                return function(e, t) {
                                    const i = V(e, t);
                                    return {
                                        optimizedScaleFactor: E[i].maxUpscale,
                                        upscaleMethodValue: f.classic,
                                        forceUSM: !1
                                    }
                                }(e, t)
                            }(e, t, o, r);
                            let d = i,
                                u = n;
                            if (o <= a) return {
                                width: d,
                                height: u,
                                scaleFactor: o,
                                upscaleMethodValue: c,
                                forceUSM: h,
                                cssUpscaleNeeded: !1
                            };
                            switch (s) {
                                case l.FILL:
                                    d = i * (a / o), u = n * (a / o);
                                    break;
                                case l.FIT:
                                    d = e * a, u = t * a
                            }
                            return {
                                width: d,
                                height: u,
                                scaleFactor: a,
                                upscaleMethodValue: c,
                                forceUSM: h,
                                cssUpscaleNeeded: !0
                            }
                        }(e, t, a, c, o, s, i)
                    }

                    function z(e, t, i, n) {
                        const r = D(i) || function(e = d.CENTER) {
                            return u[e]
                        }(n);
                        return {
                            x: Math.max(0, Math.min(e.width - t.width, r.x * e.width - t.width / 2)),
                            y: Math.max(0, Math.min(e.height - t.height, r.y * e.height - t.height / 2)),
                            width: Math.min(e.width, t.width),
                            height: Math.min(e.height, t.height)
                        }
                    }

                    function Y(e) {
                        return e.alignment && m[e.alignment] || m[d.CENTER]
                    }

                    function D(e) {
                        let t;
                        return !e || "number" != typeof e.x || isNaN(e.x) || "number" != typeof e.y || isNaN(e.y) || (t = {
                            x: j(Math.max(0, Math.min(100, e.x)) / 100, 2),
                            y: j(Math.max(0, Math.min(100, e.y)) / 100, 2)
                        }), t
                    }

                    function V(e, t) {
                        const i = e * t;
                        return i > E[w.HIGH].size ? w.HIGH : i > E[w.MEDIUM].size ? w.MEDIUM : i > E[w.LOW].size ? w.LOW : w.TINY
                    }

                    function j(e, t) {
                        const i = Math.pow(10, t || 0);
                        return (e * i / i).toFixed(t)
                    }

                    function q(e) {
                        return e && e.upscaleMethod && p[e.upscaleMethod.toUpperCase()] || p.AUTO
                    }

                    function Z(e, t) {
                        const i = G(e) || P(e);
                        return $(e) === v.GIF || i && t
                    }
                    const J = {
                            isMobile: !1
                        },
                        X = function(e) {
                            return J[e]
                        },
                        K = function(e, t) {
                            J[e] = t
                        };

                    function Q() {
                        if ("undefined" != typeof window && "undefined" != typeof navigator) {
                            const e = window.matchMedia && window.matchMedia("(max-width: 767px)").matches,
                                t = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                            K("isMobile", e && t)
                        }
                    }

                    function ee(e, t) {
                        const i = {
                                css: {
                                    container: {}
                                }
                            },
                            {
                                css: n
                            } = i,
                            {
                                fittingType: r
                            } = e;
                        switch (r) {
                            case h.ORIGINAL_SIZE:
                            case h.LEGACY_ORIGINAL_SIZE:
                            case h.LEGACY_STRIP_ORIGINAL_SIZE:
                                n.container.backgroundSize = "auto", n.container.backgroundRepeat = "no-repeat";
                                break;
                            case h.SCALE_TO_FIT:
                            case h.LEGACY_STRIP_SCALE_TO_FIT:
                                n.container.backgroundSize = "contain", n.container.backgroundRepeat = "no-repeat";
                                break;
                            case h.STRETCH:
                                n.container.backgroundSize = "100% 100%", n.container.backgroundRepeat = "no-repeat";
                                break;
                            case h.SCALE_TO_FILL:
                            case h.LEGACY_STRIP_SCALE_TO_FILL:
                                n.container.backgroundSize = "cover", n.container.backgroundRepeat = "no-repeat";
                                break;
                            case h.TILE_HORIZONTAL:
                            case h.LEGACY_STRIP_TILE_HORIZONTAL:
                                n.container.backgroundSize = "auto", n.container.backgroundRepeat = "repeat-x";
                                break;
                            case h.TILE_VERTICAL:
                            case h.LEGACY_STRIP_TILE_VERTICAL:
                                n.container.backgroundSize = "auto", n.container.backgroundRepeat = "repeat-y";
                                break;
                            case h.TILE:
                            case h.LEGACY_STRIP_TILE:
                                n.container.backgroundSize = "auto", n.container.backgroundRepeat = "repeat";
                                break;
                            case h.LEGACY_STRIP_FIT_AND_TILE:
                                n.container.backgroundSize = "contain", n.container.backgroundRepeat = "repeat";
                                break;
                            case h.FIT_AND_TILE:
                            case h.LEGACY_BG_FIT_AND_TILE:
                                n.container.backgroundSize = "auto", n.container.backgroundRepeat = "repeat";
                                break;
                            case h.LEGACY_BG_FIT_AND_TILE_HORIZONTAL:
                                n.container.backgroundSize = "auto", n.container.backgroundRepeat = "repeat-x";
                                break;
                            case h.LEGACY_BG_FIT_AND_TILE_VERTICAL:
                                n.container.backgroundSize = "auto", n.container.backgroundRepeat = "repeat-y";
                                break;
                            case h.LEGACY_BG_NORMAL:
                                n.container.backgroundSize = "auto", n.container.backgroundRepeat = "no-repeat"
                        }
                        switch (t.alignment) {
                            case d.CENTER:
                                n.container.backgroundPosition = "center center";
                                break;
                            case d.LEFT:
                                n.container.backgroundPosition = "left center";
                                break;
                            case d.RIGHT:
                                n.container.backgroundPosition = "right center";
                                break;
                            case d.TOP:
                                n.container.backgroundPosition = "center top";
                                break;
                            case d.BOTTOM:
                                n.container.backgroundPosition = "center bottom";
                                break;
                            case d.TOP_RIGHT:
                                n.container.backgroundPosition = "right top";
                                break;
                            case d.TOP_LEFT:
                                n.container.backgroundPosition = "left top";
                                break;
                            case d.BOTTOM_RIGHT:
                                n.container.backgroundPosition = "right bottom";
                                break;
                            case d.BOTTOM_LEFT:
                                n.container.backgroundPosition = "left bottom"
                        }
                        return i
                    }
                    const te = {
                            [d.CENTER]: "center",
                            [d.TOP]: "top",
                            [d.TOP_LEFT]: "top left",
                            [d.TOP_RIGHT]: "top right",
                            [d.BOTTOM]: "bottom",
                            [d.BOTTOM_LEFT]: "bottom left",
                            [d.BOTTOM_RIGHT]: "bottom right",
                            [d.LEFT]: "left",
                            [d.RIGHT]: "right"
                        },
                        ie = {
                            position: "absolute",
                            top: "auto",
                            right: "auto",
                            bottom: "auto",
                            left: "auto"
                        };

                    function ne(e, t) {
                        const i = {
                                css: {
                                    container: {},
                                    img: {}
                                }
                            },
                            {
                                css: n
                            } = i,
                            {
                                fittingType: r
                            } = e,
                            o = t.alignment;
                        switch (n.container.position = "relative", r) {
                            case h.ORIGINAL_SIZE:
                            case h.LEGACY_ORIGINAL_SIZE:
                                e.parts && e.parts.length ? (n.img.width = e.parts[0].width, n.img.height = e.parts[0].height) : (n.img.width = e.src.width, n.img.height = e.src.height);
                                break;
                            case h.SCALE_TO_FIT:
                            case h.LEGACY_FIT_WIDTH:
                            case h.LEGACY_FIT_HEIGHT:
                            case h.LEGACY_FULL:
                                n.img.width = t.width, n.img.height = t.height, n.img.objectFit = "contain", n.img.objectPosition = te[o] || "unset";
                                break;
                            case h.LEGACY_BG_NORMAL:
                                n.img.width = "100%", n.img.height = "100%", n.img.objectFit = "none", n.img.objectPosition = te[o] || "unset";
                                break;
                            case h.STRETCH:
                                n.img.width = t.width, n.img.height = t.height, n.img.objectFit = "fill";
                                break;
                            case h.SCALE_TO_FILL:
                                n.img.width = t.width, n.img.height = t.height, n.img.objectFit = "cover"
                        }
                        if ("number" == typeof n.img.width && "number" == typeof n.img.height && (n.img.width !== t.width || n.img.height !== t.height)) {
                            const e = Math.round((t.height - n.img.height) / 2),
                                i = Math.round((t.width - n.img.width) / 2);
                            Object.assign(n.img, ie, function(e, t, i) {
                                return {
                                    [d.TOP_LEFT]: {
                                        top: 0,
                                        left: 0
                                    },
                                    [d.TOP_RIGHT]: {
                                        top: 0,
                                        right: 0
                                    },
                                    [d.TOP]: {
                                        top: 0,
                                        left: t
                                    },
                                    [d.BOTTOM_LEFT]: {
                                        bottom: 0,
                                        left: 0
                                    },
                                    [d.BOTTOM_RIGHT]: {
                                        bottom: 0,
                                        right: 0
                                    },
                                    [d.BOTTOM]: {
                                        bottom: 0,
                                        left: t
                                    },
                                    [d.RIGHT]: {
                                        top: e,
                                        right: 0
                                    },
                                    [d.LEFT]: {
                                        top: e,
                                        left: 0
                                    },
                                    [d.CENTER]: {
                                        width: i.width,
                                        height: i.height,
                                        objectFit: "none"
                                    }
                                }
                            }(e, i, t)[o])
                        }
                        return i
                    }

                    function re(e, t) {
                        const i = {
                                css: {
                                    container: {}
                                },
                                attr: {
                                    container: {},
                                    img: {}
                                }
                            },
                            {
                                css: n,
                                attr: r
                            } = i,
                            {
                                fittingType: o
                            } = e,
                            s = t.alignment,
                            {
                                width: a,
                                height: c
                            } = e.src;
                        let u;
                        switch (n.container.position = "relative", o) {
                            case h.ORIGINAL_SIZE:
                            case h.LEGACY_ORIGINAL_SIZE:
                            case h.TILE:
                                e.parts && e.parts.length ? (r.img.width = e.parts[0].width, r.img.height = e.parts[0].height) : (r.img.width = a, r.img.height = c), r.img.preserveAspectRatio = "xMidYMid slice";
                                break;
                            case h.SCALE_TO_FIT:
                            case h.LEGACY_FIT_WIDTH:
                            case h.LEGACY_FIT_HEIGHT:
                            case h.LEGACY_FULL:
                                r.img.width = "100%", r.img.height = "100%", r.img.transform = "", r.img.preserveAspectRatio = "";
                                break;
                            case h.STRETCH:
                                r.img.width = t.width, r.img.height = t.height, r.img.x = 0, r.img.y = 0, r.img.transform = "", r.img.preserveAspectRatio = "none";
                                break;
                            case h.SCALE_TO_FILL:
                                S(e.src.id) ? (r.img.width = t.width, r.img.height = t.height) : (u = function(e, t, i, n, r) {
                                    const o = U(e, t, i, n, r);
                                    return {
                                        width: Math.round(e * o),
                                        height: Math.round(t * o)
                                    }
                                }(a, c, t.width, t.height, l.FILL), r.img.width = u.width, r.img.height = u.height), r.img.x = 0, r.img.y = 0, r.img.transform = "", r.img.preserveAspectRatio = "xMidYMid slice"
                        }
                        if ("number" == typeof r.img.width && "number" == typeof r.img.height && (r.img.width !== t.width || r.img.height !== t.height)) {
                            let e, i, n = 0,
                                a = 0;
                            o === h.TILE ? (e = t.width % r.img.width, i = t.height % r.img.height) : (e = t.width - r.img.width, i = t.height - r.img.height);
                            const c = Math.round(e / 2),
                                l = Math.round(i / 2);
                            switch (s) {
                                case d.TOP_LEFT:
                                    n = 0, a = 0;
                                    break;
                                case d.TOP:
                                    n = c, a = 0;
                                    break;
                                case d.TOP_RIGHT:
                                    n = e, a = 0;
                                    break;
                                case d.LEFT:
                                    n = 0, a = l;
                                    break;
                                case d.CENTER:
                                    n = c, a = l;
                                    break;
                                case d.RIGHT:
                                    n = e, a = l;
                                    break;
                                case d.BOTTOM_LEFT:
                                    n = 0, a = i;
                                    break;
                                case d.BOTTOM:
                                    n = c, a = i;
                                    break;
                                case d.BOTTOM_RIGHT:
                                    n = e, a = i
                            }
                            r.img.x = n, r.img.y = a
                        }
                        return r.container.width = t.width, r.container.height = t.height, r.container.viewBox = [0, 0, t.width, t.height].join(" "), i
                    }

                    function oe(e, t, i) {
                        let n;
                        switch (t.crop && (n = function(e, t) {
                            const i = Math.max(0, Math.min(e.width, t.x + t.width) - Math.max(0, t.x)),
                                n = Math.max(0, Math.min(e.height, t.y + t.height) - Math.max(0, t.y));
                            return i && n && (e.width !== i || e.height !== n) ? {
                                x: Math.max(0, t.x),
                                y: Math.max(0, t.y),
                                width: i,
                                height: n
                            } : null
                        }(t, t.crop), n && (e.src.width = n.width, e.src.height = n.height, e.src.isCropped = !0, e.parts.push(ae(n)))), e.fittingType) {
                            case h.SCALE_TO_FIT:
                            case h.LEGACY_FIT_WIDTH:
                            case h.LEGACY_FIT_HEIGHT:
                            case h.LEGACY_FULL:
                            case h.FIT_AND_TILE:
                            case h.LEGACY_BG_FIT_AND_TILE:
                            case h.LEGACY_BG_FIT_AND_TILE_HORIZONTAL:
                            case h.LEGACY_BG_FIT_AND_TILE_VERTICAL:
                            case h.LEGACY_BG_NORMAL:
                                e.parts.push(se(e, i));
                                break;
                            case h.SCALE_TO_FILL:
                                e.parts.push(function(e, t) {
                                    const i = W(e.src.width, e.src.height, l.FILL, t, e.devicePixelRatio, e.upscaleMethod),
                                        n = D(e.focalPoint);
                                    return {
                                        transformType: n ? l.FILL_FOCAL : l.FILL,
                                        width: Math.round(i.width),
                                        height: Math.round(i.height),
                                        alignment: Y(t),
                                        focalPointX: n && n.x,
                                        focalPointY: n && n.y,
                                        upscale: i.scaleFactor > 1,
                                        forceUSM: i.forceUSM,
                                        scaleFactor: i.scaleFactor,
                                        cssUpscaleNeeded: i.cssUpscaleNeeded,
                                        upscaleMethodValue: i.upscaleMethodValue
                                    }
                                }(e, i));
                                break;
                            case h.STRETCH:
                                e.parts.push(function(e, t) {
                                    const i = U(e.src.width, e.src.height, t.width, t.height, l.FILL),
                                        n = { ...t
                                        };
                                    return n.width = e.src.width * i, n.height = e.src.height * i, se(e, n)
                                }(e, i));
                                break;
                            case h.TILE_HORIZONTAL:
                            case h.TILE_VERTICAL:
                            case h.TILE:
                            case h.LEGACY_ORIGINAL_SIZE:
                            case h.ORIGINAL_SIZE:
                                n = z(e.src, i, e.focalPoint, i.alignment), e.src.isCropped ? (Object.assign(e.parts[0], n), e.src.width = n.width, e.src.height = n.height) : e.parts.push(ae(n));
                                break;
                            case h.LEGACY_STRIP_TILE_HORIZONTAL:
                            case h.LEGACY_STRIP_TILE_VERTICAL:
                            case h.LEGACY_STRIP_TILE:
                            case h.LEGACY_STRIP_ORIGINAL_SIZE:
                                e.parts.push(function(e) {
                                    return {
                                        transformType: l.LEGACY_CROP,
                                        width: Math.round(e.width),
                                        height: Math.round(e.height),
                                        alignment: Y(e),
                                        upscale: !1,
                                        forceUSM: !1,
                                        scaleFactor: 1,
                                        cssUpscaleNeeded: !1
                                    }
                                }(i));
                                break;
                            case h.LEGACY_STRIP_SCALE_TO_FIT:
                            case h.LEGACY_STRIP_FIT_AND_TILE:
                                e.parts.push(function(e) {
                                    return {
                                        transformType: l.FIT,
                                        width: Math.round(e.width),
                                        height: Math.round(e.height),
                                        upscale: !1,
                                        forceUSM: !0,
                                        scaleFactor: 1,
                                        cssUpscaleNeeded: !1
                                    }
                                }(i));
                                break;
                            case h.LEGACY_STRIP_SCALE_TO_FILL:
                                e.parts.push(function(e) {
                                    return {
                                        transformType: l.LEGACY_FILL,
                                        width: Math.round(e.width),
                                        height: Math.round(e.height),
                                        alignment: Y(e),
                                        upscale: !1,
                                        forceUSM: !0,
                                        scaleFactor: 1,
                                        cssUpscaleNeeded: !1
                                    }
                                }(i))
                        }
                    }

                    function se(e, t) {
                        const i = W(e.src.width, e.src.height, l.FIT, t, e.devicePixelRatio, e.upscaleMethod);
                        return {
                            transformType: !e.src.width || !e.src.height ? l.FIT : l.FILL,
                            width: Math.round(i.width),
                            height: Math.round(i.height),
                            alignment: m.center,
                            upscale: i.scaleFactor > 1,
                            forceUSM: i.forceUSM,
                            scaleFactor: i.scaleFactor,
                            cssUpscaleNeeded: i.cssUpscaleNeeded,
                            upscaleMethodValue: i.upscaleMethodValue
                        }
                    }

                    function ae(e) {
                        return {
                            transformType: l.CROP,
                            x: Math.round(e.x),
                            y: Math.round(e.y),
                            width: Math.round(e.width),
                            height: Math.round(e.height),
                            upscale: !1,
                            forceUSM: !1,
                            scaleFactor: 1,
                            cssUpscaleNeeded: !1
                        }
                    }

                    function ce(e, t) {
                        t = t || {}, e.quality = function(e, t) {
                            const i = e.fileType === v.PNG,
                                n = e.fileType === v.JPG,
                                r = e.fileType === v.WEBP,
                                o = e.fileType === v.AVIF,
                                s = n || i || r || o;
                            if (s) {
                                const n = C(e.parts),
                                    r = (a = n.width, c = n.height, E[V(a, c)].quality);
                                let o = t.quality && t.quality >= 5 && t.quality <= 90 ? t.quality : r;
                                return o = i ? o + 5 : o, o
                            }
                            var a, c;
                            return 0
                        }(e, t), e.progressive = function(e) {
                            return !1 !== e.progressive
                        }(t), e.watermark = function(e) {
                            return e.watermark
                        }(t), e.autoEncode = t.autoEncode ? ? !0, e.encoding = t ? .encoding, e.unsharpMask = function(e, t) {
                            if (function(e) {
                                    const t = "number" == typeof(e = e || {}).radius && !isNaN(e.radius) && e.radius >= .1 && e.radius <= 500,
                                        i = "number" == typeof e.amount && !isNaN(e.amount) && e.amount >= 0 && e.amount <= 10,
                                        n = "number" == typeof e.threshold && !isNaN(e.threshold) && e.threshold >= 0 && e.threshold <= 255;
                                    return t && i && n
                                }(t.unsharpMask)) return {
                                radius: j(t.unsharpMask ? .radius, 2),
                                amount: j(t.unsharpMask ? .amount, 2),
                                threshold: j(t.unsharpMask ? .threshold, 2)
                            };
                            if (("number" != typeof(i = (i = t.unsharpMask) || {}).radius || isNaN(i.radius) || 0 !== i.radius || "number" != typeof i.amount || isNaN(i.amount) || 0 !== i.amount || "number" != typeof i.threshold || isNaN(i.threshold) || 0 !== i.threshold) && function(e) {
                                    const t = C(e.parts);
                                    return !(t.scaleFactor >= 1) || t.forceUSM || t.transformType === l.FIT
                                }(e)) return _;
                            var i;
                            return
                        }(e, t), e.filters = function(e) {
                            const t = e.filters || {},
                                i = {};
                            he(t[L.CONTRAST], -100, 100) && (i[L.CONTRAST] = t[L.CONTRAST]);
                            he(t[L.BRIGHTNESS], -100, 100) && (i[L.BRIGHTNESS] = t[L.BRIGHTNESS]);
                            he(t[L.SATURATION], -100, 100) && (i[L.SATURATION] = t[L.SATURATION]);
                            he(t[L.HUE], -180, 180) && (i[L.HUE] = t[L.HUE]);
                            he(t[L.BLUR], 0, 100) && (i[L.BLUR] = t[L.BLUR]);
                            return i
                        }(t)
                    }

                    function he(e, t, i) {
                        return "number" == typeof e && !isNaN(e) && 0 !== e && e >= t && e <= i
                    }

                    function le(e, t, i, n) {
                        const o = function(e) {
                                return e ? .isSEOBot ? ? !1
                            }(n),
                            s = H(t.id),
                            a = function(e, t) {
                                const i = /\.([^.]*)$/,
                                    n = new RegExp(`(${N.concat(k).join("|")})`, "g");
                                if (t && t.length) {
                                    let e = t;
                                    const r = t.match(i);
                                    return r && O.includes(r[1]) && (e = t.replace(i, "")), encodeURIComponent(e).replace(n, B)
                                }
                                const r = e.match(/\/(.*?)$/);
                                return (r ? r[1] : e).replace(i, "")
                            }(t.id, t.name),
                            c = o ? 1 : function(e) {
                                return Math.min(e.pixelAspectRatio || 1, r)
                            }(i),
                            h = $(t.id),
                            l = h,
                            d = S(t.id, n ? .hasAnimation, n ? .allowAnimatedTransform),
                            u = {
                                fileName: a,
                                fileExtension: h,
                                fileType: s,
                                fittingType: e,
                                preferredExtension: l,
                                src: {
                                    id: t.id,
                                    width: t.width,
                                    height: t.height,
                                    isCropped: !1,
                                    isAnimated: Z(t.id, n ? .hasAnimation)
                                },
                                focalPoint: {
                                    x: t.focalPoint && t.focalPoint.x,
                                    y: t.focalPoint && t.focalPoint.y
                                },
                                parts: [],
                                devicePixelRatio: c,
                                quality: 0,
                                upscaleMethod: q(n),
                                progressive: !0,
                                watermark: "",
                                unsharpMask: {},
                                filters: {},
                                transformed: d
                            };
                        return d && (oe(u, t, i), ce(u, n)), u
                    }

                    function de(e, t, i) {
                        const n = { ...i
                            },
                            r = X("isMobile");
                        switch (e) {
                            case h.LEGACY_BG_FIT_AND_TILE:
                            case h.LEGACY_BG_FIT_AND_TILE_HORIZONTAL:
                            case h.LEGACY_BG_FIT_AND_TILE_VERTICAL:
                            case h.LEGACY_BG_NORMAL:
                                const e = r ? a : o,
                                    i = r ? c : s;
                                n.width = Math.min(e, t.width), n.height = Math.min(i, Math.round(n.width / (t.width / t.height))), n.pixelAspectRatio = 1
                        }
                        return n
                    }
                    const ue = y `fit/w_${"width"},h_${"height"}`,
                        me = y `fill/w_${"width"},h_${"height"},al_${"alignment"}`,
                        ge = y `fill/w_${"width"},h_${"height"},fp_${"focalPointX"}_${"focalPointY"}`,
                        pe = y `crop/x_${"x"},y_${"y"},w_${"width"},h_${"height"}`,
                        fe = y `crop/w_${"width"},h_${"height"},al_${"alignment"}`,
                        _e = y `fill/w_${"width"},h_${"height"},al_${"alignment"}`,
                        be = y `,lg_${"upscaleMethodValue"}`,
                        Te = y `,q_${"quality"}`,
                        Ie = y `,quality_auto`,
                        Ee = y `,usm_${"radius"}_${"amount"}_${"threshold"}`,
                        we = y `,bl`,
                        Le = y `,wm_${"watermark"}`,
                        ve = {
                            [L.CONTRAST]: y `,con_${"contrast"}`,
                            [L.BRIGHTNESS]: y `,br_${"brightness"}`,
                            [L.SATURATION]: y `,sat_${"saturation"}`,
                            [L.HUE]: y `,hue_${"hue"}`,
                            [L.BLUR]: y `,blur_${"blur"}`
                        },
                        Ae = y `,enc_auto`,
                        ye = y `,enc_avif`,
                        Ce = y `,enc_pavif`,
                        Oe = y `,pstr`;

                    function Re(e, t, i, r = {}, o) {
                        if (S(t.id, r ? .hasAnimation, r ? .allowAnimatedTransform)) {
                            if (G(t.id) || P(t.id)) {
                                const {
                                    alignment: n,
                                    ...s
                                } = i;
                                t.focalPoint = {
                                    x: void 0,
                                    y: void 0
                                }, delete t ? .crop, o = le(e, t, s, r)
                            } else o = o || le(e, t, i, r);
                            return function(e) {
                                const t = [];
                                e.parts.forEach(e => {
                                    switch (e.transformType) {
                                        case l.CROP:
                                            t.push(pe(e));
                                            break;
                                        case l.LEGACY_CROP:
                                            t.push(fe(e));
                                            break;
                                        case l.LEGACY_FILL:
                                            let i = _e(e);
                                            e.upscale && (i += be(e)), t.push(i);
                                            break;
                                        case l.FIT:
                                            let n = ue(e);
                                            e.upscale && (n += be(e)), t.push(n);
                                            break;
                                        case l.FILL:
                                            let r = me(e);
                                            e.upscale && (r += be(e)), t.push(r);
                                            break;
                                        case l.FILL_FOCAL:
                                            let o = ge(e);
                                            e.upscale && (o += be(e)), t.push(o)
                                    }
                                });
                                let i = t.join("/");
                                return e.quality && (i += Te(e)), e.unsharpMask && (i += Ee(e.unsharpMask)), e.progressive || (i += we(e)), e.watermark && (i += Le(e)), e.filters && (i += Object.keys(e.filters).map(t => ve[t](e.filters)).join("")), e.fileType !== v.GIF && (e.encoding === A.AVIF ? (i += ye(e), i += Ie(e)) : e.encoding === A.PAVIF ? (i += Ce(e), i += Ie(e)) : e.autoEncode && (i += Ae(e))), e.src ? .isAnimated && e.transformed && (i += Oe(e)), `${e.src.id}/${n}/${i}/${e.fileName}.${e.preferredExtension}`
                            }(o)
                        }
                        return t.id
                    }
                    const Me = {
                            [d.CENTER]: "50% 50%",
                            [d.TOP_LEFT]: "0% 0%",
                            [d.TOP_RIGHT]: "100% 0%",
                            [d.TOP]: "50% 0%",
                            [d.BOTTOM_LEFT]: "0% 100%",
                            [d.BOTTOM_RIGHT]: "100% 100%",
                            [d.BOTTOM]: "50% 100%",
                            [d.RIGHT]: "100% 50%",
                            [d.LEFT]: "0% 50%"
                        },
                        Se = Object.entries(Me).reduce((e, [t, i]) => (e[i] = t, e), {}),
                        xe = [h.TILE, h.TILE_HORIZONTAL, h.TILE_VERTICAL, h.LEGACY_BG_FIT_AND_TILE, h.LEGACY_BG_FIT_AND_TILE_HORIZONTAL, h.LEGACY_BG_FIT_AND_TILE_VERTICAL],
                        Ge = [h.LEGACY_ORIGINAL_SIZE, h.ORIGINAL_SIZE, h.LEGACY_BG_NORMAL];

                    function Fe(e, t, {
                        width: i,
                        height: n
                    }) {
                        return e === h.TILE && t.width > i && t.height > n
                    }

                    function Pe(e, {
                        width: t,
                        height: i
                    }) {
                        if (!t || !i) {
                            const n = t || Math.min(980, e.width),
                                r = n / e.width;
                            return {
                                width: n,
                                height: i || e.height * r
                            }
                        }
                        return {
                            width: t,
                            height: i
                        }
                    }

                    function Ne(e, t, i, n = "center") {
                        const r = {
                            img: {},
                            container: {}
                        };
                        if (e === h.SCALE_TO_FILL) {
                            const e = t.focalPoint && function(e) {
                                    const t = `${e.x}% ${e.y}%`;
                                    return Se[t] || ""
                                }(t.focalPoint),
                                o = e || n;
                            t.focalPoint && !e ? r.img = {
                                objectPosition: ke(t, i, t.focalPoint)
                            } : r.img = {
                                objectPosition: Me[o]
                            }
                        } else [h.LEGACY_ORIGINAL_SIZE, h.ORIGINAL_SIZE].includes(e) ? r.img = {
                            objectFit: "none",
                            top: "auto",
                            left: "auto",
                            right: "auto",
                            bottom: "auto"
                        } : xe.includes(e) && (r.container = {
                            backgroundSize: `${t.width}px ${t.height}px`
                        });
                        return r
                    }

                    function ke(e, t, i) {
                        const {
                            width: n,
                            height: r
                        } = e, {
                            width: o,
                            height: s
                        } = t, {
                            x: a,
                            y: c
                        } = i;
                        if (!o || !s) return `${a}% ${c}%`;
                        const h = Math.max(o / n, s / r),
                            l = n * h,
                            d = r * h,
                            u = Math.max(0, Math.min(l - o, l * (a / 100) - o / 2)),
                            m = Math.max(0, Math.min(d - s, d * (c / 100) - s / 2));
                        return `${u&&Math.floor(u/(l-o)*100)}% ${m&&Math.floor(m/(d-s)*100)}%`
                    }
                    const Be = {
                        width: "100%",
                        height: "100%"
                    };

                    function He(e, t, i, n = {}) {
                        const {
                            autoEncode: r = !0,
                            isSEOBot: o,
                            shouldLoadHQImage: s,
                            hasAnimation: a,
                            allowAnimatedTransform: c,
                            encoding: l
                        } = n;
                        if (!M(e, t, i)) return b;
                        const d = void 0 === c || c,
                            u = S(t.id, a, d);
                        if (!u || s) return $e(e, t, i, { ...n,
                            autoEncode: r,
                            useSrcset: u
                        });
                        const m = { ...i,
                                ...Pe(t, i)
                            },
                            {
                                alignment: g,
                                htmlTag: p
                            } = m,
                            f = Fe(e, t, m),
                            _ = function(e, t, {
                                width: i,
                                height: n
                            }, r = !1) {
                                if (r) return {
                                    width: i,
                                    height: n
                                };
                                const o = !Ge.includes(e),
                                    s = Fe(e, t, {
                                        width: i,
                                        height: n
                                    }),
                                    a = !s && xe.includes(e),
                                    c = a ? t.width : i,
                                    h = a ? t.height : n,
                                    l = o ? function(e, t) {
                                        return e > 900 ? t ? .05 : .15 : e > 500 ? t ? .1 : .18 : e > 200 ? .25 : 1
                                    }(c, x(t.id)) : 1;
                                return {
                                    width: s ? 1920 : c * l,
                                    height: h * l
                                }
                            }(e, t, m, o),
                            T = function(e, t, i) {
                                return i ? 0 : xe.includes(t) ? 1 : e > 200 ? 2 : 3
                            }(m.width, e, o),
                            I = function(e, t) {
                                const i = xe.includes(e) && !t;
                                return e === h.SCALE_TO_FILL || i ? h.SCALE_TO_FIT : e
                            }(e, f),
                            E = Ne(e, t, i, g),
                            {
                                uri: w
                            } = $e(I, t, { ..._,
                                alignment: g,
                                htmlTag: p
                            }, {
                                autoEncode: r,
                                filters: T ? {
                                    blur: T
                                } : {},
                                hasAnimation: a,
                                allowAnimatedTransform: d,
                                encoding: l
                            }),
                            {
                                attr: L = {},
                                css: v
                            } = $e(e, t, { ...m,
                                alignment: g,
                                htmlTag: p
                            }, {});
                        return v.img = v.img || {}, v.container = v.container || {}, Object.assign(v.img, E.img, Be), Object.assign(v.container, E.container), {
                            uri: w,
                            css: v,
                            attr: L,
                            transformed: !0
                        }
                    }

                    function $e(e, t, i, n) {
                        let r = {};
                        if (M(e, t, i)) {
                            const o = de(e, t, i),
                                s = le(e, t, o, n);
                            r.uri = Re(e, t, o, n, s), n ? .useSrcset && (r.srcset = function(e, t, i, n, r) {
                                const o = i.pixelAspectRatio || 1;
                                return {
                                    dpr: [`${1===o?r.uri:Re(e,t,{...i,pixelAspectRatio:1},n)} 1x`, `${2===o?r.uri:Re(e,t,{...i,pixelAspectRatio:2},n)} 2x`]
                                }
                            }(e, t, o, n, r)), Object.assign(r, function(e, t) {
                                let i;
                                return i = t.htmlTag === g.BG ? ee : t.htmlTag === g.SVG ? re : ne, i(e, t)
                            }(s, o), {
                                transformed: s.transformed
                            })
                        } else r = b;
                        return r
                    }

                    function Ue(e, t, i, n) {
                        if (M(e, t, i)) {
                            const r = de(e, t, i);
                            return {
                                uri: Re(e, t, r, n || {}, le(e, t, r, n))
                            }
                        }
                        return {
                            uri: ""
                        }
                    }
                    const We = "https://static.wixstatic.com/media/",
                        ze = /^media\//i,
                        Ye = "undefined" != typeof window ? window.devicePixelRatio : 1,
                        De = (e, t) => {
                            const i = t && t.baseHostURL;
                            return i ? `${i}${e}` : (e => ze.test(e) ? `https://static.wixstatic.com/${e}` : `${We}${e}`)(e)
                        };
                    Q();
                    const Ve = "center",
                        je = [1920, 1536, 1366, 1280, 980],
                        qe = (e, t, i, n, r, o, s, a, c, h, l, d, u, m, g, p) => {
                            const f = "original_size" === p,
                                _ = t / i;
                            return je.map((p, b) => {
                                const T = 980 === p,
                                    I = t => T ? r : e / 100 * (t - 2 * (g || 0)),
                                    E = I(je[b + 1]),
                                    w = I(p),
                                    L = !(f || T) && ((e, t, i, n, r, o, s, a = Ve) => {
                                        if (e > t) {
                                            const e = n,
                                                t = Math.round(n / (o / r));
                                            let s = Math.round(i / 2 - t / 2);
                                            const c = 0;
                                            return a.includes("top") ? s = 0 : a.includes("bottom") && (s = i - t), {
                                                width: e,
                                                height: t,
                                                x: c,
                                                y: s
                                            }
                                        } {
                                            const e = Math.round(i / (r / s)),
                                                t = i;
                                            let o = Math.round(n / 2 - e / 2);
                                            const c = 0;
                                            return a.includes("left") ? o = 0 : a.includes("right") && (o = n - e), {
                                                width: e,
                                                height: t,
                                                x: o,
                                                y: c
                                            }
                                        }
                                    })(E / n, _, i, t, n, E, w, c),
                                    {
                                        srcset: v,
                                        fallbackSrc: A,
                                        css: y
                                    } = Ze({
                                        displayMode: f ? "original_size" : T ? "fill" : "fit",
                                        uri: o,
                                        width: t,
                                        height: i,
                                        crop: u || L,
                                        name: a,
                                        focalPoint: d,
                                        alignType: c,
                                        quality: s,
                                        upscaleMethod: l,
                                        hasAnimation: h,
                                        encoding: m
                                    }, w, n);
                                return f && y && (y.img.objectFit = "cover"), {
                                    srcset: v || "",
                                    sizes: T ? `${e}vw` : `${w}px`,
                                    media: `(max-width: ${p}px)`,
                                    fallbackSrc: A,
                                    imgStyle: y ? .img
                                }
                            })
                        },
                        Ze = (e, t, i) => {
                            const {
                                displayMode: n,
                                uri: r,
                                width: o,
                                height: s,
                                name: a,
                                crop: c,
                                focalPoint: h,
                                alignType: l,
                                quality: d,
                                upscaleMethod: u,
                                hasAnimation: m,
                                allowAnimatedTransform: g,
                                encoding: p,
                                siteMargin: f,
                                widthProportion: _
                            } = e;
                            if (_) {
                                const e = qe(_, o, s, i, t, r, d, a, l, m, u, h, c, p, f, n).filter(Boolean).reverse();
                                return {
                                    fallbackSrc: e[0].fallbackSrc,
                                    sources: e,
                                    css: e[0].imgStyle
                                }
                            } {
                                const {
                                    srcset: e,
                                    css: f,
                                    uri: _
                                } = $e(n, {
                                    id: r,
                                    width: o,
                                    height: s,
                                    name: a,
                                    crop: c,
                                    focalPoint: h
                                }, {
                                    width: t,
                                    height: i,
                                    alignment: l
                                }, {
                                    focalPoint: h,
                                    name: a,
                                    quality: d ? .quality,
                                    upscaleMethod: u,
                                    hasAnimation: m,
                                    allowAnimatedTransform: g,
                                    useSrcset: !0,
                                    encoding: p
                                }), b = e ? .dpr ? .map(e => /^[a-z]+:/.test(e) ? e : `${Xe}${e}`);
                                return {
                                    fallbackSrc: `${Xe}${_}`,
                                    srcset: b ? .join(", ") || "",
                                    css: f
                                }
                            }
                        };
                    Q();
                    const Je = {
                            getScaleToFitImageURL: function(e, t, i, n, r, o) {
                                const s = Ue(h.SCALE_TO_FIT, {
                                    id: e,
                                    width: t,
                                    height: i,
                                    name: o && o.name
                                }, {
                                    width: n,
                                    height: r,
                                    htmlTag: g.IMG,
                                    alignment: d.CENTER,
                                    pixelAspectRatio: o ? .devicePixelRatio ? ? Ye
                                }, o);
                                return De(s.uri, o)
                            },
                            getScaleToFillImageURL: function(e, t, i, n, r, o) {
                                const s = Ue(h.SCALE_TO_FILL, {
                                    id: e,
                                    width: t,
                                    height: i,
                                    name: o && o.name,
                                    focalPoint: {
                                        x: o && o.focalPoint && o.focalPoint.x,
                                        y: o && o.focalPoint && o.focalPoint.y
                                    }
                                }, {
                                    width: n,
                                    height: r,
                                    htmlTag: g.IMG,
                                    alignment: d.CENTER,
                                    pixelAspectRatio: o ? .devicePixelRatio ? ? Ye
                                }, o);
                                return De(s.uri, o)
                            },
                            getCropImageURL: function(e, t, i, n, r, o, s, a, c, l) {
                                const u = Ue(h.SCALE_TO_FILL, {
                                    id: e,
                                    width: t,
                                    height: i,
                                    name: l && l.name,
                                    crop: {
                                        x: n,
                                        y: r,
                                        width: o,
                                        height: s
                                    }
                                }, {
                                    width: a,
                                    height: c,
                                    htmlTag: g.IMG,
                                    alignment: d.CENTER,
                                    pixelAspectRatio: l ? .devicePixelRatio ? ? Ye
                                }, l);
                                return De(u.uri, l)
                            }
                        },
                        Xe = We
                },
                72757: (e, t, i) => {
                    (0, i(30012).Rr)()
                },
                98700: (e, t, i) => {
                    var n = i(30012),
                        r = i(20826);
                    ((e = window) => {
                        const {
                            mediaServices: t,
                            environmentConsts: i,
                            requestUrl: o,
                            staticVideoUrl: s
                        } = e.customElementNamespace;
                        (0, n.EH)(e, t, { ...i,
                            prefersReducedMotion: (0, r.O)(window, o),
                            staticVideoUrl: s
                        }), (0, n.jh)(e), (0, n.p7)(e, t, i)
                    })(), window.resolveExternalsRegistryModule("imageClientApi")
                },
                30012: (e, t, i) => {
                    i.d(t, {
                        Rr: () => F,
                        Aq: () => h,
                        p7: () => O,
                        jh: () => N,
                        EH: () => $,
                        KU: () => c,
                        _o: () => a,
                        vk: () => l,
                        NL: () => R,
                        yO: () => A
                    });
                    var n = i(17709),
                        r = i.n(n);
                    const o = (e, t, i) => {
                            let n = 1,
                                r = 0;
                            for (let o = 0; o < e.length; o++) {
                                const s = e[o];
                                if (s > t) return !1;
                                if (r += s, r > t && (n++, r = s, n > i)) return !1
                            }
                            return !0
                        },
                        s = (e, t, i) => {
                            let n = -1 / 0;
                            const r = e.map(e => (e.height + t > n && (n = e.height + t), e.height + t));
                            let s = n,
                                a = n * e.length,
                                c = n;
                            for (; s < a;) {
                                const e = Math.floor((s + a) / 2);
                                o(r, e, i) ? a = e : s = e + 1, c = s
                            }
                            return c - t
                        };

                    function a() {
                        class e extends HTMLElement {
                            constructor() {
                                super(...arguments), this.containerWidth = 0, this.isActive = !1, this.isDuringCalc = !1, this.attachObservers = () => {
                                    this.mutationObserver ? .observe(this, {
                                        childList: !0,
                                        subtree: !0
                                    }), this.containerWidthObserver ? .observe(this), Array.from(this.children).forEach(e => {
                                        this.handleItemAdded(e)
                                    })
                                }, this.detachHeightCalcObservers = () => {
                                    this.mutationObserver ? .disconnect(), this.containerWidthObserver ? .disconnect(), this.childResizeObserver ? .disconnect()
                                }, this.recalcHeight = () => {
                                    this.isActive && r().measure(() => {
                                        if (!this.isActive || this.isDuringCalc) return;
                                        this.isDuringCalc = !0;
                                        const e = getComputedStyle(this),
                                            t = s(this.itemsHeights, this.getRowGap(e), this.getColumnCount(e));
                                        this.isDuringCalc = !1, r().mutate(() => {
                                            this.setContainerHeight(t), this.style.setProperty("visibility", null)
                                        })
                                    })
                                }, this.cleanUp = () => {
                                    this.detachHeightCalcObservers(), this.removeContainerHeight(), this.isActiveObserver ? .disconnect()
                                }, this.handleItemAdded = e => {
                                    e instanceof window.HTMLElement && this.childResizeObserver ? .observe(e)
                                }, this.handleItemRemoved = e => {
                                    e instanceof window.HTMLElement && this.childResizeObserver ? .unobserve(e)
                                }, this.createObservers = () => {
                                    this.containerWidthObserver = new ResizeObserver(e => {
                                        const t = e[0];
                                        if (t.contentRect.width !== this.containerWidth) {
                                            if (0 === this.containerWidth) return void(this.containerWidth = t.contentRect.width);
                                            this.containerWidth = t.contentRect.width, this.recalcHeight()
                                        }
                                    }), this.mutationObserver = new MutationObserver(e => {
                                        e.forEach(e => {
                                            Array.from(e.removedNodes).forEach(this.handleItemRemoved), Array.from(e.addedNodes).forEach(this.handleItemAdded)
                                        }), this.recalcHeight()
                                    }), this.childResizeObserver = new ResizeObserver(() => {
                                        this.recalcHeight()
                                    }), this.isActiveObserver = new ResizeObserver(() => {
                                        this.setIsActive()
                                    })
                                }
                            }
                            setContainerHeight(e) {
                                this.style.setProperty("--flex-columns-height", `${e}px`)
                            }
                            removeContainerHeight() {
                                this.style.removeProperty("--flex-columns-height")
                            }
                            getColumnCount(e) {
                                const t = e.getPropertyValue("--flex-column-count");
                                return parseInt(t, 10)
                            }
                            getRowGap(e) {
                                const t = e.getPropertyValue("row-gap");
                                return parseInt(t || "0", 10)
                            }
                            activate() {
                                this.isActive = !0, this.attachObservers(), this.recalcHeight()
                            }
                            deactivate() {
                                this.isActive = !1, this.detachHeightCalcObservers(), this.removeContainerHeight()
                            }
                            calcActive() {
                                return "multi-column-layout" === getComputedStyle(this).getPropertyValue("--container-layout-type")
                            }
                            get itemsHeights() {
                                return Array.from(this.children).map(e => {
                                    const t = getComputedStyle(e);
                                    let i = parseFloat(t.height || "0");
                                    return i += parseFloat(t.marginTop || "0"), i += parseFloat(t.marginBottom || "0"), {
                                        height: i
                                    }
                                })
                            }
                            setIsActive() {
                                const e = this.calcActive();
                                this.isActive !== e && (e ? this.activate() : this.deactivate())
                            }
                            connectedCallback() {
                                this.cleanUp(), this.createObservers(), this.setIsActive(), window.document.body && this.isActiveObserver ? .observe(window.document.body)
                            }
                            disconnectedCallback() {
                                this.cleanUp()
                            }
                        }
                        return e
                    }
                    const c = "multi-column-layouter",
                        h = () => {
                            const e = {
                                    observedElementToRelayoutTarget: new Map,
                                    getLayoutTargets(t) {
                                        const i = new Set;
                                        return t.forEach(t => i.add(e.observedElementToRelayoutTarget.get(t))), i
                                    },
                                    observe: i => {
                                        e.observedElementToRelayoutTarget.set(i, i), t.observe(i)
                                    },
                                    unobserve: i => {
                                        e.observedElementToRelayoutTarget.delete(i), t.unobserve(i)
                                    },
                                    observeChild: (i, n) => {
                                        e.observedElementToRelayoutTarget.set(i, n), t.observe(i)
                                    },
                                    unobserveChild: i => {
                                        e.observedElementToRelayoutTarget.delete(i), t.unobserve(i)
                                    }
                                },
                                t = new window.ResizeObserver(t => {
                                    e.getLayoutTargets(t.map(e => e.target)).forEach(e => e.reLayout())
                                });
                            return e
                        },
                        l = (e, t = window) => {
                            let i = !1;
                            return (...n) => {
                                i || (i = !0, t.requestAnimationFrame(() => {
                                    i = !1, e(...n)
                                }))
                            }
                        };

                    function d(...e) {
                        let t = e[0];
                        for (let i = 1; i < e.length; ++i) t = `${t.replace(/\/$/,"")}/${e[i].replace(/^\//,"")}`;
                        return t
                    }
                    var u = i(22538);
                    const m = (e, t, i) => {
                            if (/(^https?)|(^data)|(^blob)|(^\/\/)/.test(e)) return e;
                            let n = `${t}/`;
                            return e && (/^micons\//.test(e) ? n = i : "ico" === /[^.]+$/.exec(e)[0] && (n = n.replace("media", "ficons"))), n + e
                        },
                        g = e => {
                            const t = window.location.search.split("&").map(e => e.split("=")).find(e => e[0].toLowerCase().includes("devicepixelratio"));
                            return (t ? Number(t[1]) : null) || e || 1
                        };
                    const p = {
                            columnCount: 1,
                            columns: 1,
                            fontWeight: 1,
                            lineHeight: 1,
                            opacity: 1,
                            zIndex: 1,
                            zoom: 1
                        },
                        f = (e, t) => e && t && Object.keys(t).forEach(i => e.setAttribute(i, t[i])),
                        _ = (e, t) => e && t && Object.keys(t).forEach(i => {
                            const n = t[i];
                            void 0 !== n ? e.style[i] = ((e, t) => "number" != typeof t || p[e] ? t : `${t}px`)(i, n) : e.style.removeProperty(i)
                        }),
                        b = (e, t) => e && t && Object.keys(t).forEach(i => {
                            e.style.setProperty(i, t[i])
                        }),
                        T = (e, t, i = !0) => {
                            return e && i ? (n = e.dataset[t]) ? "true" === n || "false" !== n && ("null" === n ? null : "" + +n === n ? +n : n) : n : e.dataset[t];
                            var n
                        },
                        I = (e, t) => e && t && Object.assign(e.dataset, t),
                        E = e => e || document.documentElement.clientHeight || window.innerHeight || 0,
                        w = {
                            fit: "contain",
                            fill: "cover"
                        };
                    const L = (e = window) => ({
                        measure: function(e, t, i, {
                            containerId: n,
                            bgEffectName: r
                        }, o) {
                            const s = i[e],
                                a = i[n],
                                {
                                    width: c,
                                    height: h
                                } = o.getMediaDimensionsByEffect(r, a.offsetWidth, a.offsetHeight, E(o.getScreenHeightOverride ? .()));
                            t.width = c, t.height = h, t.currentSrc = s.style.backgroundImage, t.bgEffectName = s.dataset.bgEffectName
                        },
                        patch: function(t, i, n, r, o) {
                            const s = n[t];
                            r.targetWidth = i.width, r.targetHeight = i.height;
                            const a = ((e, t, i) => {
                                const {
                                    targetWidth: n,
                                    targetHeight: r,
                                    imageData: o,
                                    filters: s,
                                    displayMode: a = u.fittingTypes.SCALE_TO_FILL
                                } = e;
                                if (!n || !r || !o.uri) return {
                                    uri: "",
                                    css: {}
                                };
                                const {
                                    width: c,
                                    height: h,
                                    crop: l,
                                    name: d,
                                    focalPoint: p,
                                    upscaleMethod: f,
                                    quality: _,
                                    devicePixelRatio: b = t.devicePixelRatio
                                } = o, T = {
                                    filters: s,
                                    upscaleMethod: f,
                                    ..._,
                                    hasAnimation: e ? .hasAnimation || o ? .hasAnimation
                                }, I = g(b), E = {
                                    id: o.uri,
                                    width: c,
                                    height: h,
                                    ...l && {
                                        crop: l
                                    },
                                    ...p && {
                                        focalPoint: p
                                    },
                                    ...d && {
                                        name: d
                                    }
                                }, w = {
                                    width: n,
                                    height: r,
                                    htmlTag: i || "img",
                                    pixelAspectRatio: I,
                                    alignment: e.alignType || u.alignTypes.CENTER
                                }, L = (0, u.getData)(a, E, w, T);
                                return L.uri = m(L.uri, t.staticMediaUrl, t.mediaRootUrl), L
                            })(r, o, "bg");
                            ! function(e = "", t) {
                                return !e.includes(t) || !!e != !!t
                            }(i.currentSrc, a.uri) ? _(s, a.css.container): function(t, i) {
                                const n = {
                                        backgroundImage: `url("${i.uri}")`,
                                        ...i.css.container
                                    },
                                    r = new e.Image;
                                r.onload = _.bind(null, t, n), r.src = i.uri
                            }(s, a)
                        }
                    });
                    const v = (e, t, i) => {
                        void 0 === e.customElements.get(t) && e.customElements.define(t, i)
                    };

                    function A(e, t = window) {
                        class i extends t.HTMLElement {
                            constructor() {
                                super()
                            }
                            reLayout() {}
                            connectedCallback() {
                                this.observeResize(), this.reLayout()
                            }
                            disconnectedCallback() {
                                this.unobserveResize(), this.unobserveChildren()
                            }
                            observeResize() {
                                e.resizeService.observe(this)
                            }
                            unobserveResize() {
                                e.resizeService.unobserve(this)
                            }
                            observeChildren(e) {
                                this.childListObserver || (this.childListObserver = new t.MutationObserver(() => this.reLayout())), this.childListObserver.observe(e, {
                                    childList: !0
                                })
                            }
                            observeChildAttributes(e, i = []) {
                                this.childrenAttributesObservers || (this.childrenAttributesObservers = []);
                                const n = new t.MutationObserver(() => this.reLayout());
                                n.observe(e, {
                                    attributeFilter: i
                                }), this.childrenAttributesObservers.push(n)
                            }
                            observeChildResize(t) {
                                this.childrenResizeObservers || (this.childrenResizeObservers = []), e.resizeService.observeChild(t, this), this.childrenResizeObservers.push(t)
                            }
                            unobserveChildrenResize() {
                                this.childrenResizeObservers && (this.childrenResizeObservers.forEach(t => {
                                    e.resizeService.unobserveChild(t)
                                }), this.childrenResizeObservers = null)
                            }
                            unobserveChildren() {
                                if (this.childListObserver && (this.childListObserver.disconnect(), this.childListObserver = null), this.childrenAttributesObservers) {
                                    for (let e of this.childrenAttributesObservers) e.disconnect(), e = null;
                                    this.childrenAttributesObservers = null
                                }
                                this.unobserveChildrenResize()
                            }
                        }
                        return i
                    }
                    const y = e => {
                            if (e.customElementNamespace || (e.customElementNamespace = {}), void 0 === e.customElementNamespace.WixElement) {
                                const t = A({
                                    resizeService: h()
                                }, e);
                                return e.customElementNamespace.WixElement = t, t
                            }
                            return e.customElementNamespace.WixElement
                        },
                        C = "wix-bg-image",
                        O = (e = globalThis.window, t = {}, i = {
                            experiments: {}
                        }) => {
                            if (e && void 0 === e.customElements.get(C)) {
                                const n = function(e, t, i, n = window) {
                                    const r = L(n);
                                    return class extends e {
                                        constructor() {
                                            super()
                                        }
                                        reLayout() {
                                            if (function(e) {
                                                    return e.isExperimentOpen("specs.thunderbolt.tb_stop_client_images") || e.isExperimentOpen("specs.thunderbolt.final_force_webp") || e.isExperimentOpen("specs.thunderbolt.final_force_no_webp")
                                                }(t)) return;
                                            const e = {},
                                                o = {},
                                                s = this.getAttribute("id"),
                                                a = JSON.parse(this.dataset.tiledImageInfo),
                                                {
                                                    bgEffectName: c
                                                } = this.dataset,
                                                {
                                                    containerId: h
                                                } = a,
                                                l = n.document.getElementById(h);
                                            e[s] = this, e[h] = l, a.displayMode = a.imageData.displayMode, t.mutationService.measure(() => {
                                                r.measure(s, o, e, {
                                                    containerId: h,
                                                    bgEffectName: c
                                                }, t)
                                            }), t.mutationService.mutate(() => {
                                                r.patch(s, o, e, a, i, t)
                                            })
                                        }
                                        attributeChangedCallback(e, t) {
                                            t && this.reLayout()
                                        }
                                        disconnectedCallback() {
                                            super.disconnectedCallback()
                                        }
                                        static get observedAttributes() {
                                            return ["data-tiled-image-info"]
                                        }
                                    }
                                }(y(e), t, i, e);
                                v(e, C, n)
                            }
                        };

                    function R(e, t, i = window) {
                        const n = {
                            width: void 0,
                            height: void 0,
                            left: void 0
                        };
                        return class extends e {
                            constructor() {
                                super()
                            }
                            reLayout() {
                                const {
                                    containerId: e,
                                    pageId: r,
                                    useCssVars: o,
                                    bgEffectName: s
                                } = this.dataset, a = this.closest(`#${e}`) || i.document.getElementById(`${e}`), c = this.closest(`#${r}`) || i.document.getElementById(`${r}`), h = {};
                                t.mutationService.measure(() => {
                                    const e = "fixed" === i.getComputedStyle(this).position,
                                        n = E(t.getScreenHeightOverride ? .()),
                                        r = a.getBoundingClientRect(),
                                        l = t.getMediaDimensionsByEffect(s, r.width, r.height, n),
                                        {
                                            hasParallax: d
                                        } = l,
                                        u = c && (i.getComputedStyle(c).transition || "").includes("transform"),
                                        {
                                            width: m,
                                            height: g
                                        } = l,
                                        p = `${m}px`,
                                        f = `${g}px`;
                                    let _ = (r.width - m) / 2 + "px";
                                    if (e) {
                                        const e = i.document.documentElement.clientLeft;
                                        _ = u ? a.offsetLeft - e + "px" : r.left - e + "px"
                                    }
                                    const b = e || d ? 0 : (r.height - g) / 2 + "px",
                                        T = o ? {
                                            "--containerW": p,
                                            "--containerH": f,
                                            "--containerL": _,
                                            "--screenH_val": `${n}`
                                        } : {
                                            width: p,
                                            height: f,
                                            left: _,
                                            top: b
                                        };
                                    Object.assign(h, T)
                                }), t.mutationService.mutate(() => {
                                    o ? (_(this, n), b(this, h)) : _(this, h)
                                })
                            }
                            connectedCallback() {
                                super.connectedCallback(), t.windowResizeService.observe(this)
                            }
                            disconnectedCallback() {
                                super.disconnectedCallback(), t.windowResizeService.unobserve(this)
                            }
                            attributeChangedCallback(e, t) {
                                t && this.reLayout()
                            }
                            static get observedAttributes() {
                                return ["data-is-full-height", "data-container-size"]
                            }
                        }
                    }
                    const M = "__more__",
                        S = "moreContainer",
                        x = (e = window) => {
                            const t = (e, t, i, n, r, o, s, a) => {
                                    if (e -= r * (s ? n.length : n.length - 1), e -= a.left + a.right, t && (n = n.map(() => o)), n.some(e => 0 === e)) return null;
                                    let c = 0;
                                    const h = n.reduce((e, t) => e + t, 0);
                                    if (h > e) return null;
                                    if (t) {
                                        if (i) {
                                            const t = Math.floor(e / n.length),
                                                i = n.map(() => t);
                                            if (c = t * n.length, c < e) {
                                                const t = Math.floor(e - c);
                                                n.forEach((e, n) => {
                                                    n <= t - 1 && i[n]++
                                                })
                                            }
                                            return i
                                        }
                                        return n
                                    }
                                    if (i) {
                                        const t = Math.floor((e - h) / n.length);
                                        c = 0;
                                        const i = n.map(e => (c += e + t, e + t));
                                        if (c < e) {
                                            const t = Math.floor(e - c);
                                            n.forEach((e, n) => {
                                                n <= t - 1 && i[n]++
                                            })
                                        }
                                        return i
                                    }
                                    return n
                                },
                                i = e => Math.round(e),
                                n = e => {
                                    const t = parseFloat(e);
                                    return isFinite(t) ? t : 0
                                },
                                r = t => t.getBoundingClientRect().top > e.innerHeight / 2,
                                o = (e, t, i, n, r) => {
                                    const {
                                        width: o,
                                        height: s,
                                        alignButtons: a,
                                        hoverListPosition: c,
                                        menuItemContainerExtraPixels: h
                                    } = t, l = t.absoluteLeft, d = ((e, t, i, n, r, o, s, a, c, h) => {
                                        let l = "0px",
                                            d = "auto";
                                        const u = o.left,
                                            m = o.width;
                                        if ("left" === t ? l = "left" === r ? 0 : `${u+e.left}px` : "right" === t ? (d = "right" === r ? 0 : n - u - m - e.right + "px", l = "auto") : "left" === r ? l = `${u+(m+e.left-i)/2}px` : "right" === r ? (l = "auto", d = (m + e.right - (i + e.width)) / 2 + "px") : l = `${e.left+u+(m-(i+e.width))/2}px`, "auto" !== l) {
                                            const e = s + parseInt(l, 10);
                                            e + h > c ? (l = "auto", d = 0) : l = e < 0 ? 0 : l
                                        }
                                        "auto" !== d && (d = a - parseInt(d, 10) > c ? 0 : d);
                                        return {
                                            moreContainerLeft: l,
                                            moreContainerRight: d
                                        }
                                    })(h, a, n, o, c, i, l, l + o, t.bodyClientWidth, r);
                                    return {
                                        left: d.moreContainerLeft,
                                        right: d.moreContainerRight,
                                        top: t.needToOpenMenuUp ? "auto" : `${s}px`,
                                        bottom: t.needToOpenMenuUp ? `${s}px` : "auto"
                                    }
                                },
                                s = e => !isNaN(parseFloat(e)) && isFinite(e);
                            return {
                                measure: (o, s) => {
                                    const a = {},
                                        c = {};
                                    c[o] = s;
                                    let h = 1;
                                    const l = s.getRootNode().querySelector("[id^=site-root]");
                                    l && (h = l.getBoundingClientRect().width / l.offsetWidth);
                                    const d = (e => {
                                            const t = +T(e, "numItems");
                                            return t <= 0 || t > Number.MAX_SAFE_INTEGER ? [] : new Array(t).fill(0).map((e, t) => String(t))
                                        })(c[o]),
                                        u = (e => ["moreContainer", "itemsContainer", "dropWrapper"].concat(e, [M]))(d);
                                    u.forEach(e => {
                                        const t = `${o}${e}`;
                                        c[t] = s.getRootNode().getElementById(`${t}`)
                                    }), a.children = ((e, t, n, r) => {
                                        const o = {};
                                        return n.forEach(n => {
                                            const s = `${e}${n}`,
                                                a = t[s];
                                            a && (o[s] = {
                                                width: a.offsetWidth,
                                                boundingClientRectWidth: i(a.getBoundingClientRect().width / r),
                                                height: a.offsetHeight
                                            })
                                        }), o
                                    })(o, c, u, h);
                                    const m = c[o],
                                        g = c[`${o}itemsContainer`],
                                        p = g.childNodes,
                                        f = c[`${o}moreContainer`],
                                        _ = f.childNodes,
                                        b = T(m, "stretchButtonsToMenuWidth"),
                                        I = T(m, "sameWidthButtons"),
                                        E = m.getBoundingClientRect();
                                    a.absoluteLeft = E.left, a.bodyClientWidth = e.document.body.clientWidth, a.alignButtons = T(m, "dropalign"), a.hoverListPosition = T(m, "drophposition"), a.menuBorderY = parseInt(T(m, "menuborderY"), 10), a.ribbonExtra = parseInt(T(m, "ribbonExtra"), 10), a.ribbonEls = parseInt(T(m, "ribbonEls"), 10), a.labelPad = parseInt(T(m, "labelPad"), 10), a.menuButtonBorder = parseInt(T(m, "menubtnBorder"), 10), a.menuItemContainerMargins = (t => {
                                        const i = t.lastChild,
                                            n = e.getComputedStyle(i);
                                        return (parseInt(n.marginLeft, 10) || 0) + (parseInt(n.marginRight, 10) || 0)
                                    })(g), a.menuItemContainerExtraPixels = ((t, i) => {
                                        const r = e.getComputedStyle(t);
                                        let o = n(r.borderTopWidth) + n(r.paddingTop),
                                            s = n(r.borderBottomWidth) + n(r.paddingBottom),
                                            a = n(r.borderLeftWidth) + n(r.paddingLeft),
                                            c = n(r.borderRightWidth) + n(r.paddingRight);
                                        return i && (o += n(r.marginTop), s += n(r.marginBottom), a += n(r.marginLeft), c += n(r.marginRight)), {
                                            top: o,
                                            bottom: s,
                                            left: a,
                                            right: c,
                                            height: o + s,
                                            width: a + c
                                        }
                                    })(g, !0), a.needToOpenMenuUp = r(m), a.menuItemMarginForAllChildren = !b || "false" !== g.getAttribute("data-marginAllChildren"), a.moreSubItem = [], a.labelWidths = {}, a.linkIds = {}, a.parentId = {}, a.menuItems = {}, a.labels = {}, _.forEach((t, i) => {
                                        a.parentId[t.id] = T(t, "parentId");
                                        const n = T(t, "dataId");
                                        a.menuItems[n] = {
                                            dataId: n,
                                            parentId: T(t, "parentId"),
                                            moreDOMid: t.id,
                                            moreIndex: i
                                        }, c[t.id] = t;
                                        const r = t.querySelector("p");
                                        c[r.id] = r, a.labels[r.id] = {
                                            width: r.offsetWidth,
                                            height: r.offsetHeight,
                                            left: r.offsetLeft,
                                            lineHeight: parseInt(e.getComputedStyle(r).fontSize, 10)
                                        }, a.moreSubItem.push(t.id)
                                    }), p.forEach((e, t) => {
                                        const n = T(e, "dataId");
                                        a.menuItems[n] = a.menuItems[n] || {}, a.menuItems[n].menuIndex = t, a.menuItems[n].menuDOMid = e.id, a.children[e.id].left = e.offsetLeft;
                                        const r = e.querySelector("p");
                                        c[r.id] = r, a.labelWidths[r.id] = ((e, t) => i(e.getBoundingClientRect().width / t))(r, h);
                                        const o = e.querySelector("p");
                                        c[o.id] = o, a.linkIds[e.id] = o.id
                                    });
                                    const w = m.offsetHeight;
                                    a.height = w, a.width = m.offsetWidth, a.lineHeight = ((e, t) => e - t.menuBorderY - t.labelPad - t.ribbonEls - t.menuButtonBorder - t.ribbonExtra + "px")(w, a);
                                    const L = ((e, i, n, r, o) => {
                                        const s = i.width;
                                        i.hasOriginalGapData = {}, i.originalGapBetweenTextAndBtn = {};
                                        const a = o.map(t => {
                                                const n = r[e + t];
                                                let o;
                                                const s = T(n, "originalGapBetweenTextAndBtn");
                                                return void 0 === s ? (i.hasOriginalGapData[t] = !1, o = i.children[e + t].boundingClientRectWidth - i.labelWidths[`${e+t}label`], i.originalGapBetweenTextAndBtn[e + t] = o) : (i.hasOriginalGapData[t] = !0, o = parseFloat(s)), i.children[e + t].width > 0 ? Math.floor(i.labelWidths[`${e+t}label`] + o) : 0
                                            }),
                                            c = a.pop(),
                                            h = n.sameWidthButtons,
                                            l = n.stretchButtonsToMenuWidth;
                                        let d = !1;
                                        const u = i.menuItemContainerMargins,
                                            m = i.menuItemMarginForAllChildren,
                                            g = i.menuItemContainerExtraPixels,
                                            p = (e => e.reduce((e, t) => e > t ? e : t, -1 / 0))(a);
                                        let f = t(s, h, l, a, u, p, m, g);
                                        if (!f) {
                                            for (let e = 1; e <= a.length; e++)
                                                if (f = t(s, h, l, a.slice(0, -1 * e).concat(c), u, p, m, g), f) {
                                                    d = !0;
                                                    break
                                                }
                                            f || (d = !0, f = [c])
                                        }
                                        if (d) {
                                            const e = f[f.length - 1];
                                            for (f = f.slice(0, -1); f.length < o.length;) f.push(0);
                                            f[f.length - 1] = e
                                        }
                                        return {
                                            realWidths: f,
                                            moreShown: d
                                        }
                                    })(o, a, {
                                        sameWidthButtons: I,
                                        stretchButtonsToMenuWidth: b
                                    }, c, d.concat(M));
                                    return a.realWidths = L.realWidths, a.isMoreShown = L.moreShown, a.menuItemIds = d, a.hoverState = T(f, "hover", !1), {
                                        measures: a,
                                        domNodes: c
                                    }
                                },
                                patch: (e, t, i) => {
                                    const n = i[e];
                                    _(n, {
                                        overflowX: "visible"
                                    });
                                    const {
                                        menuItemIds: r,
                                        needToOpenMenuUp: a
                                    } = t, c = r.concat(M);
                                    I(n, {
                                        dropmode: a ? "dropUp" : "dropDown"
                                    });
                                    let h = 0;
                                    if (t.hoverState === M) {
                                        const e = t.realWidths.indexOf(0),
                                            n = t.menuItems[(l = t.menuItems, d = t => t.menuIndex === e, Object.keys(l).find(e => d(l[e], e)))],
                                            o = n.moreIndex,
                                            s = o === r.length - 1;
                                        n.moreDOMid && f(i[n.moreDOMid], {
                                            "data-listposition": s ? "dropLonely" : "top"
                                        }), Object.values(t.menuItems).filter(e => !!e.moreDOMid).forEach(e => {
                                            if (e.moreIndex < o) _(i[e.moreDOMid], {
                                                display: "none"
                                            });
                                            else {
                                                const i = `${e.moreDOMid}label`;
                                                h = Math.max(t.labels[i].width, h)
                                            }
                                        })
                                    } else t.hoverState && t.moreSubItem.forEach((i, n) => {
                                        const r = `${e+S+n}label`;
                                        h = Math.max(t.labels[r].width, h)
                                    });
                                    var l, d;
                                    ((e, t, i, n) => {
                                        const {
                                            hoverState: r
                                        } = t;
                                        if ("-1" !== r) {
                                            const {
                                                menuItemIds: a
                                            } = t, c = a.indexOf(r);
                                            if (s(t.hoverState) || r === M) {
                                                if (!t.realWidths) return;
                                                const r = Math.max(n, t.children[-1 !== c ? e + c : e + M].width),
                                                    a = Math.max(n, t.children[`${e}dropWrapper`].width),
                                                    h = ((e, t) => e + 15 + t.menuBorderY + t.labelPad + t.menuButtonBorder)(0 !== t.moreSubItem.length ? t.labels[`${t.moreSubItem[0]}label`].lineHeight : 0, t);
                                                t.moreSubItem.forEach(e => {
                                                    _(i[e], {
                                                        minWidth: `${r}px`
                                                    }), _(i[`${e}label`], {
                                                        minWidth: "0px",
                                                        lineHeight: `${h}px`
                                                    })
                                                });
                                                const l = s(t.hoverState) ? t.hoverState : "__more__",
                                                    d = {
                                                        width: t.children[e + l].width,
                                                        left: t.children[e + l].left
                                                    },
                                                    u = o(0, t, d, r, a);
                                                _(i[`${e}${S}`], {
                                                    left: u.left,
                                                    right: u.right
                                                }), _(i[`${e}dropWrapper`], {
                                                    left: u.left,
                                                    right: u.right,
                                                    top: u.top,
                                                    bottom: u.bottom
                                                })
                                            }
                                        }
                                    })(e, t, i, h), t.originalGapBetweenTextAndBtn && c.forEach(n => {
                                        t.hasOriginalGapData[n] || I(i[`${e}${n}`], {
                                            originalGapBetweenTextAndBtn: t.originalGapBetweenTextAndBtn[`${e}${n}`]
                                        })
                                    }), ((e, t, i, n) => {
                                        const {
                                            realWidths: r,
                                            height: o,
                                            menuItemContainerExtraPixels: s
                                        } = i;
                                        let a = 0,
                                            c = null,
                                            h = null;
                                        const l = i.lineHeight,
                                            d = o - s.height;
                                        for (let o = 0; o < n.length; o++) {
                                            const s = r[o],
                                                u = s > 0,
                                                m = e + n[o];
                                            h = i.linkIds[m], u ? (a++, c = m, _(t[m], {
                                                width: `${s}px`,
                                                height: `${d}px`,
                                                position: "relative",
                                                "box-sizing": "border-box",
                                                overflow: "visible",
                                                visibility: "inherit"
                                            }), _(t[`${m}label`], {
                                                "line-height": l
                                            }), f(t[m], {
                                                "aria-hidden": !1
                                            })) : (_(t[m], {
                                                height: "0px",
                                                overflow: "hidden",
                                                position: "absolute",
                                                visibility: "hidden"
                                            }), f(t[m], {
                                                "aria-hidden": !0
                                            }), f(t[h], {
                                                tabIndex: -1
                                            }))
                                        }
                                        1 === a && (I(t[`${e}moreContainer`], {
                                            listposition: "lonely"
                                        }), I(t[c], {
                                            listposition: "lonely"
                                        }))
                                    })(e, i, t, c)
                                }
                            }
                        };
                    const G = "wix-dropdown-menu",
                        F = (e = globalThis.window) => {
                            if (e && void 0 === e.customElements.get(G)) {
                                const t = h(),
                                    i = function(e, t, i = window) {
                                        const n = x(i);
                                        return class extends e {
                                            constructor() {
                                                super(...arguments), this._visible = !1, this._mutationIds = {
                                                    read: null,
                                                    write: null
                                                }, this._itemsContainer = null, this._dropContainer = null, this._labelItems = []
                                            }
                                            static get observedAttributes() {
                                                return ["data-hovered-item"]
                                            }
                                            attributeChangedCallback() {
                                                this._isVisible() && this.reLayout()
                                            }
                                            connectedCallback() {
                                                this._id = this.getAttribute("id"), this._hideElement(), this._waitForDomLoad().then(() => {
                                                    super.observeResize(), this._observeChildrenResize(), this.reLayout()
                                                })
                                            }
                                            disconnectedCallback() {
                                                t.mutationService.clear(this._mutationIds.read), t.mutationService.clear(this._mutationIds.write), super.disconnectedCallback()
                                            }
                                            _waitForDomLoad() {
                                                let e;
                                                const t = new Promise(t => {
                                                    e = t
                                                });
                                                return this._isDomReady() ? e() : (this._waitForDomReadyObserver = new i.MutationObserver(() => this._onRootMutate(e)), this._waitForDomReadyObserver.observe(this, {
                                                    childList: !0,
                                                    subtree: !0
                                                })), t
                                            }
                                            _isDomReady() {
                                                return this._itemsContainer = this.getRootNode().getElementById(`${this._id}itemsContainer`), this._dropContainer = this.getRootNode().getElementById(`${this._id}dropWrapper`), this._itemsContainer && this._dropContainer
                                            }
                                            _onRootMutate(e) {
                                                this._isDomReady() && (this._waitForDomReadyObserver.disconnect(), e())
                                            }
                                            _observeChildrenResize() {
                                                const e = Array.from(this._itemsContainer.childNodes);
                                                this._labelItems = e.map(e => this.getRootNode().getElementById(`${e.getAttribute("id")}label`)), this._labelItems.forEach(e => super.observeChildResize(e))
                                            }
                                            _setVisibility(e) {
                                                this._visible = e, this.style.visibility = e ? "inherit" : "hidden"
                                            }
                                            _isVisible() {
                                                return this._visible
                                            }
                                            _hideElement() {
                                                this._setVisibility(!1)
                                            }
                                            _showElement() {
                                                this._setVisibility(!0)
                                            }
                                            reLayout() {
                                                let e, i;
                                                t.mutationService.clear(this._mutationIds.read), t.mutationService.clear(this._mutationIds.write), this._mutationIds.read = t.mutationService.measure(() => {
                                                    const t = n.measure(this._id, this);
                                                    e = t.measures, i = t.domNodes
                                                }), this._mutationIds.write = t.mutationService.mutate(() => {
                                                    n.patch(this._id, e, i), this._showElement()
                                                })
                                            }
                                        }
                                    }(y(e), {
                                        resizeService: t,
                                        mutationService: r()
                                    }, e);
                                e.customElements.define(G, i)
                            }
                        };
                    const P = "wix-iframe",
                        N = (e = globalThis.window) => {
                            if (e && void 0 === e.customElements.get(P)) {
                                const t = function(e) {
                                    return class extends e {
                                        constructor() {
                                            super()
                                        }
                                        reLayout() {
                                            const e = this.querySelector("iframe");
                                            if (e) {
                                                const t = e.dataset.src;
                                                t && e.src !== t && (e.src = t, e.dataset.src = "", this.dataset.src = "")
                                            }
                                        }
                                        attributeChangedCallback(e, t, i) {
                                            i && this.reLayout()
                                        }
                                        static get observedAttributes() {
                                            return ["data-src"]
                                        }
                                    }
                                }(y(e));
                                v(e, P, t)
                            }
                        },
                        k = {
                            measure(e, t, {
                                hasBgScrollEffect: i,
                                videoWidth: n,
                                videoHeight: r,
                                fittingType: o,
                                alignType: s = "center",
                                qualities: a,
                                staticVideoUrl: c,
                                videoId: h,
                                videoFormat: l,
                                focalPoint: m
                            }) {
                                const g = i ? t.offsetWidth : e.parentElement.offsetWidth,
                                    p = e.parentElement.offsetHeight,
                                    f = parseInt(n, 10),
                                    _ = parseInt(r, 10),
                                    b = function(e, t, i, n) {
                                        return {
                                            wScale: e / i,
                                            hScale: t / n
                                        }
                                    }(g, p, f, _),
                                    T = function(e, t, i, n) {
                                        let r;
                                        r = e === u.fittingTypes.SCALE_TO_FIT ? Math.min(t.wScale, t.hScale) : Math.max(t.wScale, t.hScale);
                                        return {
                                            width: Math.round(i * r),
                                            height: Math.round(n * r)
                                        }
                                    }(o, b, f, _),
                                    I = function(e, {
                                        width: t,
                                        height: i
                                    }) {
                                        const n = ((e, t) => {
                                                const i = e.reduce((e, i) => (e[t(i)] = i, e), {});
                                                return Object.values(i)
                                            })(e, e => e.size),
                                            r = n.find(e => e.size > t * i);
                                        return r || e[e.length - 1]
                                    }(a, T),
                                    E = function(e, t, i, n) {
                                        if ("mp4" === n) return e.url ? d(t, e.url) : d(t, i, e.quality, n, "file.mp4");
                                        return ""
                                    }(I, c, h, l),
                                    L = function(e, t) {
                                        const i = e.networkState === e.NETWORK_NO_SOURCE,
                                            n = !e.currentSrc.endsWith(t);
                                        return t && (n || i)
                                    }(e, E),
                                    v = w[o] || "cover",
                                    A = m ? function(e, t, i) {
                                        const {
                                            width: n,
                                            height: r
                                        } = e, {
                                            width: o,
                                            height: s
                                        } = t, {
                                            x: a,
                                            y: c
                                        } = i;
                                        if (!o || !s) return `${a}% ${c}%`;
                                        const h = Math.max(o / n, s / r),
                                            l = n * h,
                                            d = r * h,
                                            u = Math.max(0, Math.min(l - o, l * (a / 100) - o / 2)),
                                            m = Math.max(0, Math.min(d - s, d * (c / 100) - s / 2)),
                                            g = u && Math.floor(u / (l - o) * 100),
                                            p = m && Math.floor(m / (d - s) * 100);
                                        return `${g}% ${p}%`
                                    }(T, {
                                        width: g,
                                        height: p
                                    }, m) : "",
                                    y = s.replace("_", " ");
                                return {
                                    videoSourceUrl: E,
                                    needsSrcUpdate: L,
                                    videoStyle: {
                                        height: "100%",
                                        width: "100%",
                                        objectFit: v,
                                        objectPosition: A || y
                                    }
                                }
                            },
                            mutate(e, t, i, n, r, o, s, a, c, h, l) {
                                if (r ? i.setAttribute("autoplay", "") : i.removeAttribute("autoplay"), t) {
                                    const {
                                        width: e,
                                        height: i,
                                        ...r
                                    } = n;
                                    _(t, r)
                                } else ! function(e, t, i, n, r, o) {
                                    o && t.paused && (i.style.opacity = "1", t.style.opacity = "0");
                                    const s = t.paused || "" === t.currentSrc,
                                        a = e || o;
                                    if (a && s)
                                        if (t.ontimeupdate = null, t.onseeked = null, t.onplay = null, !o && r) {
                                            const e = t.muted;
                                            t.muted = !0, t.ontimeupdate = () => {
                                                t.currentTime > 0 && (t.ontimeupdate = null, t.onseeked = () => {
                                                    t.onseeked = null, t.muted = e, B(t, i, n)
                                                }, t.currentTime = 0)
                                            }
                                        } else t.onplay = () => {
                                            o || (t.onplay = null), B(t, i, n)
                                        }
                                }(s, i, e, a, r, l), _(i, n);
                                ! function(e, t, i) {
                                    e && (t.src = i, t.load())
                                }(s, i, o), i.playbackRate = h
                            }
                        };

                    function B(e, t, i) {
                        "fade" === i && (t.style.transition = "opacity 1.6s ease-out"), t.style.opacity = "0", e.style.opacity = "1"
                    }
                    const H = "wix-video",
                        $ = (e = globalThis.window, t, i = {
                            experiments: {}
                        }) => {
                            if (e && void 0 === e.customElements.get(H)) {
                                const n = function(e, t, i) {
                                    return class extends e {
                                        constructor() {
                                            super()
                                        }
                                        connectedCallback() {
                                            i.disableImagesLazyLoading ? this.reLayout() : t.intersectionObserver.observe(this)
                                        }
                                        disconnectedCallback() {
                                            this.unobserveResize(), this.unobserveIntersect(), this.unobserveChildren()
                                        }
                                        unobserveIntersect() {
                                            t.intersectionObserver ? .unobserve(this)
                                        }
                                        reLayout() {
                                            const {
                                                isVideoDataExists: e,
                                                videoWidth: n,
                                                videoHeight: r,
                                                qualities: o,
                                                videoId: s,
                                                videoFormat: a,
                                                alignType: c,
                                                fittingType: h,
                                                focalPoint: l,
                                                hasBgScrollEffect: d,
                                                autoPlay: u,
                                                animatePoster: m,
                                                containerId: g,
                                                isEditorMode: p,
                                                playbackRate: f,
                                                hasAlpha: _
                                            } = JSON.parse(this.dataset.videoInfo);
                                            if (!e) return;
                                            const b = !i.prefersReducedMotion && u,
                                                T = this.querySelector(`video[id^="${g}"]`),
                                                I = this.querySelector(`.bgVideoposter[id^="${g}"]`);
                                            if (this.unobserveChildren(), !T || !I) return void this.observeChildren(this);
                                            const E = this.getRootNode().getElementById(`${g}`),
                                                w = E.querySelector(`.webglcanvas[id^="${g}"]`);
                                            !_ && "true" !== E.dataset.hasAlpha || w ? t.mutationService.measure(() => {
                                                const e = k.measure(T, E, {
                                                        hasBgScrollEffect: d,
                                                        videoWidth: n,
                                                        videoHeight: r,
                                                        fittingType: h,
                                                        alignType: c,
                                                        qualities: o,
                                                        staticVideoUrl: i.staticVideoUrl,
                                                        videoId: s,
                                                        videoFormat: a,
                                                        focalPoint: l
                                                    }),
                                                    {
                                                        videoSourceUrl: u,
                                                        needsSrcUpdate: g,
                                                        videoStyle: _
                                                    } = e;
                                                t.mutationService.mutate(() => {
                                                    k.mutate(I, w, T, _, b, u, g, m, a, f, p)
                                                })
                                            }) : requestAnimationFrame(() => this.reLayout())
                                        }
                                        attributeChangedCallback(e, t) {
                                            t && this.reLayout()
                                        }
                                        static get observedAttributes() {
                                            return ["data-video-info"]
                                        }
                                    }
                                }(y(e), { ...t,
                                    intersectionObserver: new IntersectionObserver(e => e.map(e => {
                                        if (e.isIntersecting) {
                                            const t = e.target;
                                            t.unobserveIntersect(), t.observeResize()
                                        }
                                        return e
                                    }), {
                                        rootMargin: "50% 100%"
                                    })
                                }, i);
                                v(e, H, n)
                            }
                        }
                },
                96567: (e, t, i) => {
                    var n = i(17709),
                        r = i.n(n),
                        o = i(33842),
                        s = i(22538),
                        a = i(30012);
                    const c = {
                        imageClientApi: s,
                        ...{
                            init: function(e, t = window) {
                                !
                                /**
                                 * @license
                                 * Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
                                 * This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
                                 * The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
                                 * The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
                                 * Code distributed by Google as part of the polymer project is also
                                 * subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
                                 */
                                function(e) {
                                    if (void 0 === e.Reflect || void 0 === e.customElements || e.customElements.hasOwnProperty("polyfillWrapFlushCallback")) return;
                                    const t = e.HTMLElement;
                                    e.HTMLElement = function() {
                                        return e.Reflect.construct(t, [], this.constructor)
                                    }, e.HTMLElement.prototype = t.prototype, e.HTMLElement.prototype.constructor = e.HTMLElement, e.Object.setPrototypeOf(e.HTMLElement, t), e.Object.defineProperty(e.HTMLElement, "name", {
                                        value: t.name
                                    })
                                }(t);
                                const i = {
                                    registry: new Set,
                                    observe(e) {
                                        i.registry.add(e)
                                    },
                                    unobserve(e) {
                                        i.registry.delete(e)
                                    }
                                };
                                e.windowResizeService.init((0, a.vk)(() => i.registry.forEach(e => e.reLayout())), t);
                                const n = (0, a.Aq)(),
                                    r = (e, i) => {
                                        void 0 === t.customElements.get(e) && t.customElements.define(e, i)
                                    },
                                    o = (0, a.yO)({
                                        resizeService: n
                                    }, t);
                                return t.customElementNamespace = {
                                    WixElement: o
                                }, r("wix-element", o), {
                                    contextWindow: t,
                                    defineWixBgMedia: e => {
                                        const n = (0, a.NL)(o, {
                                            windowResizeService: i,
                                            ...e
                                        }, t);
                                        r("wix-bg-media", n)
                                    },
                                    defineMultiColumnRepeaterElement: () => {
                                        const e = (0, a._o)();
                                        r(a.KU, e)
                                    }
                                }
                            }
                        }
                    };
                    var h = i(3412);
                    const l = () => ({
                            getSiteScale: () => {
                                const e = document.querySelector("#site-root");
                                return e ? e.getBoundingClientRect().width / e.offsetWidth : 1
                            }
                        }),
                        d = () => {
                            const e = {
                                    init: e => new ResizeObserver(e)
                                },
                                t = {
                                    init: e => window.addEventListener("resize", e)
                                },
                                i = l();
                            return c.init({
                                resizeService: e,
                                windowResizeService: t,
                                siteService: i
                            })
                        },
                        u = (e, t, i, n) => {
                            const {
                                getMediaDimensions: r,
                                ...s
                            } = o[e] || {};
                            return r ? { ...r(t, i, n),
                                ...s
                            } : {
                                width: t,
                                height: i,
                                ...s
                            }
                        },
                        {
                            experiments: m,
                            media: g,
                            requestUrl: p
                        } = window.viewerModel;
                    ((e, t, i, n) => {
                        const {
                            environmentConsts: o,
                            wixCustomElements: s,
                            media: a,
                            requestUrl: m,
                            mediaServices: g
                        } = ((e, t, i, n) => {
                            const o = {
                                    staticMediaUrl: e.media.staticMediaUrl,
                                    mediaRootUrl: e.media.mediaRootUrl,
                                    experiments: {},
                                    isViewerMode: !0,
                                    devicePixelRatio: /iemobile/i.test(navigator.userAgent) ? Math.round(window.screen.availWidth / (window.screen.width || window.document.documentElement.clientWidth)) : window.devicePixelRatio,
                                    ...n
                                },
                                s = {
                                    mutationService: r(),
                                    isExperimentOpen: t => Boolean(e.experiments[t]),
                                    siteService: l()
                                },
                                a = {
                                    getMediaDimensionsByEffect: u,
                                    ...s,
                                    ...i
                                };
                            return { ...e,
                                wixCustomElements: t || d(),
                                services: s,
                                environmentConsts: o,
                                mediaServices: a
                            }
                        })(e, t, i, n), p = s ? .contextWindow || window;
                        p.wixCustomElements = s, Object.assign(p.customElementNamespace, {
                            mediaServices: g,
                            environmentConsts: o,
                            requestUrl: m,
                            staticVideoUrl: a.staticVideoUrl
                        }), (0, h.g)({ ...g
                        }, s.contextWindow, o), s.defineWixBgMedia(g), s.defineMultiColumnRepeaterElement(), window.__imageClientApi__ = c.imageClientApi
                    })({
                        experiments: m,
                        media: g,
                        requestUrl: p
                    })
                }
            }
        ]);
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/custom-element-utils.inline.99b3e2dc.bundle.min.js.map

"use strict";
        (self.webpackJsonp__wix_thunderbolt_app = self.webpackJsonp__wix_thunderbolt_app || []).push([
            [6916], {
                33842: (e, t, i) => {
                    i.r(t), i.d(t, {
                        BackgroundParallax: () => o,
                        BackgroundParallaxZoom: () => r,
                        BackgroundReveal: () => c,
                        BgCloseUp: () => d,
                        BgExpand: () => h,
                        BgFabeBack: () => l,
                        BgFadeIn: () => g,
                        BgFadeOut: () => u,
                        BgFake3D: () => m,
                        BgPanLeft: () => f,
                        BgPanRight: () => b,
                        BgParallax: () => p,
                        BgPullBack: () => v,
                        BgReveal: () => M,
                        BgRotate: () => w,
                        BgShrink: () => y,
                        BgSkew: () => x,
                        BgUnwind: () => D,
                        BgZoomIn: () => I,
                        BgZoomOut: () => S,
                        ImageParallax: () => E,
                        ImageReveal: () => P
                    });
                    var s = i(41217);
                    const n = (e, t) => ({
                            width: e,
                            height: t
                        }),
                        a = (e, t, i) => ({
                            width: e,
                            height: Math.max(t, i)
                        });
                    const o = {
                            hasParallax: !0,
                            getMediaDimensions: a
                        },
                        r = {
                            hasParallax: !0,
                            getMediaDimensions: a
                        },
                        c = {
                            hasParallax: !0,
                            getMediaDimensions: a
                        },
                        d = {
                            getMediaDimensions: n
                        },
                        h = {
                            getMediaDimensions: n
                        },
                        l = {
                            getMediaDimensions: n
                        },
                        g = {
                            getMediaDimensions: n
                        },
                        u = {
                            getMediaDimensions: n
                        },
                        m = {
                            hasParallax: !0,
                            getMediaDimensions: a
                        },
                        f = {
                            getMediaDimensions: (e, t) => ({
                                width: 1.2 * e,
                                height: t
                            })
                        },
                        b = {
                            getMediaDimensions: (e, t) => ({
                                width: 1.2 * e,
                                height: t
                            })
                        },
                        p = {
                            hasParallax: !0,
                            getMediaDimensions: a
                        },
                        v = {
                            getMediaDimensions: n
                        },
                        M = {
                            hasParallax: !0,
                            getMediaDimensions: a
                        },
                        w = {
                            getMediaDimensions: (e, t) => function(e, t, i) {
                                const n = (0, s.kU)(i),
                                    a = Math.hypot(e, t) / 2,
                                    o = Math.acos(e / 2 / a),
                                    r = e * Math.abs(Math.cos(n)) + t * Math.abs(Math.sin(n)),
                                    c = e * Math.abs(Math.sin(n)) + t * Math.abs(Math.cos(n));
                                return {
                                    width: Math.ceil(n < o ? r : 2 * a),
                                    height: Math.ceil(n < (0, s.kU)(90) - o ? c : 2 * a)
                                }
                            }(e, t, 22)
                        },
                        y = {
                            getMediaDimensions: n
                        },
                        x = {
                            getMediaDimensions: (e, t) => function(e, t, i) {
                                const n = (0, s.kU)(i);
                                return {
                                    width: e,
                                    height: e * Math.tan(n) + t
                                }
                            }(e, t, 20)
                        },
                        D = {
                            getMediaDimensions: n
                        },
                        I = {
                            hasParallax: !0,
                            getMediaDimensions: a
                        },
                        S = {
                            getMediaDimensions: (e, t) => ({
                                width: 1.15 * e,
                                height: 1.15 * t
                            })
                        },
                        E = {
                            getMediaDimensions: (e, t) => ({
                                width: e,
                                height: 1.5 * t
                            })
                        },
                        P = {
                            getMediaDimensions: (e, t, i) => ({
                                width: e,
                                height: i
                            })
                        }
                },
                3412: (e, t, i) => {
                    i.d(t, {
                        g: () => M
                    });
                    var s = i(22538);
                    const n = {
                            columnCount: 1,
                            columns: 1,
                            fontWeight: 1,
                            lineHeight: 1,
                            opacity: 1,
                            zIndex: 1,
                            zoom: 1
                        },
                        a = (e, t) => (Array.isArray(t) ? t : [t]).reduce((t, i) => {
                            const s = e[i];
                            return void 0 !== s ? Object.assign(t, {
                                [i]: s
                            }) : t
                        }, {}),
                        o = (e, t) => e && t && Object.keys(t).forEach(i => {
                            const s = i,
                                a = t[s];
                            void 0 !== a ? e.style[s] = ((e, t) => "number" != typeof t || n[e] ? t.toString() : `${t}px`)(s, a) : e.style.removeProperty(s)
                        }),
                        r = (e, t, i) => {
                            if (!e.targetWidth || !e.targetHeight || !e.imageData.uri) return {
                                uri: "",
                                css: {},
                                transformed: !1
                            };
                            const {
                                imageData: n
                            } = e, o = e.displayMode || s.fittingTypes.SCALE_TO_FILL, r = Object.assign(a(n, ["upscaleMethod"]), a(e, ["filters", "encoding"]), e.quality || n.quality, {
                                hasAnimation: e ? .hasAnimation || n ? .hasAnimation
                            }), h = e.imageData.devicePixelRatio || t.devicePixelRatio, l = d(h), g = Object.assign(a(n, ["width", "height", "crop", "name", "focalPoint"]), {
                                id: n.uri
                            }), u = {
                                width: e.targetWidth,
                                height: e.targetHeight,
                                htmlTag: i || "img",
                                pixelAspectRatio: l,
                                alignment: e.alignType || s.alignTypes.CENTER
                            }, m = (0, s.getData)(o, g, u, r);
                            return m.uri = c(m.uri, t.staticMediaUrl, t.mediaRootUrl), m
                        },
                        c = (e, t, i) => {
                            if (/(^https?)|(^data)|(^blob)|(^\/\/)/.test(e)) return e;
                            let s = `${t}/`;
                            return e && (/^micons\//.test(e) ? s = i : "ico" === /[^.]+$/.exec(e) ? .[0] && (s = s.replace("media", "ficons"))), s + e
                        },
                        d = e => {
                            const t = window.location.search.split("&").map(e => e.split("=")).find(e => e[0] ? .toLowerCase().includes("devicepixelratio"));
                            return (t ? .[1] ? Number(t[1]) : null) || e || 1
                        },
                        h = e => e.getAttribute("src");
                    const l = {
                            measure: function(e, t, i, {
                                containerElm: s,
                                bgEffect: n = "none",
                                sourceSets: a
                            }, o) {
                                const r = i.image,
                                    c = i[e],
                                    d = (l = o.getScreenHeightOverride ? .(), l || document.documentElement.clientHeight || window.innerHeight || 0);
                                var l;
                                const g = s ? .dataset.mediaHeightOverrideType,
                                    u = n && "none" !== n || a && a.some(e => e.scrollEffect),
                                    m = s && u ? s : c,
                                    f = window.getComputedStyle(c).getPropertyValue("--bg-scrub-effect"),
                                    {
                                        width: b,
                                        height: p
                                    } = o.getMediaDimensionsByEffect ? .(f || n, m.offsetWidth, m.offsetHeight, d) || {
                                        width: c.offsetWidth,
                                        height: c.offsetHeight
                                    };
                                if (a && (t.sourceSetsTargetHeights = function(e, t, i, s, n) {
                                        const a = {};
                                        return e.forEach(({
                                            mediaQuery: e,
                                            scrollEffect: o
                                        }) => {
                                            a[e] = n.getMediaDimensionsByEffect ? .(o, t, i, s).height || i
                                        }), a
                                    }(a, m.offsetWidth, m.offsetHeight, d, o)), !r) return;
                                const v = h(r);
                                f && (t.top = .5 * (c.offsetHeight - p), t.left = .5 * (c.offsetWidth - b)), t.width = b, t.height = function(e, t) {
                                    return "fixed" === t || "viewport" === t ? document.documentElement.clientHeight + 80 : e
                                }(p, g), t.screenHeight = d, t.imgSrc = v, t.boundingRect = c.getBoundingClientRect(), t.mediaHeightOverrideType = g, t.srcset = r.srcset
                            },
                            patch: function(e, t, i, n, a, c, d, h, l) {
                                if (!Object.keys(t).length) return;
                                const {
                                    imageData: g
                                } = n, u = i[e], m = i.image;
                                h && (g.devicePixelRatio = 1);
                                const f = n.targetScale || 1,
                                    b = { ...n,
                                        ...!n.skipMeasure && {
                                            targetWidth: (t.width || 0) * f,
                                            targetHeight: (t.height || 0) * f
                                        },
                                        displayMode: g.displayMode
                                    },
                                    p = r(b, a, "img"),
                                    v = p ? .css ? .img || {},
                                    M = function(e, t, i, s, n) {
                                        const a = function(e, t = 1) {
                                            return 1 !== t ? { ...e,
                                                width: "100%",
                                                height: "100%"
                                            } : e
                                        }(t, s);
                                        if (n && (delete a.height, a.width = "100%"), !e) return a;
                                        const o = { ...a
                                        };
                                        return "fill" === i ? (o.position = "absolute", o.top = "0") : "fit" === i && (o.height = "100%"), "fixed" === e && (o["will-change"] = "transform"), o.objectPosition && (o.objectPosition = t.objectPosition.replace(/(center|bottom)$/, "top")), o
                                    }(t.mediaHeightOverrideType, v, g.displayMode, f, d);
                                o(m, M), (t.top || t.left) && o(u, {
                                    top: `${t.top}px`,
                                    left: `${t.left}px`
                                });
                                const w = p ? .uri || "",
                                    y = g ? .hasAnimation || n ? .hasAnimation,
                                    x = function(e, t, i) {
                                        const {
                                            sourceSets: s
                                        } = t;
                                        if (!s || !s.length) return;
                                        const n = {};
                                        return s.forEach(({
                                            mediaQuery: s,
                                            crop: a,
                                            focalPoint: o
                                        }) => {
                                            const c = { ...t,
                                                    targetHeight: (e.sourceSetsTargetHeights || {})[s] || 0,
                                                    imageData: { ...t.imageData,
                                                        crop: a,
                                                        focalPoint: o
                                                    }
                                                },
                                                d = r(c, i, "img");
                                            n[s] = d.uri || ""
                                        }), n
                                    }(t, b, a);
                                if (l && (m.dataset.ssrSrcDone = "true"), n.isLQIP && n.lqipTransition && !("transitioned" in u.dataset) && (u.dataset.transitioned = "", m.complete ? m.onload = function() {
                                        m.dataset.loadDone = ""
                                    } : m.onload = function() {
                                        m.complete ? m.dataset.loadDone = "" : m.onload = function() {
                                            m.dataset.loadDone = ""
                                        }
                                    }), c) {
                                    ((e, t) => (0, s.getFileExtension)(e) === s.fileType.GIF || (0, s.getFileExtension)(e) === s.fileType.WEBP && t)(g.uri, y) ? (m.setAttribute("fetchpriority", "low"), m.setAttribute("loading", "lazy"), m.setAttribute("decoding", "async")) : m.setAttribute("fetchpriority", "high"), m.currentSrc !== w && m.setAttribute("src", w);
                                    t.srcset && !t.srcset.split(", ").some(e => e.split(" ")[0] === w) && m.setAttribute("srcset", w), i.picture && b.sourceSets && Array.from(i.picture.querySelectorAll("source")).forEach(e => {
                                        const t = e.media || "",
                                            i = x ? .[t];
                                        e.srcset !== i && e.setAttribute("srcset", i || "")
                                    })
                                }
                            }
                        },
                        g = {
                            parallax: "ImageParallax",
                            fixed: "ImageReveal"
                        };
                    const u = function(e, t, i) {
                        return class extends i.HTMLElement {
                            constructor() {
                                super(), this.childListObserver = null, this.timeoutId = null
                            }
                            attributeChangedCallback(e, t) {
                                t && this.reLayout()
                            }
                            connectedCallback() {
                                t.disableImagesLazyLoading ? this.reLayout() : this.observeIntersect()
                            }
                            disconnectedCallback() {
                                this.unobserveResize(), this.unobserveIntersect(), this.unobserveChildren()
                            }
                            static get observedAttributes() {
                                return ["data-image-info"]
                            }
                            reLayout() {
                                const s = {},
                                    n = {},
                                    a = this.getAttribute("id"),
                                    o = JSON.parse(this.dataset.imageInfo || ""),
                                    r = "true" === this.dataset.isResponsive,
                                    {
                                        bgEffectName: c
                                    } = this.dataset,
                                    {
                                        scrollEffect: d
                                    } = o.imageData,
                                    {
                                        sourceSets: u
                                    } = o,
                                    m = c || d && g[d];
                                u && u.length && u.forEach(e => {
                                    e.scrollEffect && (e.scrollEffect = g[e.scrollEffect])
                                }), s[a] = this, o.containerId && (s[o.containerId] = i.document.getElementById(`${o.containerId}`));
                                const f = o.containerId ? s[o.containerId] : void 0;
                                if (s.image = this.querySelector("img"), s.picture = this.querySelector("picture"), !s.image) {
                                    const e = this;
                                    return void this.observeChildren(e)
                                }
                                this.unobserveChildren(), this.observeChildren(this), e.mutationService.measure(() => {
                                    l.measure(a, n, s, {
                                        containerElm: f,
                                        bgEffect: m,
                                        sourceSets: u
                                    }, e)
                                });
                                const b = (i, c) => {
                                        e.mutationService.mutate(() => {
                                            l.patch(a, n, s, o, t, i, r, m, c)
                                        })
                                    },
                                    p = s.image,
                                    v = this.dataset.hasSsrSrc && !p.dataset.ssrSrcDone;
                                !h(p) || v ? b(!0, !0) : this.debounceImageLoad(b)
                            }
                            debounceImageLoad(e) {
                                clearTimeout(this.timeoutId), this.timeoutId = i.setTimeout(() => {
                                    e(!0)
                                }, 250), e(!1)
                            }
                            observeResize() {
                                e.resizeService ? .observe(this)
                            }
                            unobserveResize() {
                                e.resizeService ? .unobserve(this)
                            }
                            observeIntersect() {
                                e.intersectionService ? .observe(this)
                            }
                            unobserveIntersect() {
                                e.intersectionService ? .unobserve(this)
                            }
                            observeChildren(e) {
                                this.childListObserver || (this.childListObserver = new i.MutationObserver(() => {
                                    this.reLayout()
                                })), this.childListObserver.observe(e, {
                                    childList: !0
                                })
                            }
                            unobserveChildren() {
                                this.childListObserver && (this.childListObserver.disconnect(), this.childListObserver = null)
                            }
                        }
                    };
                    var m = i(17709),
                        f = i.n(m);
                    const b = () => /iemobile/i.test(navigator.userAgent) ? Math.round(window.screen.availWidth / (window.screen.width || window.document.documentElement.clientWidth)) : window.devicePixelRatio,
                        p = "https://static.wixstatic.com/media",
                        v = "https://static.wixstatic.com";

                    function M(e = {}, t = null, i = {}) {
                        if ("undefined" == typeof window) return;
                        const s = {
                                staticMediaUrl: p,
                                mediaRootUrl: v,
                                experiments: {},
                                devicePixelRatio: b(),
                                ...i
                            },
                            n = function(e, t) {
                                const i = "wow-image";
                                if (void 0 === (e = e || window).customElements.get(i)) {
                                    let s, n;
                                    return e.ResizeObserver && (s = new e.ResizeObserver(e => e.map(e => e.target.reLayout()))), e.IntersectionObserver && (n = new IntersectionObserver(e => e.map(e => {
                                            if (e.isIntersecting) {
                                                const t = e.target;
                                                t.unobserveIntersect(), t.observeResize()
                                            }
                                            return e
                                        }), {
                                            rootMargin: "150% 100%"
                                        })),
                                        function(a) {
                                            const o = u({
                                                resizeService: s,
                                                intersectionService: n,
                                                mutationService: f(),
                                                ...t
                                            }, a, e);
                                            e.customElements.define(i, o)
                                        }
                                }
                            }(t, e);
                        n && n(s)
                    }
                },
                41217: (e, t, i) => {
                    i.d(t, {
                        Io: () => n,
                        Rb: () => o,
                        _b: () => s,
                        kU: () => a
                    });

                    function s(e, t, i, s, n) {
                        return (n - e) * (s - i) / (t - e) + i
                    }

                    function n(e, t) {
                        let [i, s] = e, [n, a] = t;
                        return Math.sqrt((n - i) ** 2 + (a - s) ** 2)
                    }

                    function a(e) {
                        return e * Math.PI / 180
                    }

                    function o(e, t, i) {
                        void 0 === e && (e = [0, 0]), void 0 === t && (t = [0, 0]), void 0 === i && (i = 0);
                        return (360 + i + 180 * Math.atan2(t[1] - e[1], t[0] - e[0]) / Math.PI) % 360
                    }
                }
            },
            e => {
                e.O(0, [592, 8398], () => {
                    return t = 96567, e(e.s = t);
                    var t
                });
                e.O()
            }
        ]);
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/initCustomElements.inline.7d4e7d14.bundle.min.js.map

function _extends() {
            _extends = Object.assign || function(target) {
                for (var i = 1; i < arguments.length; i++) {
                    var source = arguments[i];
                    for (var key in source) {
                        if (Object.prototype.hasOwnProperty.call(source, key)) {
                            target[key] = source[key]
                        }
                    }
                }
                return target
            };
            return _extends.apply(this, arguments)
        }(function() {
            var SENTRY_REROUTED_MARK_KEY = "_REROUTED";
            var SENTRY_IS_NON_WIX_TPA_MARK_KEY = "_isTPA";
            var SENTRY_REROUTE_DATA_KEY = "_ROUTE_TO";
            var addRerouteDataToSentryEvent = function(event) {
                var _event_extra, _event_exception_values__stacktrace, _event_exception_values, _event_exception;
                if (event == null ? void 0 : (_event_extra = event.extra) == null ? void 0 : _event_extra[SENTRY_REROUTE_DATA_KEY]) {
                    return
                }
                if (event == null ? void 0 : (_event_exception = event.exception) == null ? void 0 : (_event_exception_values = _event_exception.values) == null ? void 0 : (_event_exception_values__stacktrace = _event_exception_values[0].stacktrace) == null ? void 0 : _event_exception_values__stacktrace.frames) {
                    var frames = event.exception.values[0].stacktrace.frames;
                    var framesModuleMetadata = frames.filter(function(frame) {
                        return frame.module_metadata && frame.module_metadata.appId
                    }).map(function(v) {
                        return {
                            appId: v.module_metadata.appId,
                            release: v.module_metadata.release,
                            dsn: v.module_metadata.dsn
                        }
                    });
                    var routeTo = framesModuleMetadata.slice(-1);
                    if (routeTo.length) {
                        var _window_wixEmbedsAPI, _app_monitoringComponent_monitoring, _app_monitoringComponent;
                        var appId = routeTo[0].appId;
                        var app = (_window_wixEmbedsAPI = window.wixEmbedsAPI) == null ? void 0 : _window_wixEmbedsAPI.getMonitoringConfig(appId);
                        if ((app == null ? void 0 : (_app_monitoringComponent = app.monitoringComponent) == null ? void 0 : (_app_monitoringComponent_monitoring = _app_monitoringComponent.monitoring) == null ? void 0 : _app_monitoringComponent_monitoring.type) === "SENTRY") {
                            var _app_monitoringComponent_monitoring_sentryOptions, _app_monitoringComponent_monitoring1, _app_monitoringComponent1;
                            var dsn = app == null ? void 0 : (_app_monitoringComponent1 = app.monitoringComponent) == null ? void 0 : (_app_monitoringComponent_monitoring1 = _app_monitoringComponent1.monitoring) == null ? void 0 : (_app_monitoringComponent_monitoring_sentryOptions = _app_monitoringComponent_monitoring1.sentryOptions) == null ? void 0 : _app_monitoringComponent_monitoring_sentryOptions.dsn;
                            if (dsn) {
                                if (!routeTo[0].dsn && dsn) {
                                    routeTo[0].dsn = dsn
                                }
                            }
                        }
                        if (app) {
                            var _obj;
                            event.extra = _extends({}, event.extra, (_obj = {}, _obj[SENTRY_IS_NON_WIX_TPA_MARK_KEY] = !app.isWixTPA, _obj))
                        }
                        var _obj1;
                        event.extra = _extends({}, event.extra, (_obj1 = {}, _obj1[SENTRY_REROUTE_DATA_KEY] = routeTo, _obj1[SENTRY_REROUTED_MARK_KEY] = true, _obj1))
                    }
                }
            };

            function overrideSentryInitOptions() {
                var Sentry = window.Sentry;
                var makeMultiplexedTransport = Sentry.makeMultiplexedTransport,
                    makeFetchTransport = Sentry.makeFetchTransport;
                var transport = makeMultiplexedTransport ? makeMultiplexedTransport(makeFetchTransport, function(args) {
                    var event = args.getEvent();
                    if (event && event.extra && event.extra[SENTRY_REROUTE_DATA_KEY] && Array.isArray(event.extra[SENTRY_REROUTE_DATA_KEY])) {
                        return event.extra[SENTRY_REROUTE_DATA_KEY]
                    }
                    return []
                }) : makeFetchTransport;
                Sentry.init({
                    transport: transport,
                    integrations: [Sentry.browserTracingIntegration({
                        instrumentNavigation: false,
                        instrumentPageLoad: false
                    })],
                    tracePropagationTargets: [/^https:\/\/[a-zA-Z0-9-]+\.wix-app\.run\/.*/],
                    attachStacktrace: true,
                    beforeSend: function(event, hint) {
                        var customEvent = new CustomEvent("sentry-error", {
                            cancelable: true,
                            detail: {
                                sentryEvent: event,
                                sentryHint: hint
                            }
                        });
                        var dispatchEventRes = window.dispatchEvent(customEvent);
                        if (!dispatchEventRes) {
                            return null
                        }
                        if (event.extra) {
                            if (event.extra[SENTRY_REROUTED_MARK_KEY]) {
                                delete event.extra[SENTRY_REROUTED_MARK_KEY]
                            }
                            if (event.extra[SENTRY_IS_NON_WIX_TPA_MARK_KEY]) {
                                delete event.extra[SENTRY_IS_NON_WIX_TPA_MARK_KEY]
                            }
                        }
                        return event
                    }
                });
                if (Sentry.moduleMetadataIntegration) {
                    Sentry.addIntegration(Sentry.moduleMetadataIntegration());
                    Sentry.addGlobalEventProcessor(function(event) {
                        addRerouteDataToSentryEvent(event);
                        return event
                    })
                }
            }
            window.sentryOnLoad = overrideSentryInitOptions
        })();

! function(n, e, r, t, o, i, a, c, s) {
            for (var u = s, f = 0; f < document.scripts.length; f++)
                if (document.scripts[f].src.indexOf(i) > -1) {
                    u && "no" === document.scripts[f].getAttribute("data-lazy") && (u = !1);
                    break
                }
            var p = [];

            function l(n) {
                return "e" in n
            }

            function d(n) {
                return "p" in n
            }

            function _(n) {
                return "f" in n
            }
            var v = [];

            function y(n) {
                u && (l(n) || d(n) || _(n) && n.f.indexOf("capture") > -1 || _(n) && n.f.indexOf("showReportDialog") > -1) && L(), v.push(n)
            }

            function h() {
                y({
                    e: [].slice.call(arguments)
                })
            }

            function g(n) {
                y({
                    p: n
                })
            }

            function E() {
                try {
                    n.SENTRY_SDK_SOURCE = "loader";
                    var e = n[o],
                        i = e.init;
                    e.init = function(o) {
                        n.removeEventListener(r, h), n.removeEventListener(t, g);
                        var a = c;
                        for (var s in o) Object.prototype.hasOwnProperty.call(o, s) && (a[s] = o[s]);
                        ! function(n, e) {
                            var r = n.integrations || [];
                            if (!Array.isArray(r)) return;
                            var t = r.map((function(n) {
                                return n.name
                            }));
                            n.tracesSampleRate && -1 === t.indexOf("BrowserTracing") && (e.browserTracingIntegration ? r.push(e.browserTracingIntegration({
                                enableInp: !0
                            })) : e.BrowserTracing && r.push(new e.BrowserTracing));
                            (n.replaysSessionSampleRate || n.replaysOnErrorSampleRate) && -1 === t.indexOf("Replay") && (e.replayIntegration ? r.push(e.replayIntegration()) : e.Replay && r.push(new e.Replay));
                            n.integrations = r
                        }(a, e), i(a)
                    }, setTimeout((function() {
                        return function(e) {
                            try {
                                "function" == typeof n.sentryOnLoad && (n.sentryOnLoad(), n.sentryOnLoad = void 0)
                            } catch (n) {
                                console.error("Error while calling `sentryOnLoad` handler:"), console.error(n)
                            }
                            try {
                                for (var r = 0; r < p.length; r++) "function" == typeof p[r] && p[r]();
                                p.splice(0);
                                for (r = 0; r < v.length; r++) {
                                    _(i = v[r]) && "init" === i.f && e.init.apply(e, i.a)
                                }
                                m() || e.init();
                                var t = n.onerror,
                                    o = n.onunhandledrejection;
                                for (r = 0; r < v.length; r++) {
                                    var i;
                                    if (_(i = v[r])) {
                                        if ("init" === i.f) continue;
                                        e[i.f].apply(e, i.a)
                                    } else l(i) && t ? t.apply(n, i.e) : d(i) && o && o.apply(n, [i.p])
                                }
                            } catch (n) {
                                console.error(n)
                            }
                        }(e)
                    }))
                } catch (n) {
                    console.error(n)
                }
            }
            var O = !1;

            function L() {
                if (!O) {
                    O = !0;
                    var n = e.scripts[0],
                        r = e.createElement("script");
                    r.src = a, r.crossOrigin = "anonymous", r.addEventListener("load", E, {
                        once: !0,
                        passive: !0
                    }), n.parentNode.insertBefore(r, n)
                }
            }

            function m() {
                var e = n.__SENTRY__,
                    r = void 0 !== e && e.version;
                return r ? !!e[r] : !(void 0 === e || !e.hub || !e.hub.getClient())
            }
            n[o] = n[o] || {}, n[o].onLoad = function(n) {
                m() ? n() : p.push(n)
            }, n[o].forceLoad = function() {
                setTimeout((function() {
                    L()
                }))
            }, ["init", "addBreadcrumb", "captureMessage", "captureException", "captureEvent", "configureScope", "withScope", "showReportDialog"].forEach((function(e) {
                n[o][e] = function() {
                    y({
                        f: e,
                        a: arguments
                    })
                }
            })), n.addEventListener(r, h), n.addEventListener(t, g), u || setTimeout((function() {
                L()
            }))
        }(window, document, "error", "unhandledrejection", "Sentry", '605a7baede844d278b89dc95ae0a9123', 'https://browser.sentry-cdn.com/7.120.3/bundle.tracing.es5.min.js', {
            "dsn": "https://605a7baede844d278b89dc95ae0a9123@sentry-next.wixpress.com/68",
            "tracesSampleRate": 1
        }, true);

! function(n) {
            var r = {},
                t = function() {
                    return t = Object.assign || function(n) {
                        for (var r, t = 1, e = arguments.length; t < e; t++)
                            for (var o in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, o) && (n[o] = r[o]);
                        return n
                    }, t.apply(this, arguments)
                };

            function e(n, r, t, e) {
                return new(t || (t = Promise))((function(o, i) {
                    function u(n) {
                        try {
                            f(e.next(n))
                        } catch (n) {
                            i(n)
                        }
                    }

                    function c(n) {
                        try {
                            f(e.throw(n))
                        } catch (n) {
                            i(n)
                        }
                    }

                    function f(n) {
                        var r;
                        n.done ? o(n.value) : (r = n.value, r instanceof t ? r : new t((function(n) {
                            n(r)
                        }))).then(u, c)
                    }
                    f((e = e.apply(n, r || [])).next())
                }))
            }

            function o(n, r) {
                var t, e, o, i, u = {
                    label: 0,
                    sent: function() {
                        if (1 & o[0]) throw o[1];
                        return o[1]
                    },
                    trys: [],
                    ops: []
                };
                return i = {
                    next: c(0),
                    throw: c(1),
                    return: c(2)
                }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
                    return this
                }), i;

                function c(c) {
                    return function(f) {
                        return function(c) {
                            if (t) throw new TypeError("Generator is already executing.");
                            for (; i && (i = 0, c[0] && (u = 0)), u;) try {
                                if (t = 1, e && (o = 2 & c[0] ? e.return : c[0] ? e.throw || ((o = e.return) && o.call(e), 0) : e.next) && !(o = o.call(e, c[1])).done) return o;
                                switch (e = 0, o && (c = [2 & c[0], o.value]), c[0]) {
                                    case 0:
                                    case 1:
                                        o = c;
                                        break;
                                    case 4:
                                        return u.label++, {
                                            value: c[1],
                                            done: !1
                                        };
                                    case 5:
                                        u.label++, e = c[1], c = [0];
                                        continue;
                                    case 7:
                                        c = u.ops.pop(), u.trys.pop();
                                        continue;
                                    default:
                                        if (!(o = u.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== c[0] && 2 !== c[0])) {
                                            u = 0;
                                            continue
                                        }
                                        if (3 === c[0] && (!o || c[1] > o[0] && c[1] < o[3])) {
                                            u.label = c[1];
                                            break
                                        }
                                        if (6 === c[0] && u.label < o[1]) {
                                            u.label = o[1], o = c;
                                            break
                                        }
                                        if (o && u.label < o[2]) {
                                            u.label = o[2], u.ops.push(c);
                                            break
                                        }
                                        o[2] && u.ops.pop(), u.trys.pop();
                                        continue
                                }
                                c = r.call(n, u)
                            } catch (n) {
                                c = [6, n], e = 0
                            } finally {
                                t = o = 0
                            }
                            if (5 & c[0]) throw c[1];
                            return {
                                value: c[0] ? c[1] : void 0,
                                done: !0
                            }
                        }([c, f])
                    }
                }
            }

            function i(n) {
                var r = "function" == typeof Symbol && Symbol.iterator,
                    t = r && n[r],
                    e = 0;
                if (t) return t.call(n);
                if (n && "number" == typeof n.length) return {
                    next: function() {
                        return n && e >= n.length && (n = void 0), {
                            value: n && n[e++],
                            done: !n
                        }
                    }
                };
                throw new TypeError(r ? "Object is not iterable." : "Symbol.iterator is not defined.")
            }

            function u(n, r) {
                var t = "function" == typeof Symbol && n[Symbol.iterator];
                if (!t) return n;
                var e, o, i = t.call(n),
                    u = [];
                try {
                    for (;
                        (void 0 === r || r-- > 0) && !(e = i.next()).done;) u.push(e.value)
                } catch (n) {
                    o = {
                        error: n
                    }
                } finally {
                    try {
                        e && !e.done && (t = i.return) && t.call(i)
                    } finally {
                        if (o) throw o.error
                    }
                }
                return u
            }

            function c(n) {
                return n && n.Math == Math ? n : void 0
            }
            var f = "object" == typeof globalThis && c(globalThis) || "object" == typeof window && c(window) || "object" == typeof self && c(self) || "object" == typeof global && c(global) || function() {
                    return this
                }() || {},
                a = {};
            var s = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)([\w.-]+)(?::(\d+))?\/(.+)/;

            function v(n) {
                var r = s.exec(n);
                if (r) {
                    var t, e = u(r.slice(1), 6),
                        o = e[0],
                        i = e[1],
                        c = e[2],
                        v = void 0 === c ? "" : c,
                        l = e[3],
                        y = e[4],
                        d = void 0 === y ? "" : y,
                        p = "",
                        h = e[5],
                        b = h.split("/");
                    if (b.length > 1 && (p = b.slice(0, -1).join("/"), h = b.pop()), h) {
                        var w = h.match(/^\d+/);
                        w && (h = w[0])
                    }
                    return {
                        protocol: (t = {
                            host: l,
                            pass: v,
                            path: p,
                            projectId: h,
                            port: d,
                            protocol: o,
                            publicKey: i
                        }).protocol,
                        publicKey: t.publicKey || "",
                        pass: t.pass || "",
                        host: t.host,
                        port: t.port || "",
                        path: t.path || "",
                        projectId: t.projectId
                    }
                }! function(n) {
                    if (!("console" in f)) return n();
                    var r = f.console,
                        t = {},
                        e = Object.keys(a);
                    e.forEach((function(n) {
                        var e = a[n];
                        t[n] = r[n], r[n] = e
                    }));
                    try {
                        n()
                    } finally {
                        e.forEach((function(n) {
                            r[n] = t[n]
                        }))
                    }
                }((function() {
                    console.error("Invalid Sentry Dsn: ".concat(n))
                }))
            }

            function l(n, r) {
                return e = t({
                    sentry_key: n.publicKey,
                    sentry_version: "7"
                }, r && {
                    sentry_client: "".concat(r.name, "/").concat(r.version)
                }), Object.keys(e).map((function(n) {
                    return "".concat(encodeURIComponent(n), "=").concat(encodeURIComponent(e[n]))
                })).join("&");
                var e
            }

            function y(n, r) {
                var t;
                return function(n, r) {
                    var t, e, o = n[1];
                    try {
                        for (var u = i(o), c = u.next(); !c.done; c = u.next()) {
                            var f = c.value;
                            if (r(f, f[0].type)) return !0
                        }
                    } catch (n) {
                        t = {
                            error: n
                        }
                    } finally {
                        try {
                            c && !c.done && (e = u.return) && e.call(u)
                        } finally {
                            if (t) throw t.error
                        }
                    }
                }(n, (function(n, e) {
                    return r.includes(e) && (t = Array.isArray(n) ? n[1] : void 0), !!t
                })), t
            }
            for (var d in r.makeMultiplexedTransport = function(n, r) {
                    return function(c) {
                        var f = n(c),
                            a = new Map;

                        function s(r, i) {
                            var u = i ? "".concat(r, ":").concat(i) : r,
                                f = a.get(u);
                            if (!f) {
                                var s = v(r);
                                if (!s) return;
                                var d = function(n, r) {
                                    void 0 === r && (r = {});
                                    var t = "string" == typeof r ? r : r.tunnel,
                                        e = "string" != typeof r && r.t ? r.t.sdk : void 0;
                                    return t || "".concat(function(n) {
                                        return "".concat(function(n) {
                                            var r = n.protocol ? "".concat(n.protocol, ":") : "",
                                                t = n.port ? ":".concat(n.port) : "";
                                            return "".concat(r, "//").concat(n.host).concat(t).concat(n.path ? "/".concat(n.path) : "", "/api/")
                                        }(n)).concat(n.projectId, "/envelope/")
                                    }(n), "?").concat(l(n, e))
                                }(s, c.tunnel);
                                f = i ? function(n, r) {
                                    var i = this;
                                    return function(u) {
                                        var c = n(u);
                                        return t(t({}, c), {
                                            send: function(n) {
                                                return e(i, void 0, void 0, (function() {
                                                    var t;
                                                    return o(this, (function(e) {
                                                        return (t = y(n, ["event", "transaction", "profile", "replay_event"])) && (t.release = r), [2, c.send(n)]
                                                    }))
                                                }))
                                            }
                                        })
                                    }
                                }(n, i)(t(t({}, c), {
                                    url: d
                                })) : n(t(t({}, c), {
                                    url: d
                                })), a.set(u, f)
                            }
                            return [r, f]
                        }
                        return {
                            send: function(n) {
                                return e(this, void 0, void 0, (function() {
                                    function e(r) {
                                        var t = r && r.length ? r : ["event"];
                                        return y(n, t)
                                    }
                                    var i;
                                    return o(this, (function(o) {
                                        switch (o.label) {
                                            case 0:
                                                return 0 === (i = r({
                                                    envelope: n,
                                                    getEvent: e
                                                }).map((function(n) {
                                                    return "string" == typeof n ? s(n, void 0) : s(n.dsn, n.release)
                                                })).filter((function(n) {
                                                    return !!n
                                                }))).length && i.push(["", f]), [4, Promise.all(i.map((function(r) {
                                                    var e = u(r, 2),
                                                        o = e[0];
                                                    return e[1].send(function(n, r) {
                                                        return e = r ? t(t({}, n[0]), {
                                                            dsn: r
                                                        }) : n[0], void 0 === (o = n[1]) && (o = []), [e, o];
                                                        var e, o
                                                    }(n, o))
                                                })))];
                                            case 1:
                                                return [2, o.sent()[0]]
                                        }
                                    }))
                                }))
                            },
                            flush: function(n) {
                                return e(this, void 0, void 0, (function() {
                                    var r, t, e, c, s, v, l, y, d, p;
                                    return o(this, (function(o) {
                                        switch (o.label) {
                                            case 0:
                                                return [4, f.flush(n)];
                                            case 1:
                                                r = [o.sent()], o.label = 2;
                                            case 2:
                                                o.trys.push([2, 7, 8, 9]), t = i(a), e = t.next(), o.label = 3;
                                            case 3:
                                                return e.done ? [3, 6] : (c = u(e.value, 2), s = c[1], l = (v = r).push, [4, s.flush(n)]);
                                            case 4:
                                                l.apply(v, [o.sent()]), o.label = 5;
                                            case 5:
                                                return e = t.next(), [3, 3];
                                            case 6:
                                                return [3, 9];
                                            case 7:
                                                return y = o.sent(), d = {
                                                    error: y
                                                }, [3, 9];
                                            case 8:
                                                try {
                                                    e && !e.done && (p = t.return) && p.call(t)
                                                } finally {
                                                    if (d) throw d.error
                                                }
                                                return [7];
                                            case 9:
                                                return [2, r.every((function(n) {
                                                    return n
                                                }))]
                                        }
                                    }))
                                }))
                            }
                        }
                    }
                }, n.Sentry = n.Sentry || {}, n.Sentry.Integrations = n.Sentry.Integrations || {}, r) Object.prototype.hasOwnProperty.call(r, d) && (n.Sentry.Integrations[d] = r[d], n.Sentry[d] = r[d])
        }(window);

window.resolveExternalsRegistryPromise = null
        const externalRegistryPromise = new Promise((r) => window.resolveExternalsRegistryPromise = r)
        window.resolveExternalsRegistryModule = (name) => externalRegistryPromise.then(() => window.externalsRegistry[name].onload())

"use strict";
        (self.webpackJsonp__wix_thunderbolt_app = self.webpackJsonp__wix_thunderbolt_app || []).push([
            [9420], {
                42243: () => {
                    window.__imageClientApi__ = window.__imageClientApi__ || {
                        sdk: {}
                    };
                    const {
                        lodash: e,
                        react: o,
                        reactDOM: a,
                        imageClientApi: n,
                        clientSdk: d
                    } = window.externalsRegistry = {
                        lodash: {},
                        react: {},
                        reactDOM: {},
                        imageClientApi: {},
                        clientSdk: {}
                    };
                    n.loaded = new Promise(e => {
                        n.onload = e
                    }), e.loaded = new Promise(o => {
                        e.onload = o
                    }), d.loaded = new Promise(e => {
                        d.onload = e
                    }), window.ReactDOM || (window.reactDOMReference = window.ReactDOM = {
                        loading: !0
                    }), a.loaded = new Promise(e => {
                        a.onload = () => {
                            Object.assign(window.reactDOMReference || {}, window.ReactDOM, {
                                loading: !1
                            }), e()
                        }
                    }), window.React || (window.reactReference = window.React = {
                        loading: !0
                    }), o.loaded = new Promise(e => {
                        o.onload = () => {
                            Object.assign(window.reactReference || {}, window.React, {
                                loading: !1
                            }), e()
                        }
                    }), window.reactAndReactDOMLoaded = Promise.all([o.loaded, a.loaded]), window.resolveExternalsRegistryPromise()
                }
            },
            e => {
                var o;
                o = 42243, e(e.s = o)
            }
        ]);
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/externals-registry.inline.1bb9c887.bundle.min.js.map

{
            "siteAssetsTestModuleVersion": "1.334.0",
            "requestUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
            "siteFeatures": ["appMonitoring", "assetsLoader", "businessLogger", "captcha", "clickHandlerRegistrar", "commonConfig", "componentsLoader", "componentsRegistry", "consentPolicy", "cyclicTabbing", "domStore", "environmentWixCodeSdk", "environment", "lightbox", "locationWixCodeSdk", "mpaNavigation", "navigationManager", "navigationPhases", "ooi", "pages", "panorama", "renderer", "reporter", "routerFetch", "router", "scrollRestoration", "seoWixCodeSdk", "seo", "sessionManager", "siteMembersWixCodeSdk", "siteMembers", "siteScrollBlocker", "siteWixCodeSdk", "speculationRules", "ssrCache", "stores", "structureApi", "thunderboltInitializer", "tpaCommons", "translations", "usedPlatformApis", "warmupData", "windowMessageRegistrar", "windowWixCodeSdk", "wixCustomElementComponent", "wixEmbedsApi", "componentsReact", "platform"],
            "site": {
                "metaSiteId": "a67fa2d8-2b2a-42b7-9db8-139b5b3e5995",
                "userId": "e841826c-2b18-4d19-bc7a-bba8bee5422c",
                "siteId": "37bceed9-a1db-43ad-b134-07be825b0b36",
                "externalBaseUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                "siteRevision": 85,
                "siteType": "UGC",
                "dc": "uw2-pub-1",
                "isResponsive": false,
                "editorName": "Unknown",
                "sessionId": "8cee2227-58c6-48fa-875f-3750d436d672",
                "isSEO": false,
                "appNameForBiEvents": "thunderbolt"
            },
            "isMobileDevice": true,
            "viewMode": "mobile",
            "formFactor": "mobile",
            "deviceInfo": {
                "deviceClass": "Smartphone"
            },
            "media": {
                "staticMediaUrl": "https:\/\/static.wixstatic.com\/media",
                "mediaRootUrl": "https:\/\/static.wixstatic.com\/",
                "staticVideoUrl": "https:\/\/video.wixstatic.com\/"
            },
            "language": {
                "userLanguage": "en",
                "userLanguageResolutionMethod": "QueryParam",
                "siteLanguage": "en",
                "isMultilingualEnabled": false,
                "directionByLanguage": "ltr"
            },
            "mode": {
                "qa": false,
                "enableTestApi": false,
                "debug": false,
                "ssrIndicator": false,
                "ssrOnly": false,
                "siteAssetsFallback": "enable",
                "versionIndicator": false
            },
            "siteFeaturesConfigs": {
                "appMonitoring": {
                    "appsWithMonitoring": [{
                        "appId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                        "isWixTPA": true,
                        "monitoringComponent": {
                            "monitoring": {
                                "type": "PANORAMA",
                                "panoramaOptions": {
                                    "project": {
                                        "groupId": "com.wixpress",
                                        "artifactId": "abandoned-carts-bm",
                                        "fingerprint": "8e1c700872fb26ca105779c37beb6da06b2689fa78c48f5a16e72c11"
                                    }
                                }
                            }
                        }
                    }]
                },
                "assetsLoader": {
                    "isStylableComponentInStructure": true,
                    "hasBuilderComponents": false
                },
                "componentsRegistry": {
                    "librariesTopology": [{
                        "artifactId": "editor-elements",
                        "namespace": "wixui",
                        "url": "https:\/\/static.parastorage.com\/services\/editor-elements\/1.14399.0"
                    }, {
                        "artifactId": "editor-elements",
                        "namespace": "dsgnsys",
                        "url": "https:\/\/static.parastorage.com\/services\/editor-elements\/1.14399.0"
                    }]
                },
                "consentPolicy": {
                    "isWixSite": false
                },
                "dataWixCodeSdk": {
                    "gridAppId": "fd7854a5-01c9-45de-b9f7-40972807fde2",
                    "environment": "LIVE",
                    "cloudDataUrlWithExternalBase": "https:\/\/msaparna48.wixsite.com\/property-pistol\/_api\/cloud-data"
                },
                "editorWixCodeSdk": {
                    "isBuilderComponentModel": false
                },
                "elementorySupportWixCodeSdk": {
                    "baseUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol\/_api\/wix-code-public-dispatcher-ng\/siteview",
                    "relativePath": "\/property-pistol\/_api\/wix-code-public-dispatcher-ng\/siteview",
                    "gridAppId": "fd7854a5-01c9-45de-b9f7-40972807fde2",
                    "viewMode": "site",
                    "siteRevision": 85
                },
                "environmentWixCodeSdk": {},
                "environment": {
                    "editorType": "",
                    "domain": "wixsite.com",
                    "previewMode": false
                },
                "fedopsWixCodeSdk": {
                    "isWixSite": false,
                    "shouldReportFedops": false
                },
                "lightbox": {
                    "prefixToRouterFetchData": {},
                    "pageIdToPrefix": {},
                    "isBuilderComponentModel": false
                },
                "locationWixCodeSdk": {
                    "routersConfigMap": {},
                    "urlMappings": null
                },
                "mpaNavigation": {
                    "forceMpaNavigation": false
                },
                "ooiTpaSharedConfig": {
                    "imageSpriteUrl": "https:\/\/static.parastorage.com\/services\/santa-resources\/resources\/viewer\/editorUI\/fonts.v19.png",
                    "wixStaticFontsLinks": ["https:\/\/static.parastorage.com\/services\/fonts-data\/dist\/fonts.hz267ac7fkkfb3a18o8z.css", "https:\/\/static.parastorage.com\/services\/fonts-data\/dist\/wixMadefor.j95mkaziqjnrn77aekr8.css", "https:\/\/static.parastorage.com\/services\/fonts-data\/dist\/google.b87pbzfey4i1b5t9csoe.css"]
                },
                "ooi": {
                    "ooiComponentsData": {
                        "a91a0543-d4bd-4e6b-b315-9410aa27bcde": {
                            "sentryDsn": "https:\/\/dd0a55ccb8124b9c9d938e3acf41f8aa@sentry.wixpress.com\/514",
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-details-widget\/1.3224.0\/BookingServicePageViewerWidget.bundle.min.js",
                            "widgetId": "a91a0543-d4bd-4e6b-b315-9410aa27bcde",
                            "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-details-widget\/1.3224.0\/BookingServicePageViewerWidgetNoCss.bundle.min.js",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                            "isLoadable": true,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "3c675d25-41c7-437e-b13d-d0f99328e347": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/WeeklyTimetableViewerWidget.bundle.min.js",
                            "widgetId": "3c675d25-41c7-437e-b13d-d0f99328e347",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "14edb332-fdb9-2fe6-0fd1-e6293322b83b": {
                            "sentryDsn": "https:\/\/c183baa23371454f99f417f6616b724d@sentry.wixpress.com\/5557",
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-my-bookings-widget\/1.565.0\/MyBookingsViewerWidget.bundle.min.js",
                            "widgetId": "14edb332-fdb9-2fe6-0fd1-e6293322b83b",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "e86ab26e-a14f-46d1-9d74-7243b686923b": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/DailyAgendaViewerWidget.bundle.min.js",
                            "widgetId": "e86ab26e-a14f-46d1-9d74-7243b686923b",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "621bc837-5943-4c76-a7ce-a0e38185301f": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/BookOnlineViewerWidget.bundle.min.js",
                            "widgetId": "621bc837-5943-4c76-a7ce-a0e38185301f",
                            "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/BookOnlineViewerWidgetNoCss.bundle.min.js",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                            "isLoadable": true,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "cc882051-73c9-41a6-8f90-f6ebc9f10fe1": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/ServiceListWidgetViewerWidget.bundle.min.js",
                            "widgetId": "cc882051-73c9-41a6-8f90-f6ebc9f10fe1",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                            "isLoadable": true,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "0eadb76d-b167-4f19-88d1-496a8207e92b": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarWidgetViewerWidget.bundle.min.js",
                            "widgetId": "0eadb76d-b167-4f19-88d1-496a8207e92b",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "985e6fc8-ce3f-4cf8-9b85-714c73f48695": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsFormViewerWidget.bundle.min.js",
                            "widgetId": "985e6fc8-ce3f-4cf8-9b85-714c73f48695",
                            "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsFormViewerWidgetNoCss.bundle.min.js",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "2f22f475-3ed1-41fd-90b7-221e92134f3c": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-daily-agenda-widget\/1.477.0\/DailyAgendaViewerWidget.bundle.min.js",
                            "widgetId": "2f22f475-3ed1-41fd-90b7-221e92134f3c",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "14756c3d-f10a-45fc-4df1-808f22aabe80": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/component.bundle.min.js",
                            "widgetId": "14756c3d-f10a-45fc-4df1-808f22aabe80",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": false,
                            "isModuleFederated": false
                        },
                        "54d912c5-52cb-4657-b8fa-e1a4cda8ed01": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarViewerWidget.bundle.min.js",
                            "widgetId": "54d912c5-52cb-4657-b8fa-e1a4cda8ed01",
                            "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarViewerWidgetNoCss.bundle.min.js",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "13a94f09-2766-3c40-4a32-8edb5acdd8bc": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-page\/1.3965.0\/ProductPageViewerWidget.bundle.min.js",
                            "widgetId": "13a94f09-2766-3c40-4a32-8edb5acdd8bc",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": true,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "49dbb2d9-d9e5-4605-a147-e926605bf164": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/SideCartViewerWidget.bundle.min.js",
                            "widgetId": "49dbb2d9-d9e5-4605-a147-e926605bf164",
                            "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/SideCartViewerWidgetNoCss.bundle.min.js",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "14666402-0bc7-b763-e875-e99840d131bd": {
                            "sentryDsn": "https:\/\/8c4075d5481d476e945486754f783364@sentry.io\/1865790",
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-add-to-cart\/1.1466.0\/addToCart.bundle.min.js",
                            "widgetId": "14666402-0bc7-b763-e875-e99840d131bd",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": false,
                            "isModuleFederated": false
                        },
                        "a63a5215-8aa6-42af-96b1-583bfd74cff5": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/WishlistViewerWidget.bundle.min.js",
                            "widgetId": "a63a5215-8aa6-42af-96b1-583bfd74cff5",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": true,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "13afb094-84f9-739f-44fd-78d036adb028": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryViewerWidget.bundle.min.js",
                            "widgetId": "13afb094-84f9-739f-44fd-78d036adb028",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": true,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "1380bbab-4da3-36b0-efb4-2e0599971d14": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/cartViewerWidget.bundle.min.js",
                            "widgetId": "1380bbab-4da3-36b0-efb4-2e0599971d14",
                            "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/cartViewerWidgetNoCss.bundle.min.js",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": false,
                            "isModuleFederated": false
                        },
                        "139a41fd-0b1d-975f-6f67-e8cbdf8ccc82": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SliderGalleryViewerWidget.bundle.min.js",
                            "widgetId": "139a41fd-0b1d-975f-6f67-e8cbdf8ccc82",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": false,
                            "isModuleFederated": false
                        },
                        "1380bbb4-8df0-fd38-a235-88821cf3f8a4": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPageViewerWidget.bundle.min.js",
                            "widgetId": "1380bbb4-8df0-fd38-a235-88821cf3f8a4",
                            "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPageViewerWidgetNoCss.bundle.min.js",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": false,
                            "isModuleFederated": false
                        },
                        "1380bba0-253e-a800-a235-88821cf3f8a4": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryViewerWidget.bundle.min.js",
                            "widgetId": "1380bba0-253e-a800-a235-88821cf3f8a4",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": true,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "1380bbc4-1485-9d44-4616-92e36b1ead6b": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-cart-icon\/1.1984.0\/CartIconViewerWidget.bundle.min.js",
                            "widgetId": "1380bbc4-1485-9d44-4616-92e36b1ead6b",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "244576c9-d856-49b9-af14-216071924e3b": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchModalGalleryViewerWidget.bundle.min.js",
                            "widgetId": "244576c9-d856-49b9-af14-216071924e3b",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": true,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "abcd87fe-c51f-4538-848d-2902a2f50d2d": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchResultsPageGalleryViewerWidget.bundle.min.js",
                            "widgetId": "abcd87fe-c51f-4538-848d-2902a2f50d2d",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "4425f8e8-51fb-457b-9123-fdb7b1cef94a": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/PaymentRequestViewerWidget.bundle.min.js",
                            "widgetId": "4425f8e8-51fb-457b-9123-fdb7b1cef94a",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": false,
                            "isModuleFederated": false
                        },
                        "bda15dc1-816d-4ff3-8dcb-1172d5343cce": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/CategoryPageViewerWidget.bundle.min.js",
                            "widgetId": "bda15dc1-816d-4ff3-8dcb-1172d5343cce",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": true,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "14fd5970-8072-c276-1246-058b79e70c1a": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/CheckoutViewerWidget.bundle.min.js",
                            "widgetId": "14fd5970-8072-c276-1246-058b79e70c1a",
                            "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/CheckoutViewerWidgetNoCss.bundle.min.js",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": false,
                            "isModuleFederated": false
                        },
                        "13ec3e79-e668-cc0c-2d48-e99d53a213dd": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-widget\/1.2020.0\/productWidget.bundle.min.js",
                            "widgetId": "13ec3e79-e668-cc0c-2d48-e99d53a213dd",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": false,
                            "isModuleFederated": false
                        },
                        "deaaaab0-f5bd-4b7a-a652-3845efcb546a": {
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/BundleBundleViewerWidget.bundle.min.js",
                            "widgetId": "deaaaab0-f5bd-4b7a-a652-3845efcb546a",
                            "noCssComponentUrl": "",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                            "isLoadable": false,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": false,
                            "isModuleFederated": false
                        },
                        "371ee199-389c-4a93-849e-e35b8a15b7ca": {
                            "sentryDsn": "https:\/\/18d2f96d279149989b95faf0a4b41882@sentry-next.wixpress.com\/1784",
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0\/FormViewerWidget.bundle.min.js",
                            "widgetId": "371ee199-389c-4a93-849e-e35b8a15b7ca",
                            "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0\/FormViewerWidgetNoCss.bundle.min.js",
                            "staticBaseUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0",
                            "isLoadable": true,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": true,
                            "isModuleFederated": false
                        },
                        "142bb34d-3439-576a-7118-683e690a1e0d": {
                            "sentryDsn": "https:\/\/8eb368c655b84e029ed79ad7a5c1718e@sentry.wixpress.com\/3427",
                            "componentUrl": "https:\/\/static.parastorage.com\/services\/pro-gallery-tpa\/1.1484.0\/WixProGalleryViewerWidget.bundle.min.js",
                            "widgetId": "142bb34d-3439-576a-7118-683e690a1e0d",
                            "noCssComponentUrl": "",
                            "isLoadable": true,
                            "isServerBundled": false,
                            "loadStaticCssWithLink": false,
                            "isModuleFederated": false
                        }
                    },
                    "viewMode": "Site",
                    "formFactor": "Mobile",
                    "blogMobileComponentUrl": "undefinedfeed-page-mobile-viewer.bundle.min.js"
                },
                "renderer": {
                    "disabledComponents": {},
                    "isBuilderComponentModel": false
                },
                "reporter": {
                    "userId": "e841826c-2b18-4d19-bc7a-bba8bee5422c",
                    "metaSiteId": "a67fa2d8-2b2a-42b7-9db8-139b5b3e5995",
                    "isPremium": false,
                    "isFBServerEventsAppProvisioned": false,
                    "dynamicPagesIds": []
                },
                "routerFetch": {
                    "externalBaseUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                    "viewMode": "mobile"
                },
                "router": {
                    "baseUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                    "mainPageId": "c1dmp",
                    "pagesMap": {
                        "ysxil": {
                            "pageId": "ysxil",
                            "title": "Accessibility Statement",
                            "pageUriSEO": "accessibility-statement",
                            "pageJsonFileName": "e84182_c7a4fa8f9e8bd42814766476b6b6afb2_41"
                        },
                        "z3npz": {
                            "pageId": "z3npz",
                            "title": "Booking Form",
                            "pageUriSEO": "booking-form",
                            "pageJsonFileName": "e84182_b8455e02d52a96f465c0d23064089ad9_41"
                        },
                        "w4u20": {
                            "pageId": "w4u20",
                            "title": "Checkout",
                            "pageUriSEO": "checkout",
                            "pageJsonFileName": "e84182_77be0263706d64dad051f450bb98a35e_41"
                        },
                        "hgh5x": {
                            "pageId": "hgh5x",
                            "title": "Booking Calendar",
                            "pageUriSEO": "booking-calendar",
                            "pageJsonFileName": "e84182_a24f73208245bcc51a284a6b16be6e26_41"
                        },
                        "m9pk3": {
                            "pageId": "m9pk3",
                            "title": "Thank You Page",
                            "pageUriSEO": "thank-you-page",
                            "pageJsonFileName": "e84182_221ab41c73f00f66f4a09976ff65f914_41"
                        },
                        "c1dmp": {
                            "pageId": "c1dmp",
                            "title": "Home",
                            "pageUriSEO": "home",
                            "pageJsonFileName": "e84182_60d16414dec3ebef8aae5c4a93c29668_85"
                        },
                        "n6xh0": {
                            "pageId": "n6xh0",
                            "title": "Side Cart",
                            "pageUriSEO": "popup-n6xh0",
                            "pageJsonFileName": "e84182_e7d7398753773e46b18c09dada2d1037_41"
                        },
                        "rbwew": {
                            "pageId": "rbwew",
                            "title": "Fullscreen Page",
                            "pageUriSEO": "fullscreen-page",
                            "pageJsonFileName": "e84182_1c6ac7b7179c4fb4398b60a6570c3668_85"
                        },
                        "plq03": {
                            "pageId": "plq03",
                            "title": "Book Online",
                            "pageUriSEO": "book-online",
                            "pageJsonFileName": "e84182_8015de9c6bbfc6edc87e4615a6c0f5ae_41"
                        },
                        "w7vgs": {
                            "pageId": "w7vgs",
                            "title": "Service Page",
                            "pageUriSEO": "service-page",
                            "pageJsonFileName": "e84182_b89f131d159b70b2dcc0b3e30b0b0f5c_41"
                        },
                        "gwz4e": {
                            "pageId": "gwz4e",
                            "title": "Cart Page",
                            "pageUriSEO": "cart-page",
                            "pageJsonFileName": "e84182_d307f463b18358cb17f629f88e66ee4b_41"
                        },
                        "lj4wi": {
                            "pageId": "lj4wi",
                            "title": "Privacy Policy",
                            "pageUriSEO": "privacy-policy",
                            "pageJsonFileName": "e84182_0ae50d379be80494b8de05a1bdac416d_41"
                        }
                    },
                    "disableStaticPagesUrlHierarchy": false,
                    "routes": {
                        ".\/accessibility-statement": {
                            "type": "Static",
                            "pageId": "ysxil"
                        },
                        ".\/booking-form": {
                            "type": "Static",
                            "pageId": "z3npz"
                        },
                        ".\/checkout": {
                            "type": "Static",
                            "pageId": "w4u20"
                        },
                        ".\/booking-calendar": {
                            "type": "Static",
                            "pageId": "hgh5x"
                        },
                        ".\/thank-you-page": {
                            "type": "Static",
                            "pageId": "m9pk3"
                        },
                        ".\/home": {
                            "type": "Static",
                            "pageId": "c1dmp"
                        },
                        ".\/popup-n6xh0": {
                            "type": "Static",
                            "pageId": "n6xh0"
                        },
                        ".\/fullscreen-page": {
                            "type": "Static",
                            "pageId": "rbwew"
                        },
                        ".\/book-online": {
                            "type": "Static",
                            "pageId": "plq03"
                        },
                        ".\/service-page": {
                            "type": "Static",
                            "pageId": "w7vgs"
                        },
                        ".\/cart-page": {
                            "type": "Static",
                            "pageId": "gwz4e"
                        },
                        ".\/privacy-policy": {
                            "type": "Static",
                            "pageId": "lj4wi"
                        },
                        ".\/": {
                            "type": "Static",
                            "pageId": "c1dmp"
                        }
                    },
                    "pageIdToPrefix": {},
                    "isWixSite": false,
                    "partialRouteMatchingAllowed": false
                },
                "searchWixCodeSdk": {
                    "language": "en"
                },
                "seo": {
                    "context": {
                        "siteName": "Property Pistol",
                        "siteUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                        "domain": "wixsite.com",
                        "indexSite": false,
                        "defaultUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                        "currLangIsOriginal": true,
                        "homePageTitle": "Home",
                        "businessName": "Property Pistol",
                        "businesLocale": "en-in",
                        "currency": "INR",
                        "experiments": {
                            "specs.seo.EnableFaqSD": "false",
                            "specs.seo.EnableOnlineProgramsVideoSD": "true",
                            "specs.seo.enableLangCheck": "true"
                        },
                        "platformAppsExperiments": {
                            "225dd912-7dea-4738-8688-4b8c6955ffc2": {
                                "specs.forms.LocalPhoneNumbers": "true",
                                "specs.forms.DarkWDSTheme": "false",
                                "specs.form-app.AiFormAssistantTypingEffect": "false",
                                "specs.forms.MultilineAddressInTemplates": "true",
                                "specs.forms.FetchFormsInEditor": "false",
                                "specs.forms.SettingsButtonTextFormatting": "true",
                                "specs.forms.ComposerSoftDefaultStyleFormApp": "false",
                                "specs.forms.FixControllerActions": "true",
                                "specs.forms.WixServicesInstallation": "false",
                                "specs.forms.SubmitStatusMessageViewer": "true",
                                "specs.forms.UseFieldsV2": "false",
                                "specs.form-app.AiFormAssistantV2": "false",
                                "specs.forms.FileUploadLimitExceeded": "true",
                                "specs.forms.ImportFilesToMediaManagerExperiment": "true",
                                "specs.form-app.AiFormAssistantOptionsButtons": "true",
                                "specs.forms.EnableNewPhoneFieldValidation": "true",
                                "specs.forms.CreateFormFromPreset": "true",
                                "specs.forms.EnablePhoneField": "true",
                                "specs.forms.SignatureFieldV2": "true",
                                "specs.forms.EnablePresetTab": "false"
                            },
                            "14271d6f-ba62-d045-549b-ab972ae1f70e": {
                                "specs.pro-gallery.displayPreset14": "true",
                                "specs.pro-gallery.removeUseOfCounterApi": "true",
                                "specs.pro-gallery.horizontalScrollAnimations": "true",
                                "specs.pro-gallery.useImageAvifFormat": "true",
                                "specs.pro-gallery.EnableAlbumsStorePremiumValidation": "true",
                                "specs.pro-gallery.removePgStoreTab": "true",
                                "specs.pro-gallery.backgroundDesignFullscreen": "true",
                                "specs.pro-gallery.useMotherSiteAppInstance": "true",
                                "specs.pro-gallery.addSEOVideoMetaTags": "false",
                                "specs.pro-gallery.enableMainLightroomSettingsButton": "true",
                                "specs.pro-gallery.displayPreset17": "false",
                                "specs.pro-gallery.slideTransition": "true",
                                "specs.proGallery.shouldShowNewPanels": "false",
                                "specs.pro-gallery.displayProGalleryPresets": "true",
                                "specs.pro-gallery.navigationArrowsDrawer": "true",
                                "specs.pro-gallery.horizontalTitlePlacementOptions": "true",
                                "specs.pro-gallery.artstoreShowDeprecationMessageInSettings": "false",
                                "specs.pro-gallery.navArrowsVericalPositionController": "true",
                                "specs.pro-gallery.enablePGRenderIndicator": "false",
                                "specs.pro-gallery.excludeFromWarmupData": "false",
                                "specs.pro-gallery.customNavigationArrows": "true",
                                "specs.pro-gallery.fixedGalleryRatio": "true",
                                "specs.pro-gallery.displayProGalleryNewPreset": "true",
                                "specs.pro-gallery.useReactionService": "true",
                                "specs.pro-gallery.textBoxWidthControllers": "true",
                                "specs.pro-gallery.allowOverlayGradient": "true",
                                "specs.pro-gallery.excludeFromLayoutFixer": "false",
                                "specs.pro-gallery.useIsInFirstFold": "false",
                                "specs.pro-gallery.dontRenderGalleryBelowFoldOnLoad": "false",
                                "specs.pro-gallery.enableLightroomSettingsButton": "true",
                                "specs.pro-gallery.displayPreset16": "true",
                                "specs.pro-gallery.displayProGallerySEOSettings": "false",
                                "specs.pro-gallery.imageEditing": "b",
                                "specs.pro-gallery.useWowImageRenderer": "false",
                                "specs.pro-gallery.useWarmupData": "true",
                                "specs.pro-gallery.enableFullResFeature": "true",
                                "specs.pro-gallery.slideAnimationDeck": "true",
                                "specs.pro-gallery.useReactPortalInArtStore": "true",
                                "specs.pro-gallery.blockOAP": "false",
                                "specs.pro-gallery.useServerBlueprints-viewer": "false",
                                "specs.pro-gallery.excludeFromThinLinesFix": "false",
                                "specs.pro-gallery.excludeFromHlsVideosOnIphone": "true",
                                "specs.pro-gallery.removeRoleApplication": "true",
                                "specs.pro-gallery.tryCentralizedConduction": "false",
                                "specs.pro-gallery.organizeMediaMultiTypes": "true",
                                "specs.pro-gallery.useServerBlueprints-preview": "false",
                                "specs.pro-gallery.displayPreset15": "true",
                                "specs.pro-gallery.enableVideoPlaceholder": "true",
                                "specs.pro-gallery.organizeMediaAltText": "b",
                                "specs.pro-gallery.overlayDesign": "true",
                                "specs.pro-gallery.shouldUseVirtualization": "true",
                                "specs.pro-gallery.disableImagePreload": "true",
                                "specs.pro-gallery.excludeFromPrerenderPerformance": "false",
                                "specs.pro-gallery.appSettings": "true"
                            },
                            "1380b703-ce81-ff05-f115-39571d94dfcd": {
                                "specs.ecom.AddCartSummaryBIOnCheckout": "true",
                                "specs.stores.GalleryMigrateRowsToProductsCountViewer": "true",
                                "specs.stores.ExpressCheckoutInSideCart": "true",
                                "specs.ecom.CouponShippingDiscountTypeOnCheckout": "true",
                                "specs.ecom.UseExpressCheckoutSettings": "true",
                                "specs.stores.AddMobileClassesToSliderGalleryRoot": "true",
                                "specs.stores.DisableFocusProductOnInfiniteScroll": "true",
                                "specs.stores.QuickViewFixViewMoreLink": "true",
                                "specs.forms.LocalPhoneNumbers": "true",
                                "specs.stores.GalleryProductOptionMobileNativeDropdown": "true",
                                "specs.ecom.FixGoToCheckoutButtonHoverBackground": "true",
                                "specs.stores.AllowAddToCartButtonOnImageInViewer": "true",
                                "specs.stores.shouldRemoveModifiersFromSelections": "true",
                                "specs.stores.FixProductGridWithHorizontalMenuWidth": "true",
                                "specs.stores.ShouldRemoveFilterModalOpenClass": "true",
                                "specs.ecom.RefactorCheckoutSummaries": "true",
                                "specs.forms.JapanAutocompleteEnabled": "true",
                                "specs.stores.FixHeroDescriptionCrashingCategoryPage": "true",
                                "specs.ecom.SendBIForPromoCodeAndNoteDisplay": "true",
                                "specs.stores.GalleryFetchAppSettingsOnce": "false",
                                "specs.stores.ShouldInstallSideCart": "true",
                                "specs.stores.EnableDynamicSizeDefaultImage": "true",
                                "specs.ecom.UseNewControllerFactoryInSideCart": "true",
                                "specs.ecom.FixCheckoutPreSelectedEnabledDeliveryCountries": "true",
                                "specs.stores.ProductPageNewWixCodeApi": "true",
                                "specs.stores.ShowAutomaticDiscountDataOnGallery": "true",
                                "specs.stores.HideBillingFormForPayPalAndManualNotBrazil": "true",
                                "specs.ecom.UseNewControllerFactoryInCart": "true",
                                "specs.stores.GalleryProductOptionsAndQuantityWidth": "true",
                                "specs.stores.ProductPageUpliftProductOptionsViewer": "false",
                                "specs.stores.UsePrefixForRouterNavigationToProductPage": "true",
                                "specs.ecom.violationBasedOnDeliveryOption": "true",
                                "specs.ecom.ErrorHandlerOnCheckout": "true",
                                "specs.ecom.CheckViewerCurrency": "true",
                                "specs.ecom.SupportReflectingMultipleSubscriptionProjections": "true",
                                "specs.ecom.UseDeliveryOptionsLibInExpress": "true",
                                "specs.stores.SupportDeliveryProfilesPhase2": "true",
                                "specs.ecom.ChangeBottomMobileSummaryValidations": "true",
                                "specs.stores.InfoSectionTabsTPAComponent": "false",
                                "specs.stores.ProductPageBreadcrumbsAfterHydration": "true",
                                "specs.ecom.ErrorHandlerOnStorefrontSdk": "true",
                                "specs.ecom.UseNewControllerFactoryInTYP": "true",
                                "specs.ecom.StopUsingPaymentMethodsInCart": "true",
                                "specs.ecom.CheckoutExcludeGoogleAutoComplete": "false",
                                "specs.stores.RtlAlignmentProductPage": "true",
                                "specs.stores.shouldCheckDiscountInVariantLevel": "true",
                                "specs.stores.GalleryColorPickerA11yReflowKeyboardFix": "true",
                                "specs.ecom.UseEcommerceSettingsInCart": "true",
                                "specs.stores.GallerySplitDesignTitlesViewer": "true",
                                "specs.stores.GalleryDontFetchFilteredProductsWithoutActiveFilters": "true",
                                "specs.ecom.UseNewControllerFactoryInCartIcon": "true",
                                "specs.stores.ShouldUseCommonDiscountPricingMethods": "true",
                                "specs.ecom.FixGetApiBaseUrl": "true",
                                "specs.stores.UseNewFiltersQueryParamEncoder": "true",
                                "specs.ecom.BISameAsDeliveryAddress": "true",
                                "specs.stores.IncludeLowestSubscriptionPriceInCalculation": "false",
                                "specs.stores.GalleryNewErrorStateViewer": "false",
                                "specs.ecom.UseTitleHtmlTagSettingParam": "true",
                                "specs.stores.MergePaymentAndPlaceOrderSteps": "true",
                                "specs.ecom.SupportMembershipOnlineWithOfflineRemainderPaymentOption": "true",
                                "specs.stores.ProductPageOOIStickyColumnViewer": "true",
                                "specs.stores.GalleryEnableLoadMoreHoverUnderline": "true",
                                "specs.stores.allowProductPageButtonsOption": "false",
                                "specs.stores.TYPUpdateOrderModelWithSubscriptionInfo": "true",
                                "specs.forms.MoveEcomLabelTranslations": "true",
                                "specs.ecom.PreloadOnCartCheckoutButton": "true",
                                "specs.stores.SliderGalleryInfiniteLoopToggleViewer": "true",
                                "specs.stores.UseProductThumbnailWithWowImage": "true",
                                "specs.stores.GalleryPriceFilterClientTicksCalculation": "true",
                                "specs.stores.GalleryEditableGridTemplateRepeatOption": "true",
                                "specs.stores.ShouldPreloadEcomPagesAndLightboxes": "true",
                                "specs.stores.RemoveModifiersSelectionIdsFromUserSelections": "true",
                                "specs.ecom.ShowSubscriptionsNote": "true",
                                "specs.stores.AddHasDiscountToVariantsItemsQueries": "true",
                                "specs.stores.LoadClientConfigInLegacyController": "true",
                                "specs.stores.ShowAutomaticDiscountDataOnProductWidget": "true",
                                "specs.stores.FixCheckoutAddressTemplateMandatoryZipCode": "true",
                                "specs.ecom.BuyerNoteDebounceUpdate": "true",
                                "specs.forms.MultilineAddressInTemplates": "true",
                                "specs.stores.FixCartIconOnEditor": "true",
                                "specs.ecom.RemoveContentGapWhenDisplayFrequencyInLineItem": "true",
                                "specs.ecom.MergeExpressDeliveryRateWithHandlingFee": "false",
                                "specs.stores.FixSliderGalleryTextSettingToChangeOnEditor": "true",
                                "specs.stores.CartIconCssVarsCssOptimization": "true",
                                "specs.stores.ShowAddToCartWithSubscription": "false",
                                "specs.stores.ProductPageSlotsAddMoreProps": "true",
                                "specs.stores.FixAnnounceNotDefinedBug": "true",
                                "specs.ecom.SkipCreateCheckoutFromCartForV2": "true",
                                "specs.stores.AddComparePriceToVariantsItemsQueries": "true",
                                "specs.stores.RefactorFormServiceToCalcExtendedFields": "true",
                                "specs.stores.FixQuickViewForSubscriptionsInWishlist": "true",
                                "specs.ecom.SupportTaxExemptionOnCheckout": "false",
                                "specs.stores.ShowGiftCardAddToCartSettings": "true",
                                "specs.ecom.Support4LetterLocaleCode": "true",
                                "specs.ecom.UseLinkFromCartItem": "false",
                                "specs.stores.LoadClientConfigInController": "true",
                                "specs.stores.MainMediaWrapperAsAnchorElement": "true",
                                "specs.ecom.ShowModalWhenNoPremiumForExpressOnCart": "true",
                                "specs.stores.AllowGalleryProductRoundCornersInViewer": "false",
                                "specs.ecom.FixPaymentRequestViewCss": "true",
                                "specs.ecom.AddAggregatedExemptAmountToCheckoutQuery": "true",
                                "specs.ecom.FixTypingTextInNoteFieldIsBuggy": "true",
                                "specs.stores.DeliverySectionCheckoutUseDeliverySolutions": "true",
                                "specs.stores.ColorOptionsDefaultSizeViewer": "true",
                                "specs.stores.OptionalZipCodeForCountryARE": "true",
                                "specs.ecom.MigrateAddressFormToV2": "false",
                                "specs.stores.UsePrefixForRouterProductPageRendering": "true",
                                "specs.stores.SupportFreeTrialTYP": "true",
                                "usingStoresViewerScriptAddToCart": "false",
                                "specs.ecom.HeadlessRedirectToCart": "true",
                                "specs.ecom.UseDeliveryOptionsLibInCart": "true",
                                "specs.stores.FixFilterKeySpecialCharacter": "true",
                                "specs.ecom.PreloadOnCartIconHover": "true",
                                "specs.ecom.UseLocalDatasetDirectlyInCheckout": "false",
                                "specs.ecom.CheckoutUpdateSkeleton": "true",
                                "specs.stores.StorefrontLegacyEnablePanoramaIntegration": "true",
                                "specs.stores.GalleryProductOptionFixMobileDropdownBehavior": "true",
                                "specs.ecom.DeprecatePaypalOnlyFlowInCart": "true",
                                "specs.stores.UseUndefinedAsDefaultBillingAddressInCheckout": "true",
                                "specs.stores.AllowSalePriceDesignInViewer": "false",
                                "specs.stores.GalleryA11yReflowFilterModalFix": "true",
                                "specs.stores.EnableDiscountAndRegularPriceSwapViewer": "true",
                                "specs.stores.UseDropdownTpaLabel": "true",
                                "specs.ecom.CatchSetItemErrorCCS": "true",
                                "specs.ecom.CacheGetClientConfigInSiteStore": "true",
                                "specs.stores.GalleryFiltersClassicMobileHorizontalOrientationFix": "true",
                                "specs.ecom.AddIsLoadingToCheckoutController": "true",
                                "specs.ecom.ShowVoidedErrorMessage": "false",
                                "specs.ecom.FixSecureCheckoutBadgeColor": "true",
                                "specs.stores.UseOpenSideCartApi": "true",
                                "specs.stores.UsingStoresViewerScriptAddToCart": "true",
                                "specs.stores.ShouldFixZoomForCheckoutInClassic": "false",
                                "specs.stores.ShowAutomaticDiscountDataOnProductPage": "true",
                                "specs.stores.ShouldAutoSelectFirstProductOptionInGallery": "false",
                                "specs.ecom.FixCarrierIdForSelectShippingOptionExpress": "true",
                                "specs.stores.EnableFadeInAnimationOnGalleryScroll": "true",
                                "specs.ecom.ChangeShowMoreCTAProjectionsColor": "true",
                                "specs.stores.UseNewSubscriptionView": "true",
                                "specs.stores.AddSlotToCheckoutPolicies": "false",
                                "specs.forms.FixControllerActions": "true",
                                "specs.ecom.ImprovePerformanceByParallelPromises": "true",
                                "specs.stores.AddToCartInLightboxOpneProductPage": "true",
                                "specs.ecom.CheckoutSkipCustomerDetailstStep": "false",
                                "specs.stores.GalleryAddMissingAddProductImpressionEvent": "true",
                                "specs.stores.ProductPageUplift": "false",
                                "specs.stores.ProductPageUpliftNewFeaturesSF": "true",
                                "specs.ecom.SendBIEventOnExpressButtonsPresented": "true",
                                "specs.ecom.UseAdditionalEcommerceSettings": "true",
                                "specs.ecom.GetBillingDetailsFromWidget": "false",
                                "specs.stores.FixQueryParamSpecialCharDecode": "true",
                                "specs.stores.UseDeliverySectionFromLib": "true",
                                "specs.stores.NavigateToCartWhenCallShowMiniCart": "true",
                                "specs.stores.GallerySlotsPOC": "false",
                                "specs.stores.AllowGalleryIntervalNavigation": "true",
                                "specs.stores.navigateToRelativeUrlWithCustomizedUrl": "true",
                                "specs.ecom.AddSlotsToSideCart": "true",
                                "specs.stores.AddContainerBufferInLoadMore": "true",
                                "specs.stores.enableUnitedStatesMilitaryAddresses": "true",
                                "specs.stores.shouldCheckDiscountInVariantLevelGallery": "true",
                                "specs.ecom.FixExpressWrongTotalAmount": "true",
                                "specs.stores.GalleryNewErrorState": "false",
                                "specs.ecom.showPriceWithFreeShippingCoupon": "true",
                                "specs.stores.GalleryPriceSliderA11yFixKeyboardFocus": "true",
                                "specs.stores.ProductPageSsrInvalidationTags": "true",
                                "specs.stores.AllowGalleryContainerPadding": "true",
                                "specs.ecom.ExpressCheckoutButtonsSkeleton": "true",
                                "specs.stores.OptimizeSelectionCalculation": "true",
                                "specs.ecom.FixCouponCss": "true",
                                "specs.stores.ProductPageOOIRemoveModifiersFromProductOptions": "true",
                                "specs.stores.RestrictResponseLengthInCheckoutRequirement": "false",
                                "specs.stores.ShouldHandlePaylinksRedirectError": "true",
                                "specs.stores.HoverEffectOnImageOnly": "true",
                                "specs.stores.ShouldProductPageUseNewSocialIcons": "true",
                                "specs.stores.ProductPageA11yReflowZoomModal": "true",
                                "specs.ecom.UseEcommerceSettingsInCheckout": "true",
                                "specs.stores.SliderGalleryFixSwiperIndex": "true",
                                "specs.stores.DontRedirectToSiteOnFailedFetch": "true",
                                "specs.stores.SupportMitEnabledFieldInCheckoutPage": "true",
                                "specs.ecom.ShowSkeletonOnCartSSR": "true",
                                "specs.stores.ConfigureSlotsInEditorSDK": "true",
                                "specs.stores.GalleryProductOptionsLimit": "true",
                                "specs.stores.ProductPageSlots": "true",
                                "specs.stores.newClearFiltersHoverState": "true",
                                "specs.ecom.FixExpressCheckoutButtonOnEditor": "true",
                                "specs.stores.UseGalleryNewApplyFilterQueryParams": "false",
                                "specs.ecom.SideCartNote": "true",
                                "specs.stores.tpaRouterShouldQueryProductsV3": "true",
                                "specs.ecom.FixCartNoteAutoFocus": "true",
                                "specs.stores.UseNewSubscriptionCheckboxInCustomerDetailsForm": "false",
                                "storesFTGalleryEnableLoadMoreHoverUnderline": "false",
                                "specs.forms.EnableNewPhoneFieldValidation": "true",
                                "specs.ecom.EmptyCartA11yFix": "true",
                                "specs.stores.GallerySeoTags": "true",
                                "specs.stores.GalleryMoveDiscountNameUnderPrice": "true",
                                "specs.ecom.SupportSubscriptionsInPurchaseFlow": "true",
                                "specs.stores.SliderGallery200Limit": "true",
                                "specs.stores.ProductPageBlocksFixAddToCartOnSecondaryLang": "true",
                                "specs.stores.AllowStickySidebarInViewer": "true",
                                "specs.stores.RangeFilterRefactor": "true",
                                "specs.stores.ProductPageLocationOnChangePathChangeForEditorSausage": "true",
                                "specs.ecom.UsePayableCurrencies": "true",
                                "specs.stores.AllowAddToCartButtonContentTypesInViewer": "true",
                                "specs.ecom.OrdersModifiers": "true",
                                "specs.ecom.AddProjectionsTYPQuery": "true",
                                "specs.stores.ShowCssPerBreakpointIndicationsSideCart": "true",
                                "specs.ecom.UpdateCartIconsSVGViewer": "false",
                                "specs.ecom.FixAdditionalFeeWithoutCode": "true",
                                "specs.stores.EnableOutOfStockAlignment": "true",
                                "specs.forms.EnablePhoneField": "true",
                                "specs.stores.UseNewQueriesOnWishlistWithDiscount": "true",
                                "specs.ecom.ClientFormattingForPrices": "true",
                                "specs.stores.FixGalleryBorderRadiusOnZoomHover": "true",
                                "specs.stores.AccessibilityOptimizedPageHierarchy": "true",
                                "specs.ecom.ShowMultipleSubscriptions": "true",
                                "specs.stores.FixBackInStockButtonValidation": "true",
                                "specs.stores.RemoveControllerFactory": "false",
                                "specs.stores.FixShareIconsAria": "true",
                                "specs.stores.FixGalleryNotToShowQueryPageFor1": "true",
                                "specs.stores.AddToCartButtonColorContrast": "true",
                                "specs.ecom.AlwaysSendCurrencyHeader": "false",
                                "specs.stores.FixSliderGalleryRelatedProductsEmptyRender": "true",
                                "specs.ecom.PayLinkShowGetResolvedError": "false",
                                "specs.ecom.hideShippingOptionAvailibilityBadgeOnMobile": "true",
                                "specs.ecom.UseTaxIncludedFromCheckout": "true",
                                "specs.stores.GalleryProductOptionsAndQuantityRoundCornersInViewer": "true",
                                "specs.stores.FixProductPageUrlsForRouterPage": "true",
                                "specs.forms.SignatureFieldV2": "true",
                                "specs.stores.GalleryShowLazyLoadingLoader": "true",
                                "specs.stores.RenderSlotsInGallery": "true",
                                "specs.stores.CatchErrorsOnCurrentCartService": "true",
                                "specs.stores.PriceFilterClientTicksCalculation": "true",
                                "specs.stores.UseNewQueriesWithProductDiscount": "true",
                                "specs.stores.ProductPageAddDelayedCapturePropToPaymentMethodsBanner": "false",
                                "specs.ecom.DontShowDeliveryViolationOnCheckout": "true",
                                "specs.stores.UseNewFiltersQueryParamDecoder": "true",
                                "specs.stores.ResponsiveTYPCss": "true",
                                "specs.ecom.RemoveBackgroudColorCartItemThumbnail": "true",
                                "specs.ecom.FreeDeliveryCouponTextOnCart": "true",
                                "specs.ecom.InitCustomUrlApiOnlyInProductPage": "true",
                                "specs.stores.ShouldSplitBillingInfoPrefill": "true",
                                "specs.ecom.FixGetClientConfigBlockingWidgets": "true",
                                "specs.stores.AllowGalleryFreeModeNavigationInViewer": "true",
                                "specs.ecom.FixHandleCreateCheckoutError": "true",
                                "specs.stores.GalleryProductItemResetQuantityUponSelectionChange": "true",
                                "specs.stores.EnableQualityOptionsStylingChanges": "false",
                                "specs.stores.AddingOverflowHiddenToFilterTitleMobile": "true",
                                "specs.stores.ProductPageSupportGridLayout": "true",
                                "specs.stores.UseProductLineItemFromTYP": "true",
                                "specs.ecom.SideCartCouponAndNote": "true",
                                "specs.ecom.CartButtonBIEvents": "true",
                                "specs.stores.EnableWarmUpDataCaching": "true",
                                "specs.stores.FixGalleryRenderingWhenUrlChanges": "false",
                                "specs.ecom.AddCartServiceToContext": "true",
                                "specs.stores.AddCheckoutSettingsToGetConfigGQLQuery": "false",
                                "specs.stores.ProductPageNotifyEmailOnCheckout": "true",
                                "specs.stores.GalleryStorefrontAddStrikethroughAndSalePriceDesign": "true",
                                "specs.stores.PreventGalleryFullRefreshOnUrlChange": "true",
                                "specs.stores.ProductPageRicoDescription": "true",
                                "specs.stores.increaseGqlGetLimit": "true",
                                "specs.ecom.ShowErrorInCheckoutWhenNoPremium": "true"
                            },
                            "675bbcef-18d8-41f5-800e-131ec9e08762": {
                                "specs.wixCode.LoadWithImportAMDModule": "true",
                                "specs.wixCode.LoadNamespacesPerPage": "false",
                                "specs.wixcode.ViewerExperimentOwnerScopeTest": "true",
                                "specs.wixCode.resolveMissingPlatformNamespaces": "false",
                                "specs.wixcode.ViewerExperimentTest": "false"
                            },
                            "13d21c63-b5ec-5912-8397-c3a5ddb27a97": {
                                "specs.bookings.PreventDoubleBookingCourse": "true",
                                "specs.bookings.stripLayoutMultiColumn": "true",
                                "specs.bookings.AddBookingMadeEvent": "true",
                                "specs.forms.LocalPhoneNumbers": "true",
                                "specs.bookings.serviceListMenuLayout": "true",
                                "specs.bookings.paidByClasspassIndication": "true",
                                "specs.bookings.AlignDateAndTime": "true",
                                "specs.bookings.StaffQueryParamInCalendar": "true",
                                "specs.bookings.CalendarIntervalsImprovement": "true",
                                "specs.bookings.MyBookingsCssPBPIndication": "true",
                                "specs.bookings.msaNotPartOfBlockNavigation": "true",
                                "specs.bookings.DeepLinkAddonsUOU": "false",
                                "specs.bookings.daily-agenda.staff-image-view": "false",
                                "specs.bookings.UoUMultiLocationV1": "true",
                                "specs.bookings.members-area-lazy-load": "true",
                                "specs.bookings.KibanaInfoLogs": "false",
                                "specs.bookings.TimezoneIndicatorImprovementCalendars": "true",
                                "specs.bookings.SitePropertiesFacadeMigration": "true",
                                "specs.bookings.layoutStylePerBreakPoint": "true",
                                "specs.bookings.consultants.dynamicPricingPerStaff": "true",
                                "specs.ImagePixelDensityFactorSpecs": "1.5",
                                "specs.bookings.EcomRendererHidePriceForMembershipAndFree": "true",
                                "specs.bookings.consultants.dynamicPricingCustom": "true",
                                "specs.bookings.RemoveViewPricingFromCalendarSettings": "true",
                                "specs.bookings.dev.UseBusinessInfoMapper": "true",
                                "specs.bookings.OutOfModalScrollFix": "true",
                                "specs.wossm.EnableMultiLocation": "true",
                                "specs.bookings.calendarFixLoadingButtonSize": "true",
                                "specs.bookings.BookAnotherText": "true",
                                "specs.bookings.agendaWarmupDataForServices": "true",
                                "specs.bookings.initSlotsToShow": "true",
                                "specs.bookings.AddPaymentAmountToCashier": "true",
                                "specs.bookings.RedesignA1": "true",
                                "specs.bookings.AdditionalTimeSlotsInFormPlugin": "true",
                                "specs.bookings.updateFemToWixFormsPopulation": "false",
                                "specs.bookings.FormAddH1HeaderForA11y": "true",
                                "specs.bookings.DeprecateCatalogServicesSlotAvailability": "false",
                                "specs.bookings.agendaWarmupDataForStaffMembers": "true",
                                "specs.bookings.WixFormsMigration": "true",
                                "specs.bookings.NotFoundPageForContactInfoDeepLink": "true",
                                "specs.bookings.supportServicesChoices": "false",
                                "specs.bookings.metroGetBusinessInfoInDetails": "false",
                                "specs.bookings.Editor3": "false",
                                "specs.bookings.DisableOldMembersArea": "true",
                                "specs.bookings.daily-agenda.session-items.overlay-view": "true",
                                "specs.bookings.UouZoomV2": "true",
                                "specs.bookings.ServiceListNumOfSpotLeftFix": "false",
                                "specs.bookings.ShowPriceTextInFormIfServiceIsWithPPAndCustomPrice": "true",
                                "specs.bookings.bookings-app-settings-migration": "true",
                                "specs.bookings.addNotificationTogglesToBoxes": "true",
                                "specs.bookings.migrateCalendarSettingsToServicesV2": "true",
                                "specs.bookings.warnOnShowAllServicesFilterOption": "true",
                                "specs.bookings.TimezoneIndicatorImprovementOfferingPage": "true",
                                "specs.bookings.BookOnBehalf": "false",
                                "specs.bookings.OnConfirmationPageRemoveScheduleForCourse": "true",
                                "specs.forms.FixControllerActions": "true",
                                "specs.bookings.withErrorHandler": "true",
                                "specs.bookings.UserTimezoneFirstSlotWithDifferentWeek": "true",
                                "specs.bookings.ShouldDisplayTaxAddressField": "true",
                                "specs.ValidateBookingCongratulationsSpecs": "true",
                                "specs.bookings.AppBuilderUseServicesV2": "true",
                                "specs.bookings.FormEditorKBContent": "false",
                                "specs.bookings.MyBookingsShowFormSubmission": "true",
                                "specs.bookings.translatePages": "false",
                                "specs.bookings.CalendarFailedErrorMessageUOU": "true",
                                "specs.bookings.FixApplyingCouponExperience": "true",
                                "specs.bookings.UoUMultiLocationAllLocations": "true",
                                "specs.bookings.AccessibilityImprovements": "true",
                                "specs.bookings.useBookingsViewerCache": "false",
                                "specs.bookings.FormUseAutomationsForSMS": "true",
                                "specs.forms.FileUploadLimitExceeded": "true",
                                "specs.bookings.SingleLineItemPreviewPrice": "true",
                                "specs.bookings.RescheduleDefaultLocation": "true",
                                "specs.bookings.calendar-summary": "true",
                                "specs.bookings.ServiceV2ServicePage": "true",
                                "specs.bookings.CheckIsMemberAreaInstalledUsingPublicAPI": "true",
                                "specs.bookings.RemovePPErrorMessageUponLoginInMobile": "true",
                                "specs.bookings.CancellationFeesUoU": "true",
                                "specs.bookings.daily-agenda.display-preferences.categories-filter": "false",
                                "specs.bookings.LocaleFixServiceDetails": "true",
                                "specs.bookings.metroGetBusinessInfoInCalendar": "false",
                                "specs.bookings.calendarA11YChanges": "true",
                                "specs.bookings.MultiServiceA1Model": "true",
                                "specs.bookings.BookFlowSettings": "true",
                                "specs.bookings.updateFemToWixForms": "true",
                                "specs.bookings.noTpaSettingsProviderInList": "true",
                                "specs.bookings.RemoveCancelConfirmation": "false",
                                "specs.bookings.AddParticipantShortcut": "true",
                                "spec.bookings.owner-fes.DeprecateCatalogWriter": "false",
                                "specs.bookings.fetchTabsInServiceList": "true",
                                "specs.bookings.A11YCalendarLabel": "true",
                                "specs.bookings.migrateUoUAvailability2": "true",
                                "specs.bookings.FormPaymentOptionNewDropdown": "true",
                                "specs.bookings.BookOnlyOneSlotUsingPP": "true",
                                "spec.bookings.setRolesForBIEvent": "true",
                                "specs.bookings.CheckForExistingBooking": "true",
                                "specs.bookings.withErrorHandlerCheckout": "true",
                                "spec.bookings.owner-fes.RemoveOldEndpoints": "true",
                                "specs.bookings.UseQueryBySessionStartForContactBookings": "true",
                                "specs.bookings.EnforcePolicyOnCourse": "true",
                                "specs.bookings.DynamicPricingResilientUOU": "false",
                                "specs.bookings.UseGetAvailabilityForCourse": "true",
                                "specs.bookings.RemoveCalendarLinkFromBookingsCheckoutSettingsPanel": "true",
                                "specs.bookings.DetachNumberOfParticipantsFieldFromForm": "true",
                                "specs.bookings.AddonsUOU": "true",
                                "specs.bookings.MultiLocationUoU": "true",
                                "specs.bookings.FormReplaceArray": "true",
                                "specs.bookings.ServiceXV3CourseService": "true",
                                "specs.bookings.QueryServicesInBatches": "false",
                                "specs.bookings.DatacapsuleMigration": "true",
                                "specs.bookings.AlwaysShowComplexPhoneField": "false",
                                "specs.bookings.ResilientBusinessInfo": "true",
                                "specs.bookings.boMultilocation": "true",
                                "specs.wos.KillWixSMS": "false",
                                "specs.bookings.fineGrainPermissionsModelWithWOA": "true",
                                "specs.bookings.AppInstanceOnCashierConfg": "true",
                                "specs.bookings.FixPricingPlanNavigation": "true",
                                "specs.bookings.showWorkingDaysForBookableClass": "true"
                            }
                        }
                    },
                    "userPatterns": [],
                    "metaTags": [{
                        "name": "fb_admins_meta_tag",
                        "value": "",
                        "property": false
                    }],
                    "customHeadTags": "",
                    "isInSEO": false,
                    "hasBlogAmp": false,
                    "mainPageId": "c1dmp"
                },
                "serviceRegistrar": {},
                "sessionManager": {
                    "isRunningInDifferentSiteContext": false,
                    "expiryTimeoutOverride": 0,
                    "appsInstances": {},
                    "sessionModel": {}
                },
                "siteMembersWixCodeSdk": {
                    "isPreviewMode": false,
                    "isEditMode": false,
                    "smToken": "",
                    "smcollectionId": "a67fa2d8-2b2a-42b7-9db8-139b5b3e5995"
                },
                "siteMembers": {
                    "collectionExposure": "Public",
                    "smcollectionId": "a67fa2d8-2b2a-42b7-9db8-139b5b3e5995",
                    "smToken": "",
                    "protectedHomepage": false,
                    "isTemplate": false,
                    "loginSocialBarOnSite": false,
                    "routerPrefix": "",
                    "isCommunityInstalled": false
                },
                "siteWixCodeSdk": {
                    "fontFaceServerUrl": "https:\/\/serverless.parastorage.com\/_serverless\/site-sdk-server\/v1\/style",
                    "siteDisplayName": "Property Pistol",
                    "siteRevision": 85,
                    "regionalSettings": "en-in",
                    "language": "en",
                    "currency": "INR",
                    "mainPageId": "c1dmp",
                    "pageIdToPrefix": {},
                    "routerPrefixes": {},
                    "timezone": "Asia\/Kolkata",
                    "pageIdToTitle": {
                        "ysxil": "Accessibility Statement",
                        "z3npz": "Booking Form",
                        "w4u20": "Checkout",
                        "hgh5x": "Booking Calendar",
                        "m9pk3": "Thank You Page",
                        "c1dmp": "Home",
                        "n6xh0": "Side Cart",
                        "rbwew": "Fullscreen Page",
                        "plq03": "Book Online",
                        "w7vgs": "Service Page",
                        "gwz4e": "Cart Page",
                        "lj4wi": "Privacy Policy"
                    },
                    "urlMappings": null,
                    "viewMode": "Site"
                },
                "speculationRules": {
                    "currentPagePath": "\/property-pistol"
                },
                "ssrCache": {},
                "tpaCommons": {
                    "widgetsClientSpecMapData": {
                        "c7fddce1-ebf5-46b0-a309-7865384ba63f": {
                            "widgetUrl": "https:\/\/editor.wix.com\/",
                            "appPage": {},
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "169204d8-21be-4b45-b263-a997d31723dc": {
                            "widgetUrl": "https:\/\/editor.wix.com\/",
                            "appPage": {},
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "a91a0543-d4bd-4e6b-b315-9410aa27bcde": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-service-details-widget\/1.3227.0\/BookingServicePage",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-service-details-widget\/1.3227.0\/BookingServicePage",
                            "appPage": {
                                "id": "Booking Service Page",
                                "name": "Service Page",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 1,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "3c675d25-41c7-437e-b13d-d0f99328e347": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/WeeklyTimetable",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/WeeklyTimetable",
                            "tpaWidgetId": "3c675d25-41c7-437e-b13d-d0f99328e347",
                            "appPage": {},
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "14edb332-fdb9-2fe6-0fd1-e6293322b83b": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-my-bookings-widget\/1.561.0\/MyBookings",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-my-bookings-widget\/1.561.0\/MyBookings",
                            "appPage": {
                                "id": "bookings_member_area",
                                "name": "My Bookings",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 2,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "13d27016-697f-b82f-7512-8e20854c09f6": {
                            "widgetUrl": "https:\/\/bookings.wixapps.net\/_api\/bookings-viewer\/index",
                            "mobileUrl": "https:\/\/bookings.wixapps.net\/_api\/bookings-viewer\/mobile",
                            "appPage": {
                                "id": "scheduler",
                                "name": "Services",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 1,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "713f72a2-7a32-47e9-b5e4-6024ee57d277": {
                            "widgetUrl": "https:\/\/bookings.wixapps.net\/_api\/bookings-viewer\/index",
                            "mobileUrl": "https:\/\/bookings.wixapps.net\/_api\/bookings-viewer\/mobile",
                            "appPage": {
                                "id": "book_checkout",
                                "name": "Bookings Checkout",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 3,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "e86ab26e-a14f-46d1-9d74-7243b686923b": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/DailyAgenda",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/DailyAgenda",
                            "tpaWidgetId": "e86ab26e-a14f-46d1-9d74-7243b686923b",
                            "appPage": {},
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "621bc837-5943-4c76-a7ce-a0e38185301f": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-service-list-widget\/1.1943.0\/BookOnline",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-service-list-widget\/1.1943.0\/BookOnline",
                            "appPage": {
                                "id": "bookings_list",
                                "name": "Book Online",
                                "defaultPage": "",
                                "hidden": false,
                                "multiInstanceEnabled": false,
                                "order": 4,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "cc882051-73c9-41a6-8f90-f6ebc9f10fe1": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-service-list-widget\/1.1943.0\/ServiceListWidget",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-service-list-widget\/1.1943.0\/ServiceListWidget",
                            "tpaWidgetId": "service_list_widget",
                            "appPage": {},
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "0eadb76d-b167-4f19-88d1-496a8207e92b": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/BookingCalendarWidget",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/BookingCalendarWidget",
                            "tpaWidgetId": "0eadb76d-b167-4f19-88d1-496a8207e92b",
                            "appPage": {},
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "89c4023a-027e-4d2a-b6b7-0b9d345b508d": {
                            "widgetUrl": "https:\/\/editor.wix.com\/",
                            "tpaWidgetId": "bookings_timetable_daily",
                            "appPage": {},
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "985e6fc8-ce3f-4cf8-9b85-714c73f48695": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsForm",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsForm",
                            "tpaWidgetId": "985e6fc8-ce3f-4cf8-9b85-714c73f48695",
                            "appPage": {
                                "id": "Booking Form",
                                "name": "Booking Form",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 1,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "2f22f475-3ed1-41fd-90b7-221e92134f3c": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-daily-agenda-widget\/1.477.0\/DailyAgenda",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-daily-agenda-widget\/1.477.0\/DailyAgenda",
                            "tpaWidgetId": "2f22f475-3ed1-41fd-90b7-221e92134f3c",
                            "appPage": {},
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "3dc66bc5-5354-4ce6-a436-bd8394c09b0e": {
                            "widgetUrl": "https:\/\/editor.wix.com\/",
                            "appPage": {},
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "14756c3d-f10a-45fc-4df1-808f22aabe80": {
                            "widgetUrl": "https:\/\/bookings.wixapps.net\/_api\/bookings-viewer\/widget\/index",
                            "mobileUrl": "https:\/\/bookings.wixapps.net\/_api\/bookings-viewer\/widget\/index",
                            "tpaWidgetId": "widget",
                            "appPage": {},
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "54d912c5-52cb-4657-b8fa-e1a4cda8ed01": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/BookingCalendar",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/BookingCalendar",
                            "tpaWidgetId": "54d912c5-52cb-4657-b8fa-e1a4cda8ed01",
                            "appPage": {
                                "id": "Booking Calendar",
                                "name": "Booking Calendar",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 1,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 12,
                            "appDefinitionName": "Wix Bookings",
                            "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "13a94f09-2766-3c40-4a32-8edb5acdd8bc": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-product-page\/1.3965.0\/ProductPage",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-product-page\/1.3965.0\/ProductPage",
                            "appPage": {
                                "id": "product_page",
                                "name": "Product Page",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 2,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "49dbb2d9-d9e5-4605-a147-e926605bf164": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-cart-ooi\/1.5463.0\/SideCart",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-cart-ooi\/1.5463.0\/SideCart",
                            "tpaWidgetId": "49dbb2d9-d9e5-4605-a147-e926605bf164",
                            "appPage": {
                                "id": "Side Cart",
                                "name": "Side Cart",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 1,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "14666402-0bc7-b763-e875-e99840d131bd": {
                            "widgetUrl": "https:\/\/ecom.wix.com\/storefront\/add-to-cart",
                            "mobileUrl": "https:\/\/ecom.wix.com\/storefront\/add-to-cart",
                            "tpaWidgetId": "add_to_cart_button",
                            "appPage": {},
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "a63a5215-8aa6-42af-96b1-583bfd74cff5": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/Wishlist",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/Wishlist",
                            "appPage": {
                                "id": "wishlist",
                                "name": "My Wishlist",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 7,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "13afb094-84f9-739f-44fd-78d036adb028": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/GridGallery",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/GridGallery",
                            "tpaWidgetId": "grid_gallery",
                            "appPage": {},
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "1380bbab-4da3-36b0-efb4-2e0599971d14": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-cart-ooi\/1.5463.0\/cart",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-cart-ooi\/1.5463.0\/cart",
                            "appPage": {
                                "id": "shopping_cart",
                                "name": "Cart Page",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 3,
                                "indexable": false,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "139a41fd-0b1d-975f-6f67-e8cbdf8ccc82": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/SliderGallery",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/SliderGallery",
                            "tpaWidgetId": "slider_gallery",
                            "appPage": {},
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "1380bbb4-8df0-fd38-a235-88821cf3f8a4": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPage",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPage",
                            "appPage": {
                                "id": "thank_you_page",
                                "name": "Thank You Page",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 4,
                                "indexable": false,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "14e121c8-00a3-f7cc-6156-2c82a2ba8fcb": {
                            "widgetUrl": "https:\/\/ecom.wix.com\/storefront\/order-history",
                            "mobileUrl": "https:\/\/ecom.wix.com\/storefront\/order-history",
                            "appPage": {
                                "id": "order_history",
                                "name": "My Orders",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 5,
                                "indexable": false,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "1380bba0-253e-a800-a235-88821cf3f8a4": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/GridGallery",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/GridGallery",
                            "appPage": {
                                "id": "product_gallery",
                                "name": "Shop",
                                "defaultPage": "",
                                "hidden": false,
                                "multiInstanceEnabled": true,
                                "order": 1,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "1380bbc4-1485-9d44-4616-92e36b1ead6b": {
                            "widgetUrl": "https:\/\/ecom.wix.com\/storefront\/cartwidget",
                            "mobileUrl": "https:\/\/ecom.wix.com\/storefront\/cartwidget",
                            "tpaWidgetId": "shopping_cart_icon",
                            "appPage": {},
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "244576c9-d856-49b9-af14-216071924e3b": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.4501.0\/SearchModalGallery",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.4501.0\/SearchModalGallery",
                            "tpaWidgetId": "244576c9-d856-49b9-af14-216071924e3b",
                            "appPage": {},
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "abcd87fe-c51f-4538-848d-2902a2f50d2d": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.4501.0\/SearchResultsPageGallery",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.4501.0\/SearchResultsPageGallery",
                            "tpaWidgetId": "abcd87fe-c51f-4538-848d-2902a2f50d2d",
                            "appPage": {},
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "4425f8e8-51fb-457b-9123-fdb7b1cef94a": {
                            "widgetUrl": "\/",
                            "tpaWidgetId": "4425f8e8-51fb-457b-9123-fdb7b1cef94a",
                            "appPage": {
                                "id": "Payment Request Page",
                                "name": "Payment Request Page",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 1,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": true,
                                "hideFromMenu": true
                            },
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "bda15dc1-816d-4ff3-8dcb-1172d5343cce": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/CategoryPage",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/CategoryPage",
                            "tpaWidgetId": "bda15dc1-816d-4ff3-8dcb-1172d5343cce",
                            "appPage": {
                                "id": "Category Page",
                                "name": "Category Page",
                                "defaultPage": "",
                                "hidden": false,
                                "multiInstanceEnabled": true,
                                "order": 1,
                                "indexable": true,
                                "fullPage": false,
                                "landingPageInMobile": false,
                                "hideFromMenu": false
                            },
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "14fd5970-8072-c276-1246-058b79e70c1a": {
                            "widgetUrl": "https:\/\/ecom.wixapps.net\/storefront\/checkout",
                            "mobileUrl": "https:\/\/ecom.wixapps.net\/storefront\/checkout",
                            "appPage": {
                                "id": "checkout",
                                "name": "Checkout",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 6,
                                "indexable": false,
                                "fullPage": false,
                                "landingPageInMobile": true,
                                "hideFromMenu": true
                            },
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "13ec3e79-e668-cc0c-2d48-e99d53a213dd": {
                            "widgetUrl": "https:\/\/ecom.wix.com\/storefront\/product-widget-view",
                            "mobileUrl": "https:\/\/ecom.wix.com\/storefront\/product-widget-view",
                            "tpaWidgetId": "product_widget",
                            "appPage": {},
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "deaaaab0-f5bd-4b7a-a652-3845efcb546a": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/ecom-platform-checkout\/1.0.0\/BundleBundle",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/ecom-platform-checkout\/1.0.0\/BundleBundle",
                            "tpaWidgetId": "deaaaab0-f5bd-4b7a-a652-3845efcb546a",
                            "appPage": {},
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "215f8ab7-97c3-4838-a6d0-ad4a61747158": {
                            "widgetUrl": "\/",
                            "appPage": {},
                            "applicationId": 13,
                            "appDefinitionName": "Checkout & Orders",
                            "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "141995eb-c700-8487-6366-a482f7432e2b": {
                            "widgetUrl": "https:\/\/so-feed.codev.wixapps.net\/widget",
                            "mobileUrl": "https:\/\/so-feed.codev.wixapps.net\/widget",
                            "tpaWidgetId": "shoutout_feed",
                            "appPage": {},
                            "applicationId": 15,
                            "appDefinitionName": "ShoutOut (Legacy)",
                            "appDefinitionId": "135c3d92-0fea-1f9d-2ba5-2a1dfb04297e",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "149645b3-3f92-2205-3839-b8ebcd757af3": {
                            "widgetUrl": "https:\/\/app.wix.viar.live\/widget",
                            "mobileUrl": "https:\/\/app.wix.viar.live\/widget",
                            "tpaWidgetId": "test-viar-component",
                            "appPage": {},
                            "applicationId": 36,
                            "appDefinitionName": "Virtual Tours",
                            "appDefinitionId": "149643e5-c561-5783-a15a-41681dd73290",
                            "isWixTPA": false,
                            "allowScrolling": false
                        },
                        "142bb34d-3439-576a-7118-683e690a1e0d": {
                            "widgetUrl": "https:\/\/progallery.wixapps.net\/gallery.html",
                            "mobileUrl": "https:\/\/progallery.wixapps.net\/gallery.html",
                            "tpaWidgetId": "pro-gallery",
                            "appPage": {},
                            "applicationId": 1221,
                            "appDefinitionName": "Wix Pro Gallery",
                            "appDefinitionId": "14271d6f-ba62-d045-549b-ab972ae1f70e",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "144f04b9-aab4-fde7-179b-780c11da4f46": {
                            "widgetUrl": "https:\/\/progallery.wixapps.net\/fullscreen",
                            "mobileUrl": "https:\/\/progallery.wixapps.net\/fullscreen",
                            "appPage": {
                                "id": "fullscreen_page",
                                "name": "Fullscreen Page",
                                "defaultPage": "",
                                "hidden": true,
                                "multiInstanceEnabled": false,
                                "order": 1,
                                "indexable": true,
                                "fullPage": true,
                                "landingPageInMobile": false,
                                "hideFromMenu": true
                            },
                            "applicationId": 1221,
                            "appDefinitionName": "Wix Pro Gallery",
                            "appDefinitionId": "14271d6f-ba62-d045-549b-ab972ae1f70e",
                            "isWixTPA": true,
                            "allowScrolling": true
                        },
                        "121a27a6-8fda-4a45-b2eb-60bf40299017": {
                            "widgetUrl": "https:\/\/editor.wix.com\/",
                            "appPage": {},
                            "applicationId": 1221,
                            "appDefinitionName": "Wix Pro Gallery",
                            "appDefinitionId": "14271d6f-ba62-d045-549b-ab972ae1f70e",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "14517f3f-ffc5-eced-f592-980aaa0bbb5c": {
                            "widgetUrl": "https:\/\/engage.wixapps.net\/chat-widget-server\/renderChatWidget\/index",
                            "tpaWidgetId": "wix_visitors",
                            "appPage": {},
                            "applicationId": 4544,
                            "appDefinitionName": "Wix Chat",
                            "appDefinitionId": "14517e1a-3ff0-af98-408e-2bd6953c36a2",
                            "isWixTPA": true,
                            "allowScrolling": false
                        },
                        "371ee199-389c-4a93-849e-e35b8a15b7ca": {
                            "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/form-app\/1.2054.0\/Form",
                            "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/form-app\/1.2054.0\/Form",
                            "tpaWidgetId": "371ee199-389c-4a93-849e-e35b8a15b7ca",
                            "appPage": {},
                            "applicationId": 5536,
                            "appDefinitionName": "Wix Forms",
                            "appDefinitionId": "225dd912-7dea-4738-8688-4b8c6955ffc2",
                            "isWixTPA": true,
                            "allowScrolling": false
                        }
                    },
                    "appsClientSpecMapData": {
                        "13d21c63-b5ec-5912-8397-c3a5ddb27a97": {
                            "applicationId": 12,
                            "widgets": {
                                "c7fddce1-ebf5-46b0-a309-7865384ba63f": {
                                    "widgetUrl": "https:\/\/editor.wix.com\/",
                                    "widgetId": "c7fddce1-ebf5-46b0-a309-7865384ba63f",
                                    "refreshOnWidthChange": true,
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "appStudioFields": {
                                            "id": "flb7a",
                                            "pageJsonFilename": "8a2243_50937a143e5db1ded82cd39650f05c0d_440.json",
                                            "blocksVersion": "",
                                            "ssrCacheExcluded": "true"
                                        }
                                    },
                                    "default": false
                                },
                                "169204d8-21be-4b45-b263-a997d31723dc": {
                                    "widgetUrl": "https:\/\/editor.wix.com\/",
                                    "widgetId": "169204d8-21be-4b45-b263-a997d31723dc",
                                    "refreshOnWidthChange": true,
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "appStudioFields": {
                                            "id": "cv54f",
                                            "pageJsonFilename": "8a2243_d5b26c91126b2788609a5fa914c2d8a0_406.json",
                                            "blocksVersion": "",
                                            "ssrCacheExcluded": "true"
                                        }
                                    },
                                    "default": false
                                },
                                "a91a0543-d4bd-4e6b-b315-9410aa27bcde": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-service-details-widget\/1.3227.0\/BookingServicePage",
                                    "widgetId": "a91a0543-d4bd-4e6b-b315-9410aa27bcde",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-service-details-widget\/1.3227.0\/BookingServicePage",
                                    "appPage": {
                                        "id": "Booking Service Page",
                                        "name": "Service Page",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 1,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": true,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-details-widget\/1.3224.0\/BookingServicePageController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-details-widget\/1.3224.0\/BookingServicePageViewerWidget.bundle.min.js",
                                        "mobileSettingsEnabled": true,
                                        "subPages": [{
                                            "key": "wix.bookings.sub_pages.service_page",
                                            "enumerable": true
                                        }],
                                        "linkable": true,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": "https:\/\/dd0a55ccb8124b9c9d938e3acf41f8aa@sentry.wixpress.com\/514"
                                            }
                                        },
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-details-widget\/1.3224.0\/BookingServicePageViewerWidgetNoCss.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "ssrCacheExcluded": "false",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPAMultiSection",
                                        "componentType": "bookings.ServicePage_legacy",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-details-widget\/1.3227.0\/BookingServicePage.builder.bundle.min.js",
                                        "mpaCompatible": true,
                                        "isLoadable": true
                                    },
                                    "default": false
                                },
                                "3c675d25-41c7-437e-b13d-d0f99328e347": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/WeeklyTimetable",
                                    "widgetId": "3c675d25-41c7-437e-b13d-d0f99328e347",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/WeeklyTimetable",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": true,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/WeeklyTimetableController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/WeeklyTimetableViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/WeeklyTimetableViewerWidget.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "ssrCacheExcluded": "false",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPAWidget",
                                        "componentType": "bookings.WeeklyTimetable_legacy",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3338.0\/WeeklyTimetable.builder.bundle.min.js",
                                        "ooiInEditor": true
                                    },
                                    "tpaWidgetId": "3c675d25-41c7-437e-b13d-d0f99328e347",
                                    "default": false
                                },
                                "14edb332-fdb9-2fe6-0fd1-e6293322b83b": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-my-bookings-widget\/1.561.0\/MyBookings",
                                    "widgetId": "14edb332-fdb9-2fe6-0fd1-e6293322b83b",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-my-bookings-widget\/1.561.0\/MyBookings",
                                    "appPage": {
                                        "id": "bookings_member_area",
                                        "name": "My Bookings",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 2,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "viewer": {
                                            "errorReporting": {
                                                "url": "https:\/\/c183baa23371454f99f417f6616b724d@sentry.wixpress.com\/5557"
                                            }
                                        },
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-my-bookings-widget\/1.565.0\/MyBookingsController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-my-bookings-widget\/1.565.0\/MyBookingsViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-my-bookings-widget\/1.565.0\/MyBookingsViewerWidget.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "ssrCacheExcluded": "false",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPAWidget",
                                        "componentType": "bookings.MyBookings_legacy",
                                        "mpaCompatible": true,
                                        "ooiInEditor": true
                                    },
                                    "default": true
                                },
                                "13d27016-697f-b82f-7512-8e20854c09f6": {
                                    "widgetUrl": "https:\/\/bookings.wixapps.net\/_api\/bookings-viewer\/index",
                                    "widgetId": "13d27016-697f-b82f-7512-8e20854c09f6",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/bookings.wixapps.net\/_api\/bookings-viewer\/mobile",
                                    "appPage": {
                                        "id": "scheduler",
                                        "name": "Services",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 1,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "shouldDeleteAppWhenDeleted": true,
                                        "minHeightInMobile": 450,
                                        "refType": "wysiwyg.viewer.components.tpapps.TPASection",
                                        "componentType": "bookings.Services_legacy",
                                        "linkable": true
                                    },
                                    "default": false
                                },
                                "713f72a2-7a32-47e9-b5e4-6024ee57d277": {
                                    "widgetUrl": "https:\/\/bookings.wixapps.net\/_api\/bookings-viewer\/index",
                                    "widgetId": "713f72a2-7a32-47e9-b5e4-6024ee57d277",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/bookings.wixapps.net\/_api\/bookings-viewer\/mobile",
                                    "appPage": {
                                        "id": "book_checkout",
                                        "name": "Bookings Checkout",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 3,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "minHeightInMobile": 0,
                                        "refType": "wysiwyg.viewer.components.tpapps.TPASection",
                                        "componentType": "bookings.BookingsCheckout_legacy",
                                        "linkable": true
                                    },
                                    "default": false
                                },
                                "e86ab26e-a14f-46d1-9d74-7243b686923b": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/DailyAgenda",
                                    "widgetId": "e86ab26e-a14f-46d1-9d74-7243b686923b",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/DailyAgenda",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/DailyAgendaController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/DailyAgendaViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/DailyAgendaViewerWidget.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "ssrCacheExcluded": "false",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPAWidget",
                                        "componentType": "bookings.DailyAgenda_legacy_1",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3338.0\/DailyAgenda.builder.bundle.min.js",
                                        "mpaCompatible": true,
                                        "ooiInEditor": true
                                    },
                                    "tpaWidgetId": "e86ab26e-a14f-46d1-9d74-7243b686923b",
                                    "default": false
                                },
                                "621bc837-5943-4c76-a7ce-a0e38185301f": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-service-list-widget\/1.1943.0\/BookOnline",
                                    "widgetId": "621bc837-5943-4c76-a7ce-a0e38185301f",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-service-list-widget\/1.1943.0\/BookOnline",
                                    "appPage": {
                                        "id": "bookings_list",
                                        "name": "Book Online",
                                        "defaultPage": "",
                                        "hidden": false,
                                        "multiInstanceEnabled": false,
                                        "order": 4,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "shouldDeleteAppWhenDeleted": true,
                                        "mobileSettingsEnabled": true,
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/BookOnlineViewerWidget.bundle.min.js",
                                        "linkable": true,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/BookOnlineController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/BookOnlineViewerWidgetNoCss.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "ssrCacheExcluded": "false",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPASection",
                                        "componentType": "bookings.BookOnline_legacy",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1943.0\/BookOnline.builder.bundle.min.js",
                                        "isLoadable": true,
                                        "mpaCompatible": true
                                    },
                                    "default": true
                                },
                                "cc882051-73c9-41a6-8f90-f6ebc9f10fe1": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-service-list-widget\/1.1943.0\/ServiceListWidget",
                                    "widgetId": "cc882051-73c9-41a6-8f90-f6ebc9f10fe1",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-service-list-widget\/1.1943.0\/ServiceListWidget",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/ServiceListWidgetViewerWidget.bundle.min.js",
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/ServiceListWidgetController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/ServiceListWidgetViewerWidgetNoCss.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "ssrCacheExcluded": "false",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPAWidget",
                                        "componentType": "bookings.ServiceListWidget_legacy",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1943.0\/ServiceListWidget.builder.bundle.min.js",
                                        "isLoadable": true,
                                        "mpaCompatible": true
                                    },
                                    "tpaWidgetId": "service_list_widget",
                                    "default": false
                                },
                                "0eadb76d-b167-4f19-88d1-496a8207e92b": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/BookingCalendarWidget",
                                    "widgetId": "0eadb76d-b167-4f19-88d1-496a8207e92b",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/BookingCalendarWidget",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarWidgetController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarWidgetViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarWidgetViewerWidget.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "ssrCacheExcluded": "false",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPAWidget",
                                        "componentType": "bookings.Calendar_legacy",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3338.0\/BookingCalendarWidget.builder.bundle.min.js",
                                        "mpaCompatible": true,
                                        "ooiInEditor": true
                                    },
                                    "tpaWidgetId": "0eadb76d-b167-4f19-88d1-496a8207e92b",
                                    "default": false
                                },
                                "89c4023a-027e-4d2a-b6b7-0b9d345b508d": {
                                    "widgetUrl": "https:\/\/editor.wix.com\/",
                                    "widgetId": "89c4023a-027e-4d2a-b6b7-0b9d345b508d",
                                    "refreshOnWidthChange": true,
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "appStudioFields": {
                                            "variations": {},
                                            "pageJsonFilename": "8a2243_0290d6785da9bf70a35d96280cffbc2a_440.json",
                                            "id": "drzkv",
                                            "blocksVersion": "",
                                            "ssrCacheExcluded": "true"
                                        }
                                    },
                                    "tpaWidgetId": "bookings_timetable_daily",
                                    "default": false
                                },
                                "985e6fc8-ce3f-4cf8-9b85-714c73f48695": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsForm",
                                    "widgetId": "985e6fc8-ce3f-4cf8-9b85-714c73f48695",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsForm",
                                    "appPage": {
                                        "id": "Booking Form",
                                        "name": "Booking Form",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 1,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "linkable": false,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsFormController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsFormViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsFormViewerWidget.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "ssrCacheExcluded": "false",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPAMultiSection",
                                        "componentType": "bookings.BookingForm_legacy",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsForm.builder.bundle.min.js",
                                        "mpaCompatible": true
                                    },
                                    "tpaWidgetId": "985e6fc8-ce3f-4cf8-9b85-714c73f48695",
                                    "default": false
                                },
                                "2f22f475-3ed1-41fd-90b7-221e92134f3c": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-daily-agenda-widget\/1.477.0\/DailyAgenda",
                                    "widgetId": "2f22f475-3ed1-41fd-90b7-221e92134f3c",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-daily-agenda-widget\/1.477.0\/DailyAgenda",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": true,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-daily-agenda-widget\/1.477.0\/DailyAgendaController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-daily-agenda-widget\/1.477.0\/DailyAgendaViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-daily-agenda-widget\/1.477.0\/DailyAgendaViewerWidget.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "ssrCacheExcluded": "false",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPAWidget",
                                        "componentType": "bookings.DailyAgenda_legacy",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/bookings-daily-agenda-widget\/1.477.0\/DailyAgenda.builder.bundle.min.js",
                                        "mpaCompatible": true,
                                        "ooiInEditor": true
                                    },
                                    "tpaWidgetId": "2f22f475-3ed1-41fd-90b7-221e92134f3c",
                                    "default": true
                                },
                                "3dc66bc5-5354-4ce6-a436-bd8394c09b0e": {
                                    "widgetUrl": "https:\/\/editor.wix.com\/",
                                    "widgetId": "3dc66bc5-5354-4ce6-a436-bd8394c09b0e",
                                    "refreshOnWidthChange": true,
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "appStudioFields": {
                                            "id": "cyng5",
                                            "pageJsonFilename": "8a2243_b1d6e77a37fdcea91ab25d907d31a74e_440.json",
                                            "blocksVersion": "",
                                            "ssrCacheExcluded": "true",
                                            "variations": {
                                                "edar7": {
                                                    "id": "edar7",
                                                    "name": "edar7",
                                                    "pageJsonFilename": "8a2243_63bc1b373c73b66e49c1d4cc5a099eda_440.json"
                                                }
                                            }
                                        }
                                    },
                                    "default": false
                                },
                                "14756c3d-f10a-45fc-4df1-808f22aabe80": {
                                    "widgetUrl": "https:\/\/bookings.wixapps.net\/_api\/bookings-viewer\/widget\/index",
                                    "widgetId": "14756c3d-f10a-45fc-4df1-808f22aabe80",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/bookings.wixapps.net\/_api\/bookings-viewer\/widget\/index",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "minHeightInMobile": 320,
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/component.bundle.min.js",
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "ssrCacheExcluded": "false",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPAWidget",
                                        "componentType": "bookings.ServiceWidget_legacy"
                                    },
                                    "tpaWidgetId": "widget",
                                    "default": false
                                },
                                "54d912c5-52cb-4657-b8fa-e1a4cda8ed01": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/BookingCalendar",
                                    "widgetId": "54d912c5-52cb-4657-b8fa-e1a4cda8ed01",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/bookings-calendar-widget\/1.3338.0\/BookingCalendar",
                                    "appPage": {
                                        "id": "Booking Calendar",
                                        "name": "Booking Calendar",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 1,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "subPages": [{
                                            "key": "wix.bookings.sub_pages.calendar_page",
                                            "enumerable": true,
                                            "hideFromFloatingNavBar": true
                                        }],
                                        "linkable": true,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarViewerWidget.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "ssrCacheExcluded": "false",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPAMultiSection",
                                        "componentType": "bookings.BookingCalendar_legacy",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3338.0\/BookingCalendar.builder.bundle.min.js",
                                        "mpaCompatible": true
                                    },
                                    "tpaWidgetId": "54d912c5-52cb-4657-b8fa-e1a4cda8ed01",
                                    "default": false
                                }
                            },
                            "appDefinitionName": "Wix Bookings",
                            "appFields": {
                                "platform": {
                                    "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/bookings-viewer-script\/1.3812.0\/bookingsViewerScript.bundle.min.js",
                                    "editorScriptUrl": "https:\/\/static.parastorage.com\/services\/bookings-viewer-script\/1.3812.0\/bookingsEditorScript.bundle.min.js",
                                    "baseUrls": {
                                        "siteHeaderUrl": "7f734527084d412f3491e0aceb1d2265_r3.json",
                                        "staticsBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                                        "platformAppsBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-app-builder-controllers\/1.1858.0\/",
                                        "serverBaseUrl": "https:\/\/bookings.wixapps.net\/",
                                        "siteAssets": "{urlTemplate: {siteAssets}}?siteId=dbf7e8f2-9695-4f3f-b258-5282eeff4580&metaSiteId=8b2114a9-339e-4562-bdc4-01621e2f84cb&siteRevision=440}",
                                        "serviceListStaticsBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget\/1.5477.0\/"
                                    },
                                    "margins": {
                                        "desktop": {
                                            "top": {
                                                "type": "PX",
                                                "value": 0
                                            },
                                            "right": {
                                                "type": "PX",
                                                "value": 0
                                            },
                                            "bottom": {
                                                "type": "PX",
                                                "value": 0
                                            },
                                            "left": {
                                                "type": "PX",
                                                "value": 0
                                            }
                                        },
                                        "tablet": {
                                            "top": {},
                                            "right": {},
                                            "bottom": {},
                                            "left": {}
                                        },
                                        "mobile": {
                                            "top": {},
                                            "right": {},
                                            "bottom": {},
                                            "left": {}
                                        }
                                    },
                                    "height": {
                                        "desktop": {},
                                        "tablet": {},
                                        "mobile": {}
                                    },
                                    "routerServiceUrl": "\/_serverless\/bookings-viewer-router",
                                    "docking": {
                                        "desktop": {
                                            "horizontal": "HCENTER",
                                            "vertical": "TOP_DOCKING"
                                        },
                                        "tablet": {},
                                        "mobile": {}
                                    },
                                    "errorReporting": {},
                                    "width": {
                                        "desktop": {},
                                        "tablet": {},
                                        "mobile": {}
                                    },
                                    "viewer": {
                                        "errorReporting": {}
                                    }
                                },
                                "appConfig": {
                                    "siteConfig": {
                                        "siteStructureApi": "wixArtifactId:com.wixpress.bookings.services-2"
                                    }
                                },
                                "permissionsEnforced": false,
                                "blocksPermissionsEnforced": false,
                                "isStandalone": true,
                                "semanticVersion": "^0.7996.0",
                                "installedVersion": "^0.0.0"
                            },
                            "isWixTPA": true
                        },
                        "1380b703-ce81-ff05-f115-39571d94dfcd": {
                            "applicationId": 13,
                            "widgets": {
                                "13a94f09-2766-3c40-4a32-8edb5acdd8bc": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-product-page\/1.3965.0\/ProductPage",
                                    "widgetId": "13a94f09-2766-3c40-4a32-8edb5acdd8bc",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-product-page\/1.3965.0\/ProductPage",
                                    "appPage": {
                                        "id": "product_page",
                                        "name": "Product Page",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 2,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-page\/1.3965.0\/ProductPageController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-page\/1.3965.0\/ProductPageViewerWidget.bundle.min.js",
                                        "useSsrSeo": true,
                                        "subPages": [{
                                            "key": "wix.stores.sub_pages.product",
                                            "enumerable": true
                                        }],
                                        "linkable": true,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-page\/1.3965.0\/ProductPageViewerWidgetNoCss.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "isLoadable": true,
                                        "ssrCacheExcluded": "false",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-page\/1.3965.0\/ProductPage.builder.bundle.min.js"
                                    },
                                    "default": false
                                },
                                "49dbb2d9-d9e5-4605-a147-e926605bf164": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-cart-ooi\/1.5463.0\/SideCart",
                                    "widgetId": "49dbb2d9-d9e5-4605-a147-e926605bf164",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-cart-ooi\/1.5463.0\/SideCart",
                                    "appPage": {
                                        "id": "Side Cart",
                                        "name": "Side Cart",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 1,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": true,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "linkable": true,
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/SideCartController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/SideCartViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/SideCartViewerWidget.bundle.min.js",
                                        "ssrCacheExcluded": "true",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPASection",
                                        "componentType": "checkout&Orders.Side Cart_legacy",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/SideCart.builder.bundle.min.js",
                                        "cssPerBreakpoint": true
                                    },
                                    "tpaWidgetId": "49dbb2d9-d9e5-4605-a147-e926605bf164",
                                    "default": false
                                },
                                "14666402-0bc7-b763-e875-e99840d131bd": {
                                    "widgetUrl": "https:\/\/ecom.wix.com\/storefront\/add-to-cart",
                                    "widgetId": "14666402-0bc7-b763-e875-e99840d131bd",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/ecom.wix.com\/storefront\/add-to-cart",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "viewer": {
                                            "errorReporting": {
                                                "url": "https:\/\/8c4075d5481d476e945486754f783364@sentry.io\/1865790"
                                            }
                                        },
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-add-to-cart\/1.1466.0\/addToCartController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-add-to-cart\/1.1466.0\/addToCartNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-add-to-cart\/1.1466.0\/addToCart.bundle.min.js",
                                        "ssrCacheExcluded": "false"
                                    },
                                    "tpaWidgetId": "add_to_cart_button",
                                    "default": false
                                },
                                "a63a5215-8aa6-42af-96b1-583bfd74cff5": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/Wishlist",
                                    "widgetId": "a63a5215-8aa6-42af-96b1-583bfd74cff5",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/Wishlist",
                                    "appPage": {
                                        "id": "wishlist",
                                        "name": "My Wishlist",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 7,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "linkable": true,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/WishlistController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/WishlistViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/WishlistViewerWidget.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "isLoadable": true,
                                        "ssrCacheExcluded": "true",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/Wishlist.builder.bundle.min.js"
                                    },
                                    "default": false
                                },
                                "13afb094-84f9-739f-44fd-78d036adb028": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/GridGallery",
                                    "widgetId": "13afb094-84f9-739f-44fd-78d036adb028",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/GridGallery",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryController.bundle.min.js",
                                        "mobileSettingsEnabled": true,
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryViewerWidget.bundle.min.js",
                                        "useSsrSeo": true,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryViewerWidgetNoCss.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "isLoadable": true,
                                        "ssrCacheExcluded": "false",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGallery.builder.bundle.min.js"
                                    },
                                    "tpaWidgetId": "grid_gallery",
                                    "default": false
                                },
                                "1380bbab-4da3-36b0-efb4-2e0599971d14": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-cart-ooi\/1.5463.0\/cart",
                                    "widgetId": "1380bbab-4da3-36b0-efb4-2e0599971d14",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-cart-ooi\/1.5463.0\/cart",
                                    "appPage": {
                                        "id": "shopping_cart",
                                        "name": "Cart Page",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 3,
                                        "indexable": false,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "linkable": true,
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/cartController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/cartViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/cartViewerWidget.bundle.min.js",
                                        "ssrCacheExcluded": "true",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/cart.builder.bundle.min.js",
                                        "noCssComponentUrlTemplate": "<%=serviceUrl('wixstores-client-cart-ooi', 'cartViewerWidgetNoCss.bundle.min.js')%>"
                                    },
                                    "default": false
                                },
                                "139a41fd-0b1d-975f-6f67-e8cbdf8ccc82": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/SliderGallery",
                                    "widgetId": "139a41fd-0b1d-975f-6f67-e8cbdf8ccc82",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/SliderGallery",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SliderGalleryController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SliderGalleryViewerWidget.bundle.min.js",
                                        "mobileSettingsEnabled": true
                                    },
                                    "tpaWidgetId": "slider_gallery",
                                    "default": false
                                },
                                "1380bbb4-8df0-fd38-a235-88821cf3f8a4": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPage",
                                    "widgetId": "1380bbb4-8df0-fd38-a235-88821cf3f8a4",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPage",
                                    "appPage": {
                                        "id": "thank_you_page",
                                        "name": "Thank You Page",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 4,
                                        "indexable": false,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPageController.bundle.min.js",
                                        "iframeWithPlatform": true,
                                        "linkable": false,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPageViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPageViewerWidget.bundle.min.js",
                                        "ssrCacheExcluded": "true",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPage.builder.bundle.min.js",
                                        "noCssComponentUrlTemplate": "<%=serviceUrl('wixstores-client-thank-you-page-ooi', 'thankYouPageViewerWidgetNoCss.bundle.min.js')%>",
                                        "ooiInEditor": true
                                    },
                                    "default": false
                                },
                                "14e121c8-00a3-f7cc-6156-2c82a2ba8fcb": {
                                    "widgetUrl": "https:\/\/ecom.wix.com\/storefront\/order-history",
                                    "widgetId": "14e121c8-00a3-f7cc-6156-2c82a2ba8fcb",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/ecom.wix.com\/storefront\/order-history",
                                    "appPage": {
                                        "id": "order_history",
                                        "name": "My Orders",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 5,
                                        "indexable": false,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "linkable": true
                                    },
                                    "default": false
                                },
                                "1380bba0-253e-a800-a235-88821cf3f8a4": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/GridGallery",
                                    "widgetId": "1380bba0-253e-a800-a235-88821cf3f8a4",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/GridGallery",
                                    "appPage": {
                                        "id": "product_gallery",
                                        "name": "Shop",
                                        "defaultPage": "",
                                        "hidden": false,
                                        "multiInstanceEnabled": true,
                                        "order": 1,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryViewerWidget.bundle.min.js",
                                        "useSsrSeo": true,
                                        "minHeightInMobile": 340,
                                        "linkable": true,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryViewerWidgetNoCss.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "isLoadable": true,
                                        "ssrCacheExcluded": "false",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGallery.builder.bundle.min.js"
                                    },
                                    "default": false
                                },
                                "1380bbc4-1485-9d44-4616-92e36b1ead6b": {
                                    "widgetUrl": "https:\/\/ecom.wix.com\/storefront\/cartwidget",
                                    "widgetId": "1380bbc4-1485-9d44-4616-92e36b1ead6b",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/ecom.wix.com\/storefront\/cartwidget",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-cart-icon\/1.1984.0\/CartIconController.bundle.min.js",
                                        "componentName": "cartWidget",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-cart-icon\/1.1984.0\/CartIconViewerWidget.bundle.min.js",
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-cart-icon\/1.1984.0\/CartIconViewerWidgetNoCss.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "ssrCacheExcluded": "true",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-cart-icon\/1.1984.0\/CartIcon.builder.bundle.min.js",
                                        "ooiInEditor": true
                                    },
                                    "tpaWidgetId": "shopping_cart_icon",
                                    "default": false
                                },
                                "244576c9-d856-49b9-af14-216071924e3b": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.4501.0\/SearchModalGallery",
                                    "widgetId": "244576c9-d856-49b9-af14-216071924e3b",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.4501.0\/SearchModalGallery",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchModalGalleryController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchModalGalleryViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchModalGalleryViewerWidget.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "isLoadable": true,
                                        "ssrCacheExcluded": "false"
                                    },
                                    "tpaWidgetId": "244576c9-d856-49b9-af14-216071924e3b",
                                    "default": false
                                },
                                "abcd87fe-c51f-4538-848d-2902a2f50d2d": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.4501.0\/SearchResultsPageGallery",
                                    "widgetId": "abcd87fe-c51f-4538-848d-2902a2f50d2d",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.4501.0\/SearchResultsPageGallery",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchResultsPageGalleryController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchResultsPageGalleryViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchResultsPageGalleryViewerWidget.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "ssrCacheExcluded": "false"
                                    },
                                    "tpaWidgetId": "abcd87fe-c51f-4538-848d-2902a2f50d2d",
                                    "default": false
                                },
                                "4425f8e8-51fb-457b-9123-fdb7b1cef94a": {
                                    "widgetUrl": "\/",
                                    "widgetId": "4425f8e8-51fb-457b-9123-fdb7b1cef94a",
                                    "refreshOnWidthChange": true,
                                    "appPage": {
                                        "id": "Payment Request Page",
                                        "name": "Payment Request Page",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 1,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": true,
                                        "hideFromMenu": true
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": true,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "minHeightInMobile": 480,
                                        "mobileSettingsEnabled": true,
                                        "linkable": true,
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/PaymentRequestController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/PaymentRequestViewerWidget.bundle.min.js",
                                        "ssrCacheExcluded": "true",
                                        "fullPageDesktopOnly": true
                                    },
                                    "tpaWidgetId": "4425f8e8-51fb-457b-9123-fdb7b1cef94a",
                                    "default": false
                                },
                                "bda15dc1-816d-4ff3-8dcb-1172d5343cce": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/CategoryPage",
                                    "widgetId": "bda15dc1-816d-4ff3-8dcb-1172d5343cce",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/wixstores-client-gallery\/1.5511.0\/CategoryPage",
                                    "appPage": {
                                        "id": "Category Page",
                                        "name": "Category Page",
                                        "defaultPage": "",
                                        "hidden": false,
                                        "multiInstanceEnabled": true,
                                        "order": 1,
                                        "indexable": true,
                                        "fullPage": false,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": false
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": true,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "subPages": [{
                                            "key": "wix.stores.sub_pages.category",
                                            "enumerable": true
                                        }, {
                                            "key": "wix.stores.sub_pages.sub_category",
                                            "enumerable": true
                                        }],
                                        "linkable": true,
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/CategoryPageController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/CategoryPageViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/CategoryPageViewerWidget.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "isLoadable": true,
                                        "ssrCacheExcluded": "false",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/CategoryPage.builder.bundle.min.js"
                                    },
                                    "tpaWidgetId": "bda15dc1-816d-4ff3-8dcb-1172d5343cce",
                                    "default": false
                                },
                                "14fd5970-8072-c276-1246-058b79e70c1a": {
                                    "widgetUrl": "https:\/\/ecom.wixapps.net\/storefront\/checkout",
                                    "widgetId": "14fd5970-8072-c276-1246-058b79e70c1a",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/ecom.wixapps.net\/storefront\/checkout",
                                    "appPage": {
                                        "id": "checkout",
                                        "name": "Checkout",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 6,
                                        "indexable": false,
                                        "fullPage": false,
                                        "landingPageInMobile": true,
                                        "hideFromMenu": true
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "minHeightInMobile": 480,
                                        "fullPageDesktopOnly": true,
                                        "linkable": true,
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/CheckoutController.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/CheckoutViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/CheckoutViewerWidget.bundle.min.js",
                                        "ssrCacheExcluded": "false",
                                        "refType": "wysiwyg.viewer.components.tpapps.TPAMultiSection",
                                        "componentType": "checkout&Orders.Checkout_legacy"
                                    },
                                    "default": false
                                },
                                "13ec3e79-e668-cc0c-2d48-e99d53a213dd": {
                                    "widgetUrl": "https:\/\/ecom.wix.com\/storefront\/product-widget-view",
                                    "widgetId": "13ec3e79-e668-cc0c-2d48-e99d53a213dd",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/ecom.wix.com\/storefront\/product-widget-view",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-widget\/1.2020.0\/productWidgetController.bundle.min.js",
                                        "minHeightInMobile": 354,
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-widget\/1.2020.0\/productWidget.bundle.min.js",
                                        "useSsrSeo": true,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-widget\/1.2020.0\/productWidgetNoCss.bundle.min.js",
                                        "ssrCacheExcluded": "false"
                                    },
                                    "tpaWidgetId": "product_widget",
                                    "default": false
                                },
                                "deaaaab0-f5bd-4b7a-a652-3845efcb546a": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/ecom-platform-checkout\/1.0.0\/BundleBundle",
                                    "widgetId": "deaaaab0-f5bd-4b7a-a652-3845efcb546a",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/ecom-platform-checkout\/1.0.0\/BundleBundle",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "viewer": {
                                            "errorReporting": {
                                                "url": ""
                                            }
                                        },
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/BundleBundleController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/BundleBundleViewerWidget.bundle.min.js",
                                        "ssrCacheExcluded": "false"
                                    },
                                    "tpaWidgetId": "deaaaab0-f5bd-4b7a-a652-3845efcb546a",
                                    "default": true
                                },
                                "215f8ab7-97c3-4838-a6d0-ad4a61747158": {
                                    "widgetUrl": "\/",
                                    "widgetId": "215f8ab7-97c3-4838-a6d0-ad4a61747158",
                                    "refreshOnWidthChange": true,
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "monitoring": {
                                            "type": "PANORAMA",
                                            "panoramaOptions": {
                                                "project": {
                                                    "groupId": "com.wixpress",
                                                    "artifactId": "abandoned-carts-bm",
                                                    "fingerprint": "8e1c700872fb26ca105779c37beb6da06b2689fa78c48f5a16e72c11"
                                                }
                                            }
                                        }
                                    },
                                    "default": false
                                }
                            },
                            "appDefinitionName": "Checkout & Orders",
                            "appFields": {
                                "platform": {
                                    "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-worker\/1.4462.0\/viewerScript.bundle.min.js",
                                    "editorScriptUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-worker\/1.4462.0\/editor.bundle.min.js",
                                    "baseUrls": {
                                        "addToCartBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-add-to-cart\/1.1466.0\/",
                                        "cartIconBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-icon\/1.2290.0\/",
                                        "productWidgetBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-widget\/1.2020.0\/",
                                        "galleryBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/",
                                        "productPageBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-page\/1.3965.0\/",
                                        "staticsBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                                        "wishlistBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-wishlist\/1.2322.0\/"
                                    },
                                    "margins": {
                                        "desktop": {
                                            "top": {
                                                "type": "PX",
                                                "value": 0
                                            },
                                            "right": {
                                                "type": "PX",
                                                "value": 0
                                            },
                                            "bottom": {
                                                "type": "PX",
                                                "value": 0
                                            },
                                            "left": {
                                                "type": "PX",
                                                "value": 0
                                            }
                                        },
                                        "tablet": {
                                            "top": {},
                                            "right": {},
                                            "bottom": {},
                                            "left": {}
                                        },
                                        "mobile": {
                                            "top": {},
                                            "right": {},
                                            "bottom": {},
                                            "left": {}
                                        }
                                    },
                                    "height": {
                                        "desktop": {},
                                        "tablet": {},
                                        "mobile": {}
                                    },
                                    "routerServiceUrl": "\/_serverless\/wixstores-tpa-router",
                                    "docking": {
                                        "desktop": {
                                            "horizontal": "HCENTER",
                                            "vertical": "TOP_DOCKING"
                                        },
                                        "tablet": {},
                                        "mobile": {}
                                    },
                                    "errorReporting": {},
                                    "width": {
                                        "desktop": {},
                                        "tablet": {},
                                        "mobile": {}
                                    },
                                    "viewer": {
                                        "errorReporting": {}
                                    }
                                },
                                "appConfig": {
                                    "siteConfig": {
                                        "siteStructureApi": "wixArtifactId:serverless.wixstores-tpa-site-structure-service"
                                    }
                                },
                                "permissionsEnforced": false,
                                "blocksPermissionsEnforced": false,
                                "isStandalone": true,
                                "semanticVersion": "^0.5267.0"
                            },
                            "isWixTPA": true
                        },
                        "135c3d92-0fea-1f9d-2ba5-2a1dfb04297e": {
                            "applicationId": 15,
                            "widgets": {
                                "141995eb-c700-8487-6366-a482f7432e2b": {
                                    "widgetUrl": "https:\/\/so-feed.codev.wixapps.net\/widget",
                                    "widgetId": "141995eb-c700-8487-6366-a482f7432e2b",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/so-feed.codev.wixapps.net\/widget",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {},
                                    "tpaWidgetId": "shoutout_feed",
                                    "default": true
                                }
                            },
                            "appDefinitionName": "ShoutOut (Legacy)",
                            "appFields": {
                                "premiumBundle": {
                                    "parentAppSlug": "ee21fe60-48c5-45e9-95f4-6ca8f9b1c9d9",
                                    "parentAppId": "ee21fe60-48c5-45e9-95f4-6ca8f9b1c9d9"
                                },
                                "permissionsEnforced": false,
                                "blocksPermissionsEnforced": false,
                                "isStandalone": true,
                                "semanticVersion": "^0.2883.0"
                            },
                            "isWixTPA": true
                        },
                        "149643e5-c561-5783-a15a-41681dd73290": {
                            "applicationId": 36,
                            "widgets": {
                                "149645b3-3f92-2205-3839-b8ebcd757af3": {
                                    "widgetUrl": "https:\/\/app.wix.viar.live\/widget",
                                    "widgetId": "149645b3-3f92-2205-3839-b8ebcd757af3",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/app.wix.viar.live\/widget",
                                    "published": false,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {},
                                    "tpaWidgetId": "test-viar-component",
                                    "default": false
                                }
                            },
                            "appDefinitionName": "Virtual Tours",
                            "appFields": {
                                "featuresForNewPackagePicker": [],
                                "packagePickerV2": [{
                                    "model": {
                                        "features": [{
                                            "description": "Add up to three 360 VR photos to your tour for free. Add an unlimited number with the Premium Plan.",
                                            "name": "Multiple Photos in a Tour",
                                            "id": "5d391771-f168-4c24-8554-c63a959972f1"
                                        }, {
                                            "description": "Create multiple tours to showcase various locations.",
                                            "name": "Add Multiple Tours",
                                            "id": "5bebbd06-6094-4856-896e-160aec9cb9e2"
                                        }, {
                                            "description": "Easily upload 360 photos from your phone or camera.",
                                            "name": "Easily Create a Tour",
                                            "id": "f3a6089d-5f1f-4dfb-a58d-cfbde9358086"
                                        }, {
                                            "description": "Add hotspots to give visitors info about unique places on the tour",
                                            "name": "Info Hotspots",
                                            "id": "233e62e3-ee81-4c1a-9f4c-d4ae56b4a5dc"
                                        }, {
                                            "description": "Choose the cover image and starting point for your tour.",
                                            "name": "Set the Cover Image",
                                            "id": "a334ddcc-8e6d-4958-8d5d-d2c4801cb3c4"
                                        }],
                                        "isExternalPricing": false,
                                        "languageCode": "en",
                                        "isInAppPurchase": false,
                                        "freeTrialDays": 0,
                                        "plans": [{
                                            "name": "Free",
                                            "benefits": [],
                                            "vendorId": "0e9ec1a4-2c68-4c15-9ed1-ece593a90888",
                                            "featureList": {
                                                "233e62e3-ee81-4c1a-9f4c-d4ae56b4a5dc": "",
                                                "5bebbd06-6094-4856-896e-160aec9cb9e2": "1",
                                                "a334ddcc-8e6d-4958-8d5d-d2c4801cb3c4": "",
                                                "f3a6089d-5f1f-4dfb-a58d-cfbde9358086": "",
                                                "5d391771-f168-4c24-8554-c63a959972f1": "3"
                                            },
                                            "id": "0e9ec1a4-2c68-4c15-9ed1-ece593a90888",
                                            "mostPopular": false,
                                            "billing": {
                                                "oneTimePrice": 0,
                                                "yearlyDiscountPercent": 0,
                                                "monthlyPrice": 0,
                                                "yearlyPrice": 0
                                            }
                                        }, {
                                            "name": "Premium",
                                            "benefits": [],
                                            "vendorId": "Premium1",
                                            "featureList": {
                                                "233e62e3-ee81-4c1a-9f4c-d4ae56b4a5dc": "",
                                                "5bebbd06-6094-4856-896e-160aec9cb9e2": "Unlimited",
                                                "a334ddcc-8e6d-4958-8d5d-d2c4801cb3c4": "",
                                                "f3a6089d-5f1f-4dfb-a58d-cfbde9358086": "",
                                                "5d391771-f168-4c24-8554-c63a959972f1": "Unlimited"
                                            },
                                            "id": "6965c100-3ccc-4afb-b737-e5c53f9fb92e",
                                            "mostPopular": false,
                                            "billing": {
                                                "oneTimePrice": 0,
                                                "yearlyDiscountPercent": 17,
                                                "monthlyPrice": 3.9900000095367,
                                                "yearlyPrice": 3.3099999427795
                                            }
                                        }],
                                        "businessModel": "FREEMIUM"
                                    }
                                }],
                                "excludeFromAutoRevoke": true,
                                "permissionsEnforced": false,
                                "blocksPermissionsEnforced": false,
                                "isStandalone": true,
                                "semanticVersion": "^4.0.0",
                                "installedVersion": "^4.0.0"
                            },
                            "isWixTPA": false
                        },
                        "14271d6f-ba62-d045-549b-ab972ae1f70e": {
                            "applicationId": 1221,
                            "widgets": {
                                "142bb34d-3439-576a-7118-683e690a1e0d": {
                                    "widgetUrl": "https:\/\/progallery.wixapps.net\/gallery.html",
                                    "widgetId": "142bb34d-3439-576a-7118-683e690a1e0d",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/progallery.wixapps.net\/gallery.html",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": true,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": "https:\/\/8eb368c655b84e029ed79ad7a5c1718e@sentry.wixpress.com\/3427"
                                            }
                                        },
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/pro-gallery-tpa\/1.1484.0\/WixProGalleryController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/pro-gallery-tpa\/1.1484.0\/WixProGalleryViewerWidget.bundle.min.js",
                                        "ssrCacheExcluded": "false",
                                        "mpaCompatible": true,
                                        "useSsrSeo": true,
                                        "isLoadable": true
                                    },
                                    "tpaWidgetId": "pro-gallery",
                                    "default": false
                                },
                                "144f04b9-aab4-fde7-179b-780c11da4f46": {
                                    "widgetUrl": "https:\/\/progallery.wixapps.net\/fullscreen",
                                    "widgetId": "144f04b9-aab4-fde7-179b-780c11da4f46",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/progallery.wixapps.net\/fullscreen",
                                    "appPage": {
                                        "id": "fullscreen_page",
                                        "name": "Fullscreen Page",
                                        "defaultPage": "",
                                        "hidden": true,
                                        "multiInstanceEnabled": false,
                                        "order": 1,
                                        "indexable": true,
                                        "fullPage": true,
                                        "landingPageInMobile": false,
                                        "hideFromMenu": true
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": true,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "useSsrSeo": true,
                                        "linkable": true,
                                        "mpaCompatible": true
                                    },
                                    "default": false
                                },
                                "121a27a6-8fda-4a45-b2eb-60bf40299017": {
                                    "widgetUrl": "https:\/\/editor.wix.com\/",
                                    "widgetId": "121a27a6-8fda-4a45-b2eb-60bf40299017",
                                    "refreshOnWidthChange": true,
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefaultMobile": true,
                                    "componentFields": {
                                        "appStudioFields": {
                                            "id": "myzur",
                                            "pageJsonFilename": "60cca8_1187b22ad1b74be9c211069460329a2b_8.json",
                                            "blocksVersion": "2.0.0",
                                            "ssrCacheExcluded": "true",
                                            "relatedArtifact": "pro-gallery-tpa",
                                            "nestedWidgets": "{\"internal\":[]}"
                                        },
                                        "mpaCompatible": true
                                    },
                                    "default": false
                                }
                            },
                            "appDefinitionName": "Wix Pro Gallery",
                            "appFields": {
                                "platform": {
                                    "baseUrls": {
                                        "siteAssets": "{urlTemplate: {siteAssets}?siteId=ce7fd828-85c4-4b73-a390-d293eae32cec&metaSiteId=5af77ffc-cae0-4550-8a1e-4a85ff049a48&siteRevision=25",
                                        "blocks_widgetManifestsUrl": "\/manifests\/14271d6f-ba62-d045-549b-ab972ae1f70e\/25\/manifests.json",
                                        "santaWrapperBaseUrl": "https:\/\/static.parastorage.com\/services\/pro-gallery-tpa\/1.1484.0\/"
                                    },
                                    "margins": {
                                        "desktop": {
                                            "top": {},
                                            "right": {},
                                            "bottom": {},
                                            "left": {}
                                        },
                                        "tablet": {
                                            "top": {},
                                            "right": {},
                                            "bottom": {},
                                            "left": {}
                                        },
                                        "mobile": {
                                            "top": {},
                                            "right": {},
                                            "bottom": {},
                                            "left": {}
                                        }
                                    },
                                    "height": {
                                        "desktop": {},
                                        "tablet": {},
                                        "mobile": {}
                                    },
                                    "cloneAppDataUrl": "https:\/\/progallery.wixapps.net\/_api\/gallery\/clone",
                                    "editorScriptUrl": "https:\/\/static.parastorage.com\/services\/pro-gallery-tpa\/1.1484.0\/editorScript.bundle.min.js",
                                    "docking": {
                                        "desktop": {},
                                        "tablet": {},
                                        "mobile": {}
                                    },
                                    "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/pro-gallery-tpa\/1.1484.0\/viewerScript.bundle.min.js",
                                    "errorReporting": {
                                        "url": "https:\/\/8eb368c655b84e029ed79ad7a5c1718e@sentry.wixpress.com\/3427"
                                    },
                                    "width": {
                                        "desktop": {},
                                        "tablet": {},
                                        "mobile": {}
                                    },
                                    "shouldCloneDataPerComponent": true,
                                    "viewer": {
                                        "errorReporting": {
                                            "url": "https:\/\/8eb368c655b84e029ed79ad7a5c1718e@sentry.wixpress.com\/3427"
                                        }
                                    },
                                    "studio": {
                                        "siteHeaderUrl": "a7dbf879980a8e90e03d649b6f48fac4_r3.json",
                                        "wixCodeGridId": "71869e96-79b7-49b9-b6f9-e32bcf00ac52",
                                        "wixCodeInstanceId": "4655355b-4814-4846-b82a-e057f0df94a3"
                                    }
                                },
                                "permissionsEnforced": false,
                                "blocksPermissionsEnforced": false,
                                "isStandalone": true,
                                "semanticVersion": "^0.962.0"
                            },
                            "isWixTPA": true
                        },
                        "14517e1a-3ff0-af98-408e-2bd6953c36a2": {
                            "applicationId": 4544,
                            "widgets": {
                                "14517f3f-ffc5-eced-f592-980aaa0bbb5c": {
                                    "widgetUrl": "https:\/\/engage.wixapps.net\/chat-widget-server\/renderChatWidget\/index",
                                    "widgetId": "14517f3f-ffc5-eced-f592-980aaa0bbb5c",
                                    "refreshOnWidthChange": true,
                                    "gluedOptions": {
                                        "placement": "BOTTOM_RIGHT",
                                        "verticalMargin": 0,
                                        "horizontalMargin": 0
                                    },
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": true,
                                    "preFetch": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "iframeWithPlatform": true
                                    },
                                    "tpaWidgetId": "wix_visitors",
                                    "default": true
                                }
                            },
                            "appDefinitionName": "Wix Chat",
                            "appFields": {
                                "platform": {
                                    "optionalApplication": true,
                                    "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/chat-worker\/1.1239.0\/viewer-script.bundle.min.js",
                                    "margins": {
                                        "desktop": {
                                            "top": {},
                                            "right": {},
                                            "bottom": {},
                                            "left": {}
                                        },
                                        "tablet": {
                                            "top": {},
                                            "right": {},
                                            "bottom": {},
                                            "left": {}
                                        },
                                        "mobile": {
                                            "top": {},
                                            "right": {},
                                            "bottom": {},
                                            "left": {}
                                        }
                                    },
                                    "height": {
                                        "desktop": {},
                                        "tablet": {},
                                        "mobile": {}
                                    },
                                    "editorScriptUrl": "https:\/\/static.parastorage.com\/services\/chat-worker\/1.1239.0\/editor-script.bundle.min.js",
                                    "isStretched": {},
                                    "docking": {
                                        "desktop": {},
                                        "tablet": {},
                                        "mobile": {}
                                    },
                                    "errorReporting": {},
                                    "width": {
                                        "desktop": {},
                                        "tablet": {},
                                        "mobile": {}
                                    },
                                    "viewer": {
                                        "errorReporting": {}
                                    }
                                },
                                "mostPopularPackage": "Sales",
                                "premiumBundle": {
                                    "parentAppSlug": "ee21fe60-48c5-45e9-95f4-6ca8f9b1c9d9",
                                    "parentAppId": "ee21fe60-48c5-45e9-95f4-6ca8f9b1c9d9"
                                },
                                "featuresForNewPackagePicker": [{
                                    "forPackages": [{
                                        "value": "50",
                                        "packageId": "Professional"
                                    }, {
                                        "value": "150",
                                        "packageId": "Sales"
                                    }, {
                                        "value": "Unlimited",
                                        "packageId": "Teams"
                                    }]
                                }, {
                                    "forPackages": [{
                                        "value": "true",
                                        "packageId": "Professional"
                                    }, {
                                        "value": "true",
                                        "packageId": "Sales"
                                    }, {
                                        "value": "true",
                                        "packageId": "Teams"
                                    }]
                                }, {
                                    "forPackages": [{
                                        "value": "true",
                                        "packageId": "Professional"
                                    }, {
                                        "value": "true",
                                        "packageId": "Sales"
                                    }, {
                                        "value": "true",
                                        "packageId": "Teams"
                                    }]
                                }, {
                                    "forPackages": [{
                                        "value": "true",
                                        "packageId": "Professional"
                                    }, {
                                        "value": "true",
                                        "packageId": "Sales"
                                    }, {
                                        "value": "true",
                                        "packageId": "Teams"
                                    }]
                                }, {
                                    "forPackages": [{
                                        "value": "true",
                                        "packageId": "Professional"
                                    }, {
                                        "value": "true",
                                        "packageId": "Sales"
                                    }, {
                                        "value": "true",
                                        "packageId": "Teams"
                                    }]
                                }, {
                                    "forPackages": [{
                                        "value": "true",
                                        "packageId": "Professional"
                                    }, {
                                        "value": "true",
                                        "packageId": "Sales"
                                    }, {
                                        "value": "true",
                                        "packageId": "Teams"
                                    }]
                                }, {
                                    "forPackages": [{
                                        "value": "true",
                                        "packageId": "Professional"
                                    }, {
                                        "value": "true",
                                        "packageId": "Sales"
                                    }, {
                                        "value": "true",
                                        "packageId": "Teams"
                                    }]
                                }, {
                                    "forPackages": [{
                                        "value": "true",
                                        "packageId": "Professional"
                                    }, {
                                        "value": "true",
                                        "packageId": "Sales"
                                    }, {
                                        "value": "true",
                                        "packageId": "Teams"
                                    }]
                                }, {
                                    "forPackages": [{
                                        "value": "true",
                                        "packageId": "Sales"
                                    }, {
                                        "value": "true",
                                        "packageId": "Teams"
                                    }]
                                }, {
                                    "forPackages": [{
                                        "value": "true",
                                        "packageId": "Teams"
                                    }]
                                }],
                                "permissionsEnforced": false,
                                "blocksPermissionsEnforced": false,
                                "isStandalone": true,
                                "semanticVersion": "^0.176.0"
                            },
                            "isWixTPA": true
                        },
                        "225dd912-7dea-4738-8688-4b8c6955ffc2": {
                            "applicationId": 5536,
                            "widgets": {
                                "371ee199-389c-4a93-849e-e35b8a15b7ca": {
                                    "widgetUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/form-app\/1.2054.0\/Form",
                                    "widgetId": "371ee199-389c-4a93-849e-e35b8a15b7ca",
                                    "refreshOnWidthChange": true,
                                    "mobileUrl": "https:\/\/editor.wixapps.net\/render\/prod\/editor\/form-app\/1.2054.0\/Form",
                                    "published": true,
                                    "mobilePublished": true,
                                    "seoEnabled": false,
                                    "shouldBeStretchedByDefault": false,
                                    "shouldBeStretchedByDefaultMobile": false,
                                    "componentFields": {
                                        "mobileSettingsEnabled": true,
                                        "viewer": {
                                            "errorReporting": {
                                                "url": "https:\/\/18d2f96d279149989b95faf0a4b41882@sentry-next.wixpress.com\/1784"
                                            }
                                        },
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0\/FormViewerWidgetNoCss.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0\/FormViewerWidget.bundle.min.js",
                                        "cssPerBreakpoint": true,
                                        "isLoadable": true,
                                        "ssrCacheExcluded": "false",
                                        "builderConfigUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0\/Form.builder.bundle.min.js",
                                        "ooiInEditor": true,
                                        "mpaCompatible": true
                                    },
                                    "tpaWidgetId": "371ee199-389c-4a93-849e-e35b8a15b7ca",
                                    "default": true
                                }
                            },
                            "appDefinitionName": "Wix Forms",
                            "appFields": {
                                "platform": {
                                    "baseUrls": {
                                        "staticsBaseUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0",
                                        "staticsEditorBaseUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0"
                                    },
                                    "baseUrlsTemplate": {
                                        "staticsBaseUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0"
                                    },
                                    "editorScriptUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0\/editorScript.bundle.min.js",
                                    "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0\/viewerScript.bundle.min.js",
                                    "errorReporting": {
                                        "url": "https:\/\/5d1795a2db124a268f1e1bd88f503500@sentry.wixpress.com\/4615"
                                    },
                                    "viewer": {
                                        "errorReporting": {
                                            "url": "https:\/\/5d1795a2db124a268f1e1bd88f503500@sentry.wixpress.com\/4615"
                                        }
                                    },
                                    "ooiInEditor": true
                                },
                                "permissionsEnforced": false,
                                "blocksPermissionsEnforced": false,
                                "isStandalone": true,
                                "semanticVersion": "^0.883.0"
                            },
                            "isWixTPA": true
                        }
                    },
                    "previewMode": false,
                    "siteRevision": 85,
                    "userFileDomainUrl": "filesusr.com",
                    "metaSiteId": "a67fa2d8-2b2a-42b7-9db8-139b5b3e5995",
                    "isPremiumDomain": false,
                    "routersConfig": {},
                    "routerByPrefix": {},
                    "pageIdToPrefix": {},
                    "viewMode": "site",
                    "editorOrSite": "site",
                    "externalBaseUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                    "tpaModalConfig": {
                        "wixTPAs": {
                            "13ee94c1-b635-8505-3391-97919052c16f": true,
                            "55cd9036-36bb-480b-8ddc-afda3cb2eb8d": true,
                            "35aec784-bbec-4e6e-abcb-d3d724af52cf": true,
                            "8ea9df15-9ff6-4acf-bbb8-8d3a69ae5841": true,
                            "14d7032a-0a65-5270-cca7-30f599708fed": true,
                            "50d8c12f-715e-41ad-be25-d0f61375dbee": true,
                            "7efa9936-86f7-44c6-880b-7bae4e044a3d": true,
                            "f4d83b06-b408-4f3b-afd4-de8db311d7d8": true,
                            "13d21c63-b5ec-5912-8397-c3a5ddb27a97": true,
                            "1380b703-ce81-ff05-f115-39571d94dfcd": true,
                            "141fbfae-511e-6817-c9f0-48993a7547d1": true,
                            "135c3d92-0fea-1f9d-2ba5-2a1dfb04297e": true,
                            "7516f85b-0868-4c23-9fcb-cea7784243df": true,
                            "45c44b27-ca7b-4891-8c0d-1747d588b835": true,
                            "4b10fcce-732d-4be3-9d46-801d271acda9": true,
                            "139ef4fa-c108-8f9a-c7be-d5f492a2c939": true,
                            "d70b68e2-8d77-4e0c-9c00-c292d6e0025e": true,
                            "146c0d71-352e-4464-9a03-2e868aabe7b9": true,
                            "307ba931-689c-4b55-bb1d-6a382bad9222": true,
                            "14b89688-9b25-5214-d1cb-a3fb9683618b": true,
                            "ea2821fc-7d97-40a9-9f75-772f29178430": true,
                            "9bead16f-1c73-4cda-b6c4-28cff46988db": true,
                            "1480c568-5cbd-9392-5604-1148f5faffa0": true,
                            "14e12b04-943e-fd32-456d-70b1820a2ff2": true,
                            "14bca956-e09f-f4d6-14d7-466cb3f09103": true,
                            "150ae7ee-c74a-eecd-d3d7-2112895b988a": true,
                            "f123e8f1-4350-4c9b-b269-04adfadda977": true,
                            "57d13128-4a4c-494b-80b3-a6fb2e28018d": true,
                            "fc9314bc-a317-4a2b-a9d4-5ad21cc57856": true,
                            "6580b7e9-4031-4a62-a0a5-8e2fa92e8e18": true,
                            "14271d6f-ba62-d045-549b-ab972ae1f70e": true,
                            "14517e1a-3ff0-af98-408e-2bd6953c36a2": true,
                            "225dd912-7dea-4738-8688-4b8c6955ffc2": true,
                            "cdd4b6d5-6fb4-4bd1-9189-791244b5361e": true
                        }
                    },
                    "appSectionParams": {},
                    "requestUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                    "isMobileView": true,
                    "deviceType": "mobile",
                    "isMobileDevice": true,
                    "extras": {
                        "currency": "INR"
                    },
                    "tpaDebugParams": {
                        "debugApp": null,
                        "petri_ovr": null
                    },
                    "locale": "en",
                    "timeZone": "Asia\/Kolkata",
                    "shouldRenderTPAsIframe": true,
                    "debug": false,
                    "regionalLanguage": "en"
                },
                "widgetWixCodeSdk": {
                    "isBuilderComponentModel": false
                },
                "windowWixCodeSdk": {
                    "locale": "en-in",
                    "isMobileFriendly": true,
                    "formFactor": "Mobile",
                    "pageIdToRouterAppDefinitionId": {}
                },
                "wixCustomElementComponent": {
                    "shouldLoadAllExternalScripts": false,
                    "widgetsToRenderOnFreeSites": {
                        "13d21c63-b5ec-5912-8397-c3a5ddb27a97-flb7a": true,
                        "13d21c63-b5ec-5912-8397-c3a5ddb27a97-cv54f": true,
                        "13d21c63-b5ec-5912-8397-c3a5ddb27a97-drzkv": true,
                        "13d21c63-b5ec-5912-8397-c3a5ddb27a97-cyng5": true,
                        "14271d6f-ba62-d045-549b-ab972ae1f70e-myzur": true
                    },
                    "wixCodeBundlersUrlData": {
                        "url": "https:\/\/bundler.wix-code.com\/a67fa2d8-2b2a-42b7-9db8-139b5b3e5995\/e01974b7-8d30-4f51-bc2a-b33f97c9287a\/fd7854a5-01c9-45de-b9f7-40972807fde2\/",
                        "queryParams": "init-platform-api-provider=true&get-app-def-id-from-package-name=false&disable-yarn-pnp-mode=false",
                        "parastorageUrl": "https:\/\/bundler-velo.parastorage.com\/v_metaSiteId_a67fa2d8-2b2a-42b7-9db8-139b5b3e5995\/gridAppId_fd7854a5-01c9-45de-b9f7-40972807fde2\/filePath_\/fileType_js\/compression_gzip\/depToken_\/bundlerRuntimeExperiments_bundlerTrafficToAws-typescriptListExportedFunctions\/additionalOptions_",
                        "appDefIdToWixCodeBundlerUrlData": {
                            "14271d6f-ba62-d045-549b-ab972ae1f70e": {
                                "url": "https:\/\/bundler.wix-code.com\/a67fa2d8-2b2a-42b7-9db8-139b5b3e5995\/e01974b7-8d30-4f51-bc2a-b33f97c9287a\/71869e96-79b7-49b9-b6f9-e32bcf00ac52\/",
                                "parastorageUrl": "https:\/\/bundler-velo.parastorage.com\/v_metaSiteId_a67fa2d8-2b2a-42b7-9db8-139b5b3e5995\/gridAppId_71869e96-79b7-49b9-b6f9-e32bcf00ac52\/filePath_\/fileType_js\/compression_gzip\/depToken_\/bundlerRuntimeExperiments_bundlerTrafficToAws-typescriptListExportedFunctions\/additionalOptions_",
                                "queryParams": "init-platform-api-provider=true&get-app-def-id-from-package-name=false&disable-yarn-pnp-mode=false"
                            }
                        }
                    },
                    "customElementWidgets": {}
                },
                "wixEmbedsApi": {
                    "isAdminPage": false
                },
                "platform": {
                    "sdksStaticPaths": {
                        "mainSdks": "https:\/\/static.parastorage.com\/services\/wix-thunderbolt\/dist\/mainSdks.7a855b62.chunk.min.js",
                        "nonMainSdks": "https:\/\/static.parastorage.com\/services\/wix-thunderbolt\/dist\/nonMainSdks.aeae6847.chunk.min.js"
                    },
                    "landingPageId": "c1dmp",
                    "clientWorkerUrl": "https:\/\/static.parastorage.com\/services\/wix-thunderbolt\/dist\/clientWorker.a847b215.bundle.min.js",
                    "bootstrapData": {
                        "isMobileView": true,
                        "isMobileAppBuilder": false,
                        "appsSpecData": {
                            "13d21c63-b5ec-5912-8397-c3a5ddb27a97": {
                                "appDefinitionId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                                "type": "public",
                                "instanceId": "21c108e8-bfa7-4737-8536-b75b20dc9f76",
                                "appDefinitionName": "Wix Bookings",
                                "isWixTPA": true,
                                "isModuleFederated": false
                            },
                            "1380b703-ce81-ff05-f115-39571d94dfcd": {
                                "appDefinitionId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                                "type": "public",
                                "instanceId": "ba8d261a-3109-40c0-af45-4f6ac58d94d3",
                                "appDefinitionName": "Checkout & Orders",
                                "isWixTPA": true,
                                "isModuleFederated": false
                            },
                            "675bbcef-18d8-41f5-800e-131ec9e08762": {
                                "appDefinitionId": "675bbcef-18d8-41f5-800e-131ec9e08762",
                                "type": "siteextension",
                                "instanceId": "e01974b7-8d30-4f51-bc2a-b33f97c9287a",
                                "isModuleFederated": false
                            },
                            "14271d6f-ba62-d045-549b-ab972ae1f70e": {
                                "appDefinitionId": "14271d6f-ba62-d045-549b-ab972ae1f70e",
                                "type": "public",
                                "instanceId": "4cc95731-c25b-423d-a7ae-c7ae2f5080b3",
                                "appDefinitionName": "Wix Pro Gallery",
                                "isWixTPA": true,
                                "isModuleFederated": false
                            },
                            "14517e1a-3ff0-af98-408e-2bd6953c36a2": {
                                "appDefinitionId": "14517e1a-3ff0-af98-408e-2bd6953c36a2",
                                "type": "public",
                                "instanceId": "0b5a4eb1-c5f9-4ac1-8e63-fbace32f93b7",
                                "appDefinitionName": "Wix Chat",
                                "isWixTPA": true,
                                "isModuleFederated": false
                            },
                            "225dd912-7dea-4738-8688-4b8c6955ffc2": {
                                "appDefinitionId": "225dd912-7dea-4738-8688-4b8c6955ffc2",
                                "type": "public",
                                "instanceId": "bd590220-ed60-46fe-a079-91360f2eaafa",
                                "appDefinitionName": "Wix Forms",
                                "isWixTPA": true,
                                "isModuleFederated": false
                            },
                            "cdd4b6d5-6fb4-4bd1-9189-791244b5361e": {
                                "appDefinitionId": "cdd4b6d5-6fb4-4bd1-9189-791244b5361e",
                                "type": "public",
                                "instanceId": "c7d5f206-d1fd-45a7-9564-08ccc7e15b7b",
                                "appDefinitionName": "Pay Button",
                                "isWixTPA": true,
                                "isModuleFederated": false
                            },
                            "dataBinding": {
                                "appDefinitionId": "dataBinding",
                                "type": "application",
                                "instanceId": "e01974b7-8d30-4f51-bc2a-b33f97c9287a",
                                "appDefinitionName": "Data Binding",
                                "isWixTPA": true,
                                "isModuleFederated": false
                            }
                        },
                        "appsUrlData": {
                            "13d21c63-b5ec-5912-8397-c3a5ddb27a97": {
                                "appDefId": "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
                                "appDefName": "Wix Bookings",
                                "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/bookings-viewer-script\/1.3812.0\/bookingsViewerScript.bundle.min.js",
                                "baseUrls": {
                                    "siteHeaderUrl": "7f734527084d412f3491e0aceb1d2265_r3.json",
                                    "staticsBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/",
                                    "platformAppsBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-app-builder-controllers\/1.1858.0\/",
                                    "serverBaseUrl": "https:\/\/bookings.wixapps.net\/",
                                    "siteAssets": "{urlTemplate: {siteAssets}}?siteId=dbf7e8f2-9695-4f3f-b258-5282eeff4580&metaSiteId=8b2114a9-339e-4562-bdc4-01621e2f84cb&siteRevision=440}",
                                    "serviceListStaticsBaseUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget\/1.5477.0\/"
                                },
                                "widgets": {
                                    "c7fddce1-ebf5-46b0-a309-7865384ba63f": {
                                        "controllerUrl": "",
                                        "componentUrl": "",
                                        "noCssComponentUrl": "",
                                        "widgetId": "c7fddce1-ebf5-46b0-a309-7865384ba63f"
                                    },
                                    "169204d8-21be-4b45-b263-a997d31723dc": {
                                        "controllerUrl": "",
                                        "componentUrl": "",
                                        "noCssComponentUrl": "",
                                        "widgetId": "169204d8-21be-4b45-b263-a997d31723dc"
                                    },
                                    "a91a0543-d4bd-4e6b-b315-9410aa27bcde": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-details-widget\/1.3224.0\/BookingServicePageController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-details-widget\/1.3224.0\/BookingServicePageViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-details-widget\/1.3224.0\/BookingServicePageViewerWidgetNoCss.bundle.min.js",
                                        "errorReportingUrl": "https:\/\/dd0a55ccb8124b9c9d938e3acf41f8aa@sentry.wixpress.com\/514",
                                        "widgetId": "a91a0543-d4bd-4e6b-b315-9410aa27bcde",
                                        "cssPerBreakpoint": true
                                    },
                                    "3c675d25-41c7-437e-b13d-d0f99328e347": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/WeeklyTimetableController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/WeeklyTimetableViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/WeeklyTimetableViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "3c675d25-41c7-437e-b13d-d0f99328e347",
                                        "cssPerBreakpoint": true
                                    },
                                    "14edb332-fdb9-2fe6-0fd1-e6293322b83b": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-my-bookings-widget\/1.565.0\/MyBookingsController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-my-bookings-widget\/1.565.0\/MyBookingsViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-my-bookings-widget\/1.565.0\/MyBookingsViewerWidgetNoCss.bundle.min.js",
                                        "errorReportingUrl": "https:\/\/c183baa23371454f99f417f6616b724d@sentry.wixpress.com\/5557",
                                        "widgetId": "14edb332-fdb9-2fe6-0fd1-e6293322b83b",
                                        "cssPerBreakpoint": true
                                    },
                                    "13d27016-697f-b82f-7512-8e20854c09f6": {
                                        "controllerUrl": "",
                                        "componentUrl": "",
                                        "noCssComponentUrl": "",
                                        "widgetId": "13d27016-697f-b82f-7512-8e20854c09f6"
                                    },
                                    "713f72a2-7a32-47e9-b5e4-6024ee57d277": {
                                        "controllerUrl": "",
                                        "componentUrl": "",
                                        "noCssComponentUrl": "",
                                        "widgetId": "713f72a2-7a32-47e9-b5e4-6024ee57d277"
                                    },
                                    "e86ab26e-a14f-46d1-9d74-7243b686923b": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/DailyAgendaController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/DailyAgendaViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/DailyAgendaViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "e86ab26e-a14f-46d1-9d74-7243b686923b",
                                        "cssPerBreakpoint": true
                                    },
                                    "621bc837-5943-4c76-a7ce-a0e38185301f": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/BookOnlineController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/BookOnlineViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/BookOnlineViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "621bc837-5943-4c76-a7ce-a0e38185301f",
                                        "cssPerBreakpoint": true
                                    },
                                    "cc882051-73c9-41a6-8f90-f6ebc9f10fe1": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/ServiceListWidgetController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/ServiceListWidgetViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-service-list-widget\/1.1939.0\/ServiceListWidgetViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "cc882051-73c9-41a6-8f90-f6ebc9f10fe1",
                                        "cssPerBreakpoint": true
                                    },
                                    "0eadb76d-b167-4f19-88d1-496a8207e92b": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarWidgetController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarWidgetViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarWidgetViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "0eadb76d-b167-4f19-88d1-496a8207e92b",
                                        "cssPerBreakpoint": true
                                    },
                                    "89c4023a-027e-4d2a-b6b7-0b9d345b508d": {
                                        "controllerUrl": "",
                                        "componentUrl": "",
                                        "noCssComponentUrl": "",
                                        "widgetId": "89c4023a-027e-4d2a-b6b7-0b9d345b508d"
                                    },
                                    "985e6fc8-ce3f-4cf8-9b85-714c73f48695": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsFormController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsFormViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-form-widget\/100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014\/BookingsFormViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "985e6fc8-ce3f-4cf8-9b85-714c73f48695",
                                        "cssPerBreakpoint": true
                                    },
                                    "2f22f475-3ed1-41fd-90b7-221e92134f3c": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-daily-agenda-widget\/1.477.0\/DailyAgendaController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-daily-agenda-widget\/1.477.0\/DailyAgendaViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-daily-agenda-widget\/1.477.0\/DailyAgendaViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "2f22f475-3ed1-41fd-90b7-221e92134f3c",
                                        "cssPerBreakpoint": true
                                    },
                                    "3dc66bc5-5354-4ce6-a436-bd8394c09b0e": {
                                        "controllerUrl": "",
                                        "componentUrl": "",
                                        "noCssComponentUrl": "",
                                        "widgetId": "3dc66bc5-5354-4ce6-a436-bd8394c09b0e"
                                    },
                                    "14756c3d-f10a-45fc-4df1-808f22aabe80": {
                                        "controllerUrl": "",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-widget-viewer\/1.1734.0\/component.bundle.min.js",
                                        "noCssComponentUrl": "",
                                        "widgetId": "14756c3d-f10a-45fc-4df1-808f22aabe80"
                                    },
                                    "54d912c5-52cb-4657-b8fa-e1a4cda8ed01": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/bookings-calendar-widget\/1.3331.0\/BookingCalendarViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "54d912c5-52cb-4657-b8fa-e1a4cda8ed01",
                                        "cssPerBreakpoint": true
                                    }
                                }
                            },
                            "1380b703-ce81-ff05-f115-39571d94dfcd": {
                                "appDefId": "1380b703-ce81-ff05-f115-39571d94dfcd",
                                "appDefName": "Checkout & Orders",
                                "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-worker\/1.4462.0\/viewerScript.bundle.min.js",
                                "baseUrls": {
                                    "addToCartBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-add-to-cart\/1.1466.0\/",
                                    "cartIconBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-icon\/1.2290.0\/",
                                    "productWidgetBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-widget\/1.2020.0\/",
                                    "galleryBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/",
                                    "productPageBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-page\/1.3965.0\/",
                                    "staticsBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/",
                                    "wishlistBaseUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-wishlist\/1.2322.0\/"
                                },
                                "widgets": {
                                    "13a94f09-2766-3c40-4a32-8edb5acdd8bc": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-page\/1.3965.0\/ProductPageController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-page\/1.3965.0\/ProductPageViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-page\/1.3965.0\/ProductPageViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "13a94f09-2766-3c40-4a32-8edb5acdd8bc",
                                        "cssPerBreakpoint": true
                                    },
                                    "49dbb2d9-d9e5-4605-a147-e926605bf164": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/SideCartController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/SideCartViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/SideCartViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "49dbb2d9-d9e5-4605-a147-e926605bf164",
                                        "cssPerBreakpoint": true
                                    },
                                    "14666402-0bc7-b763-e875-e99840d131bd": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-add-to-cart\/1.1466.0\/addToCartController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-add-to-cart\/1.1466.0\/addToCart.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-add-to-cart\/1.1466.0\/addToCartNoCss.bundle.min.js",
                                        "errorReportingUrl": "https:\/\/8c4075d5481d476e945486754f783364@sentry.io\/1865790",
                                        "widgetId": "14666402-0bc7-b763-e875-e99840d131bd"
                                    },
                                    "a63a5215-8aa6-42af-96b1-583bfd74cff5": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/WishlistController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/WishlistViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/WishlistViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "a63a5215-8aa6-42af-96b1-583bfd74cff5",
                                        "cssPerBreakpoint": true
                                    },
                                    "13afb094-84f9-739f-44fd-78d036adb028": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "13afb094-84f9-739f-44fd-78d036adb028",
                                        "cssPerBreakpoint": true
                                    },
                                    "1380bbab-4da3-36b0-efb4-2e0599971d14": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/cartController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/cartViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-cart-ooi\/1.5463.0\/cartViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "1380bbab-4da3-36b0-efb4-2e0599971d14"
                                    },
                                    "139a41fd-0b1d-975f-6f67-e8cbdf8ccc82": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SliderGalleryController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SliderGalleryViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "",
                                        "widgetId": "139a41fd-0b1d-975f-6f67-e8cbdf8ccc82"
                                    },
                                    "1380bbb4-8df0-fd38-a235-88821cf3f8a4": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPageController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPageViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-thank-you-page-ooi\/1.3366.0\/thankYouPageViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "1380bbb4-8df0-fd38-a235-88821cf3f8a4"
                                    },
                                    "14e121c8-00a3-f7cc-6156-2c82a2ba8fcb": {
                                        "controllerUrl": "",
                                        "componentUrl": "",
                                        "noCssComponentUrl": "",
                                        "widgetId": "14e121c8-00a3-f7cc-6156-2c82a2ba8fcb"
                                    },
                                    "1380bba0-253e-a800-a235-88821cf3f8a4": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/GridGalleryViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "1380bba0-253e-a800-a235-88821cf3f8a4",
                                        "cssPerBreakpoint": true
                                    },
                                    "1380bbc4-1485-9d44-4616-92e36b1ead6b": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-cart-icon\/1.1984.0\/CartIconController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-cart-icon\/1.1984.0\/CartIconViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-cart-icon\/1.1984.0\/CartIconViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "1380bbc4-1485-9d44-4616-92e36b1ead6b",
                                        "cssPerBreakpoint": true
                                    },
                                    "244576c9-d856-49b9-af14-216071924e3b": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchModalGalleryController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchModalGalleryViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchModalGalleryViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "244576c9-d856-49b9-af14-216071924e3b",
                                        "cssPerBreakpoint": true
                                    },
                                    "abcd87fe-c51f-4538-848d-2902a2f50d2d": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchResultsPageGalleryController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchResultsPageGalleryViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/SearchResultsPageGalleryViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "abcd87fe-c51f-4538-848d-2902a2f50d2d",
                                        "cssPerBreakpoint": true
                                    },
                                    "4425f8e8-51fb-457b-9123-fdb7b1cef94a": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/PaymentRequestController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/PaymentRequestViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "",
                                        "widgetId": "4425f8e8-51fb-457b-9123-fdb7b1cef94a"
                                    },
                                    "bda15dc1-816d-4ff3-8dcb-1172d5343cce": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/CategoryPageController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/CategoryPageViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-gallery\/1.5511.0\/CategoryPageViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "bda15dc1-816d-4ff3-8dcb-1172d5343cce",
                                        "cssPerBreakpoint": true
                                    },
                                    "14fd5970-8072-c276-1246-058b79e70c1a": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/CheckoutController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/CheckoutViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/CheckoutViewerWidgetNoCss.bundle.min.js",
                                        "widgetId": "14fd5970-8072-c276-1246-058b79e70c1a"
                                    },
                                    "13ec3e79-e668-cc0c-2d48-e99d53a213dd": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-widget\/1.2020.0\/productWidgetController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-widget\/1.2020.0\/productWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/wixstores-client-product-widget\/1.2020.0\/productWidgetNoCss.bundle.min.js",
                                        "widgetId": "13ec3e79-e668-cc0c-2d48-e99d53a213dd"
                                    },
                                    "deaaaab0-f5bd-4b7a-a652-3845efcb546a": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/BundleBundleController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/ecom-platform-checkout\/1.6106.0\/BundleBundleViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "",
                                        "widgetId": "deaaaab0-f5bd-4b7a-a652-3845efcb546a"
                                    },
                                    "215f8ab7-97c3-4838-a6d0-ad4a61747158": {
                                        "controllerUrl": "",
                                        "componentUrl": "",
                                        "noCssComponentUrl": "",
                                        "widgetId": "215f8ab7-97c3-4838-a6d0-ad4a61747158"
                                    }
                                }
                            },
                            "14517e1a-3ff0-af98-408e-2bd6953c36a2": {
                                "appDefId": "14517e1a-3ff0-af98-408e-2bd6953c36a2",
                                "appDefName": "Wix Chat",
                                "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/chat-worker\/1.1239.0\/viewer-script.bundle.min.js",
                                "baseUrls": {},
                                "widgets": {
                                    "14517f3f-ffc5-eced-f592-980aaa0bbb5c": {
                                        "controllerUrl": "",
                                        "componentUrl": "",
                                        "noCssComponentUrl": "",
                                        "widgetId": "14517f3f-ffc5-eced-f592-980aaa0bbb5c"
                                    }
                                }
                            },
                            "225dd912-7dea-4738-8688-4b8c6955ffc2": {
                                "appDefId": "225dd912-7dea-4738-8688-4b8c6955ffc2",
                                "appDefName": "Wix Forms",
                                "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0\/viewerScript.bundle.min.js",
                                "baseUrls": {
                                    "staticsBaseUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0",
                                    "staticsEditorBaseUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0"
                                },
                                "errorReportingUrl": "https:\/\/5d1795a2db124a268f1e1bd88f503500@sentry.wixpress.com\/4615",
                                "widgets": {
                                    "371ee199-389c-4a93-849e-e35b8a15b7ca": {
                                        "controllerUrl": "",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0\/FormViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0\/FormViewerWidgetNoCss.bundle.min.js",
                                        "errorReportingUrl": "https:\/\/18d2f96d279149989b95faf0a4b41882@sentry-next.wixpress.com\/1784",
                                        "widgetId": "371ee199-389c-4a93-849e-e35b8a15b7ca",
                                        "cssPerBreakpoint": true
                                    }
                                }
                            },
                            "cdd4b6d5-6fb4-4bd1-9189-791244b5361e": {
                                "appDefId": "cdd4b6d5-6fb4-4bd1-9189-791244b5361e",
                                "appDefName": "Pay Button",
                                "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/pay-button\/1.1674.0\/viewerScript.bundle.min.js",
                                "baseUrls": {
                                    "staticsBaseUrl": "https:\/\/static.parastorage.com\/services\/pay-button\/1.1652.0\/",
                                    "staticsEditorBaseUrl": "https:\/\/static.parastorage.com\/services\/pay-button\/1.1226.0"
                                },
                                "widgets": {}
                            },
                            "14271d6f-ba62-d045-549b-ab972ae1f70e": {
                                "appDefId": "14271d6f-ba62-d045-549b-ab972ae1f70e",
                                "appDefName": "Wix Pro Gallery",
                                "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/pro-gallery-tpa\/1.1484.0\/viewerScript.bundle.min.js",
                                "baseUrls": {
                                    "siteAssets": "{urlTemplate: {siteAssets}?siteId=ce7fd828-85c4-4b73-a390-d293eae32cec&metaSiteId=5af77ffc-cae0-4550-8a1e-4a85ff049a48&siteRevision=25",
                                    "blocks_widgetManifestsUrl": "\/manifests\/14271d6f-ba62-d045-549b-ab972ae1f70e\/25\/manifests.json",
                                    "santaWrapperBaseUrl": "https:\/\/static.parastorage.com\/services\/pro-gallery-tpa\/1.1484.0\/"
                                },
                                "errorReportingUrl": "https:\/\/8eb368c655b84e029ed79ad7a5c1718e@sentry.wixpress.com\/3427",
                                "widgets": {
                                    "142bb34d-3439-576a-7118-683e690a1e0d": {
                                        "controllerUrl": "https:\/\/static.parastorage.com\/services\/pro-gallery-tpa\/1.1484.0\/WixProGalleryController.bundle.min.js",
                                        "componentUrl": "https:\/\/static.parastorage.com\/services\/pro-gallery-tpa\/1.1484.0\/WixProGalleryViewerWidget.bundle.min.js",
                                        "noCssComponentUrl": "",
                                        "errorReportingUrl": "https:\/\/8eb368c655b84e029ed79ad7a5c1718e@sentry.wixpress.com\/3427",
                                        "widgetId": "142bb34d-3439-576a-7118-683e690a1e0d"
                                    },
                                    "144f04b9-aab4-fde7-179b-780c11da4f46": {
                                        "controllerUrl": "",
                                        "componentUrl": "",
                                        "noCssComponentUrl": "",
                                        "errorReportingUrl": "https:\/\/8eb368c655b84e029ed79ad7a5c1718e@sentry.wixpress.com\/3427",
                                        "widgetId": "144f04b9-aab4-fde7-179b-780c11da4f46"
                                    },
                                    "121a27a6-8fda-4a45-b2eb-60bf40299017": {
                                        "controllerUrl": "",
                                        "componentUrl": "",
                                        "noCssComponentUrl": "",
                                        "errorReportingUrl": "https:\/\/8eb368c655b84e029ed79ad7a5c1718e@sentry.wixpress.com\/3427",
                                        "widgetId": "121a27a6-8fda-4a45-b2eb-60bf40299017"
                                    }
                                }
                            },
                            "dataBinding": {
                                "appDefId": "dataBinding",
                                "appDefName": "Data Binding",
                                "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/dbsm-viewer-app\/1.8917.0\/app.js",
                                "baseUrls": {},
                                "widgets": {}
                            },
                            "675bbcef-18d8-41f5-800e-131ec9e08762": {
                                "appDefId": "675bbcef-18d8-41f5-800e-131ec9e08762",
                                "viewerScriptUrl": "https:\/\/static.parastorage.com\/services\/wix-code-viewer-app\/1.1479.745\/app.js",
                                "baseUrls": {},
                                "widgets": {}
                            }
                        },
                        "builderComponentsSdkUrls": {},
                        "builderComponentsImportMapSdkUrls": {},
                        "builderPublicPackagesUrls": {},
                        "blocksBootstrapData": {
                            "blocksAppsData": {
                                "14271d6f-ba62-d045-549b-ab972ae1f70e": {
                                    "siteHeaderUrl": "a7dbf879980a8e90e03d649b6f48fac4_r3.json",
                                    "wixCodeGridId": "71869e96-79b7-49b9-b6f9-e32bcf00ac52",
                                    "wixCodeInstanceId": "4655355b-4814-4846-b82a-e057f0df94a3"
                                }
                            },
                            "elevatedBlocksAppsOnReactNative": [],
                            "experiments": {
                                "specs.blocks-client.alwaysUseTokenInfoForDecode": "true"
                            },
                            "experimentsQueryParams": "init-platform-api-provider=true&get-app-def-id-from-package-name=false&disable-yarn-pnp-mode=undefined",
                            "widgetBundleUrls": {},
                            "isVeloBundlerParastorageUrlEnabled": true,
                            "parastorageTemplateUrl": "https:\/\/bundler-velo.parastorage.com\/v_metaSiteId_\/gridAppId_\/filePath_\/fileType_js\/compression_gzip\/depToken_3938\/bundlerRuntimeExperiments_bundlerTrafficToAws-typescriptListExportedFunctions\/additionalOptions_"
                        },
                        "window": {
                            "csrfToken": "1759290954|WXG2_j2FnA7r"
                        },
                        "location": {
                            "externalBaseUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                            "isPremiumDomain": false,
                            "metaSiteId": "a67fa2d8-2b2a-42b7-9db8-139b5b3e5995",
                            "userFileDomainUrl": "filesusr.com"
                        },
                        "bi": {
                            "ownerId": "e841826c-2b18-4d19-bc7a-bba8bee5422c",
                            "isMobileFriendly": true,
                            "isPreview": false,
                            "requestId": "1759291744.8713163989482556021"
                        },
                        "platformAPIData": {
                            "routersConfigMap": {}
                        },
                        "wixCodeBootstrapData": {
                            "wixCodeAppDefinitionId": "675bbcef-18d8-41f5-800e-131ec9e08762",
                            "wixCodeInstanceId": "e01974b7-8d30-4f51-bc2a-b33f97c9287a",
                            "wixCloudBaseDomain": "wix-code.com",
                            "dbsmViewerApp": "https:\/\/static.parastorage.com\/services\/dbsm-viewer-app\/1.8917.0",
                            "wixCodePlatformBaseUrl": "https:\/\/static.parastorage.com\/services\/wix-code-platform\/1.1097.93",
                            "wixCodeModel": {
                                "appData": {
                                    "codeAppId": "fd7854a5-01c9-45de-b9f7-40972807fde2"
                                },
                                "signedAppRenderInfo": "28500d961491b2766a7f73e47870159d6361aa26.eyJncmlkQXBwSWQiOiJmZDc4NTRhNS0wMWM5LTQ1ZGUtYjlmNy00MDk3MjgwN2ZkZTIiLCJodG1sU2l0ZUlkIjoiMzdiY2VlZDktYTFkYi00M2FkLWIxMzQtMDdiZTgyNWIwYjM2IiwiZGVtb0lkIjpudWxsLCJzaWduRGF0ZSI6MTc1OTI5MTc0NDkzM30="
                            },
                            "wixCodePageIds": {},
                            "elementorySupport": {
                                "baseUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol\/_api\/wix-code-public-dispatcher-ng\/siteview"
                            },
                            "codePackagesData": []
                        },
                        "autoFrontendModulesBaseUrl": "https:\/\/static.parastorage.com\/services\/auto-frontend-modules\/1.6238.0",
                        "disabledPlatformApps": {},
                        "widgetsClientSpecMapData": {
                            "13d21c63-b5ec-5912-8397-c3a5ddb27a97": {
                                "c7fddce1-ebf5-46b0-a309-7865384ba63f": {
                                    "componentFields": {}
                                },
                                "169204d8-21be-4b45-b263-a997d31723dc": {
                                    "componentFields": {}
                                },
                                "a91a0543-d4bd-4e6b-b315-9410aa27bcde": {
                                    "widgetName": "Booking Service Page",
                                    "componentFields": {}
                                },
                                "3c675d25-41c7-437e-b13d-d0f99328e347": {
                                    "widgetName": "3c675d25-41c7-437e-b13d-d0f99328e347",
                                    "componentFields": {}
                                },
                                "14edb332-fdb9-2fe6-0fd1-e6293322b83b": {
                                    "widgetName": "bookings_member_area",
                                    "componentFields": {}
                                },
                                "13d27016-697f-b82f-7512-8e20854c09f6": {
                                    "widgetName": "scheduler",
                                    "componentFields": {}
                                },
                                "713f72a2-7a32-47e9-b5e4-6024ee57d277": {
                                    "widgetName": "book_checkout",
                                    "componentFields": {}
                                },
                                "e86ab26e-a14f-46d1-9d74-7243b686923b": {
                                    "widgetName": "e86ab26e-a14f-46d1-9d74-7243b686923b",
                                    "componentFields": {}
                                },
                                "621bc837-5943-4c76-a7ce-a0e38185301f": {
                                    "widgetName": "bookings_list",
                                    "componentFields": {}
                                },
                                "cc882051-73c9-41a6-8f90-f6ebc9f10fe1": {
                                    "widgetName": "service_list_widget",
                                    "componentFields": {}
                                },
                                "0eadb76d-b167-4f19-88d1-496a8207e92b": {
                                    "widgetName": "0eadb76d-b167-4f19-88d1-496a8207e92b",
                                    "componentFields": {}
                                },
                                "89c4023a-027e-4d2a-b6b7-0b9d345b508d": {
                                    "widgetName": "bookings_timetable_daily",
                                    "componentFields": {}
                                },
                                "985e6fc8-ce3f-4cf8-9b85-714c73f48695": {
                                    "widgetName": "985e6fc8-ce3f-4cf8-9b85-714c73f48695",
                                    "componentFields": {}
                                },
                                "2f22f475-3ed1-41fd-90b7-221e92134f3c": {
                                    "widgetName": "2f22f475-3ed1-41fd-90b7-221e92134f3c",
                                    "componentFields": {}
                                },
                                "3dc66bc5-5354-4ce6-a436-bd8394c09b0e": {
                                    "componentFields": {}
                                },
                                "14756c3d-f10a-45fc-4df1-808f22aabe80": {
                                    "widgetName": "widget",
                                    "componentFields": {}
                                },
                                "54d912c5-52cb-4657-b8fa-e1a4cda8ed01": {
                                    "widgetName": "54d912c5-52cb-4657-b8fa-e1a4cda8ed01",
                                    "componentFields": {}
                                }
                            },
                            "1380b703-ce81-ff05-f115-39571d94dfcd": {
                                "13a94f09-2766-3c40-4a32-8edb5acdd8bc": {
                                    "widgetName": "product_page",
                                    "componentFields": {}
                                },
                                "49dbb2d9-d9e5-4605-a147-e926605bf164": {
                                    "widgetName": "49dbb2d9-d9e5-4605-a147-e926605bf164",
                                    "componentFields": {}
                                },
                                "14666402-0bc7-b763-e875-e99840d131bd": {
                                    "widgetName": "add_to_cart_button",
                                    "componentFields": {}
                                },
                                "a63a5215-8aa6-42af-96b1-583bfd74cff5": {
                                    "widgetName": "wishlist",
                                    "componentFields": {}
                                },
                                "13afb094-84f9-739f-44fd-78d036adb028": {
                                    "widgetName": "grid_gallery",
                                    "componentFields": {}
                                },
                                "1380bbab-4da3-36b0-efb4-2e0599971d14": {
                                    "widgetName": "shopping_cart",
                                    "componentFields": {}
                                },
                                "139a41fd-0b1d-975f-6f67-e8cbdf8ccc82": {
                                    "widgetName": "slider_gallery",
                                    "componentFields": {}
                                },
                                "1380bbb4-8df0-fd38-a235-88821cf3f8a4": {
                                    "widgetName": "thank_you_page",
                                    "componentFields": {}
                                },
                                "14e121c8-00a3-f7cc-6156-2c82a2ba8fcb": {
                                    "widgetName": "order_history",
                                    "componentFields": {}
                                },
                                "1380bba0-253e-a800-a235-88821cf3f8a4": {
                                    "widgetName": "product_gallery",
                                    "componentFields": {}
                                },
                                "1380bbc4-1485-9d44-4616-92e36b1ead6b": {
                                    "widgetName": "shopping_cart_icon",
                                    "componentFields": {}
                                },
                                "244576c9-d856-49b9-af14-216071924e3b": {
                                    "widgetName": "244576c9-d856-49b9-af14-216071924e3b",
                                    "componentFields": {}
                                },
                                "abcd87fe-c51f-4538-848d-2902a2f50d2d": {
                                    "widgetName": "abcd87fe-c51f-4538-848d-2902a2f50d2d",
                                    "componentFields": {}
                                },
                                "4425f8e8-51fb-457b-9123-fdb7b1cef94a": {
                                    "widgetName": "4425f8e8-51fb-457b-9123-fdb7b1cef94a",
                                    "componentFields": {}
                                },
                                "bda15dc1-816d-4ff3-8dcb-1172d5343cce": {
                                    "widgetName": "bda15dc1-816d-4ff3-8dcb-1172d5343cce",
                                    "componentFields": {}
                                },
                                "14fd5970-8072-c276-1246-058b79e70c1a": {
                                    "widgetName": "checkout",
                                    "componentFields": {}
                                },
                                "13ec3e79-e668-cc0c-2d48-e99d53a213dd": {
                                    "widgetName": "product_widget",
                                    "componentFields": {}
                                },
                                "deaaaab0-f5bd-4b7a-a652-3845efcb546a": {
                                    "widgetName": "deaaaab0-f5bd-4b7a-a652-3845efcb546a",
                                    "componentFields": {}
                                },
                                "215f8ab7-97c3-4838-a6d0-ad4a61747158": {
                                    "componentFields": {}
                                }
                            },
                            "675bbcef-18d8-41f5-800e-131ec9e08762": {},
                            "14271d6f-ba62-d045-549b-ab972ae1f70e": {
                                "142bb34d-3439-576a-7118-683e690a1e0d": {
                                    "widgetName": "pro-gallery",
                                    "componentFields": {}
                                },
                                "144f04b9-aab4-fde7-179b-780c11da4f46": {
                                    "widgetName": "fullscreen_page",
                                    "componentFields": {}
                                },
                                "121a27a6-8fda-4a45-b2eb-60bf40299017": {
                                    "componentFields": {}
                                }
                            },
                            "14517e1a-3ff0-af98-408e-2bd6953c36a2": {
                                "14517f3f-ffc5-eced-f592-980aaa0bbb5c": {
                                    "widgetName": "wix_visitors",
                                    "componentFields": {}
                                }
                            },
                            "225dd912-7dea-4738-8688-4b8c6955ffc2": {
                                "371ee199-389c-4a93-849e-e35b8a15b7ca": {
                                    "widgetName": "371ee199-389c-4a93-849e-e35b8a15b7ca",
                                    "componentFields": {}
                                }
                            },
                            "cdd4b6d5-6fb4-4bd1-9189-791244b5361e": {},
                            "dataBinding": {}
                        },
                        "essentials": {
                            "appsConductedExperiments": {
                                "225dd912-7dea-4738-8688-4b8c6955ffc2": {
                                    "specs.forms.LocalPhoneNumbers": "true",
                                    "specs.forms.DarkWDSTheme": "false",
                                    "specs.form-app.AiFormAssistantTypingEffect": "false",
                                    "specs.forms.MultilineAddressInTemplates": "true",
                                    "specs.forms.FetchFormsInEditor": "false",
                                    "specs.forms.SettingsButtonTextFormatting": "true",
                                    "specs.forms.ComposerSoftDefaultStyleFormApp": "false",
                                    "specs.forms.FixControllerActions": "true",
                                    "specs.forms.WixServicesInstallation": "false",
                                    "specs.forms.SubmitStatusMessageViewer": "true",
                                    "specs.forms.UseFieldsV2": "false",
                                    "specs.form-app.AiFormAssistantV2": "false",
                                    "specs.forms.FileUploadLimitExceeded": "true",
                                    "specs.forms.ImportFilesToMediaManagerExperiment": "true",
                                    "specs.form-app.AiFormAssistantOptionsButtons": "true",
                                    "specs.forms.EnableNewPhoneFieldValidation": "true",
                                    "specs.forms.CreateFormFromPreset": "true",
                                    "specs.forms.EnablePhoneField": "true",
                                    "specs.forms.SignatureFieldV2": "true",
                                    "specs.forms.EnablePresetTab": "false"
                                },
                                "14271d6f-ba62-d045-549b-ab972ae1f70e": {
                                    "specs.pro-gallery.displayPreset14": "true",
                                    "specs.pro-gallery.removeUseOfCounterApi": "true",
                                    "specs.pro-gallery.horizontalScrollAnimations": "true",
                                    "specs.pro-gallery.useImageAvifFormat": "true",
                                    "specs.pro-gallery.EnableAlbumsStorePremiumValidation": "true",
                                    "specs.pro-gallery.removePgStoreTab": "true",
                                    "specs.pro-gallery.backgroundDesignFullscreen": "true",
                                    "specs.pro-gallery.useMotherSiteAppInstance": "true",
                                    "specs.pro-gallery.addSEOVideoMetaTags": "false",
                                    "specs.pro-gallery.enableMainLightroomSettingsButton": "true",
                                    "specs.pro-gallery.displayPreset17": "false",
                                    "specs.pro-gallery.slideTransition": "true",
                                    "specs.proGallery.shouldShowNewPanels": "false",
                                    "specs.pro-gallery.displayProGalleryPresets": "true",
                                    "specs.pro-gallery.navigationArrowsDrawer": "true",
                                    "specs.pro-gallery.horizontalTitlePlacementOptions": "true",
                                    "specs.pro-gallery.artstoreShowDeprecationMessageInSettings": "false",
                                    "specs.pro-gallery.navArrowsVericalPositionController": "true",
                                    "specs.pro-gallery.enablePGRenderIndicator": "false",
                                    "specs.pro-gallery.excludeFromWarmupData": "false",
                                    "specs.pro-gallery.customNavigationArrows": "true",
                                    "specs.pro-gallery.fixedGalleryRatio": "true",
                                    "specs.pro-gallery.displayProGalleryNewPreset": "true",
                                    "specs.pro-gallery.useReactionService": "true",
                                    "specs.pro-gallery.textBoxWidthControllers": "true",
                                    "specs.pro-gallery.allowOverlayGradient": "true",
                                    "specs.pro-gallery.excludeFromLayoutFixer": "false",
                                    "specs.pro-gallery.useIsInFirstFold": "false",
                                    "specs.pro-gallery.dontRenderGalleryBelowFoldOnLoad": "false",
                                    "specs.pro-gallery.enableLightroomSettingsButton": "true",
                                    "specs.pro-gallery.displayPreset16": "true",
                                    "specs.pro-gallery.displayProGallerySEOSettings": "false",
                                    "specs.pro-gallery.imageEditing": "b",
                                    "specs.pro-gallery.useWowImageRenderer": "false",
                                    "specs.pro-gallery.useWarmupData": "true",
                                    "specs.pro-gallery.enableFullResFeature": "true",
                                    "specs.pro-gallery.slideAnimationDeck": "true",
                                    "specs.pro-gallery.useReactPortalInArtStore": "true",
                                    "specs.pro-gallery.blockOAP": "false",
                                    "specs.pro-gallery.useServerBlueprints-viewer": "false",
                                    "specs.pro-gallery.excludeFromThinLinesFix": "false",
                                    "specs.pro-gallery.excludeFromHlsVideosOnIphone": "true",
                                    "specs.pro-gallery.removeRoleApplication": "true",
                                    "specs.pro-gallery.tryCentralizedConduction": "false",
                                    "specs.pro-gallery.organizeMediaMultiTypes": "true",
                                    "specs.pro-gallery.useServerBlueprints-preview": "false",
                                    "specs.pro-gallery.displayPreset15": "true",
                                    "specs.pro-gallery.enableVideoPlaceholder": "true",
                                    "specs.pro-gallery.organizeMediaAltText": "b",
                                    "specs.pro-gallery.overlayDesign": "true",
                                    "specs.pro-gallery.shouldUseVirtualization": "true",
                                    "specs.pro-gallery.disableImagePreload": "true",
                                    "specs.pro-gallery.excludeFromPrerenderPerformance": "false",
                                    "specs.pro-gallery.appSettings": "true"
                                },
                                "1380b703-ce81-ff05-f115-39571d94dfcd": {
                                    "specs.ecom.AddCartSummaryBIOnCheckout": "true",
                                    "specs.stores.GalleryMigrateRowsToProductsCountViewer": "true",
                                    "specs.stores.ExpressCheckoutInSideCart": "true",
                                    "specs.ecom.CouponShippingDiscountTypeOnCheckout": "true",
                                    "specs.ecom.UseExpressCheckoutSettings": "true",
                                    "specs.stores.AddMobileClassesToSliderGalleryRoot": "true",
                                    "specs.stores.DisableFocusProductOnInfiniteScroll": "true",
                                    "specs.stores.QuickViewFixViewMoreLink": "true",
                                    "specs.forms.LocalPhoneNumbers": "true",
                                    "specs.stores.GalleryProductOptionMobileNativeDropdown": "true",
                                    "specs.ecom.FixGoToCheckoutButtonHoverBackground": "true",
                                    "specs.stores.AllowAddToCartButtonOnImageInViewer": "true",
                                    "specs.stores.shouldRemoveModifiersFromSelections": "true",
                                    "specs.stores.FixProductGridWithHorizontalMenuWidth": "true",
                                    "specs.stores.ShouldRemoveFilterModalOpenClass": "true",
                                    "specs.ecom.RefactorCheckoutSummaries": "true",
                                    "specs.forms.JapanAutocompleteEnabled": "true",
                                    "specs.stores.FixHeroDescriptionCrashingCategoryPage": "true",
                                    "specs.ecom.SendBIForPromoCodeAndNoteDisplay": "true",
                                    "specs.stores.GalleryFetchAppSettingsOnce": "false",
                                    "specs.stores.ShouldInstallSideCart": "true",
                                    "specs.stores.EnableDynamicSizeDefaultImage": "true",
                                    "specs.ecom.UseNewControllerFactoryInSideCart": "true",
                                    "specs.ecom.FixCheckoutPreSelectedEnabledDeliveryCountries": "true",
                                    "specs.stores.ProductPageNewWixCodeApi": "true",
                                    "specs.stores.ShowAutomaticDiscountDataOnGallery": "true",
                                    "specs.stores.HideBillingFormForPayPalAndManualNotBrazil": "true",
                                    "specs.ecom.UseNewControllerFactoryInCart": "true",
                                    "specs.stores.GalleryProductOptionsAndQuantityWidth": "true",
                                    "specs.stores.ProductPageUpliftProductOptionsViewer": "false",
                                    "specs.stores.UsePrefixForRouterNavigationToProductPage": "true",
                                    "specs.ecom.violationBasedOnDeliveryOption": "true",
                                    "specs.ecom.ErrorHandlerOnCheckout": "true",
                                    "specs.ecom.CheckViewerCurrency": "true",
                                    "specs.ecom.SupportReflectingMultipleSubscriptionProjections": "true",
                                    "specs.ecom.UseDeliveryOptionsLibInExpress": "true",
                                    "specs.stores.SupportDeliveryProfilesPhase2": "true",
                                    "specs.ecom.ChangeBottomMobileSummaryValidations": "true",
                                    "specs.stores.InfoSectionTabsTPAComponent": "false",
                                    "specs.stores.ProductPageBreadcrumbsAfterHydration": "true",
                                    "specs.ecom.ErrorHandlerOnStorefrontSdk": "true",
                                    "specs.ecom.UseNewControllerFactoryInTYP": "true",
                                    "specs.ecom.StopUsingPaymentMethodsInCart": "true",
                                    "specs.ecom.CheckoutExcludeGoogleAutoComplete": "false",
                                    "specs.stores.RtlAlignmentProductPage": "true",
                                    "specs.stores.shouldCheckDiscountInVariantLevel": "true",
                                    "specs.stores.GalleryColorPickerA11yReflowKeyboardFix": "true",
                                    "specs.ecom.UseEcommerceSettingsInCart": "true",
                                    "specs.stores.GallerySplitDesignTitlesViewer": "true",
                                    "specs.stores.GalleryDontFetchFilteredProductsWithoutActiveFilters": "true",
                                    "specs.ecom.UseNewControllerFactoryInCartIcon": "true",
                                    "specs.stores.ShouldUseCommonDiscountPricingMethods": "true",
                                    "specs.ecom.FixGetApiBaseUrl": "true",
                                    "specs.stores.UseNewFiltersQueryParamEncoder": "true",
                                    "specs.ecom.BISameAsDeliveryAddress": "true",
                                    "specs.stores.IncludeLowestSubscriptionPriceInCalculation": "false",
                                    "specs.stores.GalleryNewErrorStateViewer": "false",
                                    "specs.ecom.UseTitleHtmlTagSettingParam": "true",
                                    "specs.stores.MergePaymentAndPlaceOrderSteps": "true",
                                    "specs.ecom.SupportMembershipOnlineWithOfflineRemainderPaymentOption": "true",
                                    "specs.stores.ProductPageOOIStickyColumnViewer": "true",
                                    "specs.stores.GalleryEnableLoadMoreHoverUnderline": "true",
                                    "specs.stores.allowProductPageButtonsOption": "false",
                                    "specs.stores.TYPUpdateOrderModelWithSubscriptionInfo": "true",
                                    "specs.forms.MoveEcomLabelTranslations": "true",
                                    "specs.ecom.PreloadOnCartCheckoutButton": "true",
                                    "specs.stores.SliderGalleryInfiniteLoopToggleViewer": "true",
                                    "specs.stores.UseProductThumbnailWithWowImage": "true",
                                    "specs.stores.GalleryPriceFilterClientTicksCalculation": "true",
                                    "specs.stores.GalleryEditableGridTemplateRepeatOption": "true",
                                    "specs.stores.ShouldPreloadEcomPagesAndLightboxes": "true",
                                    "specs.stores.RemoveModifiersSelectionIdsFromUserSelections": "true",
                                    "specs.ecom.ShowSubscriptionsNote": "true",
                                    "specs.stores.AddHasDiscountToVariantsItemsQueries": "true",
                                    "specs.stores.LoadClientConfigInLegacyController": "true",
                                    "specs.stores.ShowAutomaticDiscountDataOnProductWidget": "true",
                                    "specs.stores.FixCheckoutAddressTemplateMandatoryZipCode": "true",
                                    "specs.ecom.BuyerNoteDebounceUpdate": "true",
                                    "specs.forms.MultilineAddressInTemplates": "true",
                                    "specs.stores.FixCartIconOnEditor": "true",
                                    "specs.ecom.RemoveContentGapWhenDisplayFrequencyInLineItem": "true",
                                    "specs.ecom.MergeExpressDeliveryRateWithHandlingFee": "false",
                                    "specs.stores.FixSliderGalleryTextSettingToChangeOnEditor": "true",
                                    "specs.stores.CartIconCssVarsCssOptimization": "true",
                                    "specs.stores.ShowAddToCartWithSubscription": "false",
                                    "specs.stores.ProductPageSlotsAddMoreProps": "true",
                                    "specs.stores.FixAnnounceNotDefinedBug": "true",
                                    "specs.ecom.SkipCreateCheckoutFromCartForV2": "true",
                                    "specs.stores.AddComparePriceToVariantsItemsQueries": "true",
                                    "specs.stores.RefactorFormServiceToCalcExtendedFields": "true",
                                    "specs.stores.FixQuickViewForSubscriptionsInWishlist": "true",
                                    "specs.ecom.SupportTaxExemptionOnCheckout": "false",
                                    "specs.stores.ShowGiftCardAddToCartSettings": "true",
                                    "specs.ecom.Support4LetterLocaleCode": "true",
                                    "specs.ecom.UseLinkFromCartItem": "false",
                                    "specs.stores.LoadClientConfigInController": "true",
                                    "specs.stores.MainMediaWrapperAsAnchorElement": "true",
                                    "specs.ecom.ShowModalWhenNoPremiumForExpressOnCart": "true",
                                    "specs.stores.AllowGalleryProductRoundCornersInViewer": "false",
                                    "specs.ecom.FixPaymentRequestViewCss": "true",
                                    "specs.ecom.AddAggregatedExemptAmountToCheckoutQuery": "true",
                                    "specs.ecom.FixTypingTextInNoteFieldIsBuggy": "true",
                                    "specs.stores.DeliverySectionCheckoutUseDeliverySolutions": "true",
                                    "specs.stores.ColorOptionsDefaultSizeViewer": "true",
                                    "specs.stores.OptionalZipCodeForCountryARE": "true",
                                    "specs.ecom.MigrateAddressFormToV2": "false",
                                    "specs.stores.UsePrefixForRouterProductPageRendering": "true",
                                    "specs.stores.SupportFreeTrialTYP": "true",
                                    "usingStoresViewerScriptAddToCart": "false",
                                    "specs.ecom.HeadlessRedirectToCart": "true",
                                    "specs.ecom.UseDeliveryOptionsLibInCart": "true",
                                    "specs.stores.FixFilterKeySpecialCharacter": "true",
                                    "specs.ecom.PreloadOnCartIconHover": "true",
                                    "specs.ecom.UseLocalDatasetDirectlyInCheckout": "false",
                                    "specs.ecom.CheckoutUpdateSkeleton": "true",
                                    "specs.stores.StorefrontLegacyEnablePanoramaIntegration": "true",
                                    "specs.stores.GalleryProductOptionFixMobileDropdownBehavior": "true",
                                    "specs.ecom.DeprecatePaypalOnlyFlowInCart": "true",
                                    "specs.stores.UseUndefinedAsDefaultBillingAddressInCheckout": "true",
                                    "specs.stores.AllowSalePriceDesignInViewer": "false",
                                    "specs.stores.GalleryA11yReflowFilterModalFix": "true",
                                    "specs.stores.EnableDiscountAndRegularPriceSwapViewer": "true",
                                    "specs.stores.UseDropdownTpaLabel": "true",
                                    "specs.ecom.CatchSetItemErrorCCS": "true",
                                    "specs.ecom.CacheGetClientConfigInSiteStore": "true",
                                    "specs.stores.GalleryFiltersClassicMobileHorizontalOrientationFix": "true",
                                    "specs.ecom.AddIsLoadingToCheckoutController": "true",
                                    "specs.ecom.ShowVoidedErrorMessage": "false",
                                    "specs.ecom.FixSecureCheckoutBadgeColor": "true",
                                    "specs.stores.UseOpenSideCartApi": "true",
                                    "specs.stores.UsingStoresViewerScriptAddToCart": "true",
                                    "specs.stores.ShouldFixZoomForCheckoutInClassic": "false",
                                    "specs.stores.ShowAutomaticDiscountDataOnProductPage": "true",
                                    "specs.stores.ShouldAutoSelectFirstProductOptionInGallery": "false",
                                    "specs.ecom.FixCarrierIdForSelectShippingOptionExpress": "true",
                                    "specs.stores.EnableFadeInAnimationOnGalleryScroll": "true",
                                    "specs.ecom.ChangeShowMoreCTAProjectionsColor": "true",
                                    "specs.stores.UseNewSubscriptionView": "true",
                                    "specs.stores.AddSlotToCheckoutPolicies": "false",
                                    "specs.forms.FixControllerActions": "true",
                                    "specs.ecom.ImprovePerformanceByParallelPromises": "true",
                                    "specs.stores.AddToCartInLightboxOpneProductPage": "true",
                                    "specs.ecom.CheckoutSkipCustomerDetailstStep": "false",
                                    "specs.stores.GalleryAddMissingAddProductImpressionEvent": "true",
                                    "specs.stores.ProductPageUplift": "false",
                                    "specs.stores.ProductPageUpliftNewFeaturesSF": "true",
                                    "specs.ecom.SendBIEventOnExpressButtonsPresented": "true",
                                    "specs.ecom.UseAdditionalEcommerceSettings": "true",
                                    "specs.ecom.GetBillingDetailsFromWidget": "false",
                                    "specs.stores.FixQueryParamSpecialCharDecode": "true",
                                    "specs.stores.UseDeliverySectionFromLib": "true",
                                    "specs.stores.NavigateToCartWhenCallShowMiniCart": "true",
                                    "specs.stores.GallerySlotsPOC": "false",
                                    "specs.stores.AllowGalleryIntervalNavigation": "true",
                                    "specs.stores.navigateToRelativeUrlWithCustomizedUrl": "true",
                                    "specs.ecom.AddSlotsToSideCart": "true",
                                    "specs.stores.AddContainerBufferInLoadMore": "true",
                                    "specs.stores.enableUnitedStatesMilitaryAddresses": "true",
                                    "specs.stores.shouldCheckDiscountInVariantLevelGallery": "true",
                                    "specs.ecom.FixExpressWrongTotalAmount": "true",
                                    "specs.stores.GalleryNewErrorState": "false",
                                    "specs.ecom.showPriceWithFreeShippingCoupon": "true",
                                    "specs.stores.GalleryPriceSliderA11yFixKeyboardFocus": "true",
                                    "specs.stores.ProductPageSsrInvalidationTags": "true",
                                    "specs.stores.AllowGalleryContainerPadding": "true",
                                    "specs.ecom.ExpressCheckoutButtonsSkeleton": "true",
                                    "specs.stores.OptimizeSelectionCalculation": "true",
                                    "specs.ecom.FixCouponCss": "true",
                                    "specs.stores.ProductPageOOIRemoveModifiersFromProductOptions": "true",
                                    "specs.stores.RestrictResponseLengthInCheckoutRequirement": "false",
                                    "specs.stores.ShouldHandlePaylinksRedirectError": "true",
                                    "specs.stores.HoverEffectOnImageOnly": "true",
                                    "specs.stores.ShouldProductPageUseNewSocialIcons": "true",
                                    "specs.stores.ProductPageA11yReflowZoomModal": "true",
                                    "specs.ecom.UseEcommerceSettingsInCheckout": "true",
                                    "specs.stores.SliderGalleryFixSwiperIndex": "true",
                                    "specs.stores.DontRedirectToSiteOnFailedFetch": "true",
                                    "specs.stores.SupportMitEnabledFieldInCheckoutPage": "true",
                                    "specs.ecom.ShowSkeletonOnCartSSR": "true",
                                    "specs.stores.ConfigureSlotsInEditorSDK": "true",
                                    "specs.stores.GalleryProductOptionsLimit": "true",
                                    "specs.stores.ProductPageSlots": "true",
                                    "specs.stores.newClearFiltersHoverState": "true",
                                    "specs.ecom.FixExpressCheckoutButtonOnEditor": "true",
                                    "specs.stores.UseGalleryNewApplyFilterQueryParams": "false",
                                    "specs.ecom.SideCartNote": "true",
                                    "specs.stores.tpaRouterShouldQueryProductsV3": "true",
                                    "specs.ecom.FixCartNoteAutoFocus": "true",
                                    "specs.stores.UseNewSubscriptionCheckboxInCustomerDetailsForm": "false",
                                    "storesFTGalleryEnableLoadMoreHoverUnderline": "false",
                                    "specs.forms.EnableNewPhoneFieldValidation": "true",
                                    "specs.ecom.EmptyCartA11yFix": "true",
                                    "specs.stores.GallerySeoTags": "true",
                                    "specs.stores.GalleryMoveDiscountNameUnderPrice": "true",
                                    "specs.ecom.SupportSubscriptionsInPurchaseFlow": "true",
                                    "specs.stores.SliderGallery200Limit": "true",
                                    "specs.stores.ProductPageBlocksFixAddToCartOnSecondaryLang": "true",
                                    "specs.stores.AllowStickySidebarInViewer": "true",
                                    "specs.stores.RangeFilterRefactor": "true",
                                    "specs.stores.ProductPageLocationOnChangePathChangeForEditorSausage": "true",
                                    "specs.ecom.UsePayableCurrencies": "true",
                                    "specs.stores.AllowAddToCartButtonContentTypesInViewer": "true",
                                    "specs.ecom.OrdersModifiers": "true",
                                    "specs.ecom.AddProjectionsTYPQuery": "true",
                                    "specs.stores.ShowCssPerBreakpointIndicationsSideCart": "true",
                                    "specs.ecom.UpdateCartIconsSVGViewer": "false",
                                    "specs.ecom.FixAdditionalFeeWithoutCode": "true",
                                    "specs.stores.EnableOutOfStockAlignment": "true",
                                    "specs.forms.EnablePhoneField": "true",
                                    "specs.stores.UseNewQueriesOnWishlistWithDiscount": "true",
                                    "specs.ecom.ClientFormattingForPrices": "true",
                                    "specs.stores.FixGalleryBorderRadiusOnZoomHover": "true",
                                    "specs.stores.AccessibilityOptimizedPageHierarchy": "true",
                                    "specs.ecom.ShowMultipleSubscriptions": "true",
                                    "specs.stores.FixBackInStockButtonValidation": "true",
                                    "specs.stores.RemoveControllerFactory": "false",
                                    "specs.stores.FixShareIconsAria": "true",
                                    "specs.stores.FixGalleryNotToShowQueryPageFor1": "true",
                                    "specs.stores.AddToCartButtonColorContrast": "true",
                                    "specs.ecom.AlwaysSendCurrencyHeader": "false",
                                    "specs.stores.FixSliderGalleryRelatedProductsEmptyRender": "true",
                                    "specs.ecom.PayLinkShowGetResolvedError": "false",
                                    "specs.ecom.hideShippingOptionAvailibilityBadgeOnMobile": "true",
                                    "specs.ecom.UseTaxIncludedFromCheckout": "true",
                                    "specs.stores.GalleryProductOptionsAndQuantityRoundCornersInViewer": "true",
                                    "specs.stores.FixProductPageUrlsForRouterPage": "true",
                                    "specs.forms.SignatureFieldV2": "true",
                                    "specs.stores.GalleryShowLazyLoadingLoader": "true",
                                    "specs.stores.RenderSlotsInGallery": "true",
                                    "specs.stores.CatchErrorsOnCurrentCartService": "true",
                                    "specs.stores.PriceFilterClientTicksCalculation": "true",
                                    "specs.stores.UseNewQueriesWithProductDiscount": "true",
                                    "specs.stores.ProductPageAddDelayedCapturePropToPaymentMethodsBanner": "false",
                                    "specs.ecom.DontShowDeliveryViolationOnCheckout": "true",
                                    "specs.stores.UseNewFiltersQueryParamDecoder": "true",
                                    "specs.stores.ResponsiveTYPCss": "true",
                                    "specs.ecom.RemoveBackgroudColorCartItemThumbnail": "true",
                                    "specs.ecom.FreeDeliveryCouponTextOnCart": "true",
                                    "specs.ecom.InitCustomUrlApiOnlyInProductPage": "true",
                                    "specs.stores.ShouldSplitBillingInfoPrefill": "true",
                                    "specs.ecom.FixGetClientConfigBlockingWidgets": "true",
                                    "specs.stores.AllowGalleryFreeModeNavigationInViewer": "true",
                                    "specs.ecom.FixHandleCreateCheckoutError": "true",
                                    "specs.stores.GalleryProductItemResetQuantityUponSelectionChange": "true",
                                    "specs.stores.EnableQualityOptionsStylingChanges": "false",
                                    "specs.stores.AddingOverflowHiddenToFilterTitleMobile": "true",
                                    "specs.stores.ProductPageSupportGridLayout": "true",
                                    "specs.stores.UseProductLineItemFromTYP": "true",
                                    "specs.ecom.SideCartCouponAndNote": "true",
                                    "specs.ecom.CartButtonBIEvents": "true",
                                    "specs.stores.EnableWarmUpDataCaching": "true",
                                    "specs.stores.FixGalleryRenderingWhenUrlChanges": "false",
                                    "specs.ecom.AddCartServiceToContext": "true",
                                    "specs.stores.AddCheckoutSettingsToGetConfigGQLQuery": "false",
                                    "specs.stores.ProductPageNotifyEmailOnCheckout": "true",
                                    "specs.stores.GalleryStorefrontAddStrikethroughAndSalePriceDesign": "true",
                                    "specs.stores.PreventGalleryFullRefreshOnUrlChange": "true",
                                    "specs.stores.ProductPageRicoDescription": "true",
                                    "specs.stores.increaseGqlGetLimit": "true",
                                    "specs.ecom.ShowErrorInCheckoutWhenNoPremium": "true"
                                },
                                "675bbcef-18d8-41f5-800e-131ec9e08762": {
                                    "specs.wixCode.LoadWithImportAMDModule": "true",
                                    "specs.wixCode.LoadNamespacesPerPage": "false",
                                    "specs.wixcode.ViewerExperimentOwnerScopeTest": "true",
                                    "specs.wixCode.resolveMissingPlatformNamespaces": "false",
                                    "specs.wixcode.ViewerExperimentTest": "false"
                                },
                                "13d21c63-b5ec-5912-8397-c3a5ddb27a97": {
                                    "specs.bookings.PreventDoubleBookingCourse": "true",
                                    "specs.bookings.stripLayoutMultiColumn": "true",
                                    "specs.bookings.AddBookingMadeEvent": "true",
                                    "specs.forms.LocalPhoneNumbers": "true",
                                    "specs.bookings.serviceListMenuLayout": "true",
                                    "specs.bookings.paidByClasspassIndication": "true",
                                    "specs.bookings.AlignDateAndTime": "true",
                                    "specs.bookings.StaffQueryParamInCalendar": "true",
                                    "specs.bookings.CalendarIntervalsImprovement": "true",
                                    "specs.bookings.MyBookingsCssPBPIndication": "true",
                                    "specs.bookings.msaNotPartOfBlockNavigation": "true",
                                    "specs.bookings.DeepLinkAddonsUOU": "false",
                                    "specs.bookings.daily-agenda.staff-image-view": "false",
                                    "specs.bookings.UoUMultiLocationV1": "true",
                                    "specs.bookings.members-area-lazy-load": "true",
                                    "specs.bookings.KibanaInfoLogs": "false",
                                    "specs.bookings.TimezoneIndicatorImprovementCalendars": "true",
                                    "specs.bookings.SitePropertiesFacadeMigration": "true",
                                    "specs.bookings.layoutStylePerBreakPoint": "true",
                                    "specs.bookings.consultants.dynamicPricingPerStaff": "true",
                                    "specs.ImagePixelDensityFactorSpecs": "1.5",
                                    "specs.bookings.EcomRendererHidePriceForMembershipAndFree": "true",
                                    "specs.bookings.consultants.dynamicPricingCustom": "true",
                                    "specs.bookings.RemoveViewPricingFromCalendarSettings": "true",
                                    "specs.bookings.dev.UseBusinessInfoMapper": "true",
                                    "specs.bookings.OutOfModalScrollFix": "true",
                                    "specs.wossm.EnableMultiLocation": "true",
                                    "specs.bookings.calendarFixLoadingButtonSize": "true",
                                    "specs.bookings.BookAnotherText": "true",
                                    "specs.bookings.agendaWarmupDataForServices": "true",
                                    "specs.bookings.initSlotsToShow": "true",
                                    "specs.bookings.AddPaymentAmountToCashier": "true",
                                    "specs.bookings.RedesignA1": "true",
                                    "specs.bookings.AdditionalTimeSlotsInFormPlugin": "true",
                                    "specs.bookings.updateFemToWixFormsPopulation": "false",
                                    "specs.bookings.FormAddH1HeaderForA11y": "true",
                                    "specs.bookings.DeprecateCatalogServicesSlotAvailability": "false",
                                    "specs.bookings.agendaWarmupDataForStaffMembers": "true",
                                    "specs.bookings.WixFormsMigration": "true",
                                    "specs.bookings.NotFoundPageForContactInfoDeepLink": "true",
                                    "specs.bookings.supportServicesChoices": "false",
                                    "specs.bookings.metroGetBusinessInfoInDetails": "false",
                                    "specs.bookings.Editor3": "false",
                                    "specs.bookings.DisableOldMembersArea": "true",
                                    "specs.bookings.daily-agenda.session-items.overlay-view": "true",
                                    "specs.bookings.UouZoomV2": "true",
                                    "specs.bookings.ServiceListNumOfSpotLeftFix": "false",
                                    "specs.bookings.ShowPriceTextInFormIfServiceIsWithPPAndCustomPrice": "true",
                                    "specs.bookings.bookings-app-settings-migration": "true",
                                    "specs.bookings.addNotificationTogglesToBoxes": "true",
                                    "specs.bookings.migrateCalendarSettingsToServicesV2": "true",
                                    "specs.bookings.warnOnShowAllServicesFilterOption": "true",
                                    "specs.bookings.TimezoneIndicatorImprovementOfferingPage": "true",
                                    "specs.bookings.BookOnBehalf": "false",
                                    "specs.bookings.OnConfirmationPageRemoveScheduleForCourse": "true",
                                    "specs.forms.FixControllerActions": "true",
                                    "specs.bookings.withErrorHandler": "true",
                                    "specs.bookings.UserTimezoneFirstSlotWithDifferentWeek": "true",
                                    "specs.bookings.ShouldDisplayTaxAddressField": "true",
                                    "specs.ValidateBookingCongratulationsSpecs": "true",
                                    "specs.bookings.AppBuilderUseServicesV2": "true",
                                    "specs.bookings.FormEditorKBContent": "false",
                                    "specs.bookings.MyBookingsShowFormSubmission": "true",
                                    "specs.bookings.translatePages": "false",
                                    "specs.bookings.CalendarFailedErrorMessageUOU": "true",
                                    "specs.bookings.FixApplyingCouponExperience": "true",
                                    "specs.bookings.UoUMultiLocationAllLocations": "true",
                                    "specs.bookings.AccessibilityImprovements": "true",
                                    "specs.bookings.useBookingsViewerCache": "false",
                                    "specs.bookings.FormUseAutomationsForSMS": "true",
                                    "specs.forms.FileUploadLimitExceeded": "true",
                                    "specs.bookings.SingleLineItemPreviewPrice": "true",
                                    "specs.bookings.RescheduleDefaultLocation": "true",
                                    "specs.bookings.calendar-summary": "true",
                                    "specs.bookings.ServiceV2ServicePage": "true",
                                    "specs.bookings.CheckIsMemberAreaInstalledUsingPublicAPI": "true",
                                    "specs.bookings.RemovePPErrorMessageUponLoginInMobile": "true",
                                    "specs.bookings.CancellationFeesUoU": "true",
                                    "specs.bookings.daily-agenda.display-preferences.categories-filter": "false",
                                    "specs.bookings.LocaleFixServiceDetails": "true",
                                    "specs.bookings.metroGetBusinessInfoInCalendar": "false",
                                    "specs.bookings.calendarA11YChanges": "true",
                                    "specs.bookings.MultiServiceA1Model": "true",
                                    "specs.bookings.BookFlowSettings": "true",
                                    "specs.bookings.updateFemToWixForms": "true",
                                    "specs.bookings.noTpaSettingsProviderInList": "true",
                                    "specs.bookings.RemoveCancelConfirmation": "false",
                                    "specs.bookings.AddParticipantShortcut": "true",
                                    "spec.bookings.owner-fes.DeprecateCatalogWriter": "false",
                                    "specs.bookings.fetchTabsInServiceList": "true",
                                    "specs.bookings.A11YCalendarLabel": "true",
                                    "specs.bookings.migrateUoUAvailability2": "true",
                                    "specs.bookings.FormPaymentOptionNewDropdown": "true",
                                    "specs.bookings.BookOnlyOneSlotUsingPP": "true",
                                    "spec.bookings.setRolesForBIEvent": "true",
                                    "specs.bookings.CheckForExistingBooking": "true",
                                    "specs.bookings.withErrorHandlerCheckout": "true",
                                    "spec.bookings.owner-fes.RemoveOldEndpoints": "true",
                                    "specs.bookings.UseQueryBySessionStartForContactBookings": "true",
                                    "specs.bookings.EnforcePolicyOnCourse": "true",
                                    "specs.bookings.DynamicPricingResilientUOU": "false",
                                    "specs.bookings.UseGetAvailabilityForCourse": "true",
                                    "specs.bookings.RemoveCalendarLinkFromBookingsCheckoutSettingsPanel": "true",
                                    "specs.bookings.DetachNumberOfParticipantsFieldFromForm": "true",
                                    "specs.bookings.AddonsUOU": "true",
                                    "specs.bookings.MultiLocationUoU": "true",
                                    "specs.bookings.FormReplaceArray": "true",
                                    "specs.bookings.ServiceXV3CourseService": "true",
                                    "specs.bookings.QueryServicesInBatches": "false",
                                    "specs.bookings.DatacapsuleMigration": "true",
                                    "specs.bookings.AlwaysShowComplexPhoneField": "false",
                                    "specs.bookings.ResilientBusinessInfo": "true",
                                    "specs.bookings.boMultilocation": "true",
                                    "specs.wos.KillWixSMS": "false",
                                    "specs.bookings.fineGrainPermissionsModelWithWOA": "true",
                                    "specs.bookings.AppInstanceOnCashierConfg": "true",
                                    "specs.bookings.FixPricingPlanNavigation": "true",
                                    "specs.bookings.showWorkingDaysForBookableClass": "true"
                                }
                            }
                        },
                        "forceEmptySdks": false,
                        "appDefIdToIsMigratedToGetPlatformApi": {
                            "13d21c63-b5ec-5912-8397-c3a5ddb27a97": false,
                            "1380b703-ce81-ff05-f115-39571d94dfcd": false,
                            "675bbcef-18d8-41f5-800e-131ec9e08762": false,
                            "14271d6f-ba62-d045-549b-ab972ae1f70e": false,
                            "14517e1a-3ff0-af98-408e-2bd6953c36a2": false,
                            "225dd912-7dea-4738-8688-4b8c6955ffc2": false,
                            "cdd4b6d5-6fb4-4bd1-9189-791244b5361e": false,
                            "dataBinding": false
                        }
                    },
                    "appsScripts": {
                        "urls": {
                            "14271d6f-ba62-d045-549b-ab972ae1f70e": ["https:\/\/static.parastorage.com\/services\/pro-gallery-tpa\/1.1484.0\/viewerScript.bundle.min.js", "https:\/\/static.parastorage.com\/services\/pro-gallery-tpa\/1.1484.0\/WixProGalleryController.bundle.min.js"],
                            "225dd912-7dea-4738-8688-4b8c6955ffc2": ["https:\/\/static.parastorage.com\/services\/form-app\/1.2054.0\/viewerScript.bundle.min.js"],
                            "14517e1a-3ff0-af98-408e-2bd6953c36a2": ["https:\/\/static.parastorage.com\/services\/chat-worker\/1.1239.0\/viewer-script.bundle.min.js"]
                        },
                        "scope": "page"
                    },
                    "debug": {
                        "disablePlatform": false,
                        "disableSnapshots": false,
                        "enableSnapshots": false
                    },
                    "isBuilderComponentModel": false
                }
            },
            "siteAssets": {
                "dataFixersParams": {
                    "experiments": {
                        "dm_deleteLayoutOverridesForRefComponents": true,
                        "dm_migrateOldHoverBoxToNewFixer": true,
                        "dm_bgScrubToMotionFixer": true
                    },
                    "dfVersion": "1.5053.0",
                    "isHttps": true,
                    "isUrlMigrated": true,
                    "metaSiteId": "a67fa2d8-2b2a-42b7-9db8-139b5b3e5995",
                    "quickActionsMenuEnabled": false,
                    "siteId": "37bceed9-a1db-43ad-b134-07be825b0b36",
                    "siteRevision": 85,
                    "v": 3,
                    "cacheVersions": {
                        "dataFixer": 6
                    },
                    "oneDocEnabled": true
                },
                "modulesParams": {
                    "features": {
                        "moduleName": "thunderbolt-features",
                        "contentType": "application\/json",
                        "resourceType": "features",
                        "languageResolutionMethod": "QueryParam",
                        "isMultilingualEnabled": false,
                        "externalBaseUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                        "useSandboxInHTMLComp": true,
                        "disableStaticPagesUrlHierarchy": false,
                        "aboveTheFoldSectionsNum": null,
                        "isTrackClicksAnalyticsEnabled": false,
                        "isSocialElementsBlocked": false,
                        "builderAppVersions": "",
                        "onlyInteractions": false
                    },
                    "platform": {
                        "moduleName": "thunderbolt-platform",
                        "contentType": "application\/json",
                        "resourceType": "platform",
                        "externalBaseUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol",
                        "staticHTMLComponentUrl": "https:\/\/msaparna48-wixsite-com.filesusr.com\/"
                    },
                    "css": {
                        "moduleName": "thunderbolt-css",
                        "contentType": "application\/json",
                        "resourceType": "css",
                        "shouldRunVsm": true,
                        "shouldRunCssInBrowser": false,
                        "shouldGetCssResultObject": false,
                        "stylableMetadataURLs": ["editor-elements-library.thunderbolt.cb0c938ee8e31260a1b3807932275c9804ffdc3d", "editor-elements-design-systems.thunderbolt.0348121739fc9d6a2af5f30d3dff58b748238f9c"],
                        "builderAppVersions": "",
                        "ooiVersions": "1380bbab-4da3-36b0-efb4-2e0599971d14%3Dp.wixstores-client-cart-ooi%2F1.5463.0%2FcartViewerWidgetNoCss.%3B1380bbb4-8df0-fd38-a235-88821cf3f8a4%3Dp.wixstores-client-thank-you-page-ooi%2F1.3366.0%2FthankYouPageViewerWidgetNoCss.%3B14fd5970-8072-c276-1246-058b79e70c1a%3Dp.ecom-platform-checkout%2F1.6106.0%2FCheckoutViewerWidgetNoCss.%3B371ee199-389c-4a93-849e-e35b8a15b7ca%3Dp.form-app%2F1.2054.0%2FFormViewerWidgetNoCss.%3B49dbb2d9-d9e5-4605-a147-e926605bf164%3Dp.wixstores-client-cart-ooi%2F1.5463.0%2FSideCartViewerWidgetNoCss.%3B54d912c5-52cb-4657-b8fa-e1a4cda8ed01%3Dp.bookings-calendar-widget%2F1.3331.0%2FBookingCalendarViewerWidgetNoCss.%3B621bc837-5943-4c76-a7ce-a0e38185301f%3Dp.bookings-service-list-widget%2F1.1939.0%2FBookOnlineViewerWidgetNoCss.%3B985e6fc8-ce3f-4cf8-9b85-714c73f48695%3Dp.bookings-form-widget%2F100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014%2FBookingsFormViewerWidgetNoCss.%3Ba91a0543-d4bd-4e6b-b315-9410aa27bcde%3Dp.bookings-service-details-widget%2F1.3224.0%2FBookingServicePageViewerWidgetNoCss."
                    },
                    "cssMappers": {
                        "moduleName": "thunderbolt-css-mappers",
                        "contentType": "application\/json",
                        "resourceType": "cssMappers",
                        "shouldRunVsm": true,
                        "shouldRunCssInBrowser": false,
                        "shouldGetCssResultObject": false,
                        "stylableMetadataURLs": ["editor-elements-library.thunderbolt.cb0c938ee8e31260a1b3807932275c9804ffdc3d", "editor-elements-design-systems.thunderbolt.0348121739fc9d6a2af5f30d3dff58b748238f9c"],
                        "builderAppVersions": "",
                        "ooiVersions": "1380bbab-4da3-36b0-efb4-2e0599971d14%3Dp.wixstores-client-cart-ooi%2F1.5463.0%2FcartViewerWidgetNoCss.%3B1380bbb4-8df0-fd38-a235-88821cf3f8a4%3Dp.wixstores-client-thank-you-page-ooi%2F1.3366.0%2FthankYouPageViewerWidgetNoCss.%3B14fd5970-8072-c276-1246-058b79e70c1a%3Dp.ecom-platform-checkout%2F1.6106.0%2FCheckoutViewerWidgetNoCss.%3B371ee199-389c-4a93-849e-e35b8a15b7ca%3Dp.form-app%2F1.2054.0%2FFormViewerWidgetNoCss.%3B49dbb2d9-d9e5-4605-a147-e926605bf164%3Dp.wixstores-client-cart-ooi%2F1.5463.0%2FSideCartViewerWidgetNoCss.%3B54d912c5-52cb-4657-b8fa-e1a4cda8ed01%3Dp.bookings-calendar-widget%2F1.3331.0%2FBookingCalendarViewerWidgetNoCss.%3B621bc837-5943-4c76-a7ce-a0e38185301f%3Dp.bookings-service-list-widget%2F1.1939.0%2FBookOnlineViewerWidgetNoCss.%3B985e6fc8-ce3f-4cf8-9b85-714c73f48695%3Dp.bookings-form-widget%2F100e3cdcf26b958e652945b29f588fba2078e58fd7f914d49b845014%2FBookingsFormViewerWidgetNoCss.%3Ba91a0543-d4bd-4e6b-b315-9410aa27bcde%3Dp.bookings-service-details-widget%2F1.3224.0%2FBookingServicePageViewerWidgetNoCss."
                    },
                    "siteMap": {
                        "moduleName": "thunderbolt-site-map",
                        "contentType": "application\/json",
                        "resourceType": "siteMap"
                    },
                    "mobileAppBuilder": {
                        "moduleName": "thunderbolt-mobile-app-builder",
                        "resourceType": "mobileAppBuilder",
                        "contentType": "application\/json"
                    },
                    "builderComponentFeatures": {
                        "moduleName": "builder-component-features",
                        "resourceType": "builderComponentFeatures",
                        "contentType": "application\/json"
                    },
                    "builderComponentCss": {
                        "moduleName": "builder-component-css",
                        "resourceType": "builderComponentCss",
                        "contentType": "application\/json"
                    },
                    "builderComponentPlatform": {
                        "moduleName": "builder-component-platform",
                        "resourceType": "builderComponentPlatform",
                        "contentType": "application\/json"
                    },
                    "componentManifestCss": {
                        "moduleName": "component-manifest-css",
                        "resourceType": "componentManifestCss",
                        "contentType": "application\/json",
                        "builderAppVersions": ""
                    },
                    "pilerSiteAssets": {
                        "moduleName": "piler-siteassets",
                        "resourceType": "pilerSiteAssets",
                        "contentType": "application\/json",
                        "buildFullApp": "true",
                        "keepWidgetBuild": "false",
                        "modulesToHashes": "{\"thunderbolt-features\":\"a28a0c9d.bundle.min\",\"thunderbolt-platform\":\"a33813a5.bundle.min\",\"thunderbolt-css\":\"692fc294.bundle.min\",\"thunderbolt-site-map\":\"abe677d2.bundle.min\",\"thunderbolt-mobile-app-builder\":\"9c3b91d8.bundle.min\",\"builder-component-features\":\"4e6407d1.bundle.min\",\"builder-component-css\":\"c8af5099.bundle.min\",\"builder-component-platform\":\"e084727a.bundle.min\",\"component-manifest-css\":\"a2cc0424.bundle.min\",\"thunderbolt-css-mappers\":\"79db0b6e.bundle.min\"}",
                        "nonBeckyModuleVersions": "{\"remote-widget-structure-builder\":\"1.251.0\",\"blocks-app-descriptor\":\"1.118.0\"}"
                    }
                },
                "clientTopology": {
                    "mediaRootUrl": "https:\/\/static.wixstatic.com",
                    "staticMediaUrl": "https:\/\/static.wixstatic.com\/media",
                    "moduleRepoUrl": "https:\/\/static.parastorage.com\/unpkg",
                    "fileRepoUrl": "https:\/\/static.parastorage.com\/services",
                    "viewerAppsUrl": "https:\/\/viewer-apps.parastorage.com",
                    "siteAssetsUrl": "https:\/\/siteassets.parastorage.com",
                    "pageJsonServerUrls": ["https:\/\/pages.parastorage.com", "https:\/\/staticorigin.wixstatic.com", "https:\/\/fallback.wix.com\/wix-html-editor-pages-webapp\/page"],
                    "pathOfTBModulesInFileRepoForFallback": "wix-thunderbolt\/dist\/"
                },
                "siteScopeParams": {
                    "rendererType": null,
                    "wixCodePageIds": [],
                    "hasTPAWorkerOnSite": false,
                    "formFactor": "mobile",
                    "viewMode": "mobile",
                    "freemiumBanner": true,
                    "coBrandingBanner": false,
                    "dayfulBanner": false,
                    "mobileActionsMenu": false,
                    "isWixSite": false,
                    "isResponsive": false,
                    "editorName": "Unknown",
                    "urlFormatModel": {
                        "format": "slash",
                        "forbiddenPageUriSEOs": ["app", "apps", "_api", "robots.txt", "sitemap.xml", "feed.xml", "sites"],
                        "pageIdToResolvedUriSEO": {}
                    },
                    "pageJsonFileNames": {
                        "ysxil": "e84182_c7a4fa8f9e8bd42814766476b6b6afb2_41.json",
                        "z3npz": "e84182_b8455e02d52a96f465c0d23064089ad9_41.json",
                        "w4u20": "e84182_77be0263706d64dad051f450bb98a35e_41.json",
                        "hgh5x": "e84182_a24f73208245bcc51a284a6b16be6e26_41.json",
                        "m9pk3": "e84182_221ab41c73f00f66f4a09976ff65f914_41.json",
                        "c1dmp": "e84182_60d16414dec3ebef8aae5c4a93c29668_85.json",
                        "n6xh0": "e84182_e7d7398753773e46b18c09dada2d1037_41.json",
                        "rbwew": "e84182_1c6ac7b7179c4fb4398b60a6570c3668_85.json",
                        "plq03": "e84182_8015de9c6bbfc6edc87e4615a6c0f5ae_41.json",
                        "w7vgs": "e84182_b89f131d159b70b2dcc0b3e30b0b0f5c_41.json",
                        "gwz4e": "e84182_d307f463b18358cb17f629f88e66ee4b_41.json",
                        "lj4wi": "e84182_0ae50d379be80494b8de05a1bdac416d_41.json",
                        "masterPage": "e84182_75dba87c421ecbccdeca2ff856aa81e8_85.json"
                    },
                    "protectedPageIds": [],
                    "routersInfo": {
                        "configMap": {}
                    },
                    "isPremiumDomain": false,
                    "disableSiteAssetsCache": false,
                    "migratingToOoiWidgetIds": "",
                    "siteRevisionConfig": {},
                    "registryLibrariesTopology": [{
                        "artifactId": "editor-elements",
                        "namespace": "wixui",
                        "url": "https:\/\/static.parastorage.com\/services\/editor-elements\/1.14399.0"
                    }, {
                        "artifactId": "editor-elements",
                        "namespace": "dsgnsys",
                        "url": "https:\/\/static.parastorage.com\/services\/editor-elements\/1.14399.0"
                    }],
                    "isInSeo": false,
                    "language": "en",
                    "originalLanguage": "en",
                    "appDefinitionIdToSiteRevision": {
                        "13d21c63-b5ec-5912-8397-c3a5ddb27a97": "440",
                        "14271d6f-ba62-d045-549b-ab972ae1f70e": "25"
                    },
                    "isClientSdkOnSite": false,
                    "appDefinitionIdsWithCustomCss": [],
                    "isBuilderComponentModel": false
                },
                "beckyExperiments": {
                    "specs.thunderbolt.one_cell_grid_display_flex": true,
                    "specs.thunderbolt.useClassnameInResponsiveAppWidget": true,
                    "specs.thunderbolt.shouldUseResponsiveImages": true,
                    "specs.thunderbolt.WixFreeSiteBannerDesktop": true,
                    "specs.thunderbolt.DatePickerPortal": true,
                    "specs.thunderbolt.runSvgLoaderFeatureOnBreadcrumbsComp": true,
                    "specs.thunderbolt.updateRichTextSemanticClassNamesOnCorvid": true,
                    "specs.thunderbolt.DDMenuMigrateCssCarmiMapper": true,
                    "specs.thunderbolt.buttonUdp": true,
                    "specs.thunderbolt.useResponsiveImgClassicFixed": true,
                    "specs.thunderbolt.DisableDocumentScrollWhenLightBoxOpen": true,
                    "specs.thunderbolt.removeSafariStickyFix": true,
                    "specs.thunderbolt.fiveGridLineStudioSkins": true,
                    "specs.thunderbolt.isClassNameToRootEnabled": true,
                    "specs.thunderbolt.LoginBarEnableLoggingInStateInSSR": true,
                    "specs.thunderbolt.WixFreeSiteBannerMobile": true,
                    "specs.thunderbolt.calculateCollapsibleTextLineHeightByFont": true,
                    "specs.thunderbolt.imageEncodingAVIF": true,
                    "specs.thunderbolt.dynamicSlots": true,
                    "specs.thunderbolt.applyCssOnRefcompTpawidgetParent": true,
                    "specs.thunderbolt.TextInputAutoFillFix": true,
                    "specs.thunderbolt.cssInBlocks": true,
                    "specs.thunderbolt.removeCarmiCssFromBecky": true,
                    "specs.thunderbolt.UseLoginSocialBarCustomMenu": true,
                    "specs.thunderbolt.dom_store": true,
                    "specs.thunderbolt.customScaleMinBreakpoint": true,
                    "specs.thunderbolt.safariStickyFix": true,
                    "specs.thunderbolt.propsCarmiMappersMigration1": true,
                    "specs.thunderbolt.classicPaginationAsList": true,
                    "specs.thunderbolt.excludePagesFromSkipToContent": true,
                    "specs.thunderbolt.useImageAvifFormatInNativeProGallery": true,
                    "specs.thunderbolt.propsCarmiMappersMigration4": true,
                    "specs.thunderbolt.UseNewLoginSocialBarMemberInitialsAvatar": true,
                    "specs.thunderbolt.newStyleApi": true,
                    "specs.thunderbolt.svgResolver_2": true,
                    "specs.thunderbolt.soapOffsetRefactor": true,
                    "specs.thunderbolt.membersService": true,
                    "specs.thunderbolt.useDynamicRefShemasInCatharsis": true,
                    "specs.thunderbolt.removeFrozenFooterFromAnchors": true,
                    "specs.thunderbolt.changeFocusRing": true,
                    "specs.thunderbolt.propsCarmiMappersMigration2": true,
                    "specs.thunderbolt.propsCarmiMappersMigration5": true,
                    "specs.thunderbolt.fixMsbStateBox": true,
                    "specs.thunderbolt.EnableCustomCSSVarsForLoginSocialBar": true
                },
                "manifests": {
                    "node": {
                        "modulesToHashes": {
                            "thunderbolt-features": "a28a0c9d.bundle.min",
                            "thunderbolt-platform": "a33813a5.bundle.min",
                            "thunderbolt-css": "692fc294.bundle.min",
                            "thunderbolt-site-map": "abe677d2.bundle.min",
                            "thunderbolt-mobile-app-builder": "9c3b91d8.bundle.min",
                            "builder-component-features": "4e6407d1.bundle.min",
                            "builder-component-css": "c8af5099.bundle.min",
                            "builder-component-platform": "e084727a.bundle.min",
                            "component-manifest-css": "a2cc0424.bundle.min",
                            "thunderbolt-css-mappers": "79db0b6e.bundle.min"
                        }
                    },
                    "web": {
                        "modulesToHashes": {
                            "thunderbolt-features": "52ad8f2d.bundle.min",
                            "thunderbolt-platform": "ca30fcce.bundle.min",
                            "thunderbolt-css": "d9801026.bundle.min",
                            "thunderbolt-site-map": "2119415e.bundle.min",
                            "thunderbolt-mobile-app-builder": "532f4c8a.bundle.min",
                            "builder-component-features": "2587d97e.bundle.min",
                            "builder-component-css": "30207bdc.bundle.min",
                            "builder-component-platform": "4aa66788.bundle.min",
                            "component-manifest-css": "42b58ca0.bundle.min",
                            "thunderbolt-css-mappers": "e79f949a.bundle.min",
                            "webpack-runtime": "c1e80447.bundle.min"
                        },
                        "webpackRuntimeBundle": "c1e80447.bundle.min"
                    },
                    "webWorker": {
                        "modulesToHashes": {
                            "thunderbolt-features": "b8100a33.bundle.min",
                            "thunderbolt-platform": "02ba722d.bundle.min",
                            "thunderbolt-css": "dcb2c79b.bundle.min",
                            "thunderbolt-site-map": "91ffd0d8.bundle.min",
                            "thunderbolt-mobile-app-builder": "7457647d.bundle.min",
                            "builder-component-features": "fa8d329f.bundle.min",
                            "builder-component-css": "56e40534.bundle.min",
                            "builder-component-platform": "dcc333eb.bundle.min",
                            "component-manifest-css": "1397f1b1.bundle.min",
                            "thunderbolt-css-mappers": "83815cd7.bundle.min"
                        }
                    }
                },
                "siteAssetsVersions": {
                    "viewer-assets-generator": "1.0.0",
                    "santa-data-fixer": "1.5053.0",
                    "@wix\/santa-main-r": "1.1643.0",
                    "santa-main-r": "1.1643.0",
                    "@wix\/blocks-app-descriptor": "1.118.0",
                    "simple-all-pages": "1.0.0",
                    "blocks-builder-manifest-generator": "1.151.0",
                    "@wix\/santa-data-fixer": "1.5053.0",
                    "remote-widget-structure-builder": "1.251.0",
                    "remote-widget-metadata": "1.2593.0",
                    "santa-site-metadata": "1.3009.0",
                    "piler-siteassets": "1.664.0",
                    "stylable-santa-flatten": "2.0.222",
                    "@wix\/piler-siteassets": "1.664.0"
                },
                "staticHTMLComponentUrl": "https:\/\/msaparna48-wixsite-com.filesusr.com\/",
                "remoteWidgetStructureBuilderVersion": "1.251.0",
                "blocksBuilderManifestGeneratorVersion": "1.129.0"
            },
            "experiments": {
                "specs.thunderbolt.viewport_hydration_extended_react_18": true,
                "specs.thunderbolt.inMemoryPaypalAuthToken": true,
                "specs.thunderbolt.roundBordersInResponsiveContainer": true,
                "specs.thunderbolt.PanoramaErrorMonitor": true,
                "specs.thunderbolt.userAsFactory": true,
                "specs.thunderbolt.getMemberDetailsFromMembersNg": true,
                "specs.thunderbolt.UseEEImpress": true,
                "specs.promote.ar.reportRestPurchaseEventsInsteadOfKafka": true,
                "specs.thunderbolt.sendBiInlightbox": true,
                "specs.thunderbolt.fixDisabledLinkButtonStyles": true,
                "specs.thunderbolt.increaseSessionStorage": true,
                "specs.thunderbolt.UseEcomFemBi": true,
                "specs.thunderbolt.one_cell_grid_display_flex": true,
                "specs.thunderbolt.cssInBlocks": true,
                "specs.thunderbolt.siteMembersMultilingualLanguage": true,
                "specs.thunderbolt.useClassnameInResponsiveAppWidget": true,
                "specs.thunderbolt.shouldRunCodEmbedsCallbackOnce": true,
                "specs.thunderbolt.MigrateMenuPropsMapper": true,
                "specs.thunderbolt.shouldUseResponsiveImages": true,
                "specs.thunderbolt.fedops_enableSampleRateForAppNames": true,
                "specs.thunderbolt.WixFreeSiteBannerDesktop": true,
                "specs.thunderbolt.mpaCheckWixCodePerPage": true,
                "specs.thunderbolt.excludeInstanceFromQueryParams": true,
                "specs.thunderbolt.removePageClickHandler": true,
                "specs.thunderbolt.fullPageNavigationSpecificSites": true,
                "specs.thunderbolt.passHeaderCompIdToCalcActiveAnchorCorrectly": true,
                "specs.thunderbolt.removeCarmiCssFromBecky": true,
                "specs.thunderbolt.ComponentsRegistryFixAnonymousDefine": true,
                "specs.thunderbolt.newTransitionEndHandlerLogic": true,
                "specs.thunderbolt.postTransitionElementFocus": true,
                "specs.thunderbolt.LoginSocialBarSplitStateProps": true,
                "specs.thunderbolt.skipDecodeUri": true,
                "specs.thunderbolt.SetNoCacheOnAppError": true,
                "specs.thunderbolt.bundlerTrafficToAws": true,
                "specs.thunderbolt.HtmlComponentPropsMapper": true,
                "specs.thunderbolt.showContentReflowBanner": true,
                "specs.thunderbolt.routeToExternalDispatcher": true,
                "specs.thunderbolt.UseLoginSocialBarCustomMenu": true,
                "specs.thunderbolt.WRichTextPropsMapper": true,
                "specs.thunderbolt.wixRealtimeGetAppTokenFromPlatformUtils": true,
                "specs.thunderbolt.newLoginFlowOnProtectedCollection": true,
                "specs.thunderbolt.FixWixDataInstanceForBlocksPreview": true,
                "specs.thunderbolt.deprecatewixperf": true,
                "specs.thunderbolt.calculateHeadEmbedsInSSR": true,
                "specs.thunderbolt.useNewRegisterLogin": true,
                "specs.thunderbolt.sanitizeUrl": true,
                "specs.thunderbolt.TextInputPrefixWidthFix": true,
                "specs.thunderbolt.loadWebpackRuntimeInHead": true,
                "specs.thunderbolt.DatePickerPortal": true,
                "specs.thunderbolt.dom_store": true,
                "specs.thunderbolt.removeSendBeat": true,
                "specs.thunderbolt.runSvgLoaderFeatureOnBreadcrumbsComp": true,
                "specs.thunderbolt.siteButtonKeyboardBehavior": true,
                "specs.os.EnableErrorHandlerInViewer": true,
                "specs.thunderbolt.customScaleMinBreakpoint": true,
                "specs.thunderbolt.wrapperPointerEventsNone": true,
                "specs.thunderbolt.CallStoresPublicAPIForAddProducts": true,
                "specs.thunderbolt.ShouldUseNewIAMSocialFlow": true,
                "specs.thunderbolt.useIAMEnabledConnections": true,
                "specs.thunderbolt.StoresCartNullOnShippingInfo": true,
                "specs.thunderbolt.shouldEncodeUriSlugs": true,
                "specs.thunderbolt.securityExperiments": true,
                "specs.thunderbolt.useElementoryRelativePath": true,
                "specs.thunderbolt.safariStickyFix": true,
                "specs.thunderbolt.mapLazyLoadedCompsInDifferentRegistrarMap": true,
                "specs.thunderbolt.preventGetMemberDetailsWaterfall": true,
                "specs.thunderbolt.linkBarNativeMapper": true,
                "specs.thunderbolt.wrichtextListInRtl": true,
                "specs.thunderbolt.mpaSpeculationRules": true,
                "specs.thunderbolt.pageBGTransitionHandler": true,
                "specs.thunderbolt.updateRichTextSemanticClassNamesOnCorvid": true,
                "specs.thunderbolt.scrollToTopOnNavigation": true,
                "specs.thunderbolt.preventAddingPopupsRootIfLightboxIsNotInStructure": true,
                "specs.thunderbolt.shouldFetchLoginUrlByClientId": true,
                "specs.thunderbolt.windowScrollRequestAnimationFrame": true,
                "specs.thunderbolt.shouldLoadGoogleSdkEarly": true,
                "specs.thunderbolt.loadNewerSentrySdk": true,
                "specs.thunderbolt.motionSessionStorageReplay": true,
                "specs.thunderbolt.shouldUseMemberPrivacySettingsService": true,
                "specs.thunderbolt.DDMenuMigrateCssCarmiMapper": true,
                "specs.membersArea.LoginBarRemake": true,
                "specs.thunderbolt.buttonUdp": true,
                "specs.thunderbolt.alwaysApplySessionTokenOnIAM": true,
                "specs.thunderbolt.sendFedopsLoadStartedReplaced": true,
                "specs.thunderbolt.hardenFetchAndXHR": true,
                "specs.thunderbolt.useResponsiveImgClassicFixed": true,
                "specs.thunderbolt.DisableDocumentScrollWhenLightBoxOpen": true,
                "specs.thunderbolt.removeAllStatesBlocksFix": true,
                "specs.thunderbolt.updateScrollTarget": true,
                "specs.thunderbolt.shouldValidateRedirectUrl": true,
                "specs.thunderbolt.StoresCartZeroOnShippingAndTax": true,
                "specs.thunderbolt.enableSignUpPrivacyNoteType": true,
                "specs.thunderbolt.veloWixMembersAmbassadorV2": true,
                "specs.thunderbolt.customElemCollapsedheight": true,
                "specs.thunderbolt.supportStickyToHeaderValueForBlocksPositionDesignVar": true,
                "specs.thunderbolt.isolatedRendererCloneComponentPropsOnUpdate": true,
                "specs.thunderbolt.megaMenuMouseLeave": true,
                "specs.thunderbolt.useUrlFromBrowserWindowInsteadOfViewerModel": true,
                "specs.thunderbolt.navigateWithPageTransition": true,
                "specs.thunderbolt.WRichTextVerticalAlignTopSafariAndIOS": true,
                "specs.thunderbolt.ExcludeCurrentUrlFromSpeculationRules": true,
                "specs.thunderbolt.viewportOnBPChange": true,
                "specs.thunderbolt.shouldUseMpaViewTransition": true,
                "specs.thunderbolt.propsCarmiMappersMigration1": true,
                "specs.thunderbolt.classicPaginationAsList": true,
                "specs.thunderbolt.enablePlatformControllerWidgetsInMpaNavigation": true,
                "specs.thunderbolt.UseWixDataItemService": true,
                "specs.thunderbolt.excludePagesFromSkipToContent": true,
                "specs.thunderbolt.useImageAvifFormatInNativeProGallery": true,
                "specs.thunderbolt.splitLinkUtils": true,
                "specs.thunderbolt.propsCarmiMappersMigration4": true,
                "specs.thunderbolt.UseCloudDataUrlWithBaseExternalUrl": true,
                "specs.thunderbolt.removeSafariStickyFix": true,
                "specs.thunderbolt.allowExternalAppsInReact18": true,
                "specs.promote.ar.reportEcomPlatformPurchaseEvents": true,
                "specs.thunderbolt.UseNewLoginSocialBarMemberInitialsAvatar": true,
                "specs.thunderbolt.useIAMPlatform": true,
                "specs.thunderbolt.veloBundlerParastorageUrl": true,
                "specs.thunderbolt.motionBackgroundSiteParallax": true,
                "specs.thunderbolt.fiveGridLineStudioSkins": true,
                "specs.thunderbolt.scrollToAnchorAlwaysGetHeader": true,
                "specs.thunderbolt.AddRegisterEventListenerToWixWindow": true,
                "specs.thunderbolt.newStyleApi": true,
                "specs.thunderbolt.inlineFontsCSSForIframeTPA": true,
                "specs.thunderbolt.preserveCommonConfig": true,
                "specs.thunderbolt.svgResolver_2": true,
                "specs.thunderbolt.updateLoginSocialBarMenuItemsSDKData": true,
                "specs.thunderbolt.soapOffsetRefactor": true,
                "specs.thunderbolt.membersService": true,
                "specs.thunderbolt.shouldSearchForRouterPrefix": true,
                "specs.thunderbolt.carouselGalleryImageFitting": true,
                "specs.thunderbolt.dynamicPagesGETfromCSM": true,
                "specs.thunderbolt.useDynamicRefShemasInCatharsis": true,
                "specs.thunderbolt.scrollToAnchorSsr": true,
                "specs.thunderbolt.pricingPlansUserOrdersV2": true,
                "specs.thunderbolt.loginSocialBarEnableUrlChangeListeners": true,
                "specs.thunderbolt.pageTransitionScrollSmoothly": true,
                "specs.thunderbolt.removeFrozenFooterFromAnchors": true,
                "specs.thunderbolt.buttonUdp_loggedIn": true,
                "specs.thunderbolt.InitPlatformApiProvider": true,
                "specs.thunderbolt.changeFocusRing": true,
                "specs.thunderbolt.isClassNameToRootEnabledNext": true,
                "specs.thunderbolt.isClassNameToRootEnabled": true,
                "specs.thunderbolt.allowRoutingBlockerManager": true,
                "specs.thunderbolt.LoginBarEnableLoggingInStateInSSR": true,
                "specs.thunderbolt.WixFreeSiteBannerMobile": true,
                "specs.thunderbolt.render_dom_store_before_site": true,
                "specs.thunderbolt.calculateCollapsibleTextLineHeightByFont": true,
                "specs.thunderbolt.imageEncodingAVIF": true,
                "displayWixAdsNewVersion": true,
                "specs.thunderbolt.hideWPhotoTooltip": true,
                "specs.thunderbolt.dropAppsClientSpecMapByApplicationId": true,
                "specs.thunderbolt.BundlerTypescriptListExportedFunctions": true,
                "specs.thunderbolt.smModalsShouldWaitForAppDidMount": true,
                "specs.thunderbolt.ooi_css_optimization": true,
                "specs.thunderbolt.mobileFriendlyInFormFactor": true,
                "specs.thunderbolt.dynamicSlots": true,
                "specs.thunderbolt.fixGapBelowTextboxonMobileSite": true,
                "specs.thunderbolt.propsCarmiMappersMigration2": true,
                "specs.ShouldForceCaptchaVerificationOnSignupSpec": "Disabled",
                "specs.ShouldForceCaptchaVerificationOnLoginSpec": "Disabled",
                "specs.thunderbolt.css_optimization_change": true,
                "specs.thunderbolt.propsCarmiMappersMigration5": true,
                "specs.thunderbolt.editorElementsRegistryEnsureComponentLoaderFix": true,
                "specs.thunderbolt.fixMsbStateBox": true,
                "specs.thunderbolt.moveFedopsLoadStartToBody": true,
                "specs.thunderbolt.EnableCustomCSSVarsForLoginSocialBar": true,
                "specs.thunderbolt.shouldFetchLogoutUrlByClientId": true,
                "specs.thunderbolt.retainInternalQueryParams": true,
                "specs.thunderbolt.convertBirthdateToISOString": true,
                "specs.thunderbolt.WixCodeAnalyzeImportedNamespaces": true,
                "specs.thunderbolt.getAppTokenForCustomElement": true,
                "specs.thunderbolt.disableSiteScrollBlockMargins": true,
                "specs.thunderbolt.noDuplicatedViewportHandlers": true,
                "specs.thunderbolt.applyCssOnRefcompTpawidgetParent": true,
                "specs.promote.ar.reportScheduleEventsOnPurchaseIfNeeded": true,
                "specs.thunderbolt.newAuthorizedPagesFlow": true,
                "specs.thunderbolt.viewerWithoutWixDynamicCustomElements": true,
                "specs.thunderbolt.Panorama": true,
                "specs.thunderbolt.fetchCurrentMemberFromMembersNg": true,
                "specs.thunderbolt.logoutOnIAM": true,
                "specs.thunderbolt.iFrameTPACustomFontsCSS": true,
                "specs.thunderbolt.TPAJumpToLinkDataPath": true,
                "specs.thunderbolt.TextInputAutoFillFix": true,
                "specs.thunderbolt.suspenseInSlots": true,
                "specs.thunderbolt.useNewTelemetryAPI": true
            },
            "fleetConfig": {
                "fleetName": "wix-thunderbolt",
                "type": "GA",
                "code": 0
            },
            "dynamicModelUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol\/_api\/v2\/dynamicmodel",
            "accessTokensUrl": "https:\/\/msaparna48.wixsite.com\/property-pistol\/_api\/v1\/access-tokens",
            "rollout": {
                "siteAssetsVersionsRollout": false,
                "isDACRollout": 0,
                "isTBRollout": false
            },
            "commonConfig": {
                "brand": "wix",
                "host": "VIEWER",
                "bsi": "",
                "consentPolicy": {},
                "consentPolicyHeader": {},
                "siteRevision": "85",
                "renderingFlow": "NONE",
                "language": "en",
                "locale": "en-in"
            },
            "componentsLibrariesTopology": [{
                "artifactId": "editor-elements",
                "namespace": "wixui",
                "url": "https:\/\/static.parastorage.com\/services\/editor-elements\/1.14399.0"
            }, {
                "artifactId": "editor-elements",
                "namespace": "dsgnsys",
                "url": "https:\/\/static.parastorage.com\/services\/editor-elements\/1.14399.0"
            }],
            "anywhereConfig": {},
            "interactionSampleRatio": 0.01,
            "rendererType": null,
            "isPartialRouteMatching": false,
            "isExcludedFromSecurityExperiments": false,
            "useLocalPiler": false,
            "pilerExperiments": {},
            "react18Compatible": true,
            "react18HydrationBlackListWidgets": ["14756c3d-f10a-45fc-4df1-808f22aabe80"],
            "mpaBlacklistWidgets": [],
            "excludeCompsForSSRList": [""],
            "mpaNavigationCompatible": false,
            "mpaIncompatibleWidgetsList": ["14517f3f-ffc5-eced-f592-980aaa0bbb5c"],
            "isolatedRenderer": false
        }

window.viewerModel = JSON.parse(document.getElementById('wix-viewer-model').textContent)

["location", "window", "site", "seo", "user"]

window.usedPlatformApis = JSON.parse(document.getElementById('used-platform-apis-data').textContent)

"use strict";
        (self.webpackJsonp__wix_thunderbolt_app = self.webpackJsonp__wix_thunderbolt_app || []).push([
            [4198], {
                20826: (e, o, r) => {
                    r.d(o, {
                        O: () => s
                    });
                    const s = (e, o = "") => o.toLowerCase().includes("forcereducedmotion") || Boolean(e ? .matchMedia("(prefers-reduced-motion: reduce)").matches)
                }
            },
            e => {
                e.O(0, [592, 8398], () => {
                    return o = 98700, e(e.s = o);
                    var o
                });
                e.O()
            }
        ]);
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/lazyCustomElementWrapper.inline.554f9c3a.bundle.min.js.map

"use strict";
        (self.webpackJsonp__wix_thunderbolt_app = self.webpackJsonp__wix_thunderbolt_app || []).push([
            [3169], {
                11682: (e, t, r) => {
                    r.r(t), r.d(t, {
                        platformWorkerPromise: () => i
                    });
                    const {
                        viewerModel: {
                            siteAssets: {
                                clientTopology: s
                            },
                            siteFeatures: a,
                            siteFeaturesConfigs: {
                                platform: o
                            },
                            site: {
                                externalBaseUrl: p
                            }
                        },
                        usedPlatformApis: l
                    } = window, c = Worker && a.includes("platform"), i = c ? (async () => {
                        const e = "platform_create-worker started";
                        performance.mark(e);
                        const {
                            clientWorkerUrl: t,
                            appsScripts: r,
                            bootstrapData: a,
                            sdksStaticPaths: c
                        } = o, {
                            appsSpecData: i,
                            appDefIdToIsMigratedToGetPlatformApi: n,
                            forceEmptySdks: d
                        } = a, m = t.startsWith("http://localhost:") || t.startsWith("https://bo.wix.com/suricate/") || document.baseURI !== location.href ? (e => {
                            const t = new Blob([`importScripts('${e}');`], {
                                type: "application/javascript"
                            });
                            return URL.createObjectURL(t)
                        })(t) : t.replace(s.fileRepoUrl, `${p}/_partials`), f = new Worker(m), u = Object.keys(r.urls).filter(e => !i[e] ? .isModuleFederated).reduce((e, t) => (e[t] = r.urls[t], e), {});
                        if (c && c.mainSdks && c.nonMainSdks) {
                            Object.values(n).every(e => e) || d ? f.postMessage({
                                type: "preloadNamespaces",
                                namespaces: l
                            }) : f.postMessage({
                                type: "preloadAllNamespaces",
                                sdksStaticPaths: c
                            })
                        }
                        f.postMessage({
                            type: "platformScriptsToPreload",
                            appScriptsUrls: u
                        });
                        const k = "platform_create-worker ended";
                        return performance.mark(k), performance.measure("Create Platform Web Worker", e, k), f
                    })() : Promise.resolve()
                }
            },
            e => {
                var t;
                t = 11682, e(e.s = t)
            }
        ]);
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/createPlatformWorker.inline.6a5db473.bundle.min.js.map

"use strict";
        (self.webpackJsonp__wix_thunderbolt_app = self.webpackJsonp__wix_thunderbolt_app || []).push([
            [8800], {
                1643: () => {
                    ! function(e) {
                        const n = new Set,
                            a = [],
                            s = e => {
                                const a = [];
                                n.forEach(n => {
                                    e.canHandleEvent(n) && a.push(n)
                                }), a.forEach(a => {
                                    n.delete(a), e.handleEvent(a)
                                })
                            };
                        e.addEventListener("message", e => {
                            const t = {
                                    source: e.source,
                                    data: e.data,
                                    origin: e.origin
                                },
                                d = a.find(e => e.canHandleEvent(t));
                            d ? (s(d), d.handleEvent(t)) : n.add(t)
                        }), e._addWindowMessageHandler = e => {
                            a.push(e), s(e)
                        }
                    }(window)
                }
            },
            e => {
                var n;
                n = 1643, e(e.s = n)
            }
        ]);
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/windowMessageRegister.inline.c990e3ab.bundle.min.js.map

"use strict";
        (self.webpackJsonp__wix_thunderbolt_app = self.webpackJsonp__wix_thunderbolt_app || []).push([
            [507], {
                48631: (e, t, r) => {
                    r.d(t, {
                        L: () => i
                    });
                    var o = r(77748),
                        s = r(26778),
                        a = r(89330);
                    const i = (0, o.Og)([], () => ({
                        definition: s.FedopsLoggerDefinition,
                        impl: a.FedopsLoggerService,
                        config: {},
                        platformConfig: {}
                    }))
                },
                27037: (e, t, r) => {
                    r.d(t, {
                        h: () => a
                    });
                    var o = r(65672);
                    const s = ({
                            useBatch: e = !0,
                            publishMethod: t = o.PublishMethods.Auto,
                            endpoint: r,
                            muteBi: s = !1,
                            biStore: a,
                            sessionManager: i,
                            fetch: n,
                            factory: p
                        }) => p({
                            useBatch: e,
                            publishMethod: t,
                            endpoint: r
                        }).setMuted(s).withUoUContext({
                            msid: a.msid
                        }).withNonEssentialContext({
                            visitorId: () => i.getVisitorId(),
                            siteMemberId: () => i.getSiteMemberId()
                        }).updateDefaults({
                            vsi: a.viewerSessionId,
                            _av: `thunderbolt-${a.viewerVersion}`,
                            isb: a.is_headless,
                            ...a.is_headless && {
                                isbr: a.is_headless_reason
                            }
                        }),
                        a = {
                            createBaseBiLoggerFactory: s,
                            createBiLoggerFactoryForFedops: e => {
                                const {
                                    biStore: {
                                        session_id: t,
                                        initialTimestamp: r,
                                        initialRequestTimestamp: o,
                                        dc: a,
                                        microPop: i,
                                        is_headless: n,
                                        isCached: p,
                                        pageData: d,
                                        rolloutData: c,
                                        caching: l,
                                        checkVisibility: u = () => "",
                                        viewerVersion: m,
                                        requestUrl: h,
                                        st: I,
                                        isSuccessfulSSR: f,
                                        mpaSessionId: S
                                    },
                                    muteBi: g = !1
                                } = e;
                                return s({ ...e,
                                    muteBi: g
                                }).updateDefaults({
                                    ts: () => Date.now() - r,
                                    tsn: () => function({
                                        initialRequestTimestamp: e
                                    }) {
                                        return "undefined" == typeof window ? Math.round(performance.now() + (performance.timeOrigin - e)) : Math.round(performance.now())
                                    }({
                                        initialRequestTimestamp: o
                                    }),
                                    dc: a,
                                    microPop: i,
                                    caching: l,
                                    session_id: t,
                                    st: I,
                                    url: h || d.pageUrl,
                                    ish: n,
                                    pn: d.pageNumber,
                                    isFirstNavigation: 1 === d.pageNumber,
                                    pv: u,
                                    pageId: d.pageId,
                                    isServerSide: !1,
                                    isSuccessfulSSR: f,
                                    is_lightbox: d.isLightbox,
                                    is_cached: p,
                                    is_sav_rollout: c.siteAssetsVersionsRollout ? 1 : 0,
                                    is_dac_rollout: c.isDACRollout ? 1 : 0,
                                    v: m,
                                    mpaSessionId: S
                                })
                            }
                        }
                },
                36451: (e, t, r) => {
                    r.d(t, {
                        W: () => c
                    });
                    var o = r(76022),
                        s = r(5189),
                        a = r(45124),
                        i = r(75967),
                        n = r(66715),
                        p = r(76904),
                        d = r(23184);
                    const c = ({
                        biLoggerFactory: e,
                        customParams: t = {},
                        phasesConfig: r = "SEND_ON_FINISH",
                        appName: c = "thunderbolt",
                        presetType: l = o.u.BOLT,
                        reportBlackbox: u = !1,
                        paramsOverrides: m = {},
                        factory: h,
                        muteThunderboltEvents: I = !1,
                        experiments: f = {},
                        monitoringData: S
                    }) => {
                        const g = h(c, {
                                presetType: l,
                                phasesConfig: r,
                                isPersistent: !0,
                                isServerSide: !1,
                                reportBlackbox: u,
                                customParams: t,
                                biLoggerFactory: e,
                                paramsOverrides: m,
                                enableSampleRateForAppNames: (0, p.k)("specs.thunderbolt.fedops_enableSampleRateForAppNames", f) ? ? ("undefined" != typeof window && (0, p.k)("specs.thunderbolt.fedops_enableSampleRateForAppNames", f))
                            }),
                            {
                                interactionStarted: A,
                                interactionEnded: N,
                                appLoadingPhaseStart: R,
                                appLoadingPhaseFinish: _,
                                appLoadStarted: b,
                                appLoaded: v
                            } = g,
                            E = (0, p.k)("specs.thunderbolt.fedopsMuteErrors", f),
                            D = (0, p.k)("specs.thunderbolt.panoramaInSsr", f),
                            T = !1,
                            w = "undefined" == typeof window,
                            O = e => e.startsWith("platform_"),
                            y = e => e ? .evid && 26 === parseInt(e.evid, 10),
                            C = (() => {
                                const e = (0, n.n)();
                                S ? .viewerSessionId && e.setSessionId(S.viewerSessionId);
                                const r = S ? .metaSiteId ? ? "",
                                    o = S ? .dc ? ? "",
                                    s = !!S ? .isHeadless,
                                    p = !!S ? .isCached,
                                    d = !!S ? .rolloutData ? .isTBRollout,
                                    u = !!S ? .rolloutData ? .isDACRollout,
                                    m = !!S ? .rolloutData ? .siteAssetsVersionsRollout;
                                return (0, a.V)({
                                    baseParams: {
                                        platform: i.OD.Viewer,
                                        msid: r,
                                        fullArtifactId: "com.wixpress.html-client.wix-thunderbolt",
                                        componentId: c
                                    },
                                    pluginParams: {
                                        useBatch: !0
                                    },
                                    data: {
                                        dataCenter: o,
                                        isHeadless: s,
                                        isCached: p,
                                        isRollout: d,
                                        isDacRollout: u,
                                        isSavRollout: m,
                                        isSsr: T,
                                        presetType: l,
                                        customParams: t
                                    },
                                    reporterOptions: w ? {
                                        fetchFn: fetch
                                    } : {}
                                }).withGlobalConfig(e).client()
                            })(),
                            B = e => {
                                !C || !D && w || (e ? C.reportLoadStart() : C.reportLoadFinish())
                            },
                            L = (e, t, r) => {
                                if (!C) return;
                                const o = e.replaceAll(" ", "_");
                                t ? C.transaction(o).start(r) : C.transaction(o).finish(r)
                            },
                            P = (e, t, r) => "react-native" !== d.env.RENDERER_BUILD && (y(r) ? E : !((e, t, r) => {
                                const a = t ? .siteAssetsModule ? ? "";
                                return !(l === o.u.BOLT) || s.EQ.has(e) || r && ["thunderbolt-css", "thunderbolt-features", "thunderbolt-platform"].includes(a)
                            })(e, r, t)),
                            V = (e, t, r, o) => {
                                if (s.iy.has(c)) return !0;
                                if (P(e, t, o)) return !1;
                                if (o ? .siteAssetsModule) return !0;
                                const a = !!r ? .appId && !s.S_.has(r.appId),
                                    i = s.S2.has(e),
                                    n = s.wV.has(e);
                                return i || a || !n && !I
                            };
                        return g.interactionStarted = (e, t) => {
                            if (y(t ? .paramsOverrides) ? ((e = {}) => {
                                    if (!C) return;
                                    const {
                                        errorInfo: t,
                                        errorType: r
                                    } = e, o = new Error(t);
                                    C ? .errorMonitor().reportError(o, {
                                        errorName: r,
                                        environment: "Viewer"
                                    })
                                })(t ? .paramsOverrides) : (D || O(e) || !w) && L(e, !0), V(e, !0, void 0, t ? .paramsOverrides)) return A.call(g, e, t);
                            try {
                                performance.mark(`${e} started`)
                            } catch (e) {}
                            return {
                                timeoutId: 0
                            }
                        }, g.interactionEnded = (e, t) => {
                            if ((D || O(e) || !w) && L(e, !1), V(e, !0, void 0, t ? .paramsOverrides)) N.call(g, e, t);
                            else try {
                                performance.mark(`${e} ended`)
                            } catch (e) {}
                        }, g.appLoadingPhaseStart = (e, t) => {
                            if (L(e, !0, {
                                    appDefId: t ? .appId,
                                    componentId: t ? .widgetId
                                }), V(e, !1, t)) R.call(g, e, t);
                            else try {
                                performance.mark(`${e} started`)
                            } catch (e) {}
                        }, g.appLoadingPhaseFinish = (e, t, r) => {
                            if (L(e, !1, {
                                    appDefId: t ? .appId,
                                    componentId: t ? .widgetId
                                }), V(e, !1, t)) _.call(g, e, t, r);
                            else try {
                                performance.mark(`${e} finished`)
                            } catch (e) {}
                        }, g.appLoadStarted = e => {
                            B(!0), b.call(g, e)
                        }, g.appLoaded = e => {
                            B(!1), v.call(g, e)
                        }, g
                    }
                },
                58839: (e, t, r) => {
                    r.d(t, {
                        c: () => o
                    });
                    const o = e => {
                        const t = "thunderbolt-commons";
                        return {
                            reportAsyncWithCustomKey: (r, o, s) => e.reportAsyncWithCustomKey(r, t, o, s),
                            runAsyncAndReport: (r, o) => e.runAsyncAndReport(r, t, o),
                            runAndReport: (r, o) => e.runAndReport(r, t, o),
                            reportError: r => {
                                e.captureError(r, {
                                    tags: {
                                        feature: t,
                                        clientMetricsReporterError: !0
                                    }
                                })
                            },
                            meter: (t, r) => {
                                e.meter(t, r)
                            },
                            histogram: (e, t) => {}
                        }
                    }
                },
                97056: (e, t, r) => {
                    r.r(t), r.d(t, {
                        createBiReporter: () => i,
                        site: () => n
                    });
                    var o = r(9492),
                        s = r(63590);
                    const a = (...e) => console.log("[TB] ", ...e);

                    function i(e = a, t = a, r = () => {}, o = a, s = a) {
                        return {
                            reportBI: e,
                            sendBeat: t,
                            setDynamicSessionData: r,
                            reportPageNavigation: o,
                            reportPageNavigationDone: s
                        }
                    }
                    const n = ({
                        biReporter: e,
                        wixBiSession: t,
                        viewerModel: r
                    }) => a => {
                        a(o.O$).toConstantValue(t), a(o.u6).toConstantValue(e), a(o.lR).toConstantValue((0, s.f)(r))
                    }
                },
                25196: (e, t, r) => {
                    var o, s;
                    r.d(t, {
                            lF: () => o,
                            mY: () => a,
                            w4: () => s
                        }),
                        function(e) {
                            e[e.START = 1] = "START", e[e.VISIBLE = 2] = "VISIBLE", e[e.PAGE_FINISH = 33] = "PAGE_FINISH", e[e.FIRST_CDN_RESPONSE = 4] = "FIRST_CDN_RESPONSE", e[e.TBD = -1] = "TBD", e[e.PAGE_NAVIGATION = 101] = "PAGE_NAVIGATION", e[e.PAGE_NAVIGATION_DONE = 103] = "PAGE_NAVIGATION_DONE"
                        }(o || (o = {})),
                        function(e) {
                            e[e.NAVIGATION = 1] = "NAVIGATION", e[e.DYNAMIC_REDIRECT = 2] = "DYNAMIC_REDIRECT", e[e.INNER_ROUTE = 3] = "INNER_ROUTE", e[e.NAVIGATION_ERROR = 4] = "NAVIGATION_ERROR", e[e.CANCELED = 5] = "CANCELED"
                        }(s || (s = {}));
                    const a = {
                        1: "page-navigation",
                        2: "page-navigation-redirect",
                        3: "page-navigation-inner-route",
                        4: "navigation-error",
                        5: "navigation-canceled"
                    }
                },
                9492: (e, t, r) => {
                    r.d(t, {
                        O$: () => s,
                        lR: () => a,
                        u6: () => o
                    });
                    const o = Symbol.for("BI"),
                        s = Symbol.for("WixBiSessionSymbol"),
                        a = Symbol.for("appName")
                }
            }
        ]);
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/bi-common.inline.0e45a9ad.bundle.min.js.map

window.clientSideRender = false;

"use strict";
        (self.webpackJsonp__wix_thunderbolt_app = self.webpackJsonp__wix_thunderbolt_app || []).push([
            [4017], {
                16992: (e, i, n) => {
                    n.d(i, {
                        K: () => h
                    });
                    var t = n(25196);
                    const r = e => {
                            let i = !1;
                            if (!/\(iP(hone|ad|od);/i.test(window ? .navigator ? .userAgent)) try {
                                i = navigator.sendBeacon(e)
                            } catch (e) {}
                            i || ((new Image).src = e)
                        },
                        s = null;

                    function o([e, i]) {
                        return i !== s && `${e}=${i}`
                    }

                    function a() {
                        const e = document.cookie.match(/_wixCIDX=([^;]*)/);
                        return e && e[1]
                    }

                    function c(e) {
                        if (!e) return s;
                        const i = new URL(decodeURIComponent(e));
                        return i.search = "?", encodeURIComponent(i.href)
                    }
                    const d = function(e, {
                            eventType: i,
                            ts: n,
                            tts: t,
                            extra: r = ""
                        }, d, u) {
                            const l = function(e) {
                                    const i = e.split("&").reduce((e, i) => {
                                        const [n, t] = i.split("=");
                                        return { ...e,
                                            [n]: t
                                        }
                                    }, {});
                                    return (e, n) => void 0 !== i[e] ? i[e] : n
                                }(r),
                                p = (m = d, e => void 0 === m[e] ? s : m[e]);
                            var m;
                            let w = !0;
                            const h = window ? .consentPolicyManager;
                            if (h) {
                                const e = h.getCurrentConsentPolicy();
                                if (e) {
                                    const {
                                        policy: i
                                    } = e;
                                    w = !(i.functional && i.analytics)
                                }
                            }
                            const f = p("requestUrl"),
                                g = {
                                    src: "29",
                                    evid: "3",
                                    viewer_name: p("viewerName"),
                                    caching: p("caching"),
                                    client_id: w ? s : a(),
                                    dc: p("dc"),
                                    microPop: p("microPop"),
                                    et: i,
                                    event_name: e ? encodeURIComponent(e) : s,
                                    is_cached: p("isCached"),
                                    is_platform_loaded: p("is_platform_loaded"),
                                    is_rollout: p("is_rollout"),
                                    ism: p("isMesh"),
                                    isp: 0,
                                    isjp: p("isjp"),
                                    iss: p("isServerSide"),
                                    ssr_fb: p("fallbackReason"),
                                    ita: l("ita", d.checkVisibility() ? "1" : "0"),
                                    mid: w ? s : u ? .siteMemberId || s,
                                    msid: p("msId"),
                                    pid: l("pid", s),
                                    pn: l("pn", "1"),
                                    ref: document.referrer && !w ? encodeURIComponent(document.referrer) : s,
                                    sar: w ? s : l("sar", screen.availWidth ? `${screen.availWidth}x${screen.availHeight}` : s),
                                    sessionId: w && h ? s : p("sessionId"),
                                    siterev: d.siteRevision || d.siteCacheRevision ? `${d.siteRevision}-${d.siteCacheRevision}` : s,
                                    sr: w ? s : l("sr", screen.width ? `${screen.width}x${screen.height}` : s),
                                    st: p("st"),
                                    ts: n,
                                    tts: t,
                                    url: w ? c(f) : f,
                                    v: window ? .thunderboltVersion || "0.0.0",
                                    vid: w ? s : u ? .visitorId || s,
                                    bsi: w ? s : u ? .bsi || s,
                                    vsi: p("viewerSessionId"),
                                    wor: w || !window.outerWidth ? s : `${window.outerWidth}x${window.outerHeight}`,
                                    wr: w ? s : l("wr", window.innerWidth ? `${window.innerWidth}x${window.innerHeight}` : s),
                                    _brandId: d.commonConfig ? .brand || s,
                                    nt: l("nt", s)
                                };
                            return `https://frog.wix.com/bt?${Object.entries(g).map(o).filter(Boolean).join("&")}`
                        },
                        u = "unknown",
                        l = e => {
                            const i = (n = e.cache, t = e.varnish, `${n||u},${t||u}`);
                            var n, t;
                            return {
                                caching: i,
                                isCached: i.includes("hit"),
                                ...e.microPop ? {
                                    microPop: e.microPop
                                } : {}
                            }
                        },
                        p = (e, i) => {
                            const n = (e => {
                                let i;
                                try {
                                    i = e()
                                } catch (e) {
                                    i = []
                                }
                                const n = i.reduce((e, i) => (e[i.name] = i.description, e), {});
                                return {
                                    cache: n.cache,
                                    varnish: n.varnish,
                                    microPop: n.dc
                                }
                            })(i);
                            if (n.cache || n.varnish) return l({
                                cache: n.cache || u,
                                varnish: n.varnish || u,
                                microPop: n.microPop
                            });
                            const t = (e => {
                                const i = e.match(/ssr-caching="?cache[,#]\s*desc=([\w-]+)(?:[,#]\s*varnish=(\w+))?(?:[,#]\s*dc[,#]\s*desc=([\w-]+))?(?:"|;|$)/);
                                return i && i.length ? {
                                    cache: i[1],
                                    varnish: i[2] || u,
                                    microPop: i[3]
                                } : null
                            })(e);
                            return t ? l(t) : {
                                caching: u,
                                isCached: !1
                            }
                        },
                        m = {
                            WixSite: 1,
                            UGC: 2,
                            Template: 3
                        },
                        w = () => {
                            const {
                                fedops: e,
                                viewerModel: {
                                    siteFeaturesConfigs: i,
                                    requestUrl: n,
                                    site: t,
                                    fleetConfig: r,
                                    commonConfig: s,
                                    interactionSampleRatio: o
                                },
                                clientSideRender: a,
                                santaRenderingError: c
                            } = window, d = (({
                                requestUrl: e,
                                interactionSampleRatio: i
                            }) => {
                                const n = new URL(e).searchParams;
                                return n.has("sampleEvents") ? "true" === n.get("sampleEvents") : Math.random() < (i ? 1 - i : .9)
                            })({
                                requestUrl: n,
                                interactionSampleRatio: o
                            }), u = (e => {
                                const {
                                    userAgent: i
                                } = e.navigator;
                                return /instagram.+google\/google/i.test(i) ? "" : /bot|google(?!play)|phantom|crawl|spider|headless|slurp|facebookexternal|Lighthouse|PTST|^mozilla\/4\.0$|^\s*$/i.test(i) ? "ua" : ""
                            })(window) || (() => {
                                try {
                                    if (window.self === window.top) return ""
                                } catch (e) {}
                                return "iframe"
                            })() || (() => {
                                if (!Function.prototype.bind) return "bind";
                                const {
                                    document: e,
                                    navigator: i
                                } = window;
                                if (!e || !i) return "document";
                                const {
                                    webdriver: n,
                                    userAgent: t,
                                    plugins: r,
                                    languages: s
                                } = i;
                                if (n) return "webdriver";
                                if (!r || Array.isArray(r)) return "plugins";
                                if (Object.getOwnPropertyDescriptor(r, "0") ? .writable) return "plugins-extra";
                                if (!t) return "userAgent";
                                if (t.indexOf("Snapchat") > 0 && e.hidden) return "Snapchat";
                                if (!s || 0 === s.length || !Object.isFrozen(s)) return "languages";
                                try {
                                    throw Error()
                                } catch (e) {
                                    if (e instanceof Error) {
                                        const {
                                            stack: i
                                        } = e;
                                        if (i && / (\(internal\/)|(\(?file:\/)/.test(i)) return "stack"
                                    }
                                }
                                return ""
                            })() || (({
                                seo: e
                            }) => e ? .isInSEO ? "seo" : "")(i);
                            return {
                                suppressbi: n.includes("suppressbi=true"),
                                initialTimestamp: window.initialTimestamps.initialTimestamp,
                                initialRequestTimestamp: window.initialTimestamps.initialRequestTimestamp,
                                viewerSessionId: e.vsi,
                                viewerName: t.appNameForBiEvents,
                                siteRevision: String(t.siteRevision),
                                msId: t.metaSiteId,
                                is_rollout: 0 === r.code || 1 === r.code ? r.code : null,
                                is_platform_loaded: 0,
                                requestUrl: encodeURIComponent(n),
                                sessionId: String(t.sessionId),
                                btype: u,
                                isjp: !!u,
                                dc: t.dc,
                                siteCacheRevision: "__siteCacheRevision__",
                                checkVisibility: (() => {
                                    let e = !0;

                                    function i() {
                                        e = e && !0 !== document.hidden
                                    }
                                    return document.addEventListener("visibilitychange", i, {
                                        passive: !0
                                    }), i(), () => (i(), e)
                                })(),
                                ...p(document.cookie, () => [...performance.getEntriesByType("navigation")[0].serverTiming || []]),
                                isMesh: 1,
                                st: m[t.siteType] || 0,
                                commonConfig: s,
                                muteThunderboltEvents: d,
                                isServerSide: a ? 0 : 1,
                                isSuccessfulSSR: !a,
                                fallbackReason: c ? .errorInfo,
                                mpaSessionId: e.mpaSessionId
                            }
                        };
                    const h = function() {
                        const e = w(),
                            i = {};
                        let n = 1;
                        const s = (t, s, o = {}) => {
                            ! function(e, i) {
                                if (i && performance.mark) {
                                    const n = `${i} (beat ${e})`;
                                    performance.mark(n)
                                }
                            }(t, s);
                            const a = globalThis.window ? .viewerModel;
                            if (!a ? .experiments["specs.thunderbolt.removeSendBeat"]) {
                                const a = Date.now(),
                                    c = Math.round(performance.now()),
                                    u = a - e.initialTimestamp;
                                if (e.suppressbi || window.__browser_deprecation__) return;
                                const {
                                    pageId: l,
                                    pageNumber: p = n,
                                    navigationType: m
                                } = o;
                                let w = `&pn=${p}`;
                                l && (w += `&pid=${l}`), m && (w += `&nt=${m}`);
                                const h = d(s, {
                                    eventType: t,
                                    ts: u,
                                    tts: c,
                                    extra: w
                                }, e, i);
                                r(h)
                            }
                        };
                        return {
                            sendBeat: s,
                            reportBI: function(e, i) {
                                ! function(e, i) {
                                    const n = i ? `${e} - ${i}` : e,
                                        t = "end" === i ? `${e} - start` : null;
                                    performance.mark(n), performance.measure && t && performance.measure(`\u2b50${e}`, t, n)
                                }(e, i)
                            },
                            wixBiSession: e,
                            sendBeacon: r,
                            setDynamicSessionData: ({
                                visitorId: e,
                                siteMemberId: n,
                                bsi: t
                            }) => {
                                i.visitorId = e || i.visitorId, i.siteMemberId = n || i.siteMemberId, i.bsi = t || i.bsi
                            },
                            reportPageNavigation: function(e) {
                                n += 1, s(t.lF.PAGE_NAVIGATION, "page navigation start", {
                                    pageId: e,
                                    pageNumber: n
                                })
                            },
                            reportPageNavigationDone: function(e, i) {
                                s(t.lF.PAGE_NAVIGATION_DONE, "page navigation complete", {
                                    pageId: e,
                                    pageNumber: n,
                                    navigationType: i
                                }), i !== t.w4.DYNAMIC_REDIRECT && i !== t.w4.NAVIGATION_ERROR && i !== t.w4.CANCELED || (n -= 1)
                            }
                        }
                    }();
                    window.bi = h, window.bi.wixBiSession.isServerSide = window.clientSideRender ? 0 : 1, window.bi.wixBiSession.isSuccessfulSSR = !window.clientSideRender, window.clientSideRender && (window.bi.wixBiSession.fallbackReason = window.santaRenderingError ? .errorInfo), h.sendBeat(1, "Init")
                }
            },
            e => {
                e.O(0, [507], () => {
                    return i = 16992, e(e.s = i);
                    var i
                });
                e.O()
            }
        ]);
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/bi.inline.458377e7.bundle.min.js.map

"use strict";
        (self.webpackJsonp__wix_thunderbolt_app = self.webpackJsonp__wix_thunderbolt_app || []).push([
            [4017, 7257], {
                42466: (e, i, n) => {
                    n(16992).K.sendBeat(12, "Partially visible", {
                        pageId: window.firstPageId
                    })
                },
                16992: (e, i, n) => {
                    n.d(i, {
                        K: () => h
                    });
                    var t = n(25196);
                    const r = e => {
                            let i = !1;
                            if (!/\(iP(hone|ad|od);/i.test(window ? .navigator ? .userAgent)) try {
                                i = navigator.sendBeacon(e)
                            } catch (e) {}
                            i || ((new Image).src = e)
                        },
                        s = null;

                    function o([e, i]) {
                        return i !== s && `${e}=${i}`
                    }

                    function a() {
                        const e = document.cookie.match(/_wixCIDX=([^;]*)/);
                        return e && e[1]
                    }

                    function c(e) {
                        if (!e) return s;
                        const i = new URL(decodeURIComponent(e));
                        return i.search = "?", encodeURIComponent(i.href)
                    }
                    const d = function(e, {
                            eventType: i,
                            ts: n,
                            tts: t,
                            extra: r = ""
                        }, d, l) {
                            const u = function(e) {
                                    const i = e.split("&").reduce((e, i) => {
                                        const [n, t] = i.split("=");
                                        return { ...e,
                                            [n]: t
                                        }
                                    }, {});
                                    return (e, n) => void 0 !== i[e] ? i[e] : n
                                }(r),
                                p = (m = d, e => void 0 === m[e] ? s : m[e]);
                            var m;
                            let w = !0;
                            const h = window ? .consentPolicyManager;
                            if (h) {
                                const e = h.getCurrentConsentPolicy();
                                if (e) {
                                    const {
                                        policy: i
                                    } = e;
                                    w = !(i.functional && i.analytics)
                                }
                            }
                            const f = p("requestUrl"),
                                g = {
                                    src: "29",
                                    evid: "3",
                                    viewer_name: p("viewerName"),
                                    caching: p("caching"),
                                    client_id: w ? s : a(),
                                    dc: p("dc"),
                                    microPop: p("microPop"),
                                    et: i,
                                    event_name: e ? encodeURIComponent(e) : s,
                                    is_cached: p("isCached"),
                                    is_platform_loaded: p("is_platform_loaded"),
                                    is_rollout: p("is_rollout"),
                                    ism: p("isMesh"),
                                    isp: 0,
                                    isjp: p("isjp"),
                                    iss: p("isServerSide"),
                                    ssr_fb: p("fallbackReason"),
                                    ita: u("ita", d.checkVisibility() ? "1" : "0"),
                                    mid: w ? s : l ? .siteMemberId || s,
                                    msid: p("msId"),
                                    pid: u("pid", s),
                                    pn: u("pn", "1"),
                                    ref: document.referrer && !w ? encodeURIComponent(document.referrer) : s,
                                    sar: w ? s : u("sar", screen.availWidth ? `${screen.availWidth}x${screen.availHeight}` : s),
                                    sessionId: w && h ? s : p("sessionId"),
                                    siterev: d.siteRevision || d.siteCacheRevision ? `${d.siteRevision}-${d.siteCacheRevision}` : s,
                                    sr: w ? s : u("sr", screen.width ? `${screen.width}x${screen.height}` : s),
                                    st: p("st"),
                                    ts: n,
                                    tts: t,
                                    url: w ? c(f) : f,
                                    v: window ? .thunderboltVersion || "0.0.0",
                                    vid: w ? s : l ? .visitorId || s,
                                    bsi: w ? s : l ? .bsi || s,
                                    vsi: p("viewerSessionId"),
                                    wor: w || !window.outerWidth ? s : `${window.outerWidth}x${window.outerHeight}`,
                                    wr: w ? s : u("wr", window.innerWidth ? `${window.innerWidth}x${window.innerHeight}` : s),
                                    _brandId: d.commonConfig ? .brand || s,
                                    nt: u("nt", s)
                                };
                            return `https://frog.wix.com/bt?${Object.entries(g).map(o).filter(Boolean).join("&")}`
                        },
                        l = "unknown",
                        u = e => {
                            const i = (n = e.cache, t = e.varnish, `${n||l},${t||l}`);
                            var n, t;
                            return {
                                caching: i,
                                isCached: i.includes("hit"),
                                ...e.microPop ? {
                                    microPop: e.microPop
                                } : {}
                            }
                        },
                        p = (e, i) => {
                            const n = (e => {
                                let i;
                                try {
                                    i = e()
                                } catch (e) {
                                    i = []
                                }
                                const n = i.reduce((e, i) => (e[i.name] = i.description, e), {});
                                return {
                                    cache: n.cache,
                                    varnish: n.varnish,
                                    microPop: n.dc
                                }
                            })(i);
                            if (n.cache || n.varnish) return u({
                                cache: n.cache || l,
                                varnish: n.varnish || l,
                                microPop: n.microPop
                            });
                            const t = (e => {
                                const i = e.match(/ssr-caching="?cache[,#]\s*desc=([\w-]+)(?:[,#]\s*varnish=(\w+))?(?:[,#]\s*dc[,#]\s*desc=([\w-]+))?(?:"|;|$)/);
                                return i && i.length ? {
                                    cache: i[1],
                                    varnish: i[2] || l,
                                    microPop: i[3]
                                } : null
                            })(e);
                            return t ? u(t) : {
                                caching: l,
                                isCached: !1
                            }
                        },
                        m = {
                            WixSite: 1,
                            UGC: 2,
                            Template: 3
                        },
                        w = () => {
                            const {
                                fedops: e,
                                viewerModel: {
                                    siteFeaturesConfigs: i,
                                    requestUrl: n,
                                    site: t,
                                    fleetConfig: r,
                                    commonConfig: s,
                                    interactionSampleRatio: o
                                },
                                clientSideRender: a,
                                santaRenderingError: c
                            } = window, d = (({
                                requestUrl: e,
                                interactionSampleRatio: i
                            }) => {
                                const n = new URL(e).searchParams;
                                return n.has("sampleEvents") ? "true" === n.get("sampleEvents") : Math.random() < (i ? 1 - i : .9)
                            })({
                                requestUrl: n,
                                interactionSampleRatio: o
                            }), l = (e => {
                                const {
                                    userAgent: i
                                } = e.navigator;
                                return /instagram.+google\/google/i.test(i) ? "" : /bot|google(?!play)|phantom|crawl|spider|headless|slurp|facebookexternal|Lighthouse|PTST|^mozilla\/4\.0$|^\s*$/i.test(i) ? "ua" : ""
                            })(window) || (() => {
                                try {
                                    if (window.self === window.top) return ""
                                } catch (e) {}
                                return "iframe"
                            })() || (() => {
                                if (!Function.prototype.bind) return "bind";
                                const {
                                    document: e,
                                    navigator: i
                                } = window;
                                if (!e || !i) return "document";
                                const {
                                    webdriver: n,
                                    userAgent: t,
                                    plugins: r,
                                    languages: s
                                } = i;
                                if (n) return "webdriver";
                                if (!r || Array.isArray(r)) return "plugins";
                                if (Object.getOwnPropertyDescriptor(r, "0") ? .writable) return "plugins-extra";
                                if (!t) return "userAgent";
                                if (t.indexOf("Snapchat") > 0 && e.hidden) return "Snapchat";
                                if (!s || 0 === s.length || !Object.isFrozen(s)) return "languages";
                                try {
                                    throw Error()
                                } catch (e) {
                                    if (e instanceof Error) {
                                        const {
                                            stack: i
                                        } = e;
                                        if (i && / (\(internal\/)|(\(?file:\/)/.test(i)) return "stack"
                                    }
                                }
                                return ""
                            })() || (({
                                seo: e
                            }) => e ? .isInSEO ? "seo" : "")(i);
                            return {
                                suppressbi: n.includes("suppressbi=true"),
                                initialTimestamp: window.initialTimestamps.initialTimestamp,
                                initialRequestTimestamp: window.initialTimestamps.initialRequestTimestamp,
                                viewerSessionId: e.vsi,
                                viewerName: t.appNameForBiEvents,
                                siteRevision: String(t.siteRevision),
                                msId: t.metaSiteId,
                                is_rollout: 0 === r.code || 1 === r.code ? r.code : null,
                                is_platform_loaded: 0,
                                requestUrl: encodeURIComponent(n),
                                sessionId: String(t.sessionId),
                                btype: l,
                                isjp: !!l,
                                dc: t.dc,
                                siteCacheRevision: "__siteCacheRevision__",
                                checkVisibility: (() => {
                                    let e = !0;

                                    function i() {
                                        e = e && !0 !== document.hidden
                                    }
                                    return document.addEventListener("visibilitychange", i, {
                                        passive: !0
                                    }), i(), () => (i(), e)
                                })(),
                                ...p(document.cookie, () => [...performance.getEntriesByType("navigation")[0].serverTiming || []]),
                                isMesh: 1,
                                st: m[t.siteType] || 0,
                                commonConfig: s,
                                muteThunderboltEvents: d,
                                isServerSide: a ? 0 : 1,
                                isSuccessfulSSR: !a,
                                fallbackReason: c ? .errorInfo,
                                mpaSessionId: e.mpaSessionId
                            }
                        };
                    const h = function() {
                        const e = w(),
                            i = {};
                        let n = 1;
                        const s = (t, s, o = {}) => {
                            ! function(e, i) {
                                if (i && performance.mark) {
                                    const n = `${i} (beat ${e})`;
                                    performance.mark(n)
                                }
                            }(t, s);
                            const a = globalThis.window ? .viewerModel;
                            if (!a ? .experiments["specs.thunderbolt.removeSendBeat"]) {
                                const a = Date.now(),
                                    c = Math.round(performance.now()),
                                    l = a - e.initialTimestamp;
                                if (e.suppressbi || window.__browser_deprecation__) return;
                                const {
                                    pageId: u,
                                    pageNumber: p = n,
                                    navigationType: m
                                } = o;
                                let w = `&pn=${p}`;
                                u && (w += `&pid=${u}`), m && (w += `&nt=${m}`);
                                const h = d(s, {
                                    eventType: t,
                                    ts: l,
                                    tts: c,
                                    extra: w
                                }, e, i);
                                r(h)
                            }
                        };
                        return {
                            sendBeat: s,
                            reportBI: function(e, i) {
                                ! function(e, i) {
                                    const n = i ? `${e} - ${i}` : e,
                                        t = "end" === i ? `${e} - start` : null;
                                    performance.mark(n), performance.measure && t && performance.measure(`\u2b50${e}`, t, n)
                                }(e, i)
                            },
                            wixBiSession: e,
                            sendBeacon: r,
                            setDynamicSessionData: ({
                                visitorId: e,
                                siteMemberId: n,
                                bsi: t
                            }) => {
                                i.visitorId = e || i.visitorId, i.siteMemberId = n || i.siteMemberId, i.bsi = t || i.bsi
                            },
                            reportPageNavigation: function(e) {
                                n += 1, s(t.lF.PAGE_NAVIGATION, "page navigation start", {
                                    pageId: e,
                                    pageNumber: n
                                })
                            },
                            reportPageNavigationDone: function(e, i) {
                                s(t.lF.PAGE_NAVIGATION_DONE, "page navigation complete", {
                                    pageId: e,
                                    pageNumber: n,
                                    navigationType: i
                                }), i !== t.w4.DYNAMIC_REDIRECT && i !== t.w4.NAVIGATION_ERROR && i !== t.w4.CANCELED || (n -= 1)
                            }
                        }
                    }();
                    window.bi = h, window.bi.wixBiSession.isServerSide = window.clientSideRender ? 0 : 1, window.bi.wixBiSession.isSuccessfulSSR = !window.clientSideRender, window.clientSideRender && (window.bi.wixBiSession.fallbackReason = window.santaRenderingError ? .errorInfo), h.sendBeat(1, "Init")
                }
            },
            e => {
                e.O(0, [507], () => {
                    return i = 42466, e(e.s = i);
                    var i
                });
                e.O()
            }
        ]);
        //# sourceMappingURL=https://static.parastorage.com/services/wix-thunderbolt/dist/sendBeat12.inline.b6667703.bundle.min.js.map

window.firstPageId = 'c1dmp'

        if (window.requestCloseWelcomeScreen) {
            window.requestCloseWelcomeScreen()
        }
        if (!window.__browser_deprecation__) {
            window.fedops.phaseStarted('partially_visible', {
                paramsOverrides: {
                    pageId: firstPageId,
                    isSuccessfulSSR: !clientSideRender
                }
            })
        }

const wixAdsOffsetHeight = document.getElementById('WIX_ADS') ? .offsetHeight || 0;
        const header = document.getElementsByTagName('header')[0];

        let headerOffsetHeight = 0;

        if (header) {
            const headerPosition = window.getComputedStyle(header).getPropertyValue('position').toLowerCase();
            const isHeaderStickyOrFixed = headerPosition === 'sticky' || headerPosition === 'fixed';
            headerOffsetHeight = isHeaderStickyOrFixed ? header.offsetHeight : 0;
        }

        document.documentElement.style.scrollPaddingTop = `${wixAdsOffsetHeight + headerOffsetHeight}px`;





{
            "platform": {
                "ssrPropsUpdates": [],
                "ssrStyleUpdates": [],
                "ssrStructureUpdates": []
            },
            "pages": {
                "compIdToTypeMap": {
                    "BACK_TO_TOP_BUTTON": "BackToTopButton",
                    "comp-lv2gkuvt": "WRichText",
                    "comp-lv2glaih": "WRichText",
                    "comp-mfqqlx5d": "LinkBar",
                    "comp-lw4q8t7i": "WRichText",
                    "comp-lw4r7udn": "WRichText",
                    "comp-lv2hki8y": "WRichText",
                    "MENU_AS_CONTAINER_EXPANDABLE_MENU": "ExpandableMenu",
                    "comp-lw4ngi7q": "SiteButton",
                    "comp-lth0dvjo": "LinkBar",
                    "comp-lw7lx8z4": "WRichText",
                    "MENU_AS_CONTAINER_TOGGLE": "MenuToggle",
                    "masterPage": "MasterPage",
                    "SITE_HEADER": "HeaderContainer",
                    "PAGES_CONTAINER": "PagesContainer",
                    "QUICK_ACTION_BAR": "QuickActionBar",
                    "SITE_FOOTER": "FooterContainer",
                    "comp-m2ujpzzd": "TPAGluedWidget",
                    "comp-ltgzpmwq": "StripColumnsContainer",
                    "MENU_AS_CONTAINER": "MenuContainer",
                    "SITE_PAGES": "PageGroup",
                    "comp-mfqq4gni": "tpaWidgetNative",
                    "comp-ltgzpmxk": "Column",
                    "BACKGROUND_GROUP": "BackgroundGroup",
                    "WIX_ADS": "FreemiumBannerMobile",
                    "SCROLL_TO_TOP": "Anchor",
                    "SCROLL_TO_BOTTOM": "Anchor",
                    "comp-m2ujpzzd-pinned-layer": "PinnedLayer",
                    "pinnedBottomRight": "DivWithChildren",
                    "SKIP_TO_CONTENT_BTN": "SkipToContentButton",
                    "comp-mfqgegi9": "WRichText",
                    "comp-mfqgjsz4": "WRichText",
                    "comp-mfqgp5hu": "WRichText",
                    "comp-mfqgt4sv": "WRichText",
                    "comp-mfqgydtw": "StylableButton",
                    "comp-mfqhb35t": "WRichText",
                    "comp-mfqhb35v2": "WRichText",
                    "comp-mfqib8zj": "StylableButton",
                    "comp-mfqid2d7": "StylableButton",
                    "comp-mfqi9rg3": "StylableButton",
                    "comp-mfqpg9fx": "WRichText",
                    "comp-mfqpgqgk": "WRichText",
                    "comp-mfqpfa3y": "WRichText",
                    "comp-mfqou473": "WRichText",
                    "comp-mfqmdrzs": "WRichText",
                    "comp-mfqmc1yy": "GoogleMap",
                    "comp-mfqmja0s": "StylableButton",
                    "comp-lv2f0o7z": "WRichText",
                    "comp-lv2f1iu6": "WRichText",
                    "comp-m46w4q2n": "WRichText",
                    "comp-m46w4q31": "WRichText",
                    "comp-m46w4q3c": "SiteButton",
                    "comp-lwp61jtt": "Anchor",
                    "comp-lth8462f": "WRichText",
                    "comp-lvxs3xuc": "WRichText",
                    "comp-lvz1f6l4": "VectorImage",
                    "comp-lvxsa34w": "WRichText",
                    "comp-lvnwk2fo": "VectorImage",
                    "comp-lth99zih": "WRichText",
                    "comp-lvnwlgfp": "VectorImage",
                    "comp-lth8be29": "WRichText",
                    "comp-lvnwmon0": "VectorImage",
                    "comp-lth99zi8": "WRichText",
                    "comp-lvxtmfpm": "SiteButton",
                    "comp-lvxtmfqi": "SiteButton",
                    "comp-lv2ekl5o": "WPhoto",
                    "comp-lv55lhgb": "WRichText",
                    "comp-lv55lhh2": "WRichText",
                    "comp-lv55lhif": "WRichText",
                    "comp-lth66n70": "WRichText",
                    "comp-lth67ns5": "WRichText",
                    "comp-mfqr4zyy": "WPhoto",
                    "comp-lth6a4d2": "WRichText",
                    "comp-m46wb3q8": "SiteButton",
                    "pageBackground_c1dmp": "PageBackground",
                    "c1dmp": "Page",
                    "comp-lwj9cg8c": "ClassicSection",
                    "comp-mfqhb34x": "ClassicSection",
                    "comp-mfqorq6u": "ClassicSection",
                    "comp-lvxtbgvi1": "ClassicSection",
                    "comp-lw4q078j": "ClassicSection",
                    "comp-mfqmbga4": "ClassicSection",
                    "comp-lvxtbgvm1": "ClassicSection",
                    "comp-lvxtbgvn1": "ClassicSection",
                    "comp-lvz7g4e8": "ClassicSection",
                    "comp-ltgzf56g": "StripColumnsContainer",
                    "comp-mfqos8w8": "tpaWidgetNative",
                    "comp-lth0lanh": "StripColumnsContainer",
                    "comp-lvz0batd": "StripColumnsContainer",
                    "comp-lv2ekl4i": "StripColumnsContainer",
                    "comp-m4889eqr": "StripColumnsContainer",
                    "comp-ltgzf571": "Column",
                    "comp-lth0lap4": "Column",
                    "comp-lth0lsi6": "Column",
                    "comp-lvz0batn": "Column",
                    "comp-lvz0bsyx": "Column",
                    "comp-lvz0bxju": "Column",
                    "comp-lvz0bzq0": "Column",
                    "comp-lv2ekl5q1": "Column",
                    "comp-lv2ekl5m": "Column",
                    "comp-m4889etd": "Column",
                    "comp-lwj8tqar": "StripColumnsContainer",
                    "comp-lv2f4dto": "tpaWidgetNative",
                    "comp-lwj8tqcq": "Column",
                    "Containerc1dmp": "Group",
                    "DYNAMIC_STRUCTURE_CONTAINER": "DynamicStructureContainer",
                    "site-root": "DivWithChildren",
                    "main_MF": "DivWithChildren",
                    "c1dmp_wrapper": "PageMountUnmount",
                    "c1dmp_wrapper_background": "PageMountUnmount"
                }
            },
            "appsWarmupData": {
                "225dd912-7dea-4738-8688-4b8c6955ffc2": {
                    "form-viewer-comp-mfqq4gni": {
                        "formsById": {
                            "dd95ca64-43f4-4cf7-b3ce-9a5880697dbf": {
                                "id": "dd95ca64-43f4-4cf7-b3ce-9a5880697dbf",
                                "fields": [{
                                    "id": "9ec37b72-1812-4d66-27de-7c7598c6dca3",
                                    "pii": false,
                                    "hidden": false,
                                    "view": {
                                        "content": {
                                            "nodes": [{
                                                "id": "eaw5q36",
                                                "type": "HEADING",
                                                "nodes": [{
                                                    "id": "",
                                                    "type": "TEXT",
                                                    "nodes": [],
                                                    "textData": {
                                                        "text": "Contact us",
                                                        "decorations": []
                                                    }
                                                }],
                                                "headingData": {
                                                    "level": 1,
                                                    "textStyle": {
                                                        "textAlignment": "AUTO"
                                                    }
                                                }
                                            }],
                                            "documentStyle": {}
                                        },
                                        "fieldType": "HEADER"
                                    },
                                    "readOnly": false
                                }, {
                                    "id": "7e9d7a34-8f8d-481e-ee07-66a36d1ef4ed",
                                    "target": "first_name",
                                    "validation": {
                                        "string": {
                                            "format": "UNDEFINED",
                                            "enum": []
                                        },
                                        "required": true
                                    },
                                    "pii": true,
                                    "hidden": false,
                                    "view": {
                                        "label": "First name",
                                        "fieldType": "CONTACTS_FIRST_NAME",
                                        "hideLabel": false
                                    },
                                    "readOnly": false
                                }, {
                                    "id": "4f006c2a-1363-4911-5f72-020aa087e055",
                                    "target": "last_name",
                                    "validation": {
                                        "string": {
                                            "format": "UNDEFINED",
                                            "enum": []
                                        },
                                        "required": false
                                    },
                                    "pii": true,
                                    "hidden": false,
                                    "view": {
                                        "label": "Last name",
                                        "fieldType": "CONTACTS_LAST_NAME",
                                        "hideLabel": false
                                    },
                                    "readOnly": false
                                }, {
                                    "id": "8ffeec5e-d1fd-49d4-b311-bf77a33d3eea",
                                    "target": "email_d952",
                                    "validation": {
                                        "string": {
                                            "format": "EMAIL",
                                            "enum": []
                                        },
                                        "required": true
                                    },
                                    "pii": true,
                                    "hidden": false,
                                    "view": {
                                        "label": "Email",
                                        "fieldType": "CONTACTS_EMAIL",
                                        "hideLabel": false
                                    },
                                    "readOnly": false
                                }, {
                                    "id": "8aeac2cb-e4f2-4a80-9a92-21d659b14f99",
                                    "target": "write_a_message",
                                    "validation": {
                                        "string": {
                                            "format": "UNDEFINED",
                                            "enum": []
                                        },
                                        "required": false
                                    },
                                    "pii": false,
                                    "hidden": false,
                                    "view": {
                                        "label": "Write a message",
                                        "fieldType": "TEXT_AREA",
                                        "hideLabel": false
                                    },
                                    "readOnly": false
                                }, {
                                    "id": "ed6b2f21-d030-450e-e5ae-f5ef82b41ba6",
                                    "pii": false,
                                    "hidden": false,
                                    "view": {
                                        "nextText": "Next",
                                        "fieldType": "SUBMIT_BUTTON",
                                        "submitText": "Submit",
                                        "previousText": "Back"
                                    },
                                    "readOnly": false
                                }],
                                "fieldsV2": [{
                                    "id": "9ec37b72-1812-4d66-27de-7c7598c6dca3",
                                    "hidden": false,
                                    "identifier": "HEADER",
                                    "fieldType": "DISPLAY",
                                    "displayOptions": {
                                        "displayFieldType": "RICH_CONTENT",
                                        "richContentOptions": {
                                            "richContent": {
                                                "nodes": [{
                                                    "type": "HEADING",
                                                    "id": "eaw5q36",
                                                    "nodes": [{
                                                        "type": "TEXT",
                                                        "id": "",
                                                        "nodes": [],
                                                        "textData": {
                                                            "text": "Contact us",
                                                            "decorations": []
                                                        }
                                                    }],
                                                    "headingData": {
                                                        "level": 1,
                                                        "textStyle": {
                                                            "textAlignment": "AUTO"
                                                        }
                                                    }
                                                }],
                                                "documentStyle": {}
                                            }
                                        }
                                    }
                                }, {
                                    "id": "7e9d7a34-8f8d-481e-ee07-66a36d1ef4ed",
                                    "hidden": false,
                                    "identifier": "CONTACTS_FIRST_NAME",
                                    "fieldType": "INPUT",
                                    "inputOptions": {
                                        "target": "first_name",
                                        "pii": true,
                                        "required": true,
                                        "inputType": "STRING",
                                        "contactMapping": {
                                            "contactField": "FIRST_NAME"
                                        },
                                        "readOnly": false,
                                        "stringOptions": {
                                            "validation": {
                                                "format": "UNKNOWN_FORMAT",
                                                "enum": []
                                            },
                                            "componentType": "TEXT_INPUT",
                                            "textInputOptions": {
                                                "label": "First name",
                                                "showLabel": true,
                                                "mediaSettings": {
                                                    "imagePosition": "ABOVE",
                                                    "imageAlignment": "CENTER",
                                                    "imageFit": "COVER"
                                                }
                                            }
                                        }
                                    }
                                }, {
                                    "id": "4f006c2a-1363-4911-5f72-020aa087e055",
                                    "hidden": false,
                                    "identifier": "CONTACTS_LAST_NAME",
                                    "fieldType": "INPUT",
                                    "inputOptions": {
                                        "target": "last_name",
                                        "pii": true,
                                        "required": false,
                                        "inputType": "STRING",
                                        "contactMapping": {
                                            "contactField": "LAST_NAME"
                                        },
                                        "readOnly": false,
                                        "stringOptions": {
                                            "validation": {
                                                "format": "UNKNOWN_FORMAT",
                                                "enum": []
                                            },
                                            "componentType": "TEXT_INPUT",
                                            "textInputOptions": {
                                                "label": "Last name",
                                                "showLabel": true,
                                                "mediaSettings": {
                                                    "imagePosition": "ABOVE",
                                                    "imageAlignment": "CENTER",
                                                    "imageFit": "COVER"
                                                }
                                            }
                                        }
                                    }
                                }, {
                                    "id": "8ffeec5e-d1fd-49d4-b311-bf77a33d3eea",
                                    "hidden": false,
                                    "identifier": "CONTACTS_EMAIL",
                                    "fieldType": "INPUT",
                                    "inputOptions": {
                                        "target": "email_d952",
                                        "pii": true,
                                        "required": true,
                                        "inputType": "STRING",
                                        "contactMapping": {
                                            "contactField": "EMAIL",
                                            "emailInfo": {
                                                "tag": "UNTAGGED"
                                            }
                                        },
                                        "readOnly": false,
                                        "stringOptions": {
                                            "validation": {
                                                "format": "EMAIL",
                                                "enum": []
                                            },
                                            "componentType": "TEXT_INPUT",
                                            "textInputOptions": {
                                                "label": "Email",
                                                "showLabel": true,
                                                "mediaSettings": {
                                                    "imagePosition": "ABOVE",
                                                    "imageAlignment": "CENTER",
                                                    "imageFit": "COVER"
                                                }
                                            }
                                        }
                                    }
                                }, {
                                    "id": "8aeac2cb-e4f2-4a80-9a92-21d659b14f99",
                                    "hidden": false,
                                    "identifier": "TEXT_AREA",
                                    "fieldType": "INPUT",
                                    "inputOptions": {
                                        "target": "write_a_message",
                                        "pii": false,
                                        "required": false,
                                        "inputType": "STRING",
                                        "readOnly": false,
                                        "stringOptions": {
                                            "validation": {
                                                "format": "UNKNOWN_FORMAT",
                                                "enum": []
                                            },
                                            "componentType": "TEXT_INPUT",
                                            "textInputOptions": {
                                                "label": "Write a message",
                                                "showLabel": true,
                                                "mediaSettings": {
                                                    "imagePosition": "ABOVE",
                                                    "imageAlignment": "CENTER",
                                                    "imageFit": "COVER"
                                                }
                                            }
                                        }
                                    }
                                }, {
                                    "id": "ed6b2f21-d030-450e-e5ae-f5ef82b41ba6",
                                    "hidden": false,
                                    "identifier": "SUBMIT_BUTTON",
                                    "fieldType": "DISPLAY",
                                    "displayOptions": {
                                        "displayFieldType": "PAGE_NAVIGATION",
                                        "pageNavigationOptions": {
                                            "nextPageText": "Next",
                                            "previousPageText": "Back",
                                            "submitText": "Submit"
                                        }
                                    }
                                }],
                                "formFields": [{
                                    "id": "9ec37b72-1812-4d66-27de-7c7598c6dca3",
                                    "hidden": false,
                                    "identifier": "HEADER",
                                    "fieldType": "DISPLAY",
                                    "displayOptions": {
                                        "displayFieldType": "RICH_CONTENT",
                                        "richContentOptions": {
                                            "richContent": {
                                                "nodes": [{
                                                    "type": "HEADING",
                                                    "id": "eaw5q36",
                                                    "nodes": [{
                                                        "type": "TEXT",
                                                        "id": "",
                                                        "nodes": [],
                                                        "textData": {
                                                            "text": "Contact us",
                                                            "decorations": []
                                                        }
                                                    }],
                                                    "headingData": {
                                                        "level": 1,
                                                        "textStyle": {
                                                            "textAlignment": "AUTO"
                                                        }
                                                    }
                                                }],
                                                "documentStyle": {}
                                            }
                                        }
                                    }
                                }, {
                                    "id": "7e9d7a34-8f8d-481e-ee07-66a36d1ef4ed",
                                    "hidden": false,
                                    "identifier": "CONTACTS_FIRST_NAME",
                                    "fieldType": "INPUT",
                                    "inputOptions": {
                                        "target": "first_name",
                                        "pii": true,
                                        "required": true,
                                        "inputType": "STRING",
                                        "contactMapping": {
                                            "contactField": "FIRST_NAME"
                                        },
                                        "readOnly": false,
                                        "stringOptions": {
                                            "validation": {
                                                "format": "UNKNOWN_FORMAT",
                                                "enum": []
                                            },
                                            "componentType": "TEXT_INPUT",
                                            "textInputOptions": {
                                                "label": "First name",
                                                "showLabel": true,
                                                "mediaSettings": {
                                                    "imagePosition": "ABOVE",
                                                    "imageAlignment": "CENTER",
                                                    "imageFit": "COVER"
                                                }
                                            }
                                        }
                                    }
                                }, {
                                    "id": "4f006c2a-1363-4911-5f72-020aa087e055",
                                    "hidden": false,
                                    "identifier": "CONTACTS_LAST_NAME",
                                    "fieldType": "INPUT",
                                    "inputOptions": {
                                        "target": "last_name",
                                        "pii": true,
                                        "required": false,
                                        "inputType": "STRING",
                                        "contactMapping": {
                                            "contactField": "LAST_NAME"
                                        },
                                        "readOnly": false,
                                        "stringOptions": {
                                            "validation": {
                                                "format": "UNKNOWN_FORMAT",
                                                "enum": []
                                            },
                                            "componentType": "TEXT_INPUT",
                                            "textInputOptions": {
                                                "label": "Last name",
                                                "showLabel": true,
                                                "mediaSettings": {
                                                    "imagePosition": "ABOVE",
                                                    "imageAlignment": "CENTER",
                                                    "imageFit": "COVER"
                                                }
                                            }
                                        }
                                    }
                                }, {
                                    "id": "8ffeec5e-d1fd-49d4-b311-bf77a33d3eea",
                                    "hidden": false,
                                    "identifier": "CONTACTS_EMAIL",
                                    "fieldType": "INPUT",
                                    "inputOptions": {
                                        "target": "email_d952",
                                        "pii": true,
                                        "required": true,
                                        "inputType": "STRING",
                                        "contactMapping": {
                                            "contactField": "EMAIL",
                                            "emailInfo": {
                                                "tag": "UNTAGGED"
                                            }
                                        },
                                        "readOnly": false,
                                        "stringOptions": {
                                            "validation": {
                                                "format": "EMAIL",
                                                "enum": []
                                            },
                                            "componentType": "TEXT_INPUT",
                                            "textInputOptions": {
                                                "label": "Email",
                                                "showLabel": true,
                                                "mediaSettings": {
                                                    "imagePosition": "ABOVE",
                                                    "imageAlignment": "CENTER",
                                                    "imageFit": "COVER"
                                                }
                                            }
                                        }
                                    }
                                }, {
                                    "id": "8aeac2cb-e4f2-4a80-9a92-21d659b14f99",
                                    "hidden": false,
                                    "identifier": "TEXT_AREA",
                                    "fieldType": "INPUT",
                                    "inputOptions": {
                                        "target": "write_a_message",
                                        "pii": false,
                                        "required": false,
                                        "inputType": "STRING",
                                        "readOnly": false,
                                        "stringOptions": {
                                            "validation": {
                                                "format": "UNKNOWN_FORMAT",
                                                "enum": []
                                            },
                                            "componentType": "TEXT_INPUT",
                                            "textInputOptions": {
                                                "label": "Write a message",
                                                "showLabel": true,
                                                "mediaSettings": {
                                                    "imagePosition": "ABOVE",
                                                    "imageAlignment": "CENTER",
                                                    "imageFit": "COVER"
                                                }
                                            }
                                        }
                                    }
                                }, {
                                    "id": "ed6b2f21-d030-450e-e5ae-f5ef82b41ba6",
                                    "hidden": false,
                                    "identifier": "SUBMIT_BUTTON",
                                    "fieldType": "DISPLAY",
                                    "displayOptions": {
                                        "displayFieldType": "PAGE_NAVIGATION",
                                        "pageNavigationOptions": {
                                            "nextPageText": "Next",
                                            "previousPageText": "Back",
                                            "submitText": "Submit"
                                        }
                                    }
                                }],
                                "steps": [{
                                    "id": "1a6750fb-4172-489f-4a3a-f6ebc7c3dc44",
                                    "name": "Page 1",
                                    "hidden": false,
                                    "layout": {
                                        "large": {
                                            "items": [{
                                                "fieldId": "9ec37b72-1812-4d66-27de-7c7598c6dca3",
                                                "row": 0,
                                                "column": 0,
                                                "width": 12,
                                                "height": 1
                                            }, {
                                                "fieldId": "7e9d7a34-8f8d-481e-ee07-66a36d1ef4ed",
                                                "row": 1,
                                                "column": 0,
                                                "width": 6,
                                                "height": 1
                                            }, {
                                                "fieldId": "4f006c2a-1363-4911-5f72-020aa087e055",
                                                "row": 1,
                                                "column": 6,
                                                "width": 6,
                                                "height": 1
                                            }, {
                                                "fieldId": "8ffeec5e-d1fd-49d4-b311-bf77a33d3eea",
                                                "row": 2,
                                                "column": 0,
                                                "width": 12,
                                                "height": 1
                                            }, {
                                                "fieldId": "8aeac2cb-e4f2-4a80-9a92-21d659b14f99",
                                                "row": 3,
                                                "column": 0,
                                                "width": 12,
                                                "height": 1
                                            }, {
                                                "fieldId": "ed6b2f21-d030-450e-e5ae-f5ef82b41ba6",
                                                "row": 4,
                                                "column": 0,
                                                "width": 4,
                                                "height": 1
                                            }],
                                            "sections": []
                                        }
                                    }
                                }],
                                "rules": [],
                                "revision": "1",
                                "createdDate": "2025-09-19T10:55:46.157Z",
                                "updatedDate": "2025-09-19T10:55:46.157Z",
                                "properties": {
                                    "name": "Contact Form 3",
                                    "disabled": false
                                },
                                "deletedFields": [],
                                "deletedFieldsV2": [],
                                "deletedFormFields": [],
                                "kind": "REGULAR",
                                "postSubmissionTriggers": {
                                    "upsertContact": {
                                        "fieldsMapping": {
                                            "last_name": {
                                                "contactField": "LAST_NAME"
                                            },
                                            "email_d952": {
                                                "contactField": "EMAIL",
                                                "emailInfo": {
                                                    "tag": "UNTAGGED"
                                                }
                                            },
                                            "first_name": {
                                                "contactField": "FIRST_NAME"
                                            }
                                        },
                                        "labels": []
                                    }
                                },
                                "extendedFields": {
                                    "namespaces": {
                                        "@forms\/form-app": {
                                            "automationId": "7f38b7c0-31c4-485d-971e-5a4c3b86059d"
                                        }
                                    }
                                },
                                "namespace": "wix.form_app.form",
                                "nestedForms": [],
                                "spamFilterProtectionLevel": "ADVANCED",
                                "submitSettings": {
                                    "submitSuccessAction": "THANK_YOU_MESSAGE",
                                    "thankYouMessageOptions": {}
                                },
                                "fieldGroups": [],
                                "enabled": true,
                                "name": "Contact Form 3",
                                "formRules": []
                            }
                        },
                        "translations": {
                            "field-description.a11y.aria-label": "{linkText} description link",
                            "form.submit-button.next-step": "Next",
                            "multiline-address.a11y.group-name": "Address field",
                            "error.could-not-load-form.button.label": "Refresh",
                            "form.a11y.step.index.title": "Step {index} out of {total}",
                            "form.disabled.fallback-message": "Sorry, but the form is closed.",
                            "submit.failed.message.DISABLED_FORM_ERROR": "This form has expired and isn’t accepting submissions.",
                            "bookings-address.a11y.group-name": "Address field",
                            "error.could-not-load-form.title": "We couldn’t load this form",
                            "form.submit-button.state.in-progress": "Submitting form...",
                            "checkbox.input.error.message.required": "Check the box to continue.",
                            "submit.failed.message.SITE_MUST_ACCEPT_PAYMENTS_TO_CREATE_CHECKOUT": "We can’t accept online payments right now. Contact us to complete your transaction.",
                            "error.could-not-load-form.description": "It looks like there’s a temporary problem on our end. Wait a few minutes, refresh the screen and try again.",
                            "form.submit-button.previous-step": "Back",
                            "contacts-url-input.input.error.message.format-error": "Enter a web URL like https:\/\/www.example.com.",
                            "input.error.message.incomplete-date-error.day-time": "Enter a day and time.",
                            "field.signature.a11y.action-description.type": "Use the keyboard to type.",
                            "input.error.message.required-error-forced": "This field is required.",
                            "date-picker.input.error.message.format-error": "Choose a date.",
                            "form.login-bar.actions.login": "Log in",
                            "date-picker.a11y.clear-button": "Clear",
                            "form.file-upload.uploading": "Uploading {count, plural, =0 {...} other {#%...}}",
                            "rating-input.a11y.reaction-label": "{count} {count, plural, =1 {star} other {stars}}",
                            "contacts-company.input.error.message.required-error": "Enter a company name.",
                            "dext-phone.input.error.message.required-error": "Enter a phone number.",
                            "field.signature.clear-button.label": "Clear",
                            "input.error.message.type-error": "Choose a {type}.",
                            "payment-input.input.error.message.required-error": "Enter a payment amount.",
                            "form.login-bar.action.logout": "Log out",
                            "date-picker.a11y.arrow-left": "Go to previous month",
                            "mla-subdivision.input.error.message.required-error.tr": "Choose a city.",
                            "input.error.message.value-range-error": "Enter a number from {minLimit} to {maxLimit}.",
                            "input.error.message.incomplete-date-error.year-month": "Enter a month and year.",
                            "mla-address-line.input.error.message.required-error": "Enter an address.",
                            "contacts-position.input.error.message.required-error": "Enter a position or job title.",
                            "bookings-phone.input.error.message.format-error": "Enter a valid phone number.",
                            "input.error.message.incomplete-date-error.year-month-time": "Enter a month, time and year.",
                            "field.number.aria-role-description": "Number",
                            "signature.input.error.message.required-error": "Sign in the box above.",
                            "field.date.label.month": "Month",
                            "field.rich-text.read-more-button.label": "Read more",
                            "field.time.label.period": "AM\/PM setting",
                            "submit.failed.message": "We could not submit your form. Try again later.",
                            "dext-email.input.error.message.required-error": "Enter an email address like example@mysite.com.",
                            "mla-city.input.error.message.required-error.tr": "Enter a district.",
                            "date-picker.a11y.calendar-button.role-description": "Calendar dialog pop up collapsed",
                            "field.signature.a11y.action-description.draw-or-type": "Sign in the box or use the keyboard to type.",
                            "field.time.perdiod.AM": "AM",
                            "form.login-bar.title.logged-out-state": "Have an account? ",
                            "form.appointment.slots-not-found.text": "There’s no availability for this date. Try selecting another date.",
                            "input.error.message.format-error": "Use the format \"{format}.\"",
                            "contacts-address.input.error.message.required-error": "Enter an address.",
                            "field.signature.a11y.state.empty": "Signature field is empty.",
                            "dext-date-picker.input.error.message.min-value-error": "Enter a valid date after today’s date.",
                            "payment-input.input.error.message.min-value-error": "Enter a payment amount greater than {currency}{limit}.",
                            "input.error.message.incomplete-date-error.year-time": "Enter a 4 digit year and time.",
                            "field.signature.a11y.state.signed": "Signed.",
                            "field.quiz-answer-feedback.wrong": "Incorrect",
                            "mla-city.input.error.message.required-error": "Enter a city.",
                            "field.rich-text.read-less-button.label": "Read less",
                            "form.appointment.accessibility.calendar.previous-week.aria-label": "Show previous week",
                            "field.signature.mode.upload.description": "Upload mode selected. Upload an image of your signature.",
                            "field.quiz-file-upload.skipped": "This question was skipped. ",
                            "ecom.email.label": "Email",
                            "input.error.message.incomplete-date-error.year-month-day": "Enter a month, day and year.",
                            "contacts-subscribe.input.error.message.not-allowed-value": "Check the box to continue.",
                            "field.signature.mode.draw.description": "Drawing mode selected. Drawing requires a mouse or touchpad. For keyboard accessibility, select Type or Upload.",
                            "checkbox.input.error.message.required-error": "Check the box to continue.",
                            "date-picker.input.error.message.required-error": "Choose a date.",
                            "dext-tags.input.error.message.required-error": "Choose an option.",
                            "field.date.label.year": "Year",
                            "mla-address-line-2.input.error.message.required-error": "Enter a second address line (e.g., apartment, suite, floor).",
                            "form.login-bar.title.logged-in-state": "Logged in as {user}",
                            "payment-input.input.error.message.max-value-error": "Enter a payment amount less than {currency}{limit}.",
                            "ecom-phone.input.error.message.required-error": "Enter a phone number.",
                            "payment-input.input.error.message.value-range-error": "Enter a payment amount between {currency}{minLimit} and {currency}{maxLimit}.",
                            "input.error.message.incomplete-date-error.year-day": "Enter a day and year.",
                            "submission-table.signature.not-signed": "Not signed",
                            "dext-url-input.input.error.message.format-error": "Enter a web URL like https:\/\/www.example.com.",
                            "ecom-phone.input.error.message.pattern-error": "Enter a valid phone number.",
                            "contacts-phone.input.error.message.not-allowed-value": "Phone numbers with this country code aren’t accepted.",
                            "vat-id.input.error.message.required-error.il": "Enter a valid 9 digit ID (“teudat zehut”) or Company number (“het pey”).",
                            "input.error.message.incomplete-date-error.day": "Enter a day.",
                            "date-input.input.error.message.min-value-error": "Enter a valid date after today’s date.",
                            "input.error.message.invalid-location-id-error": "Location is invalid",
                            "input.error.message.max-length-error": "Enter less than {limit, plural, one {# character} other {# characters}}.",
                            "field.date.placeholder.day": "Day",
                            "services-dropdown.input.error.message.required-error": "Select a Service",
                            "ecom-email.input.error.message.required-error": "Enter an email address like example@mysite.com.",
                            "dext-phone.input.error.message.not-allowed-value": "Phone numbers with this country code aren’t accepted.",
                            "dext-url-input.input.error.message.required-error": "Enter a web URL like https:\/\/www.example.com.",
                            "contacts-date-input.input.error.message.format-error": "Enter a month, day and year.",
                            "signature.input.error.message.required-error.with-upload": "Sign in the box above or upload your signature.",
                            "contacts-phone.input.error.message.required-error": "Enter a phone number.",
                            "field.phone.country-selector-button.aria-label": "Select a country code",
                            "dext-text-input.input.error.message.required-error": "Enter an answer.",
                            "settings.required-indicator-text": "(Required)",
                            "file-upload.dropzone.overlay.button": " Drop your files here",
                            "field.time.perdiod.PM": "PM",
                            "contacts-birthdate.input.error.message.format-error": "Enter a month, day and year.",
                            "field.quiz-answer-feedback.correct": "Correct",
                            "vat-id.input.error.message.required-error": "Enter a CPF\/CNPJ number.",
                            "bookings-email.input.error.message.format-error": "Enter an email address like example@mysite.com.",
                            "input.error.message.character-length-range-error": "Enter between {minLimit} and {maxLimit} characters.",
                            "bookings-phone.input.error.message.not-allowed-value": "Phone numbers with this country code aren’t accepted.",
                            "contacts-email.input.error.message.format-error": "Enter an email address like example@mysite.com.",
                            "dropdown.input.error.message.required-error": "Choose an option.",
                            "dext-text-area.input.error.message.required-error": "Enter an answer.",
                            "field.signature.settings.upload-button.label": "Upload Image",
                            "field.date.placeholder.month": "Month",
                            "form.error.prefix.a11y": "Error:",
                            "contacts-tax-id.input.error.message.required-error": "Enter a VAT ID number.",
                            "contacts-number-input.input.error.message.required-error": "Enter a number.",
                            "date-picker.a11y.aria-label": "Show date picker",
                            "field.phone.country-search-input.aria-label": "Search",
                            "field.signature.a11y.state.drawing": "Writing signature...",
                            "input.error.message.unknown-value-error": "Must have additional properties.",
                            "dext-date-picker.input.error.message.max-value-error": "Enter a valid date from January 1, 1000 to today.",
                            "form.appointment.empty-state.notification.text": "Currently, there’s no available time slots to schedule. Contact us to complete your request.",
                            "mla-country.input.error.message.required-error": "Choose a country\/region.",
                            "field.time.label.hours": "Hours",
                            "file-upload.delete-file.aria-label": "Delete file",
                            "field.vat-id.label-br": "CPF\/CNPJ",
                            "ecom-header.contact-details": "Customer details",
                            "input.error.message.invalid-staff-id-error": "This field is invalid.",
                            "date-input.input.error.message.format-error": "Enter a month, day and year.",
                            "contacts-first-name.input.error.message.required-error": "Enter a first name.",
                            "file-upload.dropzone.title": "Upload your file",
                            "contacts-url-input.input.error.message.required-error": "Enter a web URL like https:\/\/www.example.com.",
                            "field.time.label.minutes": "Minutes",
                            "dext-phone.input.error.message.format-error": "Enter a valid phone number.",
                            "bookings-phone.input.error.message.required-error": "Enter a phone number.",
                            "form.file-upload.explanation-text": "{count, plural, =1 {# file} other {# files}} uploaded",
                            "contacts-last-name.input.error.message.required-error": "Enter a last name.",
                            "field.signature.mode.selector.aria-label": "Signature input mode",
                            "field.signature.mode.draw.label": "Draw",
                            "mla-postal-code.input.error.message.pattern-error": "Enter a valid zip\/postal code.",
                            "date-picker.a11y.dropdown-year": "Select year",
                            "time-input.input.error.message.format-error": "Enter hours and minutes.",
                            "input.error.message.not-allowed-value": "The chosen value is not allowed.",
                            "input.error.message.min-value-error": "Enter a number that is {limit} or more.",
                            "input.error.message.incomplete-date-error.month-day": "Enter a month and day.",
                            "field.date.placeholder.time": "HH:MM",
                            "submit.checkout.message": "Redirecting to checkout...",
                            "input.error.message.invalid-phone-country-code-error": "Enter a valid country code.",
                            "mla-street-name.input.error.message.required-error": "Enter a street name.",
                            "bookings-first-name.input.error.message.required-error": "Enter a first name.",
                            "vat-id.input.error.message.format-error": "Enter a valid CPF\/CNPJ number.",
                            "form.appointment.accessibility.calendar.next-week.aria-label": "Show next week",
                            "donation.input.error.message.required-error": "Choose a donation amount.",
                            "input.error.message.incomplete-date-error.month": "Enter a month.",
                            "input.error.message.incomplete-date-error.year": "Enter a 4 digit year.",
                            "vat-id.input.error.message.format-error.il": "Enter a valid 9 digit ID (“teudat zehut”) or Company number (“het pey”).",
                            "field.phone.aria-label": "Phone",
                            "field.signature.canvas.aria-label.empty": "Signature drawing area (empty)",
                            "file-upload.dropzone.limit-reached.title": "You’ve reached the file upload limit.",
                            "form.appointment.accessibility.calendar.has-availability.aria-label": "This day has available time slots.",
                            "bookings-phone.input.error.message.pattern-error": "Enter a valid phone number.",
                            "input.error.message.incomplete-date-error.month-time": "Enter a month and time.",
                            "product-list.input.error.message.required-error": "Choose an option.",
                            "mla-postal-code.input.error.message.required-error": "Enter a zip\/postal code.",
                            "file-upload.input.error.message.required-error": "Upload a file.",
                            "vat-id.input.error.message.format-error.br": "Enter a valid CPF\/CNPJ number.",
                            "input.error.message.exact-character-length-error": "Enter exactly {limit, plural, one {# character} other {# characters}}.",
                            "submission-table.signature.signed": "Signed",
                            "input.error.message.incomplete-date-error": "Enter a month, day and year.",
                            "ecom-email.input.error.message.format-error": "Enter an email address like example@mysite.com.",
                            "field.vat-id.label-il": "ID\/Company number",
                            "text-input.input.error.message.required-error": "Enter an answer.",
                            "url-input.input.error.message.required-error": "Enter a web URL like https:\/\/www.example.com.",
                            "ecom-header.shipping-details": "Delivery details",
                            "service-dropdown.input.error.message.required-error": "Select a Service",
                            "field.signature.mode.type.description": "Type mode selected. Type your signature using the keyboard.",
                            "input.error.message.incomplete-date-error.year-day-time": "Enter a day, time and year.",
                            "number-input.input.error.message.required-error": "Enter a number.",
                            "field.signature.mode.upload.label": "Upload",
                            "input.error.message.unknown-error": "Unknown error, please contact Support.",
                            "input.error.message.max-items-error": "Choose up to {limit, plural, one {# option} other {# options}}.",
                            "file-upload.popover.aria-label": "List of uploaded files",
                            "input.error.message.multiple-of-value-error": "Choose a multiple of {multipleOf}.",
                            "full-name-last-name.input.error.message.required-error": "Enter a last name.",
                            "input.error.message.pattern-error": "Match the pattern \"{pattern}\".",
                            "dext-number-input.input.error.message.required-error": "Enter a number.",
                            "dext-date-picker.input.error.message.required-error": "Choose a date.",
                            "date-input.input.error.message.max-value-error": "Enter a valid date from January 1, 1000 to today.",
                            "dext-checkbox-group.input.error.message.required-error": "Choose an option.",
                            "file-upload.dropzone.subtitle": "Choose a file or drag and drop one here.",
                            "dext-radio-group.input.error.message.required-error": "Choose an option.",
                            "checkbox.input.error.message.not-allowed-value": "Check the box to continue.",
                            "contacts-birthdate.input.error.message.max-value-error": "Enter a date from January 1, 1900 to today.",
                            "input.error.message.incomplete-date-error.month-day-time": "Enter a month, day and time.",
                            "file-upload.aria-roledescription": "File upload",
                            "contacts-phone.input.error.message.pattern-error": "Enter a valid phone number.",
                            "mla-street-number.input.error.message.required-error": "Enter a house number.",
                            "date-picker.a11y.dropdown-month": "Select month",
                            "field.signature.mode.type.label": "Type",
                            "date-picker.input.error.message.min-value-error": "Enter a valid date after today’s date.",
                            "date-time-input.input.error.message.min-value-error": "Enter a valid date after today’s date.",
                            "dext-checkbox.input.error.message.required-error": "Check the box to continue.",
                            "url-input.input.error.message.format-error": "Enter a web URL like https:\/\/www.example.com.",
                            "add-other.default-other-option-label": "Other",
                            "dext-checkbox.input.error.message.not-allowed-value": "Check the box to continue.",
                            "field.date.placeholder.year": "Year",
                            "date-picker.input.error.message.max-value-error": "Enter a valid date from January 1, 1000 to today.",
                            "field.signature.text.placeholder": "Type your signature",
                            "dext-date-picker.input.error.message.format-error": "Choose a date.",
                            "form.file-upload.error.upload-limit": "There is an upload limit of {limit, plural, one {# file} other {# files}}.",
                            "checkbox-group.input.error.message.required-error": "Choose an option.",
                            "rating-input.input.error.message.required-error": "Choose a star rating.",
                            "field.mla-apartment.label": "Apartment",
                            "text-area.input.error.message.required-error": "Enter an answer.",
                            "field.phone.country-search-input.placeholder": "Search",
                            "donation.other-option.placeholder": "Enter an amount",
                            "dext-rating-input.input.error.message.required-error": "Choose a star rating.",
                            "field.signature.a11y.action-description.draw": "Sign in the box.",
                            "contacts-birthdate.input.error.message.min-value-error": "Enter a date from January 1, 1900 to today.",
                            "mla-subdivision.input.error.message.required-error": "Choose an option.",
                            "dext-dropdown.input.error.message.required-error": "Choose an option.",
                            "contacts-text-input.input.error.message.required-error": "Enter an answer.",
                            "field.date.label.day": "Day",
                            "vat-id.input.error.message.required-error.br": "Enter a CPF\/CNPJ number.",
                            "date-picker.calendar.close-button": "Close",
                            "input.error.message.invalid-value-for-pattern": "Enter a valid answer.",
                            "radio-group.input.error.message.required-error": "Choose an option.",
                            "input.error.message.min-items-error": "Choose at least {limit, plural, one {# option} other {# options}}.",
                            "ecom.form.field-type.ecom-subscriptions.label": "I agree to receive news to the email address and\/or phone numbers added",
                            "input.error.message.decimal_point_error": "Add {number} number(s) after the decimal point.",
                            "bookings-email.input.error.message.required-error": "Enter an email address like example@mysite.com.",
                            "contacts-subscribe.input.error.message.required-error": "Check the box to continue.",
                            "form.appointment.show-more-slots.text": "Show more slots",
                            "form.file-upload.error.upload-failed": "File upload failed.",
                            "dext-email.input.error.message.format-error": "Enter an email address like example@mysite.com.",
                            "full-name-first-name.input.error.message.required-error": "Enter a first name.",
                            "bookings-last-name.input.error.message.required-error": "Enter a last name.",
                            "appointment.input.error.message.required-error": "This field is required.",
                            "date-time-input.input.error.message.format-error": "Enter a month, day and year.",
                            "field.date.label.time": "Time",
                            "input.error.message.required-error": "This field is required.",
                            "field.phone.country-selector-dropdown.no-result": "No results found...",
                            "input.error.message.exact-items-number-error": "Choose {limit, plural, one {# option} other {# options}}.",
                            "form.appointment.timezone.label": "Time zone",
                            "date-time-input.input.error.message.max-value-error": "Enter a valid date from January 1, 1000 to today.",
                            "date-picker.a11y.arrow-right": "Go to next month",
                            "input.error.message.incomplete-date-error.time": "Enter a time.",
                            "field.signature.canvas.aria-label.signed": "Signature drawing area (signed)",
                            "contacts-phone.input.error.message.format-error": "Enter a valid phone number.",
                            "tags.input.error.message.required-error": "Choose an option.",
                            "file-upload.dropzone.limit-reached.subtitle": "Delete a file to add a different one.",
                            "input.error.message.max-value-error": "Enter a number that is {limit} or less.",
                            "input.error.message.min-length-error": "Enter at least {limit, plural, one {# character} other {# characters}}.",
                            "form.appointment.meeting-format.in-person-location-method-os-location": "Business location",
                            "form.file-upload.error.limit": "You've reached your upload limit of {limit, number} files.",
                            "contacts-email.input.error.message.required-error": "Enter an email address like example@mysite.com."
                        },
                        "localeDataset": {},
                        "fieldInitialData": {}
                    }
                },
                "14271d6f-ba62-d045-549b-ab972ae1f70e": {
                    "comp-lv2f4dto_appSettings": {
                        "pageId": "d34uk",
                        "styleId": "style-jyem87tx",
                        "upgrades": {
                            "fullscreen": {
                                "date": "Tue Dec 11 2018 18:15:52 GMT+0300 (Москва, стандартное время)"
                            }
                        },
                        "galleryId": "baf265bf-d3b3-4aaa-8151-e71d30d47892",
                        "layoutTeaserShowed": true
                    },
                    "comp-mfqos8w8_appSettings": {
                        "pageId": "d34uk",
                        "styleId": "style-jyem87tx",
                        "upgrades": {
                            "fullscreen": {
                                "date": "Tue Dec 11 2018 18:15:52 GMT+0300 (Москва, стандартное время)"
                            }
                        },
                        "galleryId": "9887efe7-f2af-4ceb-a737-3b955447eef6",
                        "layoutTeaserShowed": true
                    },
                    "comp-lv2f4dto_galleryData": {
                        "items": [{
                            "itemId": "5b91a22a-e03d-488b-9a60-84f00391139b",
                            "isSecure": false,
                            "createdDate": "2025-09-19T05:19:06.000Z",
                            "orderIndex": -1500809304292.25,
                            "metaData": {
                                "title": "Residents club",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 1280,
                                "width": 1280,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "c837a6_84521ee4ce8c4292940ba2db22be4884~mv2.jpg",
                                "name": "c837a6_af2066a8174d4d9daec864fa1a116b18~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_af2066a8174d4d9daec864fa1a116b18~mv2.jpg"
                        }, {
                            "itemId": "e2f87ea9-d929-4fd8-8496-315f5ded683f",
                            "isSecure": false,
                            "createdDate": "2025-09-19T05:19:06.000Z",
                            "orderIndex": -1179398891984.625,
                            "metaData": {
                                "title": "Private Fitness Center",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 1920,
                                "width": 3426,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "yuvalna_photograph_of_a_Private_Fitness_Center_that_is_part_of__9b6fc7b1-e08a-400f-b7c1-b4",
                                "name": "c837a6_e982b433c42b4d5291adf88278482a9c~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_e982b433c42b4d5291adf88278482a9c~mv2.jpg"
                        }, {
                            "itemId": "c24332eb-55be-4b3b-813c-f6c4d8247849",
                            "isSecure": false,
                            "createdDate": "2025-09-19T05:19:06.000Z",
                            "orderIndex": -1018693685830.8125,
                            "metaData": {
                                "title": "Concierge Services",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 4896,
                                "width": 3916,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "AdobeStock_725326226 copy.jpg",
                                "name": "c837a6_7bbb85ebde94409ea4dcf1ad37d38443~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_7bbb85ebde94409ea4dcf1ad37d38443~mv2.jpg"
                        }, {
                            "itemId": "04db8359-129f-4abe-a336-cbc0f9473dbb",
                            "isSecure": false,
                            "createdDate": "2025-09-19T05:19:06.000Z",
                            "orderIndex": -857988479677,
                            "metaData": {
                                "title": "Residents club",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 2802,
                                "width": 5000,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "AdobeStock_620255633 copy.jpg",
                                "name": "c837a6_f0415297c784418e9c2fc7e2cbfcf26a~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_f0415297c784418e9c2fc7e2cbfcf26a~mv2.jpg"
                        }, {
                            "itemId": "ebc4501d-9e4b-4c51-a05f-fd878bf5b300",
                            "isSecure": false,
                            "createdDate": "2025-09-19T05:19:06.000Z",
                            "orderIndex": -215172789194.5,
                            "metaData": {
                                "title": "Co-Working Spaces",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 2400,
                                "width": 1920,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "yuvalna_photograph_of_clean_and_warm_Working_Space_that_is_part_56d568e5-989d-418f-b6b9-e3",
                                "name": "c837a6_30ab2d8f2da64316bee5089c069bd986~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_30ab2d8f2da64316bee5089c069bd986~mv2.jpg"
                        }, {
                            "itemId": "d1b7029b-a93b-46a2-9c0e-135ef915e13d",
                            "isSecure": false,
                            "createdDate": "2025-09-19T05:19:06.000Z",
                            "orderIndex": 266938978667.375,
                            "metaData": {
                                "title": "Rooftop Haven an Infinity Pool",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 1920,
                                "width": 3426,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "yuvalna_photograph_of_Rooftop_Haven_an_Infinity_Pool_full_of_pe_f97059b6-5641-423b-b732-86",
                                "name": "c837a6_42290eeb4f05412c81bf040af5f8f921~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_42290eeb4f05412c81bf040af5f8f921~mv2.jpg"
                        }, {
                            "itemId": "21cd239f-e6c9-4875-b39a-5fa3bd1939ee",
                            "isSecure": false,
                            "createdDate": "2025-09-19T05:19:06.000Z",
                            "orderIndex": 749050746529.25,
                            "metaData": {
                                "title": "Smart Home Technology Integration",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 3072,
                                "width": 2458,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "AdobeStock_565909970 copy.jpg",
                                "name": "c837a6_98bb848f5b2345b8b577c4e4b951ed55~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_98bb848f5b2345b8b577c4e4b951ed55~mv2.jpg"
                        }, {
                            "itemId": "e24b91f2-2397-41f7-8b20-5cf79d006b3d",
                            "isSecure": false,
                            "createdDate": "2025-09-19T05:19:06.000Z",
                            "orderIndex": 1714180350039.5,
                            "metaData": {
                                "title": "Valet Parking",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 4912,
                                "width": 3930,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "AdobeStock_219784892.jpg",
                                "name": "c837a6_452278c476d749aaaae8b6304e7fe476~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_452278c476d749aaaae8b6304e7fe476~mv2.jpg"
                        }],
                        "totalItemsCount": 8
                    },
                    "comp-mfqos8w8_galleryData": {
                        "items": [{
                            "itemId": "d2fcd029-eb98-4731-93d8-ad9e0f15d90b",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:18:15.000Z",
                            "orderIndex": -1500809304292.25,
                            "metaData": {
                                "title": "Residents club",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 1280,
                                "width": 1280,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "c837a6_84521ee4ce8c4292940ba2db22be4884~mv2.jpg",
                                "name": "c837a6_af2066a8174d4d9daec864fa1a116b18~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_af2066a8174d4d9daec864fa1a116b18~mv2.jpg"
                        }, {
                            "itemId": "d2e53470-e168-4128-bc4a-9d26cbf0f5dc",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:18:15.000Z",
                            "orderIndex": -1179398891984.625,
                            "metaData": {
                                "title": "Private Fitness Center",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 1920,
                                "width": 3426,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "yuvalna_photograph_of_a_Private_Fitness_Center_that_is_part_of__9b6fc7b1-e08a-400f-b7c1-b4",
                                "name": "c837a6_e982b433c42b4d5291adf88278482a9c~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_e982b433c42b4d5291adf88278482a9c~mv2.jpg"
                        }, {
                            "itemId": "6123a4a7-91b6-4162-b3ba-9159c18f0405",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:18:15.000Z",
                            "orderIndex": -857988479677,
                            "metaData": {
                                "title": "Residents club",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 2802,
                                "width": 5000,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "AdobeStock_620255633 copy.jpg",
                                "name": "c837a6_f0415297c784418e9c2fc7e2cbfcf26a~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_f0415297c784418e9c2fc7e2cbfcf26a~mv2.jpg"
                        }, {
                            "itemId": "e22581a1-de7e-4954-8e57-e70466822a24",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:18:15.000Z",
                            "orderIndex": -215172789194.5,
                            "metaData": {
                                "title": "Co-Working Spaces",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 2400,
                                "width": 1920,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "yuvalna_photograph_of_clean_and_warm_Working_Space_that_is_part_56d568e5-989d-418f-b6b9-e3",
                                "name": "c837a6_30ab2d8f2da64316bee5089c069bd986~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_30ab2d8f2da64316bee5089c069bd986~mv2.jpg"
                        }, {
                            "itemId": "3ec07b90-14a0-49c6-ada2-b9ddd9f7b9ce",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:18:15.000Z",
                            "orderIndex": 266938978667.375,
                            "metaData": {
                                "title": "Rooftop Haven an Infinity Pool",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 1920,
                                "width": 3426,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "yuvalna_photograph_of_Rooftop_Haven_an_Infinity_Pool_full_of_pe_f97059b6-5641-423b-b732-86",
                                "name": "c837a6_42290eeb4f05412c81bf040af5f8f921~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_42290eeb4f05412c81bf040af5f8f921~mv2.jpg"
                        }, {
                            "itemId": "4279962e-3f7e-4df6-b869-c0ab2eab51f3",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:18:15.000Z",
                            "orderIndex": 749050746529.25,
                            "metaData": {
                                "title": "Smart Home Technology Integration",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 3072,
                                "width": 2458,
                                "focalPoint": [0.5, 0.5],
                                "fileName": "AdobeStock_565909970 copy.jpg",
                                "name": "c837a6_98bb848f5b2345b8b577c4e4b951ed55~mv2.jpg"
                            },
                            "mediaUrl": "c837a6_98bb848f5b2345b8b577c4e4b951ed55~mv2.jpg"
                        }, {
                            "itemId": "ca0a9144-f4c6-4301-a578-301e3f6616e7",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:25:27.000Z",
                            "orderIndex": 1758277526586,
                            "metaData": {
                                "title": "",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 3366,
                                "width": 5166,
                                "fileName": "pexels-pixabay-276583.jpg",
                                "name": "e84182_a5502ee8452d4ffb99416080b54669cb~mv2.jpg"
                            },
                            "mediaUrl": "e84182_a5502ee8452d4ffb99416080b54669cb~mv2.jpg"
                        }, {
                            "itemId": "c4cecae4-c8ce-4158-a112-bd93b0fee2af",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:25:27.000Z",
                            "orderIndex": 1758277526687,
                            "metaData": {
                                "title": "",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 4855,
                                "width": 3343,
                                "fileName": "pexels-pixabay-534172.jpg",
                                "name": "e84182_753a7372f48d4f98a190ced96ea5b8b7~mv2.jpg"
                            },
                            "mediaUrl": "e84182_753a7372f48d4f98a190ced96ea5b8b7~mv2.jpg"
                        }, {
                            "itemId": "3ab652d1-f901-44d8-88a3-8202be21ed0c",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:25:27.000Z",
                            "orderIndex": 1758277526787,
                            "metaData": {
                                "title": "",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 972,
                                "width": 1280,
                                "fileName": "WhatsApp Image 2025-09-19 at 12.45.57_c052e8a7.jpg",
                                "name": "e84182_4e8c3db09f2e49d2a78d7786b8fe6cf5~mv2.jpg"
                            },
                            "mediaUrl": "e84182_4e8c3db09f2e49d2a78d7786b8fe6cf5~mv2.jpg"
                        }, {
                            "itemId": "cb6203d1-aff5-45ba-9ac6-9a8ccb0560c8",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:25:27.000Z",
                            "orderIndex": 1758277526887,
                            "metaData": {
                                "title": "",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 1280,
                                "width": 972,
                                "fileName": "WhatsApp Image 2025-09-19 at 12.45.56_f0e91a58.jpg",
                                "name": "e84182_d70a9c0455c74ea986c46e7b17b361da~mv2.jpg"
                            },
                            "mediaUrl": "e84182_d70a9c0455c74ea986c46e7b17b361da~mv2.jpg"
                        }, {
                            "itemId": "e0ab2d50-353a-4c3b-8be2-d3e7aea1743c",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:25:59.000Z",
                            "orderIndex": 1758277559188,
                            "metaData": {
                                "title": "",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 853,
                                "width": 1280,
                                "fileName": "WhatsApp Image 2025-09-19 at 12.45.54_a7eeb595.jpg",
                                "name": "e84182_c75f759b97b34062b28ed37c19d54218~mv2.jpg"
                            },
                            "mediaUrl": "e84182_c75f759b97b34062b28ed37c19d54218~mv2.jpg"
                        }, {
                            "itemId": "4baa099a-7265-4818-9b12-1a3d7967ec18",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:25:59.000Z",
                            "orderIndex": 1758277559288,
                            "metaData": {
                                "title": "",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 1280,
                                "width": 898,
                                "fileName": "WhatsApp Image 2025-09-19 at 12.45.56_cff639d0.jpg",
                                "name": "e84182_f47364881eae4616bccd2d09cc9cbce2~mv2.jpg"
                            },
                            "mediaUrl": "e84182_f47364881eae4616bccd2d09cc9cbce2~mv2.jpg"
                        }, {
                            "itemId": "dfa54ef6-2bcb-4053-bc10-edc5aaadebb2",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:25:59.000Z",
                            "orderIndex": 1758277559388,
                            "metaData": {
                                "title": "",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 853,
                                "width": 1280,
                                "fileName": "WhatsApp Image 2025-09-19 at 12.45.54_2999821d.jpg",
                                "name": "e84182_7c326d45fc4b48d2a984d833e2bd862a~mv2.jpg"
                            },
                            "mediaUrl": "e84182_7c326d45fc4b48d2a984d833e2bd862a~mv2.jpg"
                        }, {
                            "itemId": "a6705c5e-6a05-4cde-830e-e03a09fe5bbd",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:25:59.000Z",
                            "orderIndex": 1758277559488,
                            "metaData": {
                                "title": "",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 1280,
                                "width": 1280,
                                "fileName": "WhatsApp Image 2025-09-19 at 12.45.55_430455c7.jpg",
                                "name": "e84182_970583369d124a239fd3573c510df1db~mv2.jpg"
                            },
                            "mediaUrl": "e84182_970583369d124a239fd3573c510df1db~mv2.jpg"
                        }, {
                            "itemId": "0a8bbcd0-afc1-4ab2-85d8-2732b2ce5da3",
                            "isSecure": false,
                            "createdDate": "2025-09-19T10:25:59.000Z",
                            "orderIndex": 1758277559589,
                            "metaData": {
                                "title": "",
                                "link": {
                                    "type": "none",
                                    "target": "_blank"
                                },
                                "alt": "",
                                "sourceName": "private",
                                "tags": ["_fileOrigin_uploaded"],
                                "height": 972,
                                "width": 1280,
                                "fileName": "WhatsApp Image 2025-09-19 at 12.45.57_c052e8a7.jpg",
                                "name": "e84182_357e40f049db4f4989c4fb064fb1b73d~mv2.jpg"
                            },
                            "mediaUrl": "e84182_357e40f049db4f4989c4fb064fb1b73d~mv2.jpg"
                        }],
                        "totalItemsCount": 15
                    }
                }
            },
            "ooi": {
                "failedInSsr": {}
            }
        }