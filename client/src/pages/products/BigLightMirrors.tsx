import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Product } from "@shared/schema";
import { makePhoneCall } from "@/lib/phone";
import { Phone, Lightbulb, ArrowRight, Zap, Shield, Settings } from "lucide-react";
import { Link } from "wouter";

export default function BigLightMirrors() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/category/big-light-mirrors"],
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
              <Lightbulb className="text-accent text-6xl mb-4" />
            </div>
            
            <h1 className="text-4xl font-bold gradient-text mb-4">آینه بگ لایت</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              آینه های روشنایی دار با تکنولوژی LED مدرن. این محصولات علاوه بر زیبایی، 
              نور کافی و یکنواخت برای فضاهای مختلف فراهم می‌کنند. مناسب برای حمام، سالن زیبایی و فضاهای تجاری.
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
                  data-testid={`big-light-mirror-${product.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Lightbulb className="text-muted-foreground text-6xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">محصولی یافت نشد</h3>
              <p className="text-muted-foreground mb-6">
                در حال حاضر محصولی در این دسته بندی موجود نیست.
              </p>
            </div>
          )}

          {/* Features */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">ویژگی های آینه بگ لایت</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="text-accent-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">تکنولوژی LED پیشرفته</h3>
                <p className="text-muted-foreground text-sm">
                  استفاده از LED های با کیفیت بالا و مصرف انرژی کم
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="text-primary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">قابلیت تنظیم نور</h3>
                <p className="text-muted-foreground text-sm">
                  امکان تنظیم شدت نور بر اساس نیاز و سلیقه
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-secondary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">مقاوم در برابر رطوبت</h3>
                <p className="text-muted-foreground text-sm">
                  طراحی ویژه برای استفاده در فضاهای مرطوب مانند حمام
                </p>
              </div>
            </div>
          </div>

          {/* Applications */}
          <div className="bg-background border border-border rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">کاربردهای آینه بگ لایت</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-primary">فضاهای مسکونی</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• حمام و سرویس بهداشتی</li>
                  <li>• اتاق خواب</li>
                  <li>• راهرو و ورودی</li>
                  <li>• آرایشگاه شخصی</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 text-accent">فضاهای تجاری</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• سالن های زیبایی</li>
                  <li>• هتل و مهمان سرا</li>
                  <li>• مراکز خرید</li>
                  <li>• کلینیک های زیبایی</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-accent/10 to-primary/10 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">آماده سفارش آینه بگ لایت هستید؟</h2>
            <p className="text-muted-foreground mb-6">
              برای مشاوره رایگان و دریافت قیمت با ما تماس بگیرید
            </p>
            <Button
              onClick={() => makePhoneCall()}
              className="bg-accent text-accent-foreground px-8 py-4 text-lg font-semibold hover-glow transition-all"
              data-testid="big-light-mirrors-order-button"
            >
              <Phone className="ml-2 h-5 w-5" />
              ثبت سفارش آینه بگ لایت
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
