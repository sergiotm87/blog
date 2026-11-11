import type { ReactNode } from "react";

// Text in both languages; CSS (src/styles/cookie-gopher.css) shows Spanish only
// on the CV page with Spanish selected, so shared UI follows the CV switch and
// stays English on the rest of the site.
export function Bi({ en, es }: { en: ReactNode; es: ReactNode }) {
	return (
		<>
			<span className="site-en" lang="en">
				{en}
			</span>
			<span className="site-es" lang="es">
				{es}
			</span>
		</>
	);
}

// Same rule for strings built in JavaScript (live announcements).
export function isSpanishPage() {
	return (
		document.documentElement.getAttribute("data-cv-lang") === "es" &&
		document.querySelector(".cv-page") !== null
	);
}
