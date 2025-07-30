import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Product {
  id: string;
  name: string;
  description: string;
  short_description: string;
  price: number;
  image_url: string;
  category_id: string;
  is_featured: boolean;
  is_active: boolean;
  category?: {
    id: string;
    name: string;
  };
}

interface Category {
  id: string;
  name: string;
  description: string;
}

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from("products")
        .select(`
          *,
          category:categories(id, name)
        `)
        .eq("is_active", true)
        .order("name");

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast({
        title: "Error",
        description: "Failed to load products",
        variant: "destructive",
      });
    }
  };

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("name");

      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast({
        title: "Error",
        description: "Failed to load categories",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchProducts(), fetchCategories()]);
      setLoading(false);
    };
    
    loadData();
  }, []);

  const getFeaturedProducts = () => {
    return products.filter(product => product.is_featured);
  };

  const getProductsByCategory = (categoryId: string | null) => {
    if (!categoryId) return products;
    return products.filter(product => product.category_id === categoryId);
  };

  const searchProducts = (query: string) => {
    if (!query) return products;
    const lowercaseQuery = query.toLowerCase();
    return products.filter(product =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.short_description.toLowerCase().includes(lowercaseQuery) ||
      product.category?.name.toLowerCase().includes(lowercaseQuery)
    );
  };

  return {
    products,
    categories,
    loading,
    getFeaturedProducts,
    getProductsByCategory,
    searchProducts,
    refetch: () => {
      fetchProducts();
      fetchCategories();
    },
  };
};