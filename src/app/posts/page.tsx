import { Posts } from "@/components/posts";
import { siteUrl } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Posts",
	description: "All blog posts and articles.",
	alternates: {
		canonical: siteUrl("/posts"),
	},
	openGraph: {
		title: "Posts | Kammin",
		description: "All blog posts and articles.",
		url: siteUrl("/posts"),
	},
};

export default function PostsPage() {
	return (
		<div className="container mx-auto">
			<h1 className="text-3xl font-bold mb-8">Posts</h1>
			<Posts />
		</div>
	);
}
