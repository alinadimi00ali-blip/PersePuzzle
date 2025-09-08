import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Product } from "@shared/schema";
import { makePhoneCall } from "@/lib/phone";
import { Phone, Square, ArrowRight, Palette, Shield, Ruler } from "lucide-react";
import { Link } from "wouter";

export default function ConsoleFframes() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/category/console-frames"],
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
              <Square className="text-primary text-6xl mb-4" />
            </div>
            
            <h1 className="text-4xl font-bold gradient-text mb-4">شاسی کنسول</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              قاب های زیبا و مقاوم برای آینه ها. شاسی های کنسول ما با طراحی کلاسیک و مدرن، 
              زیبایی آینه های شما را دوچندان می‌کنند. ساخته شده از بهترین مواد و با کیفیت بالا.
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
                  data-testid={`console-frame-${product.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Square className="text-muted-foreground text-6xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">محصولی یافت نشد</h3>
              <p className="text-muted-foreground mb-6">
                در حال حاضر محصولی در این دسته بندی موجود نیست.
              </p>
            </div>
          )}

          {/* Features */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">ویژگی های شاسی کنسول</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Palette className="text-primary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">طراحی کلاسیک و مدرن</h3>
                <p className="text-muted-foreground text-sm">
                  انواع طرح های کلاسیک و مدرن متناسب با هر سبک دکوراسیون
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-accent-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">مقاومت بالا</h3>
                <p className="text-muted-foreground text-sm">
                  ساخته شده از مواد مقاوم و با کیفیت برای استفاده طولانی مدت
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Ruler className="text-secondary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">اندازه های متنوع</h3>
                <p className="text-muted-foreground text-sm">
                  امکان سفارش در ابعاد مختلف و سفارشی سازی کامل
                </p>
              </div>
            </div>
          </div>

          {/* Materials */}
          <div className="bg-background border border-border rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">انواع مواد شاسی</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-primary">شاسی چوبی</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• چوب طبیعی با کیفیت بالا</li>
                  <li>• روکش های مختلف</li>
                  <li>• طراحی کلاسیک</li>
                  <li>• قابلیت رنگ آمیزی</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 text-accent">شاسی فلزی</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• آلومینیوم و استیل</li>
                  <li>• مقاومت در برابر خوردگی</li>
                  <li>• طراحی مدرن</li>
                  <li>• وزن سبک</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">آماده سفارش شاسی کنسول هستید؟</h2>
            <p className="text-muted-foreground mb-6">
              برای مشاوره رایگان و دریافت قیمت با ما تماس بگیرید
            </p>
            <Button
              onClick={() => makePhoneCall()}
              className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-glow transition-all"
              data-testid="console-frames-order-button"
            >
              <Phone className="ml-2 h-5 w-5" />
              ثبت سفارش شاسی کنسول
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
