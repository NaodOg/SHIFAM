import { TestimonialsSection } from "./testimonials-with-marquee"

const testimonials = [
  {
    author: {
      name: "James Wilson",
      handle: " @jameswellness",
      avatar: "/images/image6.jpg"
    },
    text: "The personalized training programs have transformed my health and fitness. I've never felt better in my life.",
    href: "#"
  },
  {
    author: {
      name: "Maria Garcia",
      handle: " @mariagym",
      avatar: "/images/image7.jpg"
    },
    text: "Outstanding facilities and professional trainers. The spa services are the perfect complement to my workout routine.",
    href: "#"
  },
  {
    author: {
      name: "Robert Chen",
      handle: " @robfit",
      avatar: "/images/image8.webp"
    },
    text: "The holistic approach to wellness has made a significant difference in my overall well-being. Highly recommended!"
  }
]

export function TestimonialsSectionDemo() {
  return (
    <TestimonialsSection
      title="Trusted by our wellness community"
      description="Join thousands of members who have transformed their health and fitness with us"
      testimonials={testimonials}
    />
  )
}