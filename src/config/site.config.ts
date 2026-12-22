export const siteConfig = {
  name: "ToolVedika",
  siteName: "ToolVedika Converter Tools",
  shortName: "ToolVedika Convert",
  domain: "convert.toolvedika.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://convert.toolvedika.com",
  tagline: "Every Tool. One Place.",
  footerTagline: "Making everyday digital tasks simpler.",
  homepageTitle:
    "Free Online Unit Converters – Length, Weight, Area & More | ToolVedika",
  description:
    "Convert length, weight, temperature, area, volume, speed, digital storage and engineering units instantly with free online conversion tools.",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@toolvedika.com",
  analytics: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-W674VXHR",
    enabled: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS !== "false",
  },
  ecosystem: [
    {
      name: "Home",
      href: "https://toolvedika.com",
      current: false,
    },
    {
      name: "PDF Tools",
      href: "https://pdf.toolvedika.com",
      current: false,
    },
    {
      name: "Image Tools",
      href: "https://image.toolvedika.com",
      current: false,
    },
    {
      name: "Calculator Tools",
      href: "https://calc.toolvedika.com",
      current: false,
    },
    {
      name: "Developer Tools",
      href: "https://code.toolvedika.com",
      current: false,
    },
    {
      name: "Text Tools",
      href: "https://text.toolvedika.com",
      current: false,
    },
    {
      name: "Converter Tools",
      href: "https://convert.toolvedika.com",
      current: true,
    },
  ],
  legalLinks: [
    { label: "About Us", href: "/about/" },
    { label: "Contact Us", href: "/contact/" },
    { label: "Privacy Policy", href: "/privacy/" },
    { label: "Terms & Conditions", href: "/terms/" },
  ],
} as const;
