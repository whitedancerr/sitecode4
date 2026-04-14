import { Product } from "@/types/product"
import ProductList from "@/components/ProductList"

export default async function Home() {
  const products: Product[] = [
    {
      id: 1,
      title: "iPhone 15",
      description:
        "6.1″ OLED дисплей Super Retina XDR, процессор A16 Bionic, 48 Мп основная камера, поддержка 5G, Face ID и до 20 часов воспроизведения видео.",
      price: 54799,
      image: "/images/iphone.webp",
      inStock: true,
      category: "Смартфоны",
    },
    {
      id: 2,
      title: "Samsung Galaxy S24",
      description:
        "6.2″ Dynamic AMOLED 2X, процессор Snapdragon 8 Gen 3, тройная камера 50 Мп, аккумулятор 4000 мАч, защита IP68.",
      price: 74900,
      image: "/images/samsung.webp",
      inStock: true,
      category: "Смартфоны",
    },
    {
      id: 3,
      title: "MacBook Air M3",
      description:
        "13.6″ Liquid Retina дисплей, чип Apple M3, 8 ГБ оперативной памяти, SSD 256 ГБ, автономность до 18 часов.",
      price: 119750,
      image: "/images/macbook.jpg",
      inStock: false,
      category: "Ноутбуки",
    },
    {
      id: 4,
      title: "PlayStation 5",
      description:
        "Игровая консоль нового поколения с поддержкой 4K, SSD высокой скорости, трассировка лучей и контроллер DualSense.",
      price: 54600,
      image: "/images/ps.webp",
      inStock: true,
      category: "Игровые консоли",
    },
    {
      id: 5,
      title: "AirPods Pro",
      description:
        "Беспроводные наушники с активным шумоподавлением, адаптивной прозрачностью и пространственным аудио.",
      price: 22990,
      image: "/images/airpods.jpg",
      inStock: true,
      category: "Аудио",
    },
    {
      id: 6,
      title: "iPad Pro",
      description:
        "11″ Liquid Retina дисплей, процессор Apple M2, поддержка Apple Pencil, идеален для работы и творчества.",
      price: 104990,
      image: "/images/ipad.webp",
      inStock: false,
      category: "Планшеты",
    },
    {
      id: 7,
      title: "Apple Watch Series 9",
      description:
        "Умные часы с мониторингом пульса, уровня кислорода в крови, GPS и Always-On Retina дисплеем.",
      price: 25990,
      image: "/images/watch.jpg",
      inStock: true,
      category: "Гаджеты",
    },
    {
      id: 8,
      title: "Dell XPS 13",
      description:
        "13″ InfinityEdge дисплей, процессор Intel Core i7, 16 ГБ RAM, премиальный алюминиевый корпус.",
      price: 24990,
      image: "/images/dell.jpg",
      inStock: true,
      category: "Ноутбуки",
    },
    {
      id: 9,
      title: "Sony WH-1000XM5",
      description:
        "Премиальные наушники с лучшим активным шумоподавлением, до 30 часов автономной работы.",
      price: 25800,
      image: "/images/sony.avif",
      inStock: true,
      category: "Аудио",
    },
    {
      id: 10,
      title: "Xbox Series X",
      description:
        "Мощная игровая консоль с поддержкой 4K, SSD 1 ТБ и высокой производительностью до 120 FPS.",
      price: 60399,
      image: "/images/xbox.webp",
      inStock: false,
      category: "Игровые консоли",
    },
    {
      id: 11,
      title: "GoPro Hero 12",
      description:
        "Экшн-камера 5.3K с водонепроницаемым корпусом, стабилизацией HyperSmooth и длительной автономностью.",
      price: 19933,
      image: "/images/gopro.jpg",
      inStock: true,
      category: "Камеры",
    },
    {
      id: 12,
      title: "Kindle Paperwhite",
      description:
        "6.8″ дисплей без бликов, регулируемая подсветка, защита от воды и до 10 недель автономной работы.",
      price: 23900,
      image: "/images/book.webp",
      inStock: true,
      category: "Электронные книги",
    },
  ]

  return (
    <main className="container mx-auto py-12">
      <h1 className="text-4xl font-bold mb-10 text-center">
        Каталог товаров
      </h1>

      <ProductList products={products} />
    </main>
  )
}