"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Leaf } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Mustard Oil",
    image: "/bottle-of-golden-mustard-oil.jpg",
    shortDesc: "Pure cold-pressed mustard oil",
    fullDesc:
      "Our premium cold-pressed mustard oil is extracted from the finest quality mustard seeds. Rich in omega-3 fatty acids and antioxidants, it adds authentic flavor to your cooking while providing numerous health benefits. Perfect for traditional cooking and therapeutic use.",
    benefits: ["100% Pure & Natural", "Cold-Pressed", "Rich in Omega-3", "No Additives"],
  },
  {
    id: 2,
    name: "Turmeric Powder",
    image: "/golden-turmeric-powder-in-bowl.jpg",
    shortDesc: "Premium ground turmeric",
    fullDesc:
      "Sourced from organic farms, our turmeric powder is known for its vibrant color and high curcumin content. This golden spice is a staple in every kitchen, offering both culinary excellence and wellness benefits. Ground fresh to preserve its natural oils and aroma.",
    benefits: ["High Curcumin Content", "Organic", "Freshly Ground", "Anti-inflammatory"],
  },
  {
    id: 3,
    name: "Chili Powder",
    image: "/red-chili-powder-spice.jpg",
    shortDesc: "Fiery red chili powder",
    fullDesc:
      "Made from sun-dried red chilies, our chili powder brings the perfect heat and color to your dishes. Carefully selected and ground to maintain optimal flavor and pungency. Free from artificial colors and preservatives.",
    benefits: ["Sun-Dried", "Natural Color", "Perfect Heat Level", "No Preservatives"],
  },
  {
    id: 4,
    name: "Coriander Powder",
    image: "/coriander-powder-spice.jpg",
    shortDesc: "Aromatic coriander powder",
    fullDesc:
      "Our coriander powder is made from premium quality coriander seeds, roasted and ground to perfection. It adds a warm, citrusy flavor to your dishes and is an essential ingredient in many cuisines. Rich in dietary fiber and antioxidants.",
    benefits: ["Freshly Roasted", "Aromatic", "Rich Flavor", "High Quality Seeds"],
  },
  {
    id: 5,
    name: "Cumin Powder",
    image: "/cumin-powder-spice.jpg",
    shortDesc: "Earthy cumin powder",
    fullDesc:
      "Premium cumin powder ground from carefully selected cumin seeds. Known for its distinctive earthy flavor and aroma, it enhances the taste of various dishes. Rich in iron and aids digestion naturally.",
    benefits: ["Premium Quality", "Earthy Aroma", "Aids Digestion", "Iron Rich"],
  },
]

export default function ProductSection() {
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[0] | null>(null)

  return (
    <section id="products" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Our Premium Products</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Discover our range of 100% organic and natural agro products, crafted with care for your health and taste
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground p-2 rounded-full">
                  <Leaf className="h-5 w-5" />
                </div>
              </div>
              <CardContent className="pt-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">{product.name}</h3>
                <p className="text-muted-foreground">{product.shortDesc}</p>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={() => setSelectedProduct(product)}
                >
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Product Details Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold">{selectedProduct?.name}</DialogTitle>
            <DialogDescription className="text-base">Premium organic product from Pure Roots</DialogDescription>
          </DialogHeader>
          <div className="grid md:grid-cols-2 gap-6 mt-4">
            <div className="relative h-64 md:h-full rounded-lg overflow-hidden">
              <img
                src={selectedProduct?.image || "/placeholder.svg"}
                alt={selectedProduct?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-foreground mb-6 leading-relaxed">{selectedProduct?.fullDesc}</p>
              <div>
                <h4 className="font-semibold text-lg mb-3 text-foreground">Key Benefits:</h4>
                <ul className="space-y-2">
                  {selectedProduct?.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-2 text-muted-foreground">
                      <Leaf className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
