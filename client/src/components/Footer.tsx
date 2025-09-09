import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Puzzle, Phone } from "lucide-react";
import { makePhoneCall, formatPhoneNumber } from "@/lib/phone";
import logoImage from "@assets/file_00000000029861f49fa55991f0b7b6dd_1757388518160.png";

export default function Footer() {
  const phoneNumber = "09159127816";

  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-4 space-x-reverse mb-4">
              <div className="w-10 h-10 rounded-lg overflow-hidden">
                <img 
                  src={logoImage} 
                  alt="Persepuzzle Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold gradient-text">Persepuzzle</h3>
            </div>
            <p className="text-muted-foreground">
              تولیدکننده انواع آینه پازل و شیشه های تخصصی با کیفیت برتر
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">لینک های مفید</h4>
            <div className="space-y-2">
              <Link href="/" className="block text-muted-foreground hover:text-primary transition-colors">
                خانه
              </Link>
              <a href="#products" className="block text-muted-foreground hover:text-primary transition-colors">
                محصولات
              </a>
              <a href="#gallery" className="block text-muted-foreground hover:text-primary transition-colors">
                گالری
              </a>
              <a href="#contact" className="block text-muted-foreground hover:text-primary transition-colors">
                تماس
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">تماس سریع</h4>
            <Button
              onClick={() => makePhoneCall(phoneNumber)}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover-glow transition-all"
              data-testid="footer-phone-button"
            >
              <Phone className="ml-2 h-4 w-4" />
              {formatPhoneNumber(phoneNumber)}
            </Button>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground">
            &copy; ۱۴۰۳ Persepuzzle. تمامی حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}
