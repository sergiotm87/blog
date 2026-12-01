import { CvDocument } from "@/components/cv/cv-document";
import { CvLangSwitch } from "@/components/cv/lang-switch";
import { CvPdfButton } from "@/components/cv/pdf-button";
import cvEs from "@/data/cv/MAC.json";
import cvEn from "@/data/cv/MAC_EN.json";
import { CV_LANG_INLINE_SCRIPT } from "@/lib/cv-lang";
import { siteUrl } from "@/lib/site";
import "@/styles/cv.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "CV",
	description:
		"Sergio Teran Monge, DevEx and Platform Engineer: curriculum vitae in Spanish and English.",
	alternates: {
		canonical: siteUrl("/cv"),
	},
	openGraph: {
		title: "CV | Kammin",
		description:
			"Sergio Teran Monge, DevEx and Platform Engineer: curriculum vitae in Spanish and English.",
		url: siteUrl("/cv"),
		type: "profile",
	},
};

// Both languages are in the static HTML; <html data-cv-lang> picks the visible
// one (see src/lib/cv-lang.ts). Without JavaScript the English version shows.
export default function CvPage() {
	return (
		<div className="cv-page">
			<script
				// biome-ignore lint/security/noDangerouslySetInnerHtml: static string, runs before paint
				dangerouslySetInnerHTML={{ __html: CV_LANG_INLINE_SCRIPT }}
			/>
			<div className="cv-actions">
				<CvPdfButton
					fileName={`${cvEn.aboutMe.profile.name} ${cvEn.aboutMe.profile.surnames}`}
				/>
				<CvLangSwitch />
			</div>
			<CvDocument data={cvEn} lang="en" />
			<CvDocument data={cvEs} lang="es" />
		</div>
	);
}
