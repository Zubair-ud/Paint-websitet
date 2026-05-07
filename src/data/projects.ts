export type Project = {
  id: string;
  slug: string;
  title: string;
  category: "Wall Paint" | "Furniture Polish" | "House Renovation" | "Interior Work";
  description: string;
  location: string;
  completionDate: string;
  materialsUsed: string[];
  timeTaken: string;
  clientFeedback?: string;
  featured: boolean;
  images: string[];
};

export const projects: Project[] = [
  {
    id: "1",
    slug: "luxury-villa-canal-view",
    title: "Luxury Villa Interior Paint",
    category: "Wall Paint",
    description: "Complete interior transformation of a 1-kanal villa using premium Jotun Fenomastic paint. The project included specialized wall textures and ceiling gold leafing.",
    location: "Canal View, Faisalabad",
    completionDate: "January 2024",
    materialsUsed: ["Jotun Fenomastic", "Gold Leaf", "Italian Stucco"],
    timeTaken: "15 Days",
    clientFeedback: "The finish is absolutely stunning. The team was professional and clean.",
    featured: true,
    images: ["https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop", "https://images.unsplash.com/photo-1562663474-6cbb3fee4c77?q=80&w=1974&auto=format&fit=crop"],
  },
  {
    id: "2",
    slug: "modern-office-renovation",
    title: "Modern Corporate Office Renovation",
    category: "House Renovation",
    description: "Full renovation of a 5,000 sq ft office space including glass partitions, false ceiling, and premium wall finishes.",
    location: "Kohinoor City, Faisalabad",
    completionDate: "March 2024",
    materialsUsed: ["Glass partitions", "LED lighting", "Acoustic panels"],
    timeTaken: "45 Days",
    clientFeedback: "Excellent management and execution. Our office looks modern and inviting.",
    featured: true,
    images: ["https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"],
  },
  {
    id: "3",
    slug: "classic-furniture-polish",
    title: "Classic Teak Furniture Restoration",
    category: "Furniture Polish",
    description: "Restoration of a vintage dining set and bedroom furniture using high-gloss Italian polish.",
    location: "Gulberg, Faisalabad",
    completionDate: "February 2024",
    materialsUsed: ["Italian PU Polish", "Teak Wood Filler"],
    timeTaken: "7 Days",
    clientFeedback: "My old furniture looks brand new again. Amazing craftsmanship.",
    featured: false,
    images: ["https://images.unsplash.com/photo-1581421315143-09948eff4c5c?q=80&w=2070&auto=format&fit=crop"],
  },
];
