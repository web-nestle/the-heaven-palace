export interface CakeProduct {
  slug: string;
  name: string;
  subtitle: string;
  category: "Signature Tiers" | "French Entremets" | "Wedding & Bespoke";
  priceINR: number;
  badge?: string;
  image: string;
  description: string;
  tastingNotes: string[];
  servingSize: string;
  leadTime: string;
}

export const CAKES_CATALOG: CakeProduct[] = [
  {
    slug: "the-imperial-velvet",
    name: "The Imperial Velvet",
    subtitle: "70% Belgian Couverture & 24K Gold Leaf",
    category: "Signature Tiers",
    priceINR: 3400,
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
    description:
      "Our flagship creation. Velvet dark Belgian chocolate sponge layered with slow-whipped Madagascar bourbon vanilla chantilly, salted caramel pearls, and hand-applied 24-karat edible gold leaf.",
    tastingNotes: ["Dark Belgian Ganache", "Madagascar Vanilla", "24K Edible Gold"],
    servingSize: "10–12 Guests (1 kg)",
    leadTime: "24 Hours Notice",
  },
  {
    slug: "rosewater-pistachio-crown",
    name: "Rosewater Pistachio Crown",
    subtitle: "Iranian Pistachio & Damascus Rose Cream",
    category: "French Entremets",
    priceINR: 3800,
    badge: "Chef's Signature",
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80",
    description:
      "Roasted green Iranian pistachio joconde sponge paired with silky Damascus rosewater mascarpone mousse, white chocolate glaze, and crystallized organic rose petals.",
    tastingNotes: ["Roasted Iranian Pistachio", "Damascus Rose", "Valrhona White Chocolate"],
    servingSize: "10–12 Guests (1 kg)",
    leadTime: "24 Hours Notice",
  },
  {
    slug: "chateau-gold-truffle",
    name: "Château Gold Truffle",
    subtitle: "Piedmont Hazelnut Praline & Espresso",
    category: "Signature Tiers",
    priceINR: 3600,
    image:
      "https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=900&q=80",
    description:
      "Single-origin Ecuadorian dark chocolate layers infused with roasted Piedmont hazelnut feuilletine crunch, espresso-soaked biscuit, and mirror-glazed dark truffle.",
    tastingNotes: ["Ecuadorian Dark Cocoa", "Hazelnut Praline Crunch", "Arabica Espresso"],
    servingSize: "10–12 Guests (1 kg)",
    leadTime: "24 Hours Notice",
  },
  {
    slug: "saffron-cardamom-royal-tier",
    name: "Saffron & Cardamom Royal Tier",
    subtitle: "Kashmiri Mongra Saffron & Honeyed Almond",
    category: "Wedding & Bespoke",
    priceINR: 5800,
    badge: "Royal Edition",
    image:
      "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&w=900&q=80",
    description:
      "A two-tier architectural masterpiece crafted for milestone celebrations. Infused with Kashmiri Mongra saffron threads, green cardamom mousseline, and toasted Marcona almond praline.",
    tastingNotes: ["Kashmiri Saffron", "Green Cardamom", "Marcona Almond"],
    servingSize: "22–28 Guests (2.5 kg)",
    leadTime: "48 Hours Notice",
  },
  {
    slug: "noir-berry-opera",
    name: "Noir Berry & Champagne Opera",
    subtitle: "Wild Forest Berries & Dark Ganache",
    category: "French Entremets",
    priceINR: 3200,
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
    description:
      "Delicate almond jaconde layers brushed with berry reduction, tart blackberry compote, and whipped dark chocolate crèmeux finished with a velvet cocoa spray.",
    tastingNotes: ["Wild Blackberry Compote", "Almond Jaconde", "Velvet Cocoa"],
    servingSize: "8–10 Guests (1 kg)",
    leadTime: "24 Hours Notice",
  },
  {
    slug: "ivory-pearl-wedding-atelier",
    name: "The Ivory Pearl Atelier",
    subtitle: "Hand-Sculpted Sugar Florals & Vanilla Bean",
    category: "Wedding & Bespoke",
    priceINR: 8500,
    badge: "Bespoke",
    image:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80",
    description:
      "Designed for grand receptions and engagements. Three tiers of alternating Madagascar vanilla bean, white chocolate raspberry, and salted caramel, adorned with hand-piped royal lace.",
    tastingNotes: ["Bourbon Vanilla Bean", "Raspberry Coulis", "Hand-Piped Royal Lace"],
    servingSize: "35–45 Guests (4 kg)",
    leadTime: "72 Hours Notice",
  },
];
