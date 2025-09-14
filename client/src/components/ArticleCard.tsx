import { Eye } from "lucide-react";
import { type Article } from "@shared/schema";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const getAuthorInitials = (author: string) => {
    return author.split(' ').map(name => name[0]).join('').toUpperCase();
  };

  const formatTimeAgo = (date: Date | string) => {
    const now = new Date();
    const articleDate = typeof date === 'string' ? new Date(date) : date;
    const diffInHours = Math.floor((now.getTime() - articleDate.getTime()) / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);
    
    if (diffInHours < 1) return "Daqiiqado kahor";
    if (diffInHours === 1) return "1 saacad kahor";
    if (diffInHours < 24) return `${diffInHours} saacadood kahor`;
    if (diffInDays === 1) return "1 maalin kahor";
    return `${diffInDays} maalin kahor`;
  };

  const getCategoryLabel = (category: string) => {
    const categoryMap: Record<string, string> = {
      siyaasad: "SIYAASAD",
      ciyaaraha: "CIYAARAHA", 
      tiknooloji: "TIKNOOLOJI",
      degaan: "DEGAAN",
      ganacsi: "GANACSI",
      waxbarasho: "WAXBARASHO"
    };
    return categoryMap[category] || category.toUpperCase();
  };

  const getCategoryColor = (category: string) => {
    const colorMap: Record<string, string> = {
      siyaasad: "bg-destructive/10 text-destructive",
      ciyaaraha: "bg-accent/10 text-accent",
      tiknooloji: "bg-primary/10 text-primary",
      degaan: "bg-secondary text-secondary-foreground",
      ganacsi: "bg-accent/10 text-accent",
      waxbarasho: "bg-primary/10 text-primary"
    };
    return colorMap[category] || "bg-secondary text-secondary-foreground";
  };

  return (
    <article 
      className="bg-card rounded-lg border border-border overflow-hidden shadow-sm article-card cursor-pointer"
      data-testid={`article-card-${article.id}`}
    >
      <img
        src={article.imageUrl || "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"}
        alt={article.title}
        className="w-full h-48 object-cover"
        data-testid={`article-image-${article.id}`}
      />
      <div className="p-6">
        <div className="flex items-center mb-3">
          <span 
            className={`text-xs font-semibold px-2 py-1 rounded ${getCategoryColor(article.category)}`}
            data-testid={`article-category-${article.id}`}
          >
            {getCategoryLabel(article.category)}
          </span>
          <span className="text-muted-foreground text-sm ml-auto" data-testid={`article-time-${article.id}`}>
            {formatTimeAgo(article.publishedAt!)}
          </span>
        </div>
        <h3 className="font-bold text-foreground mb-3 line-clamp-2" data-testid={`article-title-${article.id}`}>
          {article.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3" data-testid={`article-excerpt-${article.id}`}>
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div 
              className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-semibold mr-2"
              data-testid={`article-author-avatar-${article.id}`}
            >
              <span>{getAuthorInitials(article.author)}</span>
            </div>
            <span className="text-sm text-muted-foreground" data-testid={`article-author-${article.id}`}>
              {article.author}
            </span>
          </div>
          <div className="flex items-center text-muted-foreground text-sm">
            <Eye className="h-4 w-4 mr-1" />
            <span data-testid={`article-views-${article.id}`}>
              {article.views && article.views > 999 ? `${(article.views / 1000).toFixed(1)}k` : article.views || 0}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
