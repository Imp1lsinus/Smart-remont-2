import { PackageCard } from "./PackageCard";
import heroInterior from "@/assets/hero-interior.jpg";

const packages = [
  {
    id: 'express-standard',
    title: 'Express Standart',
    price: 'от 90 000 ₸/м²',
    image: heroInterior,
    features: [
      'Быстрая установка',
      'Стандартные материалы',
      'Базовая отделка',
      'Гарантия 1 год'
    ]
  },
  {
    id: 'senim',
    title: 'Senim',
    price: 'от 115 000 ₸/м²',
    image: heroInterior,
    features: [
      'Качественные материалы',
      'Дизайнерская отделка',
      'Современная сантехника',
      'Гарантия 2 года'
    ]
  },
  {
    id: 'smart',
    title: 'Smart',
    price: 'от 135 000 ₸/м²',
    image: heroInterior,
    isPopular: true,
    features: [
      'Премиум материалы',
      'Умный дом',
      'Дизайн-проект включен',
      'Гарантия 3 года'
    ]
  },
  {
    id: 'pro',
    title: 'Pro',
    price: 'от 155 000 ₸/м²',
    image: heroInterior,
    features: [
      'Элитные материалы',
      'Индивидуальный дизайн',
      'Премиум сантехника',
      'Пожизненная гарантия'
    ]
  }
];

export const PackagesSection = () => {
  const handlePackageSelect = (packageId: string) => {
    console.log('Selected package:', packageId);
    // Здесь будет логика перехода к визуализатору
  };

  return (
    <section className="py-20 bg-gradient-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Популярные пакеты
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Выберите подходящий пакет ремонта и посмотрите, как будет выглядеть ваша квартира
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-slide-up">
          {packages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              title={pkg.title}
              price={pkg.price}
              image={pkg.image}
              features={pkg.features}
              isPopular={pkg.isPopular}
              onSelect={() => handlePackageSelect(pkg.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};