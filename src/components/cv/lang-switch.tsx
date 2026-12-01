"use client";

import {
	CV_LANG_KEY,
	type CvLang,
	applyCvLang,
	resolveCvLang,
} from "@/lib/cv-lang";
import { useEffect, useLayoutEffect, useState } from "react";

const useIsoLayoutEffect =
	typeof window === "undefined" ? useEffect : useLayoutEffect;

const OPTIONS: { lang: CvLang; label: string; name: string }[] = [
	{ lang: "es", label: "ES", name: "Español" },
	{ lang: "en", label: "EN", name: "English" },
];

export function CvLangSwitch() {
	// null until mounted: the pressed look comes from CSS on <html data-cv-lang>,
	// so the server HTML never disagrees with what the inline script decided.
	const [lang, setLang] = useState<CvLang | null>(null);

	// Also needed on client-side navigation, where the inline script doesn't run.
	useIsoLayoutEffect(() => {
		const l = resolveCvLang();
		applyCvLang(l);
		setLang(l);
	}, []);

	const choose = (l: CvLang) => {
		applyCvLang(l);
		setLang(l);
		try {
			localStorage.setItem(CV_LANG_KEY, l);
		} catch {}
		// A ?lang= in the URL would win on the next reload: keep it truthful.
		try {
			const url = new URL(location.href);
			if (url.searchParams.has("lang")) {
				url.searchParams.set("lang", l);
				history.replaceState(history.state, "", url);
			}
		} catch {}
	};

	return (
		<div className="cv-switch" role="group" aria-label="Idioma / Language">
			{OPTIONS.map((o) => (
				<button
					key={o.lang}
					type="button"
					data-lang={o.lang}
					lang={o.lang}
					title={o.name}
					aria-label={o.name}
					aria-pressed={lang === null ? undefined : lang === o.lang}
					onClick={() => choose(o.lang)}
				>
					{o.label}
				</button>
			))}
		</div>
	);
}
