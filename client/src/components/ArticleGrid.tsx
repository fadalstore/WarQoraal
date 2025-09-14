import { Skeleton } from "@/components/ui/skeleton";
import ArticleCard from "./ArticleCard";
import { type Article } from "@shared/schema";

interface ArticleGridProps {
  articles: Article[];
  isLoading: boolean;
}

export default function ArticleGrid({ articles, isLoading }: ArticleGridProps) {
  if (isLoading) {
    return (
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="bg-card rounded-lg border border-border overflow-hidden">
            <Skeleton className="w-full h-48" />
            <div className="p-6">
              <div className="flex items-center mb-3">
                <Skeleton className="h-5 w-16 mr-3" />
                <Skeleton className="h-4 w-20 ml-auto" />
              </div>
              <Skeleton className="h-6 w-full mb-3" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4 mb-4" />
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Skeleton className="w-8 h-8 rounded-full mr-2" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="h-4 w-12" />
              </div>
            </div>
          </div>
        ))}
      </section>
    );
  }

  if (articles.length === 0) {
    return (
      <section className="text-center py-12">
        <div className="text-muted-foreground">
          <p className="text-lg mb-2" data-testid="no-articles-message">Ma jiro wax war ah oo la helay</p>
          <p>Fadlan isku day raadin kale ama dooro qaybta kale</p>
        </div>
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12" data-testid="article-grid">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </section>
  );
}
