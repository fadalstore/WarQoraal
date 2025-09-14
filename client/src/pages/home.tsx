import { useState } from "react";
import Header from "@/components/Header";
import FeaturedArticle from "@/components/FeaturedArticle";
import CategoryTabs from "@/components/CategoryTabs";
import ArticleGrid from "@/components/ArticleGrid";
import SubmissionModal from "@/components/SubmissionModal";
import Footer from "@/components/Footer";
import { useQuery } from "@tanstack/react-query";
import { type Article } from "@shared/schema";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false);

  const { data: articles = [], isLoading } = useQuery<Article[]>({
    queryKey: ['/api/articles', selectedCategory, searchQuery],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedCategory !== 'all') {
        params.append('category', selectedCategory);
      }
      if (searchQuery) {
        params.append('search', searchQuery);
      }
      const url = `/api/articles${params.toString() ? '?' + params.toString() : ''}`;
      console.log('Fetching articles with URL:', url);
      console.log('Selected category:', selectedCategory);
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch articles');
      }
      const result = await response.json();
      console.log('API response:', result);
      return result;
    },
    enabled: true,
  });

  const featuredArticle = articles[0];
  const otherArticles = articles.slice(1);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        onSearch={setSearchQuery}
        onOpenSubmissionModal={() => setIsSubmissionModalOpen(true)}
        searchQuery={searchQuery}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!isLoading && featuredArticle && (
          <FeaturedArticle article={featuredArticle} />
        )}
        
        <CategoryTabs
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        
        <ArticleGrid articles={otherArticles} isLoading={isLoading} />
      </main>

      <Footer />

      <SubmissionModal
        isOpen={isSubmissionModalOpen}
        onClose={() => setIsSubmissionModalOpen(false)}
      />
    </div>
  );
}
