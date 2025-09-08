import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Product } from "@shared/schema";
import { makePhoneCall } from "@/lib/phone";
import { Phone, Palette, ArrowRight, Eye, Sparkles, Grid } from "lucide-react";
import { Link } from "wouter";

export default function TexturedGlass() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/category/textured-glass"],
  });

  return (
    <Layout>
      <div className="min-h-screen pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <Link href="/" className="flex items-center text-muted-foreground hover:text-primary transition-colors ml-4">
                <ArrowRight className="h-4 w-4 ml-1" />
                بازگشت به خانه
              </Link>
            </div>
            
            <div className="flex items-center justify-center mb-6">
              <Palette className="text-accent text-6xl mb-4" />
            </div>
            
            <h1 className="text-4xl font-bold gradient-text mb-4">شیشه مشجر</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              شیشه های تزیینی با طرح های مختلف. شیشه مشجر با نقوش و بافت های متنوع، 
              علاوه بر حفظ حریم شخصی، زیبایی خاصی به فضا می‌بخشد. مناسب برای کابینت، پارتیشن و تزیینات.
            </p>
          </div>

          {/* Products Grid */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">در حال بارگذاری محصولات...</p>
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  data-testid={`textured-glass-${product.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Palette className="text-muted-foreground text-6xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">محصولی یافت نشد</h3>
              <p className="text-muted-foreground mb-6">
                در حال حاضر محصولی در این دسته بندی موجود نیست.
              </p>
            </div>
          )}

          {/* Features */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">ویژگی های شیشه مشجر</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="text-accent-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">طرح های متنوع</h3>
                <p className="text-muted-foreground text-sm">
                  انواع نقوش و بافت های زیبا و مدرن
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="text-primary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">حریم شخصی</h3>
                <p className="text-muted-foreground text-sm">
                  کنترل میزان عبور نور و حفظ خصوصیت
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Grid className="text-secondary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">کاربری گسترده</h3>
                <p className="text-muted-foreground text-sm">
                  مناسب برای انواع فضاها و کاربردها
                </p>
              </div>
            </div>
          </div>

          {/* Patterns */}
          <div className="bg-background border border-border rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">انواع طرح های شیشه مشجر</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-card rounded-lg">
                <Grid className="text-primary mx-auto mb-3 h-8 w-8" />
                <h3 className="font-semibold mb-1">شطرنجی</h3>
                <p className="text-muted-foreground text-xs">طرح کلاسیک</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg">
                <Sparkles className="text-accent mx-auto mb-3 h-8 w-8" />
                <h3 className="font-semibold mb-1">ستاره ای</h3>
                <p className="text-muted-foreground text-xs">نقش درخشان</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg">
                <Eye className="text-secondary mx-auto mb-3 h-8 w-8" />
                <h3 className="font-semibold mb-1">موجی</h3>
                <p className="text-muted-foreground text-xs">بافت منحنی</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg">
                <Palette className="text-primary mx-auto mb-3 h-8 w-8" />
                <h3 className="font-semibold mb-1">گل دار</h3>
                <p className="text-muted-foreground text-xs">طرح تزیینی</p>
              </div>
            </div>
          </div>

          {/* Applications */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">کاربردهای شیشه مشجر</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-primary">فضاهای مسکونی</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• درب کابینت آشپزخانه</li>
                  <li>• پارتیشن اتاق</li>
                  <li>• درب حمام</li>
                  <li>• تزیینات دیواری</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 text-accent">فضاهای تجاری</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• اداری و شرکتی</li>
                  <li>• رستوران و کافه</li>
                  <li>• مطب و کلینیک</li>
                  <li>• مراکز خرید</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Advantages */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center text-primary">مزایای شیشه مشجر</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <h3 className="font-semibold mb-2">اقتصادی</h3>
                <p className="text-muted-foreground text-sm">قیمت مناسب و مقرون به صرفه</p>
              </div>
              <div className="text-center">
                <h3 className="font-semibold mb-2">آسان نصب</h3>
                <p className="text-muted-foreground text-sm">نصب سریع و بدون دردسر</p>
              </div>
              <div className="text-center">
                <h3 className="font-semibold mb-2">نگهداری ساده</h3>
                <p className="text-muted-foreground text-sm">تمیز کردن آسان</p>
              </div>
              <div className="text-center">
                <h3 className="font-semibold mb-2">تنوع بالا</h3>
                <p className="text-muted-foreground text-sm">طرح های متنوع</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-accent/10 to-primary/10 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">آماده سفارش شیشه مشجر هستید؟</h2>
            <p className="text-muted-foreground mb-6">
              برای مشاوره رایگان و دریافت قیمت با ما تماس بگیرید
            </p>
            <Button
              onClick={() => makePhoneCall()}
              className="bg-accent text-accent-foreground px-8 py-4 text-lg font-semibold hover-glow transition-all"
              data-testid="textured-glass-order-button"
            >
              <Phone className="ml-2 h-5 w-5" />
              ثبت سفارش شیشه مشجر
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
