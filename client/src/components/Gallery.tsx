import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { GalleryItem } from "@shared/schema";
import { makePhoneCall } from "@/lib/phone";
import { Phone, X } from "lucide-react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [revealedItems, setRevealedItems] = useState<Set<number>>(new Set());

  const { data: galleryItems = [], isLoading } = useQuery<GalleryItem[]>({
    queryKey: ["/api/gallery"],
  });

  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.gallery-reveal');
      reveals.forEach((element, index) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
          setRevealedItems(prev => new Set(prev).add(index));
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [galleryItems]);

  if (isLoading) {
    return (
      <section id="gallery" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">در حال بارگذاری گالری...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="gallery" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-4 gradient-text">گالری تصاویر</h2>
            <p className="text-muted-foreground text-lg">نمونه کارهای انجام شده و پروژه های موفق</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {galleryItems.map((item, index) => (
              <div
                key={item.id}
                className={`gallery-reveal ${revealedItems.has(index) ? 'scroll-reveal revealed' : 'scroll-reveal'}`}
              >
                <div 
                  className="relative group overflow-hidden rounded-xl hover-glow transition-all cursor-pointer"
                  onClick={() => setSelectedImage(item.image)}
                  data-testid={`gallery-item-${item.id}`}
                >
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 right-4 text-right">
                      <h4 className="text-white font-semibold">{item.title}</h4>
                      <p className="text-gray-300 text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              onClick={() => makePhoneCall()}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover-glow transition-all"
              data-testid="gallery-order-button"
            >
              <Phone className="ml-2 h-5 w-5" />
              ثبت سفارش پروژه
            </Button>
          </div>
        </div>
      </section>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl w-full mx-4 p-0 bg-transparent border-none">
          <div className="relative">
            <Button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 left-4 text-white hover:text-primary transition-colors z-10 bg-black/50"
              size="sm"
              variant="ghost"
              data-testid="close-gallery-modal"
            >
              <X className="h-5 w-5" />
            </Button>
            {selectedImage && (
              <img 
                src={selectedImage} 
                alt="Gallery item"
                className="w-full h-auto rounded-xl"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
