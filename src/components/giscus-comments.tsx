"use client";

import Giscus from "@giscus/react";
import React, { useEffect, useState } from "react";

const GiscusComments = () => {
	const [theme, setTheme] = useState<"light" | "dark" | "preferred_color_scheme">(
		"preferred_color_scheme",
	);

	useEffect(() => {
		const root = document.documentElement;
		const sync = () => setTheme(root.classList.contains("dark") ? "dark" : "light");
		sync();
		const observer = new MutationObserver(sync);
		observer.observe(root, { attributes: true, attributeFilter: ["class"] });
		return () => observer.disconnect();
	}, []);

	return (
		<Giscus
			repo="sergiotm87/blog"
			repoId="MDEwOlJlcG9zaXRvcnkzMDY3MDQxMjk="
			category="Announcements"
			categoryId="DIC_kwDOEkfvAc4DJpwQ"
			mapping="pathname"
			strict="0"
			reactionsEnabled="1"
			emitMetadata="0"
			inputPosition="bottom"
			theme={theme}
			lang="en"
			loading="lazy"
		/>
	);
};

export default GiscusComments;
