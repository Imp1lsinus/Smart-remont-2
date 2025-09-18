import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import flooringSamples from "@/assets/flooring-samples.jpg";
import furnitureSet from "@/assets/furniture-set.jpg";
import interiorOakLaminate from "@/assets/interior-oak-laminate.jpg";
import interiorWalnutLaminate from "@/assets/interior-walnut-laminate.jpg";
import interiorParquetClassic from "@/assets/interior-parquet-classic.jpg";
import interiorVinylStone from "@/assets/interior-vinyl-stone.jpg";
import interiorModernFurniture from "@/assets/interior-modern-furniture.jpg";
import interiorClassicFurniture from "@/assets/interior-classic-furniture.jpg";
import interiorMinimalistFurniture from "@/assets/interior-minimalist-furniture.jpg";
import interiorLuxuryFurniture from "@/assets/interior-luxury-furniture.jpg";

const floorOptions = [
  { 
    id: 'laminate-oak', 
    name: 'Ламинат Дуб', 
    price: 5000, 
    image: flooringSamples,
    interiorImage: interiorOakLaminate
  },
  { 
    id: 'laminate-walnut', 
    name: 'Ламинат Орех', 
    price: 6000, 
    image: flooringSamples,
    interiorImage: interiorWalnutLaminate
  },
  { 
    id: 'parquet-classic', 
    name: 'Паркет Классик', 
    price: 12000, 
    image: flooringSamples,
    interiorImage: interiorParquetClassic
  },
  { 
    id: 'vinyl-stone', 
    name: 'Винил под камень', 
    price: 4000, 
    image: flooringSamples,
    interiorImage: interiorVinylStone
  },
];

const furnitureOptions = [
  { 
    id: 'modern-set', 
    name: 'Современный набор', 
    price: 250000, 
    image: furnitureSet,
    interiorImage: interiorModernFurniture
  },
  { 
    id: 'classic-set', 
    name: 'Классический набор', 
    price: 300000, 
    image: furnitureSet,
    interiorImage: interiorClassicFurniture
  },
  { 
    id: 'minimalist-set', 
    name: 'Минималист набор', 
    price: 200000, 
    image: furnitureSet,
    interiorImage: interiorMinimalistFurniture
  },
  { 
    id: 'luxury-set', 
    name: 'Люкс набор', 
    price: 500000, 
    image: furnitureSet,
    interiorImage: interiorLuxuryFurniture
  },
];

export const VisualizerSection = () => {
  const [selectedFloor, setSelectedFloor] = useState(floorOptions[0]);
  const [selectedFurniture, setSelectedFurniture] = useState(furnitureOptions[0]);

  // Функция для получения изображения интерьера на основе выбранных пола и мебели
  const getCurrentInteriorImage = () => {
    // Комбинируем изображения пола и мебели
    // В реальном приложении можно было бы использовать более сложную логику композиции
    // Пока используем изображение мебели как основное, так как оно более заметно
    return selectedFurniture.interiorImage;
  };

  const calculateTotal = () => {
    const basePackagePrice = 115000; // Senim package base price per m²
    const apartmentSize = 65; // example apartment size in m²
    const baseTotal = basePackagePrice * apartmentSize;
    const floorUpgrade = selectedFloor.price * apartmentSize;
    const furnitureTotal = selectedFurniture.price;
    
    return baseTotal + floorUpgrade + furnitureTotal;
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Конструктор ремонта
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Выберите отделку и мебель, посмотрите результат и узнайте точную стоимость
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Visualization Panel */}
          <div className="animate-scale-in">
            <Card className="overflow-hidden shadow-card">
              <div className="relative h-96">
                <img 
                  src={getCurrentInteriorImage()} 
                  alt="Interior Visualization" 
                  className="w-full h-full object-cover transition-smooth"
                  key={`${selectedFloor.id}-${selectedFurniture.id}`} // Принудительная перерисовка при изменении
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Visualization Info */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-background/95 backdrop-blur-sm rounded-lg p-4 animate-fade-in">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Предпросмотр в реальном времени</span>
                      <span className="text-sm text-muted-foreground">2-комнатная, 65м²</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Пол:</span>
                        <div className="font-medium text-primary">{selectedFloor.name}</div>
                        <div className="text-xs text-muted-foreground">+{selectedFloor.price.toLocaleString()} ₸/м²</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Мебель:</span>
                        <div className="font-medium text-secondary">{selectedFurniture.name}</div>
                        <div className="text-xs text-muted-foreground">+{selectedFurniture.price.toLocaleString()} ₸</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Configuration Panel */}
          <div className="animate-slide-up">
            <Tabs defaultValue="flooring" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="flooring">Напольное покрытие</TabsTrigger>
                <TabsTrigger value="furniture">Мебель</TabsTrigger>
              </TabsList>
              
              <TabsContent value="flooring" className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {floorOptions.map((option) => (
                    <Card 
                      key={option.id}
                      className={`cursor-pointer transition-smooth hover:shadow-elegant ${
                        selectedFloor.id === option.id ? 'ring-2 ring-primary shadow-glow' : ''
                      }`}
                      onClick={() => setSelectedFloor(option)}
                    >
                      <div className="p-4">
                        <img 
                          src={option.image} 
                          alt={option.name}
                          className="w-full h-24 object-cover rounded-md mb-3"
                        />
                        <h4 className="font-medium mb-1">{option.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          +{option.price.toLocaleString()} ₸/м²
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="furniture" className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {furnitureOptions.map((option) => (
                    <Card 
                      key={option.id}
                      className={`cursor-pointer transition-smooth hover:shadow-elegant ${
                        selectedFurniture.id === option.id ? 'ring-2 ring-primary shadow-glow' : ''
                      }`}
                      onClick={() => setSelectedFurniture(option)}
                    >
                      <div className="p-4">
                        <img 
                          src={option.image} 
                          alt={option.name}
                          className="w-full h-24 object-cover rounded-md mb-3"
                        />
                        <h4 className="font-medium mb-1">{option.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          +{option.price.toLocaleString()} ₸
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            {/* Cost Calculator */}
            <Card className="mt-8 p-6 shadow-card">
              <h3 className="text-xl font-bold mb-4">Расчет стоимости</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Базовый пакет Senim (65м²)</span>
                  <span className="font-medium">
                    {(115000 * 65).toLocaleString()} ₸
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{selectedFloor.name} (65м²)</span>
                  <span className="font-medium">
                    +{(selectedFloor.price * 65).toLocaleString()} ₸
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{selectedFurniture.name}</span>
                  <span className="font-medium">
                    +{selectedFurniture.price.toLocaleString()} ₸
                  </span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Итого:</span>
                    <span className="text-primary">
                      {calculateTotal().toLocaleString()} ₸
                    </span>
                  </div>
                </div>
              </div>
              
              <Button variant="hero" className="w-full mt-6">
                Оформить заказ
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};