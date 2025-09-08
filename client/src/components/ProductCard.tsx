import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Product } from "@shared/schema";
import { makePhoneCall } from "@/lib/phone";
import { Phone } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <Card 
      className="bg-background rounded-xl hover-glow transition-all cursor-pointer"
      onClick={onClick}
      data-testid={`product-card-${product.id}`}
    >
      <CardContent className="p-6">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        <Button
          onClick={(e) => {
            e.stopPropagation();
            makePhoneCall();
          }}
          className="w-full bg-primary text-primary-foreground hover-glow transition-all"
          data-testid={`order-button-${product.id}`}
        >
          <Phone className="ml-2 h-4 w-4" />
          ثبت سفارش
        </Button>
      </CardContent>
    </Card>
  );
}
