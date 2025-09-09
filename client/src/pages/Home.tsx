import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import Gallery from "@/components/Gallery";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Product, Content } from "@shared/schema";
import { makePhoneCall, formatPhoneNumber } from "@/lib/phone";
import { 
  Phone, 
  Mail, 
  Clock, 
  Puzzle, 
  Lightbulb, 
  Square, 
  Waves,
  Shield,
  Palette,
  Link as LinkIcon
} from "lucide-react";

export default function Home() {
  const [revealedElements, setRevealedElements] = useState<Set<string>>(new Set());

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: content } = useQuery<Content[]>({
    queryKey: ["/api/content"],
  });

  const getContentByKey = (key: string) => {
    return content?.find(item => item.key === key);
  };

  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.scroll-reveal');
      reveals.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        const elementId = element.id || Math.random().toString();
        
        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add('revealed');
          setRevealedElements(prev => new Set(prev).add(elementId));
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroContent = getContentByKey('hero_title');
  const phoneContent = getContentByKey('company_phone');
  const phoneNumber = phoneContent?.content || "09159127816";

  const productCategories = [
    {
      category: "puzzle-mirrors",
      title: "آینه پازل",
      description: "طراحی های منحصر به فرد با ترکیب قطعات آینه",
      icon: Puzzle,
      link: "/products/puzzle-mirrors"
    },
    {
      category: "big-light-mirrors", 
      title: "آینه بگ لایت",
      description: "آینه های روشنایی دار با LED های مدرن",
      icon: Lightbulb,
      link: "/products/big-light-mirrors"
    },
    {
      category: "console-frames",
      title: "شاسی کنسول", 
      description: "قاب های زیبا و مقاوم برای آینه ها",
      icon: Square,
      link: "/products/console-frames"
    },
    {
      category: "deformed-mirrors",
      title: "آینه دفورمه",
      description: "آینه های هنری با انعکاس منحنی",
      icon: Waves,
      link: "/products/deformed-mirrors"
    }
  ];

  const glassProducts = [
    {
      category: "double-glass",
      title: "شیشه دوجداره",
      description: "عایق صوت و حرارت",
      link: "/products/double-glass"
    },
    {
      category: "security-glass", 
      title: "شیشه سکوریت",
      description: "ایمنی بالا و مقاومت",
      link: "/products/security-glass"
    },
    {
      category: "textured-glass",
      title: "شیشه مشجر",
      description: "طرح های تزیینی",
      link: "/products/textured-glass"
    },
    {
      category: "glass-hinges",
      title: "لولا شیشه سکوریت",
      description: "متصل کننده های مقاوم",
      link: "/products/glass-hinges"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-primary rounded-full blur-3xl floating-animation"></div>
          <div className="absolute top-3/4 left-1/4 w-24 h-24 bg-accent rounded-full blur-2xl floating-animation" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="scroll-reveal" id="hero-content">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">{heroContent?.title || "آینه پازل"}</span><br />
              <span className="text-foreground">{heroContent?.description || "و شیشه های تخصصی"}</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              {heroContent?.content || "تولیدکننده انواع آینه پازل، آینه بگ لایت، شاسی کنسول و شیشه های تخصصی با کیفیت برتر و طراحی منحصر به فرد"}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                onClick={() => makePhoneCall(phoneNumber)}
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover-glow transition-all"
                data-testid="hero-order-button"
              >
                <Phone className="ml-2 h-5 w-5" />
                ثبت سفارش
              </Button>
              <Button 
                variant="outline" 
                onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
                className="border border-border px-8 py-4 rounded-lg text-lg font-semibold hover:bg-secondary transition-all"
                data-testid="hero-gallery-button"
              >
                مشاهده گالری
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 scroll-reveal" id="products-header">
            <h2 className="text-4xl font-bold mb-4 gradient-text">محصولات ما</h2>
            <p className="text-muted-foreground text-lg">انواع آینه و شیشه با کیفیت و طراحی منحصر به فرد</p>
          </div>

          {/* Main Products */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {productCategories.map((category, index) => {
              const categoryProducts = products.filter(p => p.category === category.category);
              const Icon = category.icon;
              
              return (
                <div key={category.category} className="scroll-reveal" id={`main-product-${index}`}>
                  <Link href={category.link}>
                    <Card className="bg-background rounded-xl hover-glow transition-all cursor-pointer h-full">
                      <CardContent className="p-6">
                        <div className="w-full h-48 bg-muted rounded-lg mb-4 flex items-center justify-center">
                          <Icon className="text-primary text-6xl" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">{category.description}</p>
                        <p className="text-primary text-sm">{categoryProducts.length} محصول موجود</p>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Glass Products */}
          <div>
            <h3 className="text-2xl font-bold text-center mb-8 text-primary scroll-reveal" id="glass-products-title">
              محصولات شیشه ای
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {glassProducts.map((product, index) => (
                <div key={product.category} className="scroll-reveal" id={`glass-product-${index}`}>
                  <Link href={product.link}>
                    <Card className="bg-background rounded-xl hover-glow transition-all cursor-pointer h-full">
                      <CardContent className="p-4">
                        <div className="w-full h-32 bg-muted rounded-lg mb-3 flex items-center justify-center">
                          <Shield className="text-accent text-4xl" />
                        </div>
                        <h4 className="font-semibold mb-1">{product.title}</h4>
                        <p className="text-muted-foreground text-xs">{product.description}</p>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12 scroll-reveal" id="products-order">
            <Button
              onClick={() => makePhoneCall(phoneNumber)}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover-glow transition-all"
              data-testid="products-order-button"
            >
              <Phone className="ml-2 h-5 w-5" />
              ثبت سفارش محصولات
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <Gallery />

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 scroll-reveal" id="contact-header">
            <h2 className="text-4xl font-bold mb-4 gradient-text">تماس با ما</h2>
            <p className="text-muted-foreground text-lg">برای مشاوره و سفارش با ما در ارتباط باشید</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="scroll-reveal" id="contact-info">
              <div className="space-y-6">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <Phone className="text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold">شماره تماس</h4>
                    <p className="text-muted-foreground">{formatPhoneNumber(phoneNumber)}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                    <Mail className="text-accent-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold">ایمیل</h4>
                    <p className="text-muted-foreground">info@persepuzzle.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                    <Clock className="text-secondary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold">ساعات کاری</h4>
                    <p className="text-muted-foreground">شنبه تا چهارشنبه: ۸ صبح تا ۶ عصر</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="scroll-reveal" id="contact-form">
              <Card className="bg-background rounded-xl">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-6">درخواست مشاوره</h3>
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      makePhoneCall(phoneNumber);
                    }} 
                    className="space-y-4"
                  >
                    <Input
                      type="text"
                      placeholder="نام و نام خانوادگی"
                      className="bg-card border border-border text-right"
                      data-testid="contact-name-input"
                    />
                    <Input
                      type="tel"
                      placeholder="شماره تماس"
                      className="bg-card border border-border text-right"
                      data-testid="contact-phone-input"
                    />
                    <Textarea
                      placeholder="توضیحات پروژه"
                      rows={4}
                      className="bg-card border border-border text-right resize-none"
                      data-testid="contact-message-textarea"
                    />
                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover-glow transition-all"
                      data-testid="contact-submit-button"
                    >
                      تماس با ما
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
