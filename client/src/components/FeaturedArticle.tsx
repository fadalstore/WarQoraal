import { ArrowRight } from "lucide-react";
import { type Article } from "@shared/schema";

interface FeaturedArticleProps {
  article: Article;
}

export default function FeaturedArticle({ article }: FeaturedArticleProps) {
  const getAuthorInitials = (author: string) => {
    return author.split(' ').map(name => name[0]).join('').toUpperCase();
  };

  const formatTimeAgo = (date: Date | string) => {
    const now = new Date();
    const articleDate = typeof date === 'string' ? new Date(date) : date;
    const diffInHours = Math.floor((now.getTime() - articleDate.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Daqiiqado kahor";
    if (diffInHours === 1) return "1 saacad kahor";
    return `${diffInHours} saacadood kahor`;
  };

  return (
    <section className="mb-12">
      <div className="bg-card rounded-lg border border-border overflow-hidden shadow-lg">
        <div className="md:flex">
          <div className="md:w-1/2">
            <img
              src={article.imageUrl || "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"}
              alt={article.title}
              className="w-full h-64 md:h-full object-cover"
              data-testid="featured-article-image"
            />
          </div>
          <div className="md:w-1/2 p-6 flex flex-col justify-center">
            <div className="flex items-center mb-4">
              <span className="bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full mr-3" data-testid="featured-article-badge">
                MUHIIM
              </span>
              <span className="text-muted-foreground text-sm" data-testid="featured-article-time">
                {formatTimeAgo(article.publishedAt!)}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight" data-testid="featured-article-title">
              {article.title}
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed" data-testid="featured-article-excerpt">
              {article.excerpt}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold mr-3" data-testid="featured-article-author-avatar">
                  <span>{getAuthorInitials(article.author)}</span>
                </div>
                <div>
                  <p className="font-medium text-foreground" data-testid="featured-article-author">{article.author}</p>
                  <p className="text-sm text-muted-foreground">Wariye Degaan</p>
                </div>
              </div>
              <button className="text-primary hover:text-primary/80 font-medium transition-colors" data-testid="button-read-full">
                Akhriso dhammaan <ArrowRight className="inline ml-1 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
