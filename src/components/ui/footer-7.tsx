import React from "react";
import { Instagram, Facebook, Twitter, Linkedin } from "lucide-react";

interface Footer7Props {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  sections?: Array<{
    title: string;
    links: Array<{ name: string; href: string }>;
  }>;
  description?: string;
  socialLinks?: Array<{
    icon: React.ReactElement;
    href: string;
    label: string;
  }>;
  copyright?: string;
  legalLinks?: Array<{
    name: string;
    href: string;
  }>;
}

const defaultSections = [
  {
    title: "Services",
    links: [
      { name: "Fitness", href: "/services" },
      { name: "Spa", href: "/spa" },
      { name: "Massage", href: "/spa" },
      { name: "Personal Training", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "/about" },
      { name: "Team", href: "/about" },
      { name: "Blog", href: "#" },
      { name: "Careers", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Contact", href: "/contact" },
      { name: "Book Now", href: "/contact" },
      { name: "FAQ", href: "#" },
      { name: "Privacy Policy", href: "#" },
    ],
  },
];

const defaultSocialLinks = [
  { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" },
  { icon: <Facebook className="w-5 h-5" />, href: "#", label: "Facebook" },
  { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" },
  { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
];

const defaultLegalLinks = [
  { name: "Terms and Conditions", href: "#" },
  { name: "Privacy Policy", href: "#" },
];

export const Footer7 = ({
  logo = {
    url: "/",
    src: "/shifamlogo.png",
    alt: "SHI-FAM Logo",
    title: "SHI-FAM",
  },
  sections = defaultSections,
  description = "SHI-FAM Fitness, Spa & Massage Center — where your body and mind transform.",
  socialLinks = defaultSocialLinks,
  copyright = "© 2025 SHI-FAM. All rights reserved.",
  legalLinks = defaultLegalLinks,
}: Footer7Props) => {
  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-start lg:text-left">
          <div className="flex w-full flex-col justify-between gap-6 lg:items-start">
            {/* Logo */}
            <div className="flex items-center gap-3 lg:justify-start">
              <a href={logo.url}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  title={logo.title}
                  className="h-16 w-16 object-contain" // Increased size for shifam logo
                />
              </a>
              <h2 className="text-2xl font-bold text-white">{logo.title}</h2>
            </div>
            <p className="max-w-[80%] text-base text-gray-300">
              {description}
            </p>
            <ul className="flex items-center space-x-5 text-gray-400">
              {socialLinks.map((social, idx) => (
                <li key={idx} className="font-medium text-gray-400">
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="p-3 rounded-full"
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid w-full gap-8 md:grid-cols-3 lg:gap-16">
            {sections.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-5 font-bold text-xl text-white">{section.title}</h3>
                <ul className="space-y-3 text-base text-gray-400">
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className="font-medium hover:text-white transition-colors duration-300"
                    >
                      <a href={link.href} className="block py-1">{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-gray-800 pt-8 text-sm font-medium text-gray-500 md:flex-row md:items-center">
          <p className="order-2 lg:order-1">{copyright}</p>
          <ul className="order-1 flex flex-wrap justify-center gap-x-6 gap-y-2 md:order-2 md:justify-end">
            {legalLinks.map((link, idx) => (
              <li key={idx} className="hover:text-white transition-colors duration-300">
                <a href={link.href} className="block"> {link.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};