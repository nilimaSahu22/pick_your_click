import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Photographer",
    content:
      "This AI tool has revolutionized my workflow. I can create stunning artistic versions of my photos in seconds!",
    avatar: "/professional-woman-photographer.png",
  },
  {
    name: "Mike Chen",
    role: "Digital Artist",
    content: "The quality is incredible. It maintains all the details while adding beautiful artistic effects.",
    avatar: "/young-male-digital-artist-headshot.jpg",
  },
  {
    name: "Emma Davis",
    role: "Content Creator",
    content: "Perfect for social media content. My followers love the unique artistic style it creates.",
    avatar: "/creative-woman-content-creator-headshot.jpg",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4 lg:text-4xl">What Our Users Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join thousands of satisfied users who have transformed their photos with AI magic.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="shadow-sm">
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
