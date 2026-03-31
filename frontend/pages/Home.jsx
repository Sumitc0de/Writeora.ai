import React from "react";
import DiscoverSection from "../src/components/Discover";
import { useSEO } from "../src/hooks/useSEO";

function Home() {
  useSEO({
    title: "Discover Stories & AI Insights - Writeora Feed",
    description: "Explore the latest tech blogs, AI tutorials, and futuristic insights from the Writeora community. Stay ahead with human-expert and AI-curated content.",
    keywords: "AI blog feed, Latest tech news, Discover writer stories, Community blogs, Generative AI articles",
    type: "article"
  });

  return (
      <DiscoverSection />
  );
}

export default Home;
