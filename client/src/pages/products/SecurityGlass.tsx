import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Product } from "@shared/schema";
import { makePhoneCall } from "@/lib/phone";
import { Phone, Shield, ArrowRight, Lock, Zap, AlertTriangle } from "lucide-react";
import { Link } from "wouter";

export default function SecurityGlass() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/category/security-glass"],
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
              <Shield className="text-primary text-6xl mb-4" />
            </div>
            
            <h1 className="text-4xl font-bold gradient-text mb-4">شیشه سکوریت</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              شیشه های ایمنی با مقاومت بالا. شیشه سکوریت با فرآیند حرارتی خاص، مقاومت بسیار بالایی 
              در برابر ضربه دارد و در صورت شکست، به قطعات کوچک و بی خطر تبدیل می‌شود. مناسب برای فضاهای تجاری و مسکونی.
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
                  data-testid={`security-glass-${product.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Shield className="text-muted-foreground text-6xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">محصولی یافت نشد</h3>
              <p className="text-muted-foreground mb-6">
                در حال حاضر محصولی در این دسته بندی موجود نیست.
              </p>
            </div>
          )}

          {/* Features */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">ویژگی های شیشه سکوریت</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-primary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">مقاومت بالا</h3>
                <p className="text-muted-foreground text-sm">
                  مقاومت ۵ تا ۶ برابر بیشتر از شیشه معمولی
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="text-accent-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">ایمنی بالا</h3>
                <p className="text-muted-foreground text-sm">
                  شکست ایمن به قطعات کوچک و بی خطر
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="text-secondary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">مقاوم در برابر حرارت</h3>
                <p className="text-muted-foreground text-sm">
                  تحمل تغییرات دمایی شدید
                </p>
              </div>
            </div>
          </div>

          {/* Types */}
          <div className="bg-background border border-border rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">انواع شیشه سکوریت</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-primary">سکوریت شفاف</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• شفافیت کامل</li>
                  <li>• مناسب برای پنجره ها</li>
                  <li>• کاربرد عمومی</li>
                  <li>• قیمت اقتصادی</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 text-accent">سکوریت رنگی</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• انواع رنگ های مختلف</li>
                  <li>• کنترل نور</li>
                  <li>• زیبایی بیشتر</li>
                  <li>• حریم شخصی</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Applications */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">کاربردهای شیشه سکوریت</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-background rounded-lg">
                <AlertTriangle className="text-primary mx-auto mb-2 h-6 w-6" />
                <h3 className="font-semibold text-sm">درب های شیشه ای</h3>
              </div>
              <div className="text-center p-4 bg-background rounded-lg">
                <Shield className="text-accent mx-auto mb-2 h-6 w-6" />
                <h3 className="font-semibold text-sm">پارتیشن اداری</h3>
              </div>
              <div className="text-center p-4 bg-background rounded-lg">
                <Lock className="text-secondary mx-auto mb-2 h-6 w-6" />
                <h3 className="font-semibold text-sm">ویترین مغازه</h3>
              </div>
              <div className="text-center p-4 bg-background rounded-lg">
                <Zap className="text-primary mx-auto mb-2 h-6 w-6" />
                <h3 className="font-semibold text-sm">بالکن و تراس</h3>
              </div>
            </div>
          </div>

          {/* Safety Standards */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center text-primary">استانداردهای ایمنی</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="font-semibold mb-2">استاندارد EN</h3>
                <p className="text-muted-foreground text-sm">مطابق با استانداردهای اروپایی</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">استاندارد ANSI</h3>
                <p className="text-muted-foreground text-sm">تایید شده توسط انجمن آمریکا</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">استاندارد ملی</h3>
                <p className="text-muted-foreground text-sm">مطابق با استانداردهای ایران</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">آماده سفارش شیشه سکوریت هستید؟</h2>
            <p className="text-muted-foreground mb-6">
              برای مشاوره رایگان و دریافت قیمت با ما تماس بگیرید
            </p>
            <Button
              onClick={() => makePhoneCall()}
              className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-glow transition-all"
              data-testid="security-glass-order-button"
            >
              <Phone className="ml-2 h-5 w-5" />
              ثبت سفارش شیشه سکوریت
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
