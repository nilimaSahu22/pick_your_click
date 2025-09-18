import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    title: "AI Style Transfer",
    description: "Transform your photos into artistic masterpieces with our advanced AI algorithms.",
    icon: "🎨",
  },
  {
    title: "Lightning Fast",
    description: "Get your transformed photos in seconds, not minutes. Our optimized AI works at incredible speed.",
    icon: "⚡",
  },
  {
    title: "Multiple Styles",
    description: "Choose from dozens of artistic styles including oil painting, watercolor, and modern art.",
    icon: "🖼️",
  },
  {
    title: "High Quality",
    description: "Maintain the original resolution and quality while adding stunning artistic effects.",
    icon: "✨",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4 lg:text-4xl">Powerful AI Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Experience the magic of AI-powered photo transformation with our cutting-edge features.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="text-center shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
