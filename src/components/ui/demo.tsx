import { TestimonialsSection } from "./testimonials-with-marquee";

const testimonials = [
  {
    author: {
      name: "Sarah Johnson",
      handle: "@sarahfit",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    text: "The trainers at Shi-fam helped me reach my fitness goals faster than I ever thought possible. The combination of strength training and recovery sessions is incredible!",
    href: "#"
  },
  {
    author: {
      name: "Michael Chen",
      handle: "@mike_lifts",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    text: "The spa and massage services perfectly complement my workout routine. I've never felt more balanced and energized.",
    href: "#"
  },
  {
    author: {
      name: "Jessica Williams",
      handle: "@jessica_balance",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    text: "Shi-fam transformed my approach to wellness. The personalized plans and expert guidance have changed my life.",
    href: "#"
  },
  {
    author: {
      name: "David Rodriguez",
      handle: "@david_strong",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    },
    text: "The equipment quality and coaching expertise are unmatched. This place is truly built for performance!",
    href: "#"
  },
  {
    author: {
      name: "Emily Parker",
      handle: "@emily_wellness",
      avatar: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=150&h=150&fit=crop&crop=face"
    },
    text: "The recovery amenities have helped me avoid injuries and improve my performance. I can't imagine my fitness journey without them.",
    href: "#"
  },
  {
    author: {
      name: "James Wilson",
      handle: "@james_build",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
    },
    text: "The combination of expert coaching and premium facilities creates an environment where transformation happens naturally.",
    href: "#"
  }
];

export function TestimonialsSectionDemo() {
  return (
    <TestimonialsSection
      title="Trusted by our community"
      description="Join thousands of members who have transformed their body and mind at Shi-fam"
      testimonials={testimonials}
    />
  );
}