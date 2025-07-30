import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Trash2, Edit, Plus } from "lucide-react";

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
  category?: { name: string };
}

interface Category {
  id: string;
  name: string;
  description: string;
}

interface Order {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  note: string;
  status: string;
  total_amount: number;
  created_at: string;
  order_items: Array<{
    quantity: number;
    price: number;
    product: { name: string };
  }>;
}

export const Admin = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const [productForm, setProductForm] = useState({
    id: "",
    name: "",
    description: "",
    short_description: "",
    price: "",
    image_url: "",
    category_id: "",
    is_featured: false,
    is_active: true,
  });

  const [categoryForm, setCategoryForm] = useState({
    id: "",
    name: "",
    description: "",
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      
      const [productsRes, categoriesRes, ordersRes] = await Promise.all([
        supabase.from("products").select("*, category:categories(name)").order("name"),
        supabase.from("categories").select("*").order("name"),
        supabase.from("orders").select(`
          *,
          order_items(quantity, price, product:products(name))
        `).order("created_at", { ascending: false })
      ]);

      if (productsRes.error) throw productsRes.error;
      if (categoriesRes.error) throw categoriesRes.error;
      if (ordersRes.error) throw ordersRes.error;

      setProducts(productsRes.data || []);
      setCategories(categoriesRes.data || []);
      setOrders(ordersRes.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast({
        title: "Error",
        description: "Failed to load admin data. You may need admin access.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const productData = {
        name: productForm.name,
        description: productForm.description,
        short_description: productForm.short_description,
        price: parseFloat(productForm.price),
        image_url: productForm.image_url,
        category_id: productForm.category_id || null,
        is_featured: productForm.is_featured,
        is_active: productForm.is_active,
      };

      if (productForm.id) {
        const { error } = await supabase
          .from("products")
          .update(productData)
          .eq("id", productForm.id);
        if (error) throw error;
        toast({ title: "Product updated successfully" });
      } else {
        const { error } = await supabase
          .from("products")
          .insert(productData);
        if (error) throw error;
        toast({ title: "Product created successfully" });
      }

      setProductForm({
        id: "",
        name: "",
        description: "",
        short_description: "",
        price: "",
        image_url: "",
        category_id: "",
        is_featured: false,
        is_active: true,
      });
      fetchData();
    } catch (error) {
      console.error("Error saving product:", error);
      toast({
        title: "Error",
        description: "Failed to save product",
        variant: "destructive",
      });
    }
  };

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const categoryData = {
        name: categoryForm.name,
        description: categoryForm.description,
      };

      if (categoryForm.id) {
        const { error } = await supabase
          .from("categories")
          .update(categoryData)
          .eq("id", categoryForm.id);
        if (error) throw error;
        toast({ title: "Category updated successfully" });
      } else {
        const { error } = await supabase
          .from("categories")
          .insert(categoryData);
        if (error) throw error;
        toast({ title: "Category created successfully" });
      }

      setCategoryForm({ id: "", name: "", description: "" });
      fetchData();
    } catch (error) {
      console.error("Error saving category:", error);
      toast({
        title: "Error",
        description: "Failed to save category",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-primary mb-8">Admin Panel</h1>
      
      <Tabs defaultValue="products" className="space-y-6">
        <TabsList>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
        </TabsList>

        <TabsContent value="products">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Product Form */}
            <Card>
              <CardHeader>
                <CardTitle>{productForm.id ? "Edit Product" : "Add New Product"}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleProductSubmit} className="space-y-4">
                  <Input
                    placeholder="Product Name"
                    value={productForm.name}
                    onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                    required
                  />
                  <Input
                    placeholder="Short Description"
                    value={productForm.short_description}
                    onChange={(e) => setProductForm({...productForm, short_description: e.target.value})}
                    required
                  />
                  <Textarea
                    placeholder="Full Description"
                    value={productForm.description}
                    onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                  />
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="Price"
                    value={productForm.price}
                    onChange={(e) => setProductForm({...productForm, price: e.target.value})}
                    required
                  />
                  <Input
                    placeholder="Image URL"
                    value={productForm.image_url}
                    onChange={(e) => setProductForm({...productForm, image_url: e.target.value})}
                  />
                  <Select
                    value={productForm.category_id}
                    onValueChange={(value) => setProductForm({...productForm, category_id: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={productForm.is_featured}
                      onCheckedChange={(checked) => setProductForm({...productForm, is_featured: checked})}
                    />
                    <label>Featured Product</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={productForm.is_active}
                      onCheckedChange={(checked) => setProductForm({...productForm, is_active: checked})}
                    />
                    <label>Active</label>
                  </div>
                  <Button type="submit" className="w-full">
                    {productForm.id ? "Update Product" : "Add Product"}
                  </Button>
                  {productForm.id && (
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      onClick={() => setProductForm({
                        id: "", name: "", description: "", short_description: "",
                        price: "", image_url: "", category_id: "", is_featured: false, is_active: true
                      })}
                    >
                      Cancel Edit
                    </Button>
                  )}
                </form>
              </CardContent>
            </Card>

            {/* Products List */}
            <Card>
              <CardHeader>
                <CardTitle>Products ({products.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {products.map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-4 border rounded">
                      <div>
                        <h4 className="font-semibold">{product.name}</h4>
                        <p className="text-sm text-muted-foreground">${product.price}</p>
                        <div className="flex gap-2 mt-1">
                          {product.is_featured && <Badge>Featured</Badge>}
                          {!product.is_active && <Badge variant="secondary">Inactive</Badge>}
                          {product.category && <Badge variant="outline">{product.category.name}</Badge>}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setProductForm({
                            id: product.id,
                            name: product.name,
                            description: product.description,
                            short_description: product.short_description,
                            price: product.price.toString(),
                            image_url: product.image_url,
                            category_id: product.category_id,
                            is_featured: product.is_featured,
                            is_active: product.is_active,
                          })}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="categories">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Category Form */}
            <Card>
              <CardHeader>
                <CardTitle>{categoryForm.id ? "Edit Category" : "Add New Category"}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCategorySubmit} className="space-y-4">
                  <Input
                    placeholder="Category Name"
                    value={categoryForm.name}
                    onChange={(e) => setCategoryForm({...categoryForm, name: e.target.value})}
                    required
                  />
                  <Textarea
                    placeholder="Description"
                    value={categoryForm.description}
                    onChange={(e) => setCategoryForm({...categoryForm, description: e.target.value})}
                  />
                  <Button type="submit" className="w-full">
                    {categoryForm.id ? "Update Category" : "Add Category"}
                  </Button>
                  {categoryForm.id && (
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      onClick={() => setCategoryForm({ id: "", name: "", description: "" })}
                    >
                      Cancel Edit
                    </Button>
                  )}
                </form>
              </CardContent>
            </Card>

            {/* Categories List */}
            <Card>
              <CardHeader>
                <CardTitle>Categories ({categories.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center justify-between p-4 border rounded">
                      <div>
                        <h4 className="font-semibold">{category.name}</h4>
                        <p className="text-sm text-muted-foreground">{category.description}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCategoryForm({
                          id: category.id,
                          name: category.name,
                          description: category.description,
                        })}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>Orders ({orders.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-mono text-xs">{order.id.slice(0, 8)}...</TableCell>
                      <TableCell>{order.full_name}</TableCell>
                      <TableCell>{order.email}</TableCell>
                      <TableCell>${order.total_amount}</TableCell>
                      <TableCell>
                        <Badge variant={order.status === 'pending' ? 'secondary' : 'default'}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(order.created_at).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};