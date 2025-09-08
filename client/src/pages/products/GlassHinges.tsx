import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Product } from "@shared/schema";
import { makePhoneCall } from "@/lib/phone";
import { Phone, Link as LinkIcon, ArrowRight, Shield, Settings, Wrench } from "lucide-react";
import { Link } from "wouter";

export default function GlassHinges() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/category/glass-hinges"],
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
              <LinkIcon className="text-secondary text-6xl mb-4" />
            </div>
            
            <h1 className="text-4xl font-bold gradient-text mb-4">لولا شیشه سکوریت</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              لولاهای مقاوم و با کیفیت برای شیشه های سکوریت. این متصل کننده های تخصصی با طراحی دقیق، 
              اتصال محکم و ایمن بین شیشه ها را فراهم می‌کنند. مناسب برای درب های شیشه ای و پارتیشن های مدرن.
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
                  data-testid={`glass-hinge-${product.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <LinkIcon className="text-muted-foreground text-6xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">محصولی یافت نشد</h3>
              <p className="text-muted-foreground mb-6">
                در حال حاضر محصولی در این دسته بندی موجود نیست.
              </p>
            </div>
          )}

          {/* Features */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">ویژگی های لولا شیشه سکوریت</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-secondary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">مقاومت بالا</h3>
                <p className="text-muted-foreground text-sm">
                  ساخته شده از بهترین مواد ضد خوردگی
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="text-primary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">تنظیم دقیق</h3>
                <p className="text-muted-foreground text-sm">
                  قابلیت تنظیم و تعمیر آسان
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wrench className="text-accent-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">نصب آسان</h3>
                <p className="text-muted-foreground text-sm">
                  طراحی برای نصب سریع و مطمئن
                </p>
              </div>
            </div>
          </div>

          {/* Types */}
          <div className="bg-background border border-border rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">انواع لولا شیشه سکوریت</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-primary">لولا درب ورودی</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• تحمل وزن بالا</li>
                  <li>• مقاوم در برابر آب و هوا</li>
                  <li>• حرکت نرم و بدون صدا</li>
                  <li>• گارانتی طولانی مدت</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 text-accent">لولا پارتیشن</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• طراحی ظریف و زیبا</li>
                  <li>• باز شدن ۱۸۰ درجه</li>
                  <li>• نصب دیواری و سقفی</li>
                  <li>• سازگار با شیشه های مختلف</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Technical Specs */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">مشخصات فنی</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-background rounded-lg">
                <h3 className="font-semibold mb-2 text-primary">جنس</h3>
                <p className="text-muted-foreground text-sm">
                  استیل ضد زنگ ۳۱۶ و آلومینیوم
                </p>
              </div>
              <div className="text-center p-4 bg-background rounded-lg">
                <h3 className="font-semibold mb-2 text-accent">ضخامت شیشه</h3>
                <p className="text-muted-foreground text-sm">
                  ۸ تا ۱۲ میلی متر
                </p>
              </div>
              <div className="text-center p-4 bg-background rounded-lg">
                <h3 className="font-semibold mb-2 text-secondary">تحمل وزن</h3>
                <p className="text-muted-foreground text-sm">
                  تا ۸۰ کیلوگرم
                </p>
              </div>
            </div>
          </div>

          {/* Applications */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center text-primary">کاربردهای لولا شیشه سکوریت</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-white rounded-lg">
                <LinkIcon className="text-primary mx-auto mb-2 h-6 w-6" />
                <h3 className="font-semibold text-sm">درب ورودی</h3>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <Shield className="text-accent mx-auto mb-2 h-6 w-6" />
                <h3 className="font-semibold text-sm">درب حمام</h3>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <Settings className="text-secondary mx-auto mb-2 h-6 w-6" />
                <h3 className="font-semibold text-sm">پارتیشن اداری</h3>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <Wrench className="text-primary mx-auto mb-2 h-6 w-6" />
                <h3 className="font-semibold text-sm">کابینت شیشه ای</h3>
              </div>
            </div>
          </div>

          {/* Installation */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">خدمات نصب</h2>
            <div className="text-center mb-6">
              <p className="text-muted-foreground max-w-2xl mx-auto">
                تیم متخصص ما آماده ارائه خدمات نصب تخصصی لولاهای شیشه سکوریت با بالاترین کیفیت و دقت است.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary-foreground font-bold">۱</span>
                </div>
                <h3 className="font-semibold mb-2">بررسی و اندازه گیری</h3>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-accent-foreground font-bold">۲</span>
                </div>
                <h3 className="font-semibold mb-2">نصب تخصصی</h3>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-secondary-foreground font-bold">۳</span>
                </div>
                <h3 className="font-semibold mb-2">تست و تنظیم</h3>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-secondary/10 to-primary/10 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">آماده سفارش لولا شیشه سکوریت هستید؟</h2>
            <p className="text-muted-foreground mb-6">
              برای مشاوره رایگان و دریافت قیمت با ما تماس بگیرید
            </p>
            <Button
              onClick={() => makePhoneCall()}
              className="bg-secondary text-secondary-foreground px-8 py-4 text-lg font-semibold hover-glow transition-all"
              data-testid="glass-hinges-order-button"
            >
              <Phone className="ml-2 h-5 w-5" />
              ثبت سفارش لولا شیشه سکوریت
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
