import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import AdminLogin from "./AdminLogin";
import { Menu, Puzzle, Shield } from "lucide-react";
import logoImage from "@assets/file_00000000029861f49fa55991f0b7b6dd_1757388518160.png";

export default function Header() {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { href: "/", label: "خانه" },
    { href: "#products", label: "محصولات" },
    { href: "#gallery", label: "گالری" },
    { href: "#contact", label: "تماس" },
  ];

  return (
    <>
      <header className="fixed top-0 w-full z-50 glass-effect">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-4 space-x-reverse">
              <div className="w-12 h-12 rounded-lg overflow-hidden">
                <img 
                  src={logoImage} 
                  alt="Persepuzzle Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h1 className="text-2xl font-bold gradient-text">Persepuzzle</h1>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8 space-x-reverse">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-primary transition-colors"
                  data-testid={`nav-link-${item.label}`}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAdminLogin(true)}
                className="text-sm hover:text-primary transition-colors"
                data-testid="admin-login-button"
              >
                <Shield className="h-4 w-4" />
              </Button>
            </div>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden" data-testid="mobile-menu-toggle">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-card border-border">
                <div className="flex flex-col space-y-4 mt-8">
                  {menuItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block hover:text-primary transition-colors text-right"
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid={`mobile-nav-link-${item.label}`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setShowAdminLogin(true);
                      setMobileMenuOpen(false);
                    }}
                    className="justify-end hover:text-primary transition-colors"
                    data-testid="mobile-admin-login-button"
                  >
                    پنل مدیریت
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>

      <AdminLogin open={showAdminLogin} onClose={() => setShowAdminLogin(false)} />
    </>
  );
}
