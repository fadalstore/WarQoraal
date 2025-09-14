import { Button } from "@/components/ui/button";

interface CategoryTabsProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "all", label: "Dhammaan" },
  { id: "siyaasad", label: "Siyaasad" },
  { id: "ciyaaraha", label: "Ciyaaraha" },
  { id: "tiknooloji", label: "Tiknooloji" },
  { id: "degaan", label: "Degaan" },
  { id: "ganacsi", label: "Ganacsi" },
];

export default function CategoryTabs({ selectedCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <section className="mb-8">
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <Button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            variant={selectedCategory === category.id ? "default" : "secondary"}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              selectedCategory === category.id
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
            data-testid={`category-${category.id}`}
          >
            {category.label}
          </Button>
        ))}
      </div>
    </section>
  );
}
