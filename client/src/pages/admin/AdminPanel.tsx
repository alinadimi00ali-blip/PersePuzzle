import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Edit, Plus, Upload, LogOut } from "lucide-react";
import { Product, GalleryItem, Content } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function AdminPanel() {
  const { user, login, logout, isAuthenticated, isLoginPending, loginError } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });

  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    category: "",
    image: "",
    features: [""],
  });

  const [newGalleryItem, setNewGalleryItem] = useState({
    title: "",
    description: "",
    image: "",
    category: "",
    projectType: "",
  });

  const [newContent, setNewContent] = useState({
    key: "",
    title: "",
    description: "",
    content: "",
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      window.location.href = "/";
    }
  }, [isAuthenticated]);

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
    enabled: isAuthenticated,
  });

  const { data: galleryItems = [] } = useQuery<GalleryItem[]>({
    queryKey: ["/api/gallery"],
    enabled: isAuthenticated,
  });

  const { data: content = [] } = useQuery<Content[]>({
    queryKey: ["/api/content"],
    enabled: isAuthenticated,
  });

  const createProductMutation = useMutation({
    mutationFn: async (product: any) => {
      const response = await apiRequest("POST", "/api/products", product);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({ title: "محصول با موفقیت اضافه شد" });
      setNewProduct({
        name: "",
        description: "",
        category: "",
        image: "",
        features: [""],
      });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({ title: "محصول حذف شد" });
    },
  });

  const createGalleryItemMutation = useMutation({
    mutationFn: async (item: any) => {
      const response = await apiRequest("POST", "/api/gallery", item);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({ title: "آیتم گالری اضافه شد" });
      setNewGalleryItem({
        title: "",
        description: "",
        image: "",
        category: "",
        projectType: "",
      });
    },
  });

  const deleteGalleryItemMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/gallery/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({ title: "آیتم گالری حذف شد" });
    },
  });

  const updateContentMutation = useMutation({
    mutationFn: async (content: any) => {
      const response = await apiRequest("POST", "/api/content", content);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content"] });
      toast({ title: "محتوا بروزرسانی شد" });
    },
  });

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = "/";
    } catch (error) {
      toast({
        variant: "destructive",
        title: "خطا در خروج",
      });
    }
  };

  const addFeature = () => {
    setNewProduct(prev => ({
      ...prev,
      features: [...prev.features, ""]
    }));
  };

  const updateFeature = (index: number, value: string) => {
    setNewProduct(prev => ({
      ...prev,
      features: prev.features.map((feature, i) => i === index ? value : feature)
    }));
  };

  const removeFeature = (index: number) => {
    setNewProduct(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(loginForm);
      toast({ title: "ورود موفقیت‌آمیز" });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "خطا در ورود",
        description: error?.message || "اطلاعات ورود نادرست است"
      });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-8" dir="rtl">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl gradient-text">ورود به پنل مدیریت</CardTitle>
            <p className="text-muted-foreground">Persepuzzle Admin Panel</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="username">نام کاربری</Label>
                <Input
                  id="username"
                  type="email"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, username: e.target.value }))}
                  placeholder="mohamadnadimi84@gmail.com"
                  className="text-right"
                  data-testid="login-username-input"
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">رمز عبور</Label>
                <Input
                  id="password"
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Akliir"
                  className="text-right"
                  data-testid="login-password-input"
                  required
                />
              </div>
              {loginError && (
                <p className="text-sm text-destructive text-center">
                  اطلاعات ورود نادرست است
                </p>
              )}
              <Button
                type="submit"
                className="w-full"
                disabled={isLoginPending}
                data-testid="login-submit-button"
              >
                {isLoginPending ? "در حال ورود..." : "ورود"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-8" dir="rtl">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold gradient-text">پنل مدیریت Persepuzzle</h1>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">خوش آمدید، {user?.username}</span>
            <Button
              onClick={handleLogout}
              variant="destructive"
              data-testid="admin-logout-button"
            >
              <LogOut className="h-4 w-4 ml-2" />
              خروج
            </Button>
          </div>
        </div>

        <Tabs defaultValue="products" className="w-full" dir="rtl">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">مدیریت محصولات</TabsTrigger>
            <TabsTrigger value="gallery">مدیریت گالری</TabsTrigger>
            <TabsTrigger value="content">مدیریت محتوا</TabsTrigger>
          </TabsList>

          {/* Products Management */}
          <TabsContent value="products" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>اضافه کردن محصول جدید</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>نام محصول</Label>
                    <Input
                      value={newProduct.name}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                      className="text-right"
                      data-testid="product-name-input"
                    />
                  </div>
                  <div>
                    <Label>دسته بندی</Label>
                    <Select
                      value={newProduct.category}
                      onValueChange={(value) => setNewProduct(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger data-testid="product-category-select">
                        <SelectValue placeholder="انتخاب دسته بندی" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="puzzle-mirrors">آینه پازل</SelectItem>
                        <SelectItem value="big-light-mirrors">آینه بگ لایت</SelectItem>
                        <SelectItem value="console-frames">شاسی کنسول</SelectItem>
                        <SelectItem value="deformed-mirrors">آینه دفورمه</SelectItem>
                        <SelectItem value="double-glass">شیشه دوجداره</SelectItem>
                        <SelectItem value="security-glass">شیشه سکوریت</SelectItem>
                        <SelectItem value="textured-glass">شیشه مشجر</SelectItem>
                        <SelectItem value="glass-hinges">لولا شیشه سکوریت</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label>توضیحات</Label>
                  <Textarea
                    value={newProduct.description}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                    className="text-right"
                    rows={3}
                    data-testid="product-description-input"
                  />
                </div>
                
                <div>
                  <Label>لینک تصویر</Label>
                  <Input
                    value={newProduct.image}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, image: e.target.value }))}
                    placeholder="https://example.com/image.jpg"
                    className="text-right"
                    data-testid="product-image-input"
                  />
                </div>

                <div>
                  <Label>ویژگی ها</Label>
                  {newProduct.features.map((feature, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <Input
                        value={feature}
                        onChange={(e) => updateFeature(index, e.target.value)}
                        className="text-right"
                        data-testid={`product-feature-${index}`}
                      />
                      {newProduct.features.length > 1 && (
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() => removeFeature(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addFeature}
                    className="mt-2"
                  >
                    <Plus className="h-4 w-4 ml-2" />
                    اضافه کردن ویژگی
                  </Button>
                </div>

                <Button
                  onClick={() => createProductMutation.mutate({
                    ...newProduct,
                    features: newProduct.features.filter(f => f.trim()),
                    isActive: true,
                  })}
                  disabled={createProductMutation.isPending}
                  className="w-full"
                  data-testid="create-product-button"
                >
                  {createProductMutation.isPending ? "در حال اضافه کردن..." : "اضافه کردن محصول"}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>محصولات موجود</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {products.map((product) => (
                    <Card key={product.id} className="relative">
                      <CardContent className="p-4">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-32 object-cover rounded-lg mb-2"
                        />
                        <h3 className="font-semibold">{product.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                        <Button
                          onClick={() => deleteProductMutation.mutate(product.id)}
                          variant="destructive"
                          size="sm"
                          className="mt-2 w-full"
                          data-testid={`delete-product-${product.id}`}
                        >
                          <Trash2 className="h-4 w-4 ml-2" />
                          حذف
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Gallery Management */}
          <TabsContent value="gallery" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>اضافه کردن تصویر به گالری</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>عنوان</Label>
                    <Input
                      value={newGalleryItem.title}
                      onChange={(e) => setNewGalleryItem(prev => ({ ...prev, title: e.target.value }))}
                      className="text-right"
                      data-testid="gallery-title-input"
                    />
                  </div>
                  <div>
                    <Label>دسته بندی</Label>
                    <Input
                      value={newGalleryItem.category}
                      onChange={(e) => setNewGalleryItem(prev => ({ ...prev, category: e.target.value }))}
                      className="text-right"
                      data-testid="gallery-category-input"
                    />
                  </div>
                </div>
                
                <div>
                  <Label>توضیحات</Label>
                  <Input
                    value={newGalleryItem.description || ""}
                    onChange={(e) => setNewGalleryItem(prev => ({ ...prev, description: e.target.value }))}
                    className="text-right"
                    data-testid="gallery-description-input"
                  />
                </div>
                
                <div>
                  <Label>لینک تصویر</Label>
                  <Input
                    value={newGalleryItem.image}
                    onChange={(e) => setNewGalleryItem(prev => ({ ...prev, image: e.target.value }))}
                    placeholder="https://example.com/image.jpg"
                    className="text-right"
                    data-testid="gallery-image-input"
                  />
                </div>

                <div>
                  <Label>نوع پروژه</Label>
                  <Select
                    value={newGalleryItem.projectType}
                    onValueChange={(value) => setNewGalleryItem(prev => ({ ...prev, projectType: value }))}
                  >
                    <SelectTrigger data-testid="gallery-project-type-select">
                      <SelectValue placeholder="انتخاب نوع پروژه" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="residential">مسکونی</SelectItem>
                      <SelectItem value="commercial">تجاری</SelectItem>
                      <SelectItem value="industrial">صنعتی</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={() => createGalleryItemMutation.mutate({
                    ...newGalleryItem,
                    isActive: true,
                  })}
                  disabled={createGalleryItemMutation.isPending}
                  className="w-full"
                  data-testid="create-gallery-item-button"
                >
                  {createGalleryItemMutation.isPending ? "در حال اضافه کردن..." : "اضافه کردن به گالری"}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>آیتم های گالری</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {galleryItems.map((item) => (
                    <Card key={item.id}>
                      <CardContent className="p-4">
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-full h-32 object-cover rounded-lg mb-2"
                        />
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                        <Button
                          onClick={() => deleteGalleryItemMutation.mutate(item.id)}
                          variant="destructive"
                          size="sm"
                          className="mt-2 w-full"
                          data-testid={`delete-gallery-${item.id}`}
                        >
                          <Trash2 className="h-4 w-4 ml-2" />
                          حذف
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Content Management */}
          <TabsContent value="content" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>بروزرسانی محتوا</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>کلید محتوا</Label>
                    <Select
                      value={newContent.key}
                      onValueChange={(value) => {
                        const existingContent = content.find(c => c.key === value);
                        setNewContent({
                          key: value,
                          title: existingContent?.title || "",
                          description: existingContent?.description || "",
                          content: existingContent?.content || "",
                        });
                      }}
                    >
                      <SelectTrigger data-testid="content-key-select">
                        <SelectValue placeholder="انتخاب محتوا برای ویرایش" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hero_title">عنوان صفحه اصلی</SelectItem>
                        <SelectItem value="company_phone">شماره تماس</SelectItem>
                        <SelectItem value="about_us">درباره ما</SelectItem>
                        <SelectItem value="services">خدمات</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label>عنوان</Label>
                  <Input
                    value={newContent.title}
                    onChange={(e) => setNewContent(prev => ({ ...prev, title: e.target.value }))}
                    className="text-right"
                    data-testid="content-title-input"
                  />
                </div>
                
                <div>
                  <Label>توضیحات</Label>
                  <Input
                    value={newContent.description}
                    onChange={(e) => setNewContent(prev => ({ ...prev, description: e.target.value }))}
                    className="text-right"
                    data-testid="content-description-input"
                  />
                </div>

                <div>
                  <Label>محتوا</Label>
                  <Textarea
                    value={newContent.content}
                    onChange={(e) => setNewContent(prev => ({ ...prev, content: e.target.value }))}
                    className="text-right"
                    rows={4}
                    data-testid="content-body-input"
                  />
                </div>

                <Button
                  onClick={() => updateContentMutation.mutate(newContent)}
                  disabled={updateContentMutation.isPending || !newContent.key}
                  className="w-full"
                  data-testid="update-content-button"
                >
                  {updateContentMutation.isPending ? "در حال بروزرسانی..." : "بروزرسانی محتوا"}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>محتوای موجود</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {content.map((item) => (
                    <Card key={item.key} className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold">{item.key}</h3>
                          {item.title && <p className="text-sm font-medium">{item.title}</p>}
                          {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
                          {item.content && <p className="text-sm mt-2 line-clamp-2">{item.content}</p>}
                        </div>
                        <Button
                          onClick={() => setNewContent({
                            key: item.key,
                            title: item.title || "",
                            description: item.description || "",
                            content: item.content || "",
                          })}
                          variant="outline"
                          size="sm"
                          data-testid={`edit-content-${item.key}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
