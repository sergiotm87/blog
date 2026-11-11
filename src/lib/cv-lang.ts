// CV language selection. The site is a static export (GitHub Pages), so the
// Accept-Language header is never visible to us: navigator.languages carries
// the same ordered preference list and is what we read instead.
//
// Precedence: ?lang= in the URL > the reader's saved choice > browser
// preference > English (the language of the rest of the site).

export type CvLang = "es" | "en";

export const CV_LANG_KEY = "kammin:cv-lang";
export const CV_LANG_ATTR = "data-cv-lang";

const isLang = (v: unknown): v is CvLang => v === "es" || v === "en";

export function resolveCvLang(): CvLang {
	try {
		const q = new URLSearchParams(location.search).get("lang")?.toLowerCase();
		if (isLang(q)) return q;
	} catch {}
	try {
		const saved = localStorage.getItem(CV_LANG_KEY);
		if (isLang(saved)) return saved;
	} catch {}
	const prefs = navigator.languages?.length
		? navigator.languages
		: [navigator.language];
	for (const p of prefs) {
		const base = (p || "").toLowerCase().split("-")[0];
		if (isLang(base)) return base;
	}
	return "en";
}

export function applyCvLang(lang: CvLang) {
	document.documentElement.setAttribute(CV_LANG_ATTR, lang);
}

// Same logic as resolveCvLang, inlined so it runs before first paint on a hard
// load (no flash of the wrong language). Keep both in sync.
export const CV_LANG_INLINE_SCRIPT = `(function(){var l="en",ok=function(v){return v==="es"||v==="en"},d=0;try{var q=(new URLSearchParams(location.search).get("lang")||"").toLowerCase();if(ok(q)){l=q;d=1}}catch(e){}if(!d){try{var s=localStorage.getItem("${CV_LANG_KEY}");if(ok(s)){l=s;d=1}}catch(e){}}if(!d){var p=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];for(var i=0;i<p.length;i++){var b=String(p[i]||"").toLowerCase().split("-")[0];if(ok(b)){l=b;break}}}document.documentElement.setAttribute("${CV_LANG_ATTR}",l)})();`;
