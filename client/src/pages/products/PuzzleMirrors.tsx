import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Product } from "@shared/schema";
import { makePhoneCall } from "@/lib/phone";
import { Phone, Puzzle, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function PuzzleMirrors() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/category/puzzle-mirrors"],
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
              <Puzzle className="text-primary text-6xl mb-4" />
            </div>
            
            <h1 className="text-4xl font-bold gradient-text mb-4">آینه پازل</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              آینه های پازل با طراحی منحصر به فرد و کیفیت بالا. این محصولات با ترکیب قطعات مختلف آینه، 
              زیبایی خاصی به فضای شما می‌بخشند و برای فضاهای مسکونی و تجاری مناسب هستند.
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
                  data-testid={`puzzle-mirror-${product.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Puzzle className="text-muted-foreground text-6xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">محصولی یافت نشد</h3>
              <p className="text-muted-foreground mb-6">
                در حال حاضر محصولی در این دسته بندی موجود نیست.
              </p>
            </div>
          )}

          {/* Features */}
          <div className="bg-card rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">ویژگی های آینه پازل</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Puzzle className="text-primary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">طراحی منحصر به فرد</h3>
                <p className="text-muted-foreground text-sm">
                  هر آینه پازل با طرح خاص و منحصر به فرد ساخته می‌شود
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="text-accent-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">کیفیت بالا</h3>
                <p className="text-muted-foreground text-sm">
                  استفاده از بهترین مواد و تکنیک های مدرن ساخت
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <ArrowRight className="text-secondary-foreground text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">نصب تخصصی</h3>
                <p className="text-muted-foreground text-sm">
                  نصب رایگان توسط تیم متخصص و با ضمانت کامل
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">آماده سفارش آینه پازل هستید؟</h2>
            <p className="text-muted-foreground mb-6">
              برای مشاوره رایگان و دریافت قیمت با ما تماس بگیرید
            </p>
            <Button
              onClick={() => makePhoneCall()}
              className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-glow transition-all"
              data-testid="puzzle-mirrors-order-button"
            >
              <Phone className="ml-2 h-5 w-5" />
              ثبت سفارش آینه پازل
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
