import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">AI Photo Magic</h3>
            <p className="text-accent-foreground/80 mb-6 max-w-md">
              Transform your ordinary photos into extraordinary works of art with the power of AI.
            </p>
            <Button variant="secondary" size="lg">
              Start Creating
            </Button>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-accent-foreground/80">
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  API
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-accent-foreground/80">
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-accent-foreground/20 mt-12 pt-8 text-center text-accent-foreground/60">
          <p>&copy; 2024 AI Photo Magic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
