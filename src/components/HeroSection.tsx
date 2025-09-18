import { Button } from "@/components/ui/button";
import heroInterior from "@/assets/hero-interior.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroInterior})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-glow">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            АКЦИЯ: Скидка 10% на все пакеты
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Готовитесь к новоселью?
            <br />
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Пора сделать это выгодно!
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Выбирайте пакет - экономьте уже сегодня
            <br />
            <span className="text-lg text-white/70">
              *только для ЖК со сроком сдачи до 30.09.2025
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="xl" className="animate-scale-in">
              Выбрать пакет
            </Button>
            <Button variant="elegant" size="xl" className="animate-scale-in">
              Оставить заявку
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 animate-slide-up">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">1000+</div>
              <div className="text-white/70">Проектов</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">5</div>
              <div className="text-white/70">Городов</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">99%</div>
              <div className="text-white/70">Довольных клиентов</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-white/70">Поддержка</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};