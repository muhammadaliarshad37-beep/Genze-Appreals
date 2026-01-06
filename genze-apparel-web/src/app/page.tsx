"use client";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Search,
  User,
  ShoppingCart,
  Menu,
} from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useRef } from "react";

const products = [
  {
    name: "Classic Hoodie",
    price: 69.99,
    category: "Hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800",
  },
  {
    name: "Logo Hoodie",
    price: 79.99,
    category: "Hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800",
  },
  {
    name: "Utility Shirt",
    price: 49.99,
    category: "Shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800",
  },
  {
    name: "Graphic Shirt",
    price: 59.99,
    category: "Shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800",
  },
  {
    name: "Cargo Trousers",
    price: 89.99,
    category: "Trousers",
    image: "https://images.unsplash.com/photo-1624371414361-e6e8ea4c810c?q=80&w=800",
  },
  {
    name: "Pleated Trousers",
    price: 99.99,
    category: "Trousers",
    image: "https://images.unsplash.com/photo-1624371414361-e6e8ea4c810c?q=80&w=800",
  },
];

function Header() {
  const { cartItems } = useCart();
  return (
    <header className="border-b sticky top-0 bg-white z-10">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col space-y-4 mt-4">
                  <Link href="/" className="hover:underline">
                    HOME
                  </Link>
                  <Link href="#" className="hover:underline">
                    SHOP
                  </Link>
                  <Link href="#" className="hover:underline">
                    COLLECTIONS
                  </Link>
                  <Link href="#" className="hover:underline">
                    ABOUT
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
            <Link href="/" className="ml-4 md:ml-0 text-2xl font-bold">
              GENZE
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="hover:underline">
              HOME
            </Link>
            <Link href="#" className="hover:underline">
              SHOP
            </Link>
            <Link href="#" className="hover:underline">
              COLLECTIONS
            </Link>
            <Link href="#" className="hover:underline">
              ABOUT
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
            <Search className="h-5 w-5 cursor-pointer" />
            <User className="h-5 w-5 cursor-pointer" />
            <Link href="/checkout">
              <div className="relative">
                <ShoppingCart className="h-5 w-5 cursor-pointer" />
                {cartItems.length > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-2 -right-2"
                  >
                    {cartItems.length}
                  </Badge>
                )}
              </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function ProductCard({ product }: { product: typeof products[0] }) {
  const { addToCart } = useCart();
  return (
    <div>
      <div className="bg-gray-100 rounded-lg overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={500}
          className="w-full h-auto object-cover"
        />
      </div>
      <div className="mt-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-gray-600">${product.price.toFixed(2)}</p>
        <Button className="mt-2 w-full" onClick={() => addToCart(product)}>
          ADD TO CART
        </Button>
      </div>
    </div>
  );
}

export default function HomePage() {
  const productsRef = useRef<HTMLDivElement>(null);

  const handleShopNowClick = () => {
    productsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-white text-gray-800">
      <Header />
      <main>
        <section className="relative h-[60vh] md:h-[80vh]">
          <Image
            src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=1200"
            alt="Streetwear model"
            layout="fill"
            objectFit="cover"
            quality={100}
          />
          <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-center items-center text-white text-center">
            <h1 className="text-4xl md:text-6xl font-bold">
              Define Your Style
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl">
              Discover the latest trends in minimalist streetwear. High-quality
              apparel for the modern individual.
            </p>
            <Button size="lg" className="mt-8" onClick={handleShopNowClick}>
              SHOP NOW
            </Button>
          </div>
        </section>

        <section ref={productsRef} className="container mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
