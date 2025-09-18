import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PackageCardProps {
  title: string;
  price: string;
  image: string;
  features?: string[];
  isPopular?: boolean;
  onSelect: () => void;
}

export const PackageCard = ({ 
  title, 
  price, 
  image, 
  features = [], 
  isPopular = false,
  onSelect 
}: PackageCardProps) => {
  return (
    <Card className={`group relative overflow-hidden transition-smooth hover:shadow-elegant cursor-pointer ${
      isPopular ? 'ring-2 ring-primary shadow-glow' : ''
    }`}>
      {isPopular && (
        <Badge className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground">
          Популярный
        </Badge>
      )}
      
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Overlay Content */}
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-bold mb-1">{title}</h3>
          <p className="text-lg font-semibold">{price}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {features.length > 0 && (
          <ul className="space-y-2 mb-6">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                {feature}
              </li>
            ))}
          </ul>
        )}
        
        <Button 
          onClick={onSelect}
          variant={isPopular ? "premium" : "default"}
          className="w-full"
        >
          Узнать подробнее
        </Button>
      </div>
    </Card>
  );
};