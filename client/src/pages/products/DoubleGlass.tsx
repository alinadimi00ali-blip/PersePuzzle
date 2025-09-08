import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Product } from "@shared/schema";
import { makePhoneCall } from "@/lib/phone";
import { Phone, Layers, ArrowRight, Thermometer, Volume2, Shield } from "lucide-react";
import { Link } from "wouter";

export default function DoubleGlass() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/category/double-glass"],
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
              <Layers className="text-primary text-6xl mb-4" />
            </div>
            
            <h1 className="text-4xl font-bold gradient-text mb-4">شیشه دوجداره</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              شیشه های دوجداره با قابلیت عایق صوت و حرارت. این محصولات با استفاده از دو لایه شیشه و 
              فاصله هوایی بین آنها، عایق کاری بهینه را فراهم می‌کنند. مناسب برای پنجره ها، درب ها و نمای ساختمان.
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
                  data-testid={`double-glass-${product.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Layers className="text-muted-foreground text-6xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">محصولی یافت نشد</h3>
              <p className="text-muted-foreground mb-6">
                در حال حاضر محصولی در این دسته بندی موجود نیست.
              </p>
            </div>
          )}

          {/* Features */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">ویژگی های شیشه دوجداره</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Thermometer className="text-primary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">عایق حرارتی</h3>
                <p className="text-muted-foreground text-sm">
                  کاهش انتقال حرارت و صرفه جویی در مصرف انرژی
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Volume2 className="text-accent-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">عایق صوتی</h3>
                <p className="text-muted-foreground text-sm">
                  کاهش چشمگیر نفوذ صدا و ایجاد آرامش
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-secondary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">محافظت از UV</h3>
                <p className="text-muted-foreground text-sm">
                  جلوگیری از ورود اشعه مضر ماورای بنفش
                </p>
              </div>
            </div>
          </div>

          {/* Specifications */}
          <div className="bg-background border border-border rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">مشخصات فنی</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-primary">ضخامت شیشه</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• ۴ + ۱۲ + ۴ میلی متر</li>
                  <li>• ۵ + ۱۶ + ۵ میلی متر</li>
                  <li>• ۶ + ۱۲ + ۶ میلی متر</li>
                  <li>• ابعاد سفارشی</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 text-accent">گاز پر کننده</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• هوای خشک</li>
                  <li>• گاز آرگون</li>
                  <li>• گاز کریپتون</li>
                  <li>• ترکیبات ویژه</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Applications */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">کاربردهای شیشه دوجداره</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-background rounded-lg">
                <h3 className="font-semibold mb-2 text-primary">پنجره های ساختمان</h3>
                <p className="text-muted-foreground text-sm">
                  مسکونی، تجاری و اداری
                </p>
              </div>
              <div className="text-center p-4 bg-background rounded-lg">
                <h3 className="font-semibold mb-2 text-accent">نمای ساختمان</h3>
                <p className="text-muted-foreground text-sm">
                  کرتین وال و نماهای شیشه ای
                </p>
              </div>
              <div className="text-center p-4 bg-background rounded-lg">
                <h3 className="font-semibold mb-2 text-secondary">درب های شیشه ای</h3>
                <p className="text-muted-foreground text-sm">
                  ورودی و داخلی
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">آماده سفارش شیشه دوجداره هستید؟</h2>
            <p className="text-muted-foreground mb-6">
              برای مشاوره رایگان و دریافت قیمت با ما تماس بگیرید
            </p>
            <Button
              onClick={() => makePhoneCall()}
              className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-glow transition-all"
              data-testid="double-glass-order-button"
            >
              <Phone className="ml-2 h-5 w-5" />
              ثبت سفارش شیشه دوجداره
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
