export const SITE_URL = (
	process.env.NEXT_PUBLIC_SITE_URL || "https://sergiotm87.github.io/blog"
).replace(/\/+$/, "");

export const SITE_NAME = "Kammin";

export const siteUrl = (path = "/") => {
	const normalized = path.startsWith("/") ? path : `/${path}`;
	return `${SITE_URL}${normalized.endsWith("/") ? normalized : `${normalized}/`}`;
};
