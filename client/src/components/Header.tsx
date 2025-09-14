import { useState } from "react";
import { Search, Plus, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeaderProps {
  onSearch: (query: string) => void;
  onOpenSubmissionModal: () => void;
  searchQuery: string;
}

export default function Header({ onSearch, onOpenSubmissionModal, searchQuery }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-primary" data-testid="site-title">
                  <i className="fas fa-newspaper mr-2"></i>
                  Wararka Somali
                </h1>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-foreground hover:text-primary font-medium transition-colors" data-testid="nav-home">
                Guriga
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary font-medium transition-colors" data-testid="nav-politics">
                Siyaasad
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary font-medium transition-colors" data-testid="nav-sports">
                Ciyaaraha
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary font-medium transition-colors" data-testid="nav-technology">
                Tiknooloji
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary font-medium transition-colors" data-testid="nav-local">
                Degaan
              </a>
            </nav>
            
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <Input
                  type="search"
                  placeholder="Raadi wararka..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="bg-input border border-border rounded-md pl-10 pr-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                  data-testid="search-input"
                />
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              </div>
              <Button
                onClick={onOpenSubmissionModal}
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-4 py-2 rounded-md font-medium transition-colors"
                data-testid="button-submit-article"
              >
                <Plus className="h-4 w-4 mr-1" />
                Gudbiya War
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                data-testid="button-menu"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-card border-b border-border" data-testid="mobile-nav">
          <div className="px-4 py-3">
            <div className="flex flex-col space-y-4">
              <div className="relative">
                <Input
                  type="search"
                  placeholder="Raadi wararka..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="bg-input border border-border rounded-md pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                  data-testid="search-input-mobile"
                />
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex flex-wrap gap-4">
                <a href="#" className="text-sm font-medium text-primary" data-testid="nav-home-mobile">Guriga</a>
                <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary" data-testid="nav-politics-mobile">Siyaasad</a>
                <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary" data-testid="nav-sports-mobile">Ciyaaraha</a>
                <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary" data-testid="nav-technology-mobile">Tiknooloji</a>
                <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary" data-testid="nav-local-mobile">Degaan</a>
              </div>
            </div>
          </div>
        </nav>
      )}
    </>
  );
}
