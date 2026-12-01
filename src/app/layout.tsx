import { Head } from "nextra/components";
import "nextra-theme-blog/style.css";
import "@/styles/globals.css";
import { CookieBanner } from "@/components/cookie-banner";
import CustomFooter from "@/components/custom-footer";
import CustomHeader from "@/components/custom-header";
import { SITE_NAME, SITE_URL, siteUrl } from "@/lib/site";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Layout } from "nextra-theme-blog";

export const metadata: Metadata = {
	metadataBase: new URL(`${SITE_URL}/`),
	title: {
		default: SITE_NAME,
		template: `%s | ${SITE_NAME}`,
	},
	description:
		"Sergio Teran's blog: SRE, cloud, devops and platform engineering notes, and the Kajuna side project.",
	openGraph: {
		type: "website",
		siteName: SITE_NAME,
		locale: "en_US",
		url: siteUrl("/"),
		images: [
			{
				url: `${SITE_URL}/logos/gopher-head.png`,
				width: 201,
				height: 127,
				alt: SITE_NAME,
			},
		],
	},
	twitter: {
		card: "summary",
	},
};

const bodyFont = Inter({
	subsets: ["latin"],
});

export default async function RootLayout({ children }) {
	return (
		<html
			// Not required, but good for SEO
			lang="en"
			// Required to be set
			dir="ltr"
			// Suggested by `next-themes` package https://github.com/pacocoursey/next-themes#with-app
			suppressHydrationWarning
			className={bodyFont.className}
		>
			<Head backgroundColor={{ dark: "#15120d", light: "#faf5e9" }} />
			<body className="min-h-screen">
				<Layout banner={<CookieBanner />}>
					<CustomHeader />

					{children}

					<CustomFooter />
				</Layout>
			</body>
		</html>
	);
}
