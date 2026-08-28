import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted pt-16 pb-8 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-1">
              <span className="text-2xl font-bold italic text-red-600">DigB</span>
              <span className="text-2xl font-black">HOME</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium lodging, excellent event facilities, and delicious food services in the heart of Brajarajnagar.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Rooms', 'Events', 'Food', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-red-600 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <span>Swati Complex, Gandhi Chowk,<br/>Brajarajnagar, Jharsuguda,<br/>Odisha, India</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="w-5 h-5 text-red-600 shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="tel:9861849031" className="hover:text-red-600">9861849031</a>
                  <a href="tel:8480180144" className="hover:text-red-600">8480180144</a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="w-5 h-5 text-red-600 shrink-0" />
                <a href="mailto:digb_mini@yahoo.in" className="hover:text-red-600">digb_mini@yahoo.in</a>
              </li>
            </ul>
          </div>

          {/* Food Ordering */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Food Orders</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Craving something delicious? Order from DigB Food Junction.
            </p>
            <a 
              href="tel:9861849031" 
              className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-red-600 text-primary-foreground hover:bg-red-700 h-10 py-2 px-4"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call to Order
            </a>
          </div>
        </div>

        <div className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} DigB HOME. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
