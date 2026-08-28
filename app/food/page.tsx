import { Metadata } from "next"
import { Phone, UtensilsCrossed, Info, ShoppingBag } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { prisma } from "@/lib/db"

export const metadata: Metadata = {
  title: "DigB Food Junction Menu | Phone Ordering & Delivery",
  description: "Explore the full food menu at DigB Food Junction in Brajarajnagar. Call 9861849031 or 8480180144 to place home delivery orders.",
}

// Full reference menu seed data fallback
const fallbackCategories = [
  {
    name: "Thali",
    items: [
      { name: "Veg Thali", price: 80, isVeg: true, description: "Complete vegetarian thali served with rice, dal, sabzi, roti, salad, and papad." },
      { name: "Extra Bowl", price: 10, isVeg: true, description: "Extra serving bowl of dal or vegetable curry." },
    ]
  },
  {
    name: "Indian Curries",
    items: [
      { name: "Paneer Curry", price: 100, isVeg: true, description: "Fresh cottage cheese cooked in flavorful Indian spices." },
      { name: "Mushroom Curry", price: 100, isVeg: true, description: "Button mushrooms simmered in spicy masala gravy." },
      { name: "Mix Veg", price: 100, isVeg: true, description: "Assorted seasonal vegetables cooked in aromatic spices." },
      { name: "Dal Fry", price: 70, isVeg: true, description: "Yellow lentils tempered with ghee, cumin, garlic, and green chilies." },
      { name: "Mutton Curry", price: 250, isVeg: false, description: "Tender mutton pieces slow-cooked in traditional Odisha style gravy." },
      { name: "Chicken Curry", price: 150, isVeg: false, description: "Juicy chicken cooked in spicy house special curry." },
      { name: "Fish Curry", price: 100, isVeg: false, description: "Fresh fish cooked in mustard and garlic flavored gravy." },
      { name: "Egg Curry", price: 80, isVeg: false, description: "Hard-boiled eggs simmered in onion-tomato gravy." },
    ]
  },
  {
    name: "Breads",
    items: [
      { name: "Tandoor Roti", price: 20, isVeg: true, description: "Freshly baked Indian flatbread prepared in clay tandoor." },
      { name: "Tawa Roti", price: 10, isVeg: true, description: "Soft whole wheat roti cooked on traditional tawa." },
    ]
  },
  {
    name: "Rice & Biryani",
    items: [
      { name: "Veg Biriyani", price: 100, isVeg: true, description: "Aromatic basmati rice cooked with mixed vegetables and biryani spices." },
      { name: "Chicken Biriyani", price: 150, isVeg: false, description: "Fragrant basmati rice layered with marinated chicken and herbs." },
      { name: "Mutton Biriyani", price: 200, isVeg: false, description: "Rich and flavorful basmati biryani with tender pieces of mutton." },
    ]
  },
  {
    name: "Salads",
    items: [
      { name: "Green Salad", price: 50, isVeg: true, description: "Fresh sliced cucumber, tomatoes, carrots, and green chilies." },
      { name: "Onion Salad", price: 30, isVeg: true, description: "Fresh onion rings sprinkled with lemon juice and chaat masala." },
    ]
  }
]

export default async function FoodPage() {
  let categories: any[] = []

  try {
    const dbCategories = await prisma.foodCategory.findMany({
      include: {
        items: {
          where: { isAvailable: true },
          orderBy: { displayOrder: 'asc' }
        }
      },
      orderBy: { displayOrder: 'asc' }
    })

    if (dbCategories.length > 0) {
      categories = dbCategories.map(c => ({
        name: c.name,
        items: c.items.map(i => ({
          name: i.name,
          price: i.price,
          isVeg: i.isVeg,
          description: i.description || ""
        }))
      }))
    }
  } catch (error) {
    console.error("Error loading food menu from DB:", error)
  }

  if (categories.length === 0) {
    categories = fallbackCategories
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* HEADER */}
      <div className="text-center mb-12 space-y-4">
        <div className="inline-flex items-center justify-center p-4 bg-red-100 dark:bg-red-950/40 rounded-full text-red-600 dark:text-red-500 mb-2">
          <UtensilsCrossed className="w-8 h-8" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">DigB Food Junction</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Freshly prepared authentic North Indian, Odia, Tandoori & Biryani dishes.
        </p>
      </div>

      {/* HOME DELIVERY BANNER */}
      <div className="max-w-4xl mx-auto bg-gradient-to-r from-red-600 to-red-800 rounded-2xl p-8 text-white text-center shadow-xl mb-16 border border-red-500">
        <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase mb-3 backdrop-blur-sm">
          <ShoppingBag className="w-4 h-4" />
          Home Delivery Available
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold mb-2">Call to Place Your Food Order</h2>
        <p className="text-red-100 max-w-xl mx-auto mb-6 text-sm md:text-base">
          Delivery available in Brajarajnagar and nearby areas. Call our numbers directly to order food right now!
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-white text-red-600 hover:bg-red-50 font-bold px-8 h-12 w-full sm:w-auto shadow-md">
            <a href="tel:9861849031">
              <Phone className="w-5 h-5 mr-2" />
              Call 9861849031
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold px-8 h-12 w-full sm:w-auto">
            <a href="tel:8480180144">
              <Phone className="w-5 h-5 mr-2" />
              Call 8480180144
            </a>
          </Button>
        </div>
      </div>

      {/* MENU INFO */}
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="flex items-start gap-3 p-4 bg-muted/60 rounded-xl text-sm text-muted-foreground border">
          <Info className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
          <p>
            Prices listed below are initial rates for DigB Food Junction. For delivery availability and exact delivery charges based on distance, please call our staff.
          </p>
        </div>

        {/* MENU CATEGORIES */}
        {categories.map((category, idx) => (
          <div key={idx} className="space-y-6">
            <div className="flex items-center gap-3 border-b pb-3">
              <h3 className="text-2xl font-bold tracking-tight text-foreground">{category.name}</h3>
              <Badge variant="secondary" className="font-semibold">{category.items.length} Items</Badge>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {category.items.map((item: any, i: number) => (
                <Card key={i} className="border shadow-sm hover:border-red-300 dark:hover:border-red-800 transition-all bg-card">
                  <CardContent className="p-5 flex flex-col h-full justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          {/* Veg/Non-Veg symbol standard Indian format */}
                          <div 
                            className={`mt-1 shrink-0 w-4 h-4 border-2 rounded-sm flex items-center justify-center ${
                              item.isVeg ? 'border-green-600 dark:border-green-500' : 'border-red-600 dark:border-red-500'
                            }`}
                            title={item.isVeg ? "Vegetarian" : "Non-Vegetarian"}
                          >
                            <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-600 dark:bg-green-500' : 'bg-red-600 dark:bg-red-500'}`} />
                          </div>
                          <h4 className="font-bold text-lg leading-snug">{item.name}</h4>
                        </div>
                        <span className="font-extrabold text-lg text-red-600 dark:text-red-500 shrink-0">
                          ₹{item.price}
                        </span>
                      </div>
                      {item.description && (
                        <p className="text-xs text-muted-foreground pl-6 leading-relaxed">{item.description}</p>
                      )}
                    </div>

                    <div className="pt-2 border-t flex justify-end">
                      <Button asChild size="sm" variant="outline" className="border-red-200 hover:bg-red-50 text-red-600 dark:border-red-900 dark:hover:bg-red-950 dark:text-red-400 font-semibold text-xs">
                        <a href="tel:9861849031">
                          <Phone className="w-3.5 h-3.5 mr-1.5" />
                          Call to Order
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
