import { getPosts } from "@/lib/get-posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const CONFIG = {
	title: SITE_NAME,
	siteUrl: SITE_URL,
	description: "SRE, cloud, devops & platform engineering notes by Sergio Teran",
	lang: "en-us",
};

const escapeXml = (value: string = "") =>
	value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

export async function GET() {
	const allPosts = await getPosts();
	const posts = allPosts
		.map(
			(post) => `    <item>
        <title>${escapeXml(post.title)}</title>
        <description>${escapeXml(post.frontMatter.description)}</description>
        <link>${CONFIG.siteUrl}${post.route}/</link>
        <guid isPermaLink="true">${CONFIG.siteUrl}${post.route}/</guid>
        <pubDate>${new Date(post.frontMatter.date).toUTCString()}</pubDate>
    </item>`,
		)
		.join("\n");
	const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(CONFIG.title)}</title>
    <link>${CONFIG.siteUrl}</link>
    <atom:link href="${CONFIG.siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml(CONFIG.description)}</description>
    <language>${CONFIG.lang}</language>
${posts}
  </channel>
</rss>`;

	return new Response(xml, {
		headers: {
			"Content-Type": "application/rss+xml",
		},
	});
}
