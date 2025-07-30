import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Product {
  id: string;
  name: string;
  short_description: string;
  price: number;
  image_url: string;
  category?: {
    name: string;
  };
  is_featured?: boolean;
}

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onAddToOrder: (product: Product) => void;
}

export const ProductCard = ({ product, onViewDetails, onAddToOrder }: ProductCardProps) => {
  return (
    <Card className="group hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <img
            src={product.image_url || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.is_featured && (
            <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
              Featured
            </Badge>
          )}
          {product.category && (
            <Badge variant="secondary" className="absolute top-2 right-2">
              {product.category.name}
            </Badge>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-1">{product.name}</h3>
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
            {product.short_description}
          </p>
          <p className="text-2xl font-bold text-primary">${product.price}</p>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 space-x-2">
        <Button 
          variant="outline" 
          className="flex-1"
          onClick={() => onViewDetails(product)}
        >
          View Details
        </Button>
        <Button 
          className="flex-1"
          onClick={() => onAddToOrder(product)}
        >
          Add to Order
        </Button>
      </CardFooter>
    </Card>
  );
};