import { Button } from "@/components/ui/button";

export const Header = () => {
  const cities = ['Алматы', 'Астана', 'Шымкент', 'Караганда', 'Актобе'];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SR</span>
            </div>
            <div>
              <div className="font-bold text-lg">Smart</div>
              <div className="text-sm text-primary font-semibold">Remont</div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-foreground hover:text-primary transition-smooth">
              О нас
            </a>
            <a href="#" className="text-foreground hover:text-primary transition-smooth">
              Готовые объекты
            </a>
            <a href="#" className="text-foreground hover:text-primary transition-smooth">
              Как мы работаем
            </a>
            <a href="#" className="text-foreground hover:text-primary transition-smooth">
              FAQ
            </a>
            <a href="#" className="text-foreground hover:text-primary transition-smooth">
              Отзывы
            </a>
            <a href="#" className="text-foreground hover:text-primary transition-smooth">
              Контакты
            </a>
          </nav>

          {/* City Selector & Contact */}
          <div className="flex items-center gap-4">
            <select className="bg-transparent border border-border rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-primary focus:border-transparent">
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            
            <Button variant="hero" size="sm">
              Оставить заявку
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};