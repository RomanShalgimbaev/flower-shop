import { images } from './images';

export interface Flower {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

const flowers: Flower[] = [
  {
    id: 1,
    name: "Букет роз 'Нежность'",
    price: 15000,
    image: images.flowers.roses,
    description: "Элегантный букет из белых и розовых роз, идеально подходит для особых моментов",
    category: "Розы"
  },
  {
    id: 2,
    name: "Букет тюльпанов 'Весна'",
    price: 8000,
    image: images.flowers.tulips,
    description: "Яркие разноцветные тюльпаны принесут весеннее настроение в любой день",
    category: "Тюльпаны"
  },
  {
    id: 3,
    name: "Композиция 'Солнечная'",
    price: 12000,
    image: images.flowers.sunflowers,
    description: "Солнечная композиция из подсолнухов и хризантем",
    category: "Композиции"
  },
  {
    id: 4,
    name: "Букет лилий 'Элегант'",
    price: 18000,
    image: images.flowers.lilies,
    description: "Роскошные белые лилии для самых торжественных случаев",
    category: "Лилии"
  },
  {
    id: 5,
    name: "Полевые цветы 'Природа'",
    price: 6000,
    image: images.flowers.wildflowers,
    description: "Нежный букет полевых цветов для тех, кто ценит естественную красоту",
    category: "Полевые"
  },
  {
    id: 6,
    name: "Орхидеи 'Экзотика'",
    price: 25000,
    image: images.flowers.orchids,
    description: "Изысканные орхидеи для ценителей прекрасного",
    category: "Орхидеи"
  },
  {
    id: 7,
    name: "Пионы 'Мечта'",
    price: 20000,
    image: images.flowers.peonies,
    description: "Пышные розовые пионы - символ изобилия и счастья",
    category: "Пионы"
  },
  {
    id: 8,
    name: "Букет ромашек 'Простота'",
    price: 5000,
    image: images.flowers.daisies,
    description: "Милые белые ромашки для создания уютной атмосферы",
    category: "Ромашки"
  }
];

export default flowers