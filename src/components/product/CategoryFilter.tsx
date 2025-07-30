import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Category {
  id: string;
  name: string;
}

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string | null;
  onCategorySelect: (categoryId: string | null) => void;
  productCounts?: Record<string, number>;
}

export const CategoryFilter = ({ 
  categories, 
  selectedCategory, 
  onCategorySelect,
  productCounts = {}
}: CategoryFilterProps) => {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">Categories</h3>
      <div className="space-y-2">
        <Button
          variant={selectedCategory === null ? "default" : "ghost"}
          className="w-full justify-start"
          onClick={() => onCategorySelect(null)}
        >
          All Products
          {productCounts.total && (
            <Badge variant="secondary" className="ml-auto">
              {productCounts.total}
            </Badge>
          )}
        </Button>
        
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "ghost"}
            className="w-full justify-start"
            onClick={() => onCategorySelect(category.id)}
          >
            {category.name}
            {productCounts[category.id] && (
              <Badge variant="secondary" className="ml-auto">
                {productCounts[category.id]}
              </Badge>
            )}
          </Button>
        ))}
      </div>
    </div>
  );
};