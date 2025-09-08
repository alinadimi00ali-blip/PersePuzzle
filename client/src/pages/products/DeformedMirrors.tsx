import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Product } from "@shared/schema";
import { makePhoneCall } from "@/lib/phone";
import { Phone, Waves, ArrowRight, Palette, Sparkles, Eye } from "lucide-react";
import { Link } from "wouter";

export default function DeformedMirrors() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/category/deformed-mirrors"],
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
              <Waves className="text-accent text-6xl mb-4" />
            </div>
            
            <h1 className="text-4xl font-bold gradient-text mb-4">آینه دفورمه</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              آینه های هنری با انعکاس منحنی و طراحی خلاقانه. این آینه های منحصر به فرد با ایجاد بازتاب های 
              جالب و هنری، فضای شما را به یک گالری هنری تبدیل می‌کنند. مناسب برای فضاهای هنری و تزیینی.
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
                  data-testid={`deformed-mirror-${product.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Waves className="text-muted-foreground text-6xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">محصولی یافت نشد</h3>
              <p className="text-muted-foreground mb-6">
                در حال حاضر محصولی در این دسته بندی موجود نیست.
              </p>
            </div>
          )}

          {/* Features */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">ویژگی های آینه دفورمه</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="text-accent-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">طراحی هنری منحصر به فرد</h3>
                <p className="text-muted-foreground text-sm">
                  هر آینه با طرح و شکل خاص برای ایجاد بازتاب های جذاب
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="text-primary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">جذابیت بصری</h3>
                <p className="text-muted-foreground text-sm">
                  ایجاد حس عمق و گشادگی در فضا با انعکاس های منحنی
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Palette className="text-secondary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">تنوع در اشکال</h3>
                <p className="text-muted-foreground text-sm">
                  انواع اشکال مختلف از موجی تا هندسی و انتزاعی
                </p>
              </div>
            </div>
          </div>

          {/* Applications */}
          <div className="bg-background border border-border rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">کاربردهای آینه دفورمه</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-primary">فضاهای هنری</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• گالری ها و موزه ها</li>
                  <li>• استودیوهای هنری</li>
                  <li>• مراکز فرهنگی</li>
                  <li>• فضاهای نمایشگاهی</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 text-accent">فضاهای تجاری و مسکونی</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• کافه ها و رستوران ها</li>
                  <li>• هتل ها و لابی ها</li>
                  <li>• منازل مدرن</li>
                  <li>• دفاتر طراحی</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Types */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">انواع آینه دفورمه</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-background rounded-lg">
                <h3 className="font-semibold mb-2 text-primary">آینه موجی</h3>
                <p className="text-muted-foreground text-sm">
                  سطح موجی برای ایجاد انعکاس های منحنی
                </p>
              </div>
              <div className="text-center p-4 bg-background rounded-lg">
                <h3 className="font-semibold mb-2 text-accent">آینه مقعر</h3>
                <p className="text-muted-foreground text-sm">
                  تصاویر بزرگ تر و جذاب تر
                </p>
              </div>
              <div className="text-center p-4 bg-background rounded-lg">
                <h3 className="font-semibold mb-2 text-secondary">آینه محدب</h3>
                <p className="text-muted-foreground text-sm">
                  دید وسیع تر و پانورامیک
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-accent/10 to-primary/10 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">آماده سفارش آینه دفورمه هستید؟</h2>
            <p className="text-muted-foreground mb-6">
              برای مشاوره رایگان و دریافت قیمت با ما تماس بگیرید
            </p>
            <Button
              onClick={() => makePhoneCall()}
              className="bg-accent text-accent-foreground px-8 py-4 text-lg font-semibold hover-glow transition-all"
              data-testid="deformed-mirrors-order-button"
            >
              <Phone className="ml-2 h-5 w-5" />
              ثبت سفارش آینه دفورمه
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
