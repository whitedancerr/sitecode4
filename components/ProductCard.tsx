"use client"

import { Product } from "@/types/product"
import Image from "next/image"
import { useState } from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import { ShoppingCart, Heart, CheckCircle, XCircle } from "lucide-react"

interface Props {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const [favorite, setFavorite] = useState(false)

  return (
    <Card className="group overflow-hidden rounded-2xl hover:shadow-2xl transition-all duration-300 border">


      <div className="relative h-60 w-full overflow-hidden bg-gray-100">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover group-hover:scale-105 transition duration-300"
        />

        <Badge className="absolute top-3 left-3 bg-black text-white">
          {product.category}
        </Badge>


        <button
          onClick={() => setFavorite(!favorite)}
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:scale-110 transition"
        >
          <Heart
            className={`w-5 h-5 ${
              favorite ? "text-red-500 fill-red-500" : "text-gray-500"
            }`}
          />
        </button>
      </div>


      <CardContent className="p-5 flex flex-col justify-between h-64">

        <div>
          <h3 className="text-xl font-semibold mb-2">
            {product.title}
          </h3>

          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
            {product.description}
          </p>
        </div>

        <div>

          <div className="flex items-center justify-between mb-3">
            <span className="text-2xl font-bold">
             {product.price} ₽ 
            </span>

            {product.inStock ? (
              <div className="flex items-center gap-1 text-green-600 text-sm">
                <CheckCircle className="w-4 h-4" />
                В наличии
              </div>
            ) : (
              <div className="flex items-center gap-1 text-red-600 text-sm">
                <XCircle className="w-4 h-4" />
                Нет в наличии
              </div>
            )}
          </div>


          <Button
            disabled={!product.inStock}
            className="w-full flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Добавить в корзину
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}