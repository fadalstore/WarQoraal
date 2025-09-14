import { type Article, type InsertArticle } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<any | undefined>;
  getUserByUsername(username: string): Promise<any | undefined>;
  createUser(user: any): Promise<any>;
  
  // Article operations
  getAllArticles(): Promise<Article[]>;
  getArticleById(id: string): Promise<Article | undefined>;
  getArticlesByCategory(category: string): Promise<Article[]>;
  searchArticles(query: string): Promise<Article[]>;
  createArticle(article: InsertArticle): Promise<Article>;
  incrementViews(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, any>;
  private articles: Map<string, Article>;

  constructor() {
    this.users = new Map();
    this.articles = new Map();
    
    // Initialize with some sample articles
    this.initializeSampleArticles();
  }

  private async initializeSampleArticles() {
    const sampleArticles: InsertArticle[] = [
      {
        title: "Horumarinta Cusub ee Magaalada Muqdisho: Dhismayaal Casri ah oo la Bilaabay",
        excerpt: "Magaalada Muqdisho waxaa laga bilaabay dhismayaal casri ah oo ay ka mid yihiin rugyo caafimaad, iskuulo, iyo goobo ganacsato. Mashruucan wuxuu qeyb ka yahay qorshaha horumarinta dhaqaalaha dalka.",
        content: "Magaalada Muqdisho waxaa laga bilaabay dhismayaal casri ah oo ay ka mid yihiin rugyo caafimaad, iskuulo, iyo goobo ganacsato. Mashruucan wuxuu qeyb ka yahay qorshaha horumarinta dhaqaalaha dalka. Wasiirka Qorshaynta ayaa sheegay in mashruucan uu yahay mid muhiim ah oo ay ka faa'iidaysan doonaan dadka degaanka.",
        category: "degaan",
        author: "Mohamed Ali",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
      },
      {
        title: "Kooxda Qaranka Somalia oo Guul Weyn ku Gaartay Tartanka Ciyaaraha Afrika",
        excerpt: "Kooxda kubadda cagta ee qaranka Somalia ayaa maanta guul weyn ku gaartay tartanka ciyaaraha qaaradda Afrika, iyagoo ka adkaatay kooxda dalka Jabuuti...",
        content: "Kooxda kubadda cagta ee qaranka Somalia ayaa maanta guul weyn ku gaartay tartanka ciyaaraha qaaradda Afrika, iyagoo ka adkaatay kooxda dalka Jabuuti. Ciyaartani waxay ka dhacday garoonka kubadda cagta ee magaalada Muqdisho, waxaana ka qayb galay dad badan oo taageeray kooxda qaranka.",
        category: "ciyaaraha",
        author: "Ahmed Hassan",
        imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
      },
      {
        title: "Shirkad Cusub oo Teknoolajiyadda Makhatuumada ah Somalia ku Bilaabaysa",
        excerpt: "Shirkad cusub oo ay leeyihiin dhalinyaro Soomaali ah ayaa bilaabaysa mashruuc ballaaran oo ku saabsan horumarinta teknoolajiyada makhatuumada ah...",
        content: "Shirkad cusub oo ay leeyihiin dhalinyaro Soomaali ah ayaa bilaabaysa mashruuc ballaaran oo ku saabsan horumarinta teknoolajiyada makhatuumada ah. Mashruucan waxaa loola doonayaa in lagu horumarinta adeegyada digitaalka ah ee bulshada Soomaaliyeed.",
        category: "tiknooloji",
        author: "Farah Omar",
        imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
      },
      {
        title: "Golaha Wasiirrada oo Ansixiyay Qorshaha Horumarinta Dhaqaalaha Dalka",
        excerpt: "Golaha wasiirrada dowladda federaalka Somalia ayaa shalay ansixiyay qorshe ballaaran oo loogu talagalay horumarinta dhaqaalaha dalka...",
        content: "Golaha wasiirrada dowladda federaalka Somalia ayaa shalay ansixiyay qorshe ballaaran oo loogu talagalay horumarinta dhaqaalaha dalka. Qorshahan wuxuu ka kooban yahay dhowr qodob oo muhiim ah oo ay ka mid yihiin horumarinta wershadaha iyo ganacsiga gudaha.",
        category: "siyaasad",
        author: "Sahra Abdullahi",
        imageUrl: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
      }
    ];

    for (const article of sampleArticles) {
      await this.createArticle(article);
    }
  }

  async getUser(id: string): Promise<any | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<any | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: any): Promise<any> {
    const id = randomUUID();
    const user: any = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllArticles(): Promise<Article[]> {
    return Array.from(this.articles.values()).sort(
      (a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime()
    );
  }

  async getArticleById(id: string): Promise<Article | undefined> {
    return this.articles.get(id);
  }

  async getArticlesByCategory(category: string): Promise<Article[]> {
    return Array.from(this.articles.values())
      .filter(article => article.category === category)
      .sort((a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime());
  }

  async searchArticles(query: string): Promise<Article[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.articles.values())
      .filter(article => 
        article.title.toLowerCase().includes(lowercaseQuery) ||
        article.excerpt.toLowerCase().includes(lowercaseQuery) ||
        article.content.toLowerCase().includes(lowercaseQuery)
      )
      .sort((a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime());
  }

  async createArticle(insertArticle: InsertArticle): Promise<Article> {
    const id = randomUUID();
    const article: Article = {
      ...insertArticle,
      id,
      views: 0,
      publishedAt: new Date(),
      imageUrl: insertArticle.imageUrl || null,
    };
    this.articles.set(id, article);
    return article;
  }

  async incrementViews(id: string): Promise<void> {
    const article = this.articles.get(id);
    if (article) {
      article.views = (article.views || 0) + 1;
      this.articles.set(id, article);
    }
  }
}

export const storage = new MemStorage();
