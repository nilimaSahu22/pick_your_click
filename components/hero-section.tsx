import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AuthModal } from "@/components/auth-modal"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-balance lg:text-6xl">
                Transform Your Photos with AI Magic <span className="inline-block">✨</span>
              </h1>
              <p className="text-lg text-muted-foreground text-pretty lg:text-xl">
                Upload your photo, pick a style, and get your stunning AI creation in seconds.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="text-lg px-8 py-6">
                Get Started
              </Button>
              <AuthModal />
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <Card className="overflow-hidden shadow-lg">
                <img src="/original-portrait-photo-before-ai-transformation.jpg" alt="Original photo" className="w-full h-48 object-cover" />
                <div className="p-3">
                  <p className="text-sm text-muted-foreground">Original</p>
                </div>
              </Card>

              <Card className="overflow-hidden shadow-lg mt-8">
                <img src="/ai-transformed-artistic-portrait-with-vibrant-colo.jpg" alt="AI transformed photo" className="w-full h-48 object-cover" />
                <div className="p-3">
                  <p className="text-sm text-muted-foreground">AI Magic ✨</p>
                </div>
              </Card>

              <Card className="overflow-hidden shadow-lg -mt-4">
                <img
                  src="/ai-generated-artistic-style-landscape-transformati.jpg"
                  alt="AI style transformation"
                  className="w-full h-48 object-cover"
                />
                <div className="p-3">
                  <p className="text-sm text-muted-foreground">Style Transfer</p>
                </div>
              </Card>

              <Card className="overflow-hidden shadow-lg">
                <img src="/ai-enhanced-photo-with-professional-editing-effect.jpg" alt="AI enhanced photo" className="w-full h-48 object-cover" />
                <div className="p-3">
                  <p className="text-sm text-muted-foreground">Enhanced</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
