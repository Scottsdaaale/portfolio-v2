import { Metadata } from "next";
import { getBlogPosts } from "@/lib/blog";
import { Site } from "@/components/site";
import { BlogContent } from "@/components/blog-content";

// Looks for newly due posts every hour (see lib/blog.ts).
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog - Scotty Peterson | Developer, Hiker, Musician & More",
  description: "My thoughts on development, tech, camping, hiking, plants, music, guitar, video games, and whatever else catches my interest. Personal stories and insights from a marketing technologist who has way too many hobbies.",
  keywords: [
    "Personal Blog",
    "Web Development", 
    "Hiking",
    "Camping",
    "Nature",
    "Music",
    "Guitar",
    "Video Games",
    "Plants",
    "Technology",
    "Programming",
    "Personal Stories",
    "Developer Life"
  ],
  openGraph: {
    title: "Blog - Scotty Peterson | Developer, Hiker, Musician & More",
    description: "My thoughts on development, tech, nature, music, and whatever else I'm obsessing over at the moment.",
    type: "website",
    url: "/blog",
    images: ["/share-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/share-image.png"],
    title: "Blog - Scotty Peterson | Developer, Hiker, Musician & More",
    description: "My thoughts on development, tech, nature, music, and whatever else catches my interest.",
  },
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  
  // Transform posts to remove the content function for client component
  const postsData = posts.map(post => ({
    slug: post.slug,
    topic: post.topic,
    title: post.title,
    description: post.description,
    publishedAt: post.publishedAt,
  }));

  return (
    <Site>
      <BlogContent posts={postsData} />
    </Site>
  );
}
