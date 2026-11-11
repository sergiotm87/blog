"use client";

import { CV_LANG_ATTR } from "@/lib/cv-lang";

const LABEL = {
	es: { text: "PDF", title: "Guardar como PDF" },
	en: { text: "PDF", title: "Save as PDF" },
} as const;

// The site is a static export, so there is no server to render a PDF: the
// browser's print dialog ("Save as PDF") does it from the print styles in
// cv.css. Browsers name the file after document.title, so it is swapped for
// the duration of the dialog.
export function CvPdfButton({ fileName }: { fileName: string }) {
	const print = () => {
		const lang =
			document.documentElement.getAttribute(CV_LANG_ATTR) === "es" ? "es" : "en";
		const prev = document.title;
		document.title = `${fileName} CV (${lang.toUpperCase()})`;
		const restore = () => {
			document.title = prev;
			window.removeEventListener("afterprint", restore);
		};
		window.addEventListener("afterprint", restore);
		window.print();
	};

	return (
		<button type="button" className="cv-pdf" onClick={print}>
			{(["es", "en"] as const).map((l) => (
				<span key={l} data-cv={l} lang={l} title={LABEL[l].title}>
					<svg aria-hidden="true" viewBox="0 0 24 24" width="13" height="13">
						<path
							d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"
							fill="none"
							stroke="currentColor"
							strokeWidth="2.2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
					{LABEL[l].text}
					<span className="sr-only">{` (${LABEL[l].title})`}</span>
				</span>
			))}
		</button>
	);
}
