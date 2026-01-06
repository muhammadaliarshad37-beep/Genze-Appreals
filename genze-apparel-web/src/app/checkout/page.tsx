"use client";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { useState } from "react";

function Header() {
  const { cartItems } = useCart();
  return (
    <header className="border-b">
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

export default function CheckoutPage() {
  const { cartItems } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 0 ? 10 : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderNumber = `GZ-${Math.floor(Math.random() * 100000)}`;
    setOrderNumber(newOrderNumber);
    setOrderPlaced(true);
  };

  return (
    <div className="bg-white text-gray-800">
      <Header />

      <main className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            {orderPlaced ? (
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">
                  Success! Your Genze order is placed
                </h2>
                <p className="text-lg">
                  Your order number is:{" "}
                  <span className="font-semibold">{orderNumber}</span>
                </p>
                <Button asChild size="lg" className="mt-8">
                  <Link href="/">CONTINUE SHOPPING</Link>
                </Button>
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-bold mb-6">Checkout</h2>
                <form onSubmit={handlePlaceOrder} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      placeholder="Enter your address"
                      required
                    />
                  </div>
                  <div>
                    <Label>Payment</Label>
                    <div className="border rounded-md p-4 mt-2 bg-gray-50 text-gray-500">
                      Placeholder for payment information
                    </div>
                  </div>
                  <Button
                    size="lg"
                    className="w-full"
                    type="submit"
                    disabled={cartItems.length === 0}
                  >
                    PLACE ORDER
                  </Button>
                </form>
              </div>
            )}
          </div>
          <div className="bg-gray-50 p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.name} className="flex justify-between items-center">
                  <div className="flex items-center">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="rounded-md"
                    />
                    <div className="ml-4">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold">${item.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="border-t my-6"></div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <p>Subtotal</p>
                <p>${subtotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between">
                <p>Shipping</p>
                <p>${shipping.toFixed(2)}</p>
              </div>
            </div>
            <div className="border-t my-6"></div>
            <div className="flex justify-between font-bold text-lg">
              <p>Total</p>
              <p>${total.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
