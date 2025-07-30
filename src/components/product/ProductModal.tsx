import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string;
  short_description: string;
  price: number;
  image_url: string;
  category?: {
    name: string;
  };
  is_featured?: boolean;
}

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToOrder: (product: Product) => void;
}

export const ProductModal = ({ product, isOpen, onClose, onAddToOrder }: ProductModalProps) => {
  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            {product.name}
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative">
            <img
              src={product.image_url || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-64 md:h-80 object-cover rounded-lg"
            />
            {product.is_featured && (
              <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
                Featured
              </Badge>
            )}
          </div>
          
          <div className="space-y-4">
            {product.category && (
              <Badge variant="secondary">{product.category.name}</Badge>
            )}
            
            <div>
              <p className="text-3xl font-bold text-primary mb-2">${product.price}</p>
              <p className="text-muted-foreground">{product.short_description}</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Description</h4>
              <p className="text-muted-foreground leading-relaxed">
                {product.description || product.short_description}
              </p>
            </div>
            
            <Button 
              className="w-full" 
              size="lg"
              onClick={() => {
                onAddToOrder(product);
                onClose();
              }}
            >
              Add to Order
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};