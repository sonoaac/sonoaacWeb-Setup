import type { ReactNode } from "react";
import { Monitor, Tablet, Printer } from "lucide-react";

export interface ProductSpec {
  key: string;
  label: string;
  value: string;
  betterIs?: "lower" | "higher" | "none";
}

export interface CompareProduct {
  id: string;
  name: string;
  brand: string;
  price: string;
  priceNum: number;
  tagline: string;
  specs: ProductSpec[];
  pros: string[];
  cons: string[];
  bestFor: string;
}

export interface CompareCategory {
  id: string;
  label: string;
  icon: ReactNode;
  description: string;
  products: CompareProduct[];
}

export const LAPTOP_SPECS_ORDER = [
  "cpu", "gpu", "gpuType", "ram", "storage",
  "display", "battery", "weight", "os", "ports", "price",
];

export const TABLET_SPECS_ORDER = [
  "cpu", "ram", "storage", "display", "battery", "battery_mah",
  "rear_camera", "front_camera", "durability", "stylus",
  "connectivity", "os", "price",
];

export const PRINTER_SPECS_ORDER = [
  "type", "speed_bw", "speed_color", "resolution",
  "cost_bw", "cost_color", "functions", "adf", "duplex",
  "connectivity", "price",
];

export const COMPARE_CATEGORIES: CompareCategory[] = [
  // ── Laptops ───────────────────────────────────────────────────────────────
  {
    id: "laptops",
    label: "Laptops",
    icon: <Monitor size={18} />,
    description: "Compare laptops side by side — GPU vs integrated, budget vs premium.",
    products: [
      {
        id: "macbook-air-m4",
        name: "MacBook Air M4",
        brand: "Apple",
        price: "$999",
        priceNum: 999,
        tagline: "Ultralight, fanless, all-day battery",
        bestFor: "Students, everyday work, creatives",
        pros: [
          "Up to 18 hours battery — best in class",
          "Completely silent — no fans",
          "Best performance-per-watt available",
          "Incredibly thin and light at 2.7 lbs",
          "Two external monitor support",
        ],
        cons: [
          "No dedicated GPU — limited for gaming",
          "macOS only — smaller gaming library",
          "RAM and storage fixed at purchase",
          "60Hz display only on base model",
        ],
        specs: [
          { key: "cpu", label: "Processor", value: "Apple M4 (10-core CPU)", betterIs: "none" },
          { key: "gpu", label: "Graphics", value: "Apple M4 Integrated (10-core GPU)", betterIs: "none" },
          { key: "gpuType", label: "GPU Type", value: "Integrated", betterIs: "none" },
          { key: "ram", label: "RAM", value: "16GB – 32GB unified", betterIs: "none" },
          { key: "storage", label: "Storage", value: "256GB – 2TB SSD", betterIs: "none" },
          { key: "display", label: "Display", value: '13.6" Liquid Retina 2560×1664, 60Hz', betterIs: "none" },
          { key: "battery", label: "Battery Life", value: "Up to 18 hours", betterIs: "higher" },
          { key: "weight", label: "Weight", value: "2.7 lbs (1.24 kg)", betterIs: "lower" },
          { key: "os", label: "OS", value: "macOS Sequoia", betterIs: "none" },
          { key: "ports", label: "Ports", value: "2× Thunderbolt 4, MagSafe, 3.5mm", betterIs: "none" },
          { key: "price", label: "Starting Price", value: "$999", betterIs: "lower" },
        ],
      },
      {
        id: "hp-omen-max-16",
        name: "Omen Max 16",
        brand: "HP",
        price: "$2,099",
        priceNum: 2099,
        tagline: "Full gaming power with RTX 5080",
        bestFor: "Gamers, 3D artists, power users",
        pros: [
          "NVIDIA RTX 5080 handles any game or 3D workload",
          "240Hz QHD display built for competitive gaming",
          "Upgradeable RAM and storage (not soldered)",
          "Best raw GPU performance in a laptop",
          "Strong cooling system with MUX switch",
        ],
        cons: [
          "Heavy at 5.9 lbs — not ideal to carry all day",
          "Battery life drops to 2–3 hours during gaming",
          "Loud fans under full load",
          "High starting price of $2,099+",
        ],
        specs: [
          { key: "cpu", label: "Processor", value: "Intel Core Ultra 9 / AMD Ryzen AI 9", betterIs: "none" },
          { key: "gpu", label: "Graphics", value: "NVIDIA GeForce RTX 5080 (dedicated)", betterIs: "none" },
          { key: "gpuType", label: "GPU Type", value: "Dedicated (NVIDIA RTX 5080)", betterIs: "none" },
          { key: "ram", label: "RAM", value: "16GB – 64GB DDR5", betterIs: "none" },
          { key: "storage", label: "Storage", value: "512GB – 2TB NVMe SSD", betterIs: "none" },
          { key: "display", label: "Display", value: '16" QHD 2560×1600, 240Hz IPS', betterIs: "none" },
          { key: "battery", label: "Battery Life", value: "4–8 hours (2–3h gaming)", betterIs: "higher" },
          { key: "weight", label: "Weight", value: "5.9 lbs (2.68 kg)", betterIs: "lower" },
          { key: "os", label: "OS", value: "Windows 11", betterIs: "none" },
          { key: "ports", label: "Ports", value: "USB-A ×3, USB-C, HDMI 2.1, SD, RJ45", betterIs: "none" },
          { key: "price", label: "Starting Price", value: "$2,099", betterIs: "lower" },
        ],
      },
      {
        id: "dell-xps-13-2025",
        name: "XPS 13 (2025)",
        brand: "Dell",
        price: "$1,099",
        priceNum: 1099,
        tagline: "Ultra-thin Windows ultrabook with 27h battery",
        bestFor: "Business travelers, productivity, portability",
        pros: [
          "Up to 27 hours battery life on Snapdragon X Elite",
          "Only 2.73 lbs — extremely portable",
          "FHD+ 120Hz display — smooth and sharp",
          "Competitive price for premium build quality",
          "Copilot+ AI features built in",
        ],
        cons: [
          "Only 2 Thunderbolt ports — limited connectivity",
          "Integrated graphics only — no gaming",
          "Snapdragon ARM model has some app compatibility gaps",
          'Smaller 13.4" screen may feel cramped for some',
        ],
        specs: [
          { key: "cpu", label: "Processor", value: "Snapdragon X Elite (12-core) / Intel Core Ultra", betterIs: "none" },
          { key: "gpu", label: "Graphics", value: "Integrated Qualcomm Adreno / Intel Arc", betterIs: "none" },
          { key: "gpuType", label: "GPU Type", value: "Integrated", betterIs: "none" },
          { key: "ram", label: "RAM", value: "16GB – 64GB", betterIs: "none" },
          { key: "storage", label: "Storage", value: "512GB – 1TB SSD", betterIs: "none" },
          { key: "display", label: "Display", value: '13.4" FHD+ 1920×1200, 120Hz', betterIs: "none" },
          { key: "battery", label: "Battery Life", value: "Up to 27 hours", betterIs: "higher" },
          { key: "weight", label: "Weight", value: "2.73 lbs (1.24 kg)", betterIs: "lower" },
          { key: "os", label: "OS", value: "Windows 11", betterIs: "none" },
          { key: "ports", label: "Ports", value: "2× Thunderbolt 4 only", betterIs: "none" },
          { key: "price", label: "Starting Price", value: "$1,099", betterIs: "lower" },
        ],
      },
      {
        id: "lenovo-yoga-9i-2025",
        name: "Yoga 9i 2-in-1",
        brand: "Lenovo",
        price: "$1,440",
        priceNum: 1440,
        tagline: "OLED 2-in-1 convertible for creatives",
        bestFor: "Creatives, students, flexible workers",
        pros: [
          "Stunning 2.8K OLED 120Hz display",
          "Converts to tablet mode — great for drawing and notes",
          "32GB RAM on-chip — fast and efficient",
          "12–15h battery life for a full workday",
          "Intel Arc delivers usable light gaming",
        ],
        cons: [
          "RAM is soldered — cannot upgrade after purchase",
          "Integrated GPU limits 3D and gaming performance",
          "Single 1TB storage option at base",
          "Higher weight than pure ultrabooks at 3.3 lbs",
        ],
        specs: [
          { key: "cpu", label: "Processor", value: "Intel Core Ultra 7 258V (Lunar Lake)", betterIs: "none" },
          { key: "gpu", label: "Graphics", value: "Intel Arc Integrated (Lunar Lake)", betterIs: "none" },
          { key: "gpuType", label: "GPU Type", value: "Integrated (Intel Arc)", betterIs: "none" },
          { key: "ram", label: "RAM", value: "32GB on-chip (soldered)", betterIs: "none" },
          { key: "storage", label: "Storage", value: "1TB SSD", betterIs: "none" },
          { key: "display", label: "Display", value: '14" OLED 2.8K 2880×1800, 120Hz touch', betterIs: "none" },
          { key: "battery", label: "Battery Life", value: "12–15 hours", betterIs: "higher" },
          { key: "weight", label: "Weight", value: "3.3 lbs (1.5 kg)", betterIs: "lower" },
          { key: "os", label: "OS", value: "Windows 11", betterIs: "none" },
          { key: "ports", label: "Ports", value: "2× Thunderbolt 4, USB-A, 3.5mm", betterIs: "none" },
          { key: "price", label: "Starting Price", value: "$1,440", betterIs: "lower" },
        ],
      },
      {
        id: "lenovo-yoga-pro-9i-2025",
        name: "Yoga Pro 9i Aura",
        brand: "Lenovo",
        price: "$1,849",
        priceNum: 1849,
        tagline: '16" OLED creator laptop with RTX 5060',
        bestFor: "Video editors, designers, semi-pro gamers",
        pros: [
          "RTX 5060 handles real video editing and light gaming",
          "3.2K 120Hz OLED — one of the best creator displays",
          'Large 16" screen for serious work',
          "Solid performance at a lower price than gaming-focused rivals",
          "Good keyboard with backlight",
        ],
        cons: [
          "Heavier than the Yoga 9i at 4.4 lbs",
          "8–10h battery life is decent but not class-leading",
          "RTX 5060 is mid-range — not for high-end 3D",
          "Fans run audibly under GPU load",
        ],
        specs: [
          { key: "cpu", label: "Processor", value: "Intel Core Ultra 9 285H", betterIs: "none" },
          { key: "gpu", label: "Graphics", value: "NVIDIA GeForce RTX 5060 (dedicated)", betterIs: "none" },
          { key: "gpuType", label: "GPU Type", value: "Dedicated (NVIDIA RTX 5060)", betterIs: "none" },
          { key: "ram", label: "RAM", value: "32GB DDR5", betterIs: "none" },
          { key: "storage", label: "Storage", value: "1TB SSD", betterIs: "none" },
          { key: "display", label: "Display", value: '16" OLED 3.2K 3200×2000, 120Hz', betterIs: "none" },
          { key: "battery", label: "Battery Life", value: "8–10 hours (light use)", betterIs: "higher" },
          { key: "weight", label: "Weight", value: "4.4 lbs (2.0 kg)", betterIs: "lower" },
          { key: "os", label: "OS", value: "Windows 11", betterIs: "none" },
          { key: "ports", label: "Ports", value: "USB-C ×2, USB-A ×3, HDMI 2.1, SD", betterIs: "none" },
          { key: "price", label: "Starting Price", value: "$1,849", betterIs: "lower" },
        ],
      },
    ],
  },

  // ── Tablets ───────────────────────────────────────────────────────────────
  {
    id: "tablets",
    label: "Tablets",
    icon: <Tablet size={18} />,
    description: "Compare the top tablets — Apple vs Samsung, camera, battery, and performance.",
    products: [
      {
        id: "ipad-pro-m4",
        name: "iPad Pro M4 13\"",
        brand: "Apple",
        price: "$1,299",
        priceNum: 1299,
        tagline: "Most powerful iPad ever, laptop-class chip",
        bestFor: "Creative professionals, developers, iPad power users",
        pros: [
          "M4 chip matches MacBook performance — fastest tablet chip ever",
          "Tandem OLED Ultra Retina XDR — exceptional display quality",
          "5.1mm thin — world's thinnest Apple product",
          "Thunderbolt 4 USB-C — connects to pro displays and docks",
          "Long software support (6–7 years of iPadOS updates)",
        ],
        cons: [
          "Starting at $1,299 — significantly more expensive",
          "S Pen not included (Apple Pencil Pro sold separately, $129)",
          "iPadOS is still more limited than macOS or Android for file management",
          "No IP68 rating — requires a case for water resistance",
        ],
        specs: [
          { key: "cpu", label: "Processor", value: "Apple M4 (9-core CPU, 10-core GPU)", betterIs: "none" },
          { key: "ram", label: "RAM", value: "8GB – 16GB", betterIs: "none" },
          { key: "storage", label: "Storage", value: "256GB – 2TB", betterIs: "none" },
          { key: "display", label: "Display", value: '13" Ultra Retina XDR OLED, 2752×2064, 120Hz ProMotion', betterIs: "none" },
          { key: "battery", label: "Battery Life", value: "Up to 13 hours", betterIs: "higher" },
          { key: "battery_mah", label: "Battery Capacity", value: "10,307 mAh", betterIs: "higher" },
          { key: "rear_camera", label: "Rear Camera", value: "12MP wide, 4K@60fps video", betterIs: "none" },
          { key: "front_camera", label: "Front Camera", value: "12MP ultra-wide, Center Stage", betterIs: "none" },
          { key: "durability", label: "Durability / Water Resist.", value: "No official IP rating", betterIs: "none" },
          { key: "stylus", label: "Stylus", value: "Apple Pencil Pro (sold separately, $129)", betterIs: "none" },
          { key: "connectivity", label: "Connectivity", value: "Wi-Fi 6E, Bluetooth 5.3, USB-C Thunderbolt 4", betterIs: "none" },
          { key: "os", label: "OS", value: "iPadOS 17", betterIs: "none" },
          { key: "price", label: "Starting Price", value: "$1,299", betterIs: "lower" },
        ],
      },
      {
        id: "samsung-tab-s10-ultra",
        name: "Galaxy Tab S10 Ultra",
        brand: "Samsung",
        price: "$1,199",
        priceNum: 1199,
        tagline: '14.6" Android powerhouse with S Pen included',
        bestFor: "Android users, multi-taskers, note-takers",
        pros: [
          '14.6" Dynamic AMOLED 2X — largest premium tablet display',
          "S Pen included — no extra stylus cost",
          "IP68 water and dust resistance",
          "MicroSD slot for expandable storage",
          "Dual front cameras — better for video calls",
          "DeX mode — desktop-like multitasking",
        ],
        cons: [
          "Dimensity 9300+ significantly behind Apple M4 in benchmarks",
          "Battery life ~9.5h vs 13h on iPad Pro",
          "Android tablet app selection still lags behind iPadOS",
          "Heavy at 718g vs 579g for iPad Pro",
        ],
        specs: [
          { key: "cpu", label: "Processor", value: "MediaTek Dimensity 9300+ (4nm)", betterIs: "none" },
          { key: "ram", label: "RAM", value: "12GB – 16GB", betterIs: "none" },
          { key: "storage", label: "Storage", value: "256GB – 1TB + microSD expandable", betterIs: "none" },
          { key: "display", label: "Display", value: '14.6" Dynamic AMOLED 2X, 1848×2960, 120Hz', betterIs: "none" },
          { key: "battery", label: "Battery Life", value: "Up to 9.5 hours", betterIs: "higher" },
          { key: "battery_mah", label: "Battery Capacity", value: "11,200 mAh", betterIs: "higher" },
          { key: "rear_camera", label: "Rear Camera", value: "13MP wide + 8MP ultra-wide, 4K@30fps", betterIs: "none" },
          { key: "front_camera", label: "Front Camera", value: "12MP + 12MP ultra-wide (dual selfie)", betterIs: "none" },
          { key: "durability", label: "Durability / Water Resist.", value: "IP68 rated (1.5m for 30 min)", betterIs: "none" },
          { key: "stylus", label: "Stylus", value: "S Pen included in box", betterIs: "none" },
          { key: "connectivity", label: "Connectivity", value: "Wi-Fi 6E, Bluetooth 5.3, USB-C 3.2, optional 5G", betterIs: "none" },
          { key: "os", label: "OS", value: "Android 14 / One UI 6.1", betterIs: "none" },
          { key: "price", label: "Starting Price", value: "$1,199", betterIs: "lower" },
        ],
      },
      {
        id: "ipad-air-m2",
        name: "iPad Air M2 11\"",
        brand: "Apple",
        price: "$599",
        priceNum: 599,
        tagline: "Powerful mid-range iPad for most people",
        bestFor: "Students, home users, light creatives",
        pros: [
          "M2 chip — faster than most Android tablets",
          "More affordable than iPad Pro at $599",
          "Apple Pencil 2 support for drawing and notes",
          "USB-C with good speed for most users",
          "Light at 1.02 lbs",
        ],
        cons: [
          "LCD display (not OLED) — less vibrant than Pro",
          "60Hz only — no ProMotion on this model",
          "8GB RAM — less than iPad Pro",
          "Apple Pencil sold separately",
        ],
        specs: [
          { key: "cpu", label: "Processor", value: "Apple M2 (8-core CPU, 9-core GPU)", betterIs: "none" },
          { key: "ram", label: "RAM", value: "8GB", betterIs: "none" },
          { key: "storage", label: "Storage", value: "128GB – 1TB", betterIs: "none" },
          { key: "display", label: "Display", value: '11" Liquid Retina IPS LCD, 2360×1640, 60Hz', betterIs: "none" },
          { key: "battery", label: "Battery Life", value: "Up to 10 hours", betterIs: "higher" },
          { key: "battery_mah", label: "Battery Capacity", value: "7,606 mAh", betterIs: "higher" },
          { key: "rear_camera", label: "Rear Camera", value: "12MP wide, 4K@60fps video", betterIs: "none" },
          { key: "front_camera", label: "Front Camera", value: "12MP ultra-wide, Center Stage", betterIs: "none" },
          { key: "durability", label: "Durability / Water Resist.", value: "No official IP rating", betterIs: "none" },
          { key: "stylus", label: "Stylus", value: "Apple Pencil 2 (sold separately, $129)", betterIs: "none" },
          { key: "connectivity", label: "Connectivity", value: "Wi-Fi 6E, Bluetooth 5.3, USB-C 3.2", betterIs: "none" },
          { key: "os", label: "OS", value: "iPadOS 17", betterIs: "none" },
          { key: "price", label: "Starting Price", value: "$599", betterIs: "lower" },
        ],
      },
    ],
  },

  // ── Printers ──────────────────────────────────────────────────────────────
  {
    id: "printers",
    label: "Printers",
    icon: <Printer size={18} />,
    description: "Inkjet vs laser — compare cost per page, speed, and best use cases.",
    products: [
      {
        id: "epson-ecotank-et4850",
        name: "EcoTank ET-4850",
        brand: "Epson",
        price: "~$349",
        priceNum: 349,
        tagline: "Lowest running cost — refillable ink tanks",
        bestFor: "High-volume color printing, small offices, families",
        pros: [
          "Lowest cost per page — as low as $0.003 per page in black",
          "Ink tank holds enough for years of printing",
          "No cartridge purchases — just refill bottles",
          "Full all-in-one: print, copy, scan, fax",
          "Wi-Fi and Ethernet for network sharing",
        ],
        cons: [
          "Higher upfront cost (~$349)",
          "Inkjet — ink can smear on some paper types",
          "Slower than laser at 15 ppm",
          "Bulkier design than standard inkjet",
        ],
        specs: [
          { key: "type", label: "Printer Type", value: "Inkjet (refillable tank)", betterIs: "none" },
          { key: "speed_bw", label: "Speed (B&W)", value: "15 ppm", betterIs: "higher" },
          { key: "speed_color", label: "Speed (Color)", value: "8 ppm", betterIs: "higher" },
          { key: "resolution", label: "Resolution", value: "4800 × 1200 dpi", betterIs: "none" },
          { key: "cost_bw", label: "Cost/page (B&W)", value: "~$0.003", betterIs: "lower" },
          { key: "cost_color", label: "Cost/page (Color)", value: "~$0.010", betterIs: "lower" },
          { key: "functions", label: "Functions", value: "Print, Copy, Scan, Fax", betterIs: "none" },
          { key: "adf", label: "Auto Doc. Feeder", value: "Yes — 35 pages", betterIs: "none" },
          { key: "duplex", label: "Auto Duplex", value: "Yes", betterIs: "none" },
          { key: "connectivity", label: "Connectivity", value: "Wi-Fi, Wi-Fi Direct, Ethernet, USB", betterIs: "none" },
          { key: "price", label: "Starting Price", value: "~$349", betterIs: "lower" },
        ],
      },
      {
        id: "brother-hll2380dw",
        name: "HL-L2380DW",
        brand: "Brother",
        price: "~$180",
        priceNum: 180,
        tagline: "Fast monochrome laser for heavy document loads",
        bestFor: "Office environments, high document volume, businesses",
        pros: [
          "36 ppm — significantly faster than inkjet printers",
          "Low 3.7¢ cost per page for text documents",
          "Toner does not dry out from infrequent use",
          "50-page auto document feeder",
          "Auto duplex + Wi-Fi built in",
        ],
        cons: [
          "Monochrome only — no color printing",
          "Higher toner cartridge cost than EcoTank ink",
          "Not ideal for photos or color-heavy documents",
          "Larger footprint than compact inkjets",
        ],
        specs: [
          { key: "type", label: "Printer Type", value: "Laser (monochrome)", betterIs: "none" },
          { key: "speed_bw", label: "Speed (B&W)", value: "36 ppm", betterIs: "higher" },
          { key: "speed_color", label: "Speed (Color)", value: "N/A — B&W only", betterIs: "none" },
          { key: "resolution", label: "Resolution", value: "1200 × 1200 dpi", betterIs: "none" },
          { key: "cost_bw", label: "Cost/page (B&W)", value: "~$0.037", betterIs: "lower" },
          { key: "cost_color", label: "Cost/page (Color)", value: "Not available", betterIs: "none" },
          { key: "functions", label: "Functions", value: "Print, Copy, Scan", betterIs: "none" },
          { key: "adf", label: "Auto Doc. Feeder", value: "Yes — 50 pages", betterIs: "none" },
          { key: "duplex", label: "Auto Duplex", value: "Yes", betterIs: "none" },
          { key: "connectivity", label: "Connectivity", value: "Wi-Fi, Ethernet, USB, Bluetooth", betterIs: "none" },
          { key: "price", label: "Starting Price", value: "~$180", betterIs: "lower" },
        ],
      },
      {
        id: "canon-pixma-ts9521c",
        name: "PIXMA TS9521C",
        brand: "Canon",
        price: "~$180",
        priceNum: 180,
        tagline: "Versatile inkjet for photos and everyday printing",
        bestFor: "Home users, photo printing, light office use",
        pros: [
          "Excellent photo print quality — 4800×1200 dpi color",
          "Compact and quiet for home use",
          "Bluetooth and Wi-Fi for easy wireless printing",
          "More affordable upfront than EcoTank",
          "Prints on a variety of media including glossy photo paper",
        ],
        cons: [
          "Ink cartridges can dry out if unused for weeks",
          "Higher cost per color page (~$0.10)",
          "Slower than laser at 13 ppm",
          "Cartridge replacements needed more often than EcoTank",
        ],
        specs: [
          { key: "type", label: "Printer Type", value: "Inkjet (cartridge)", betterIs: "none" },
          { key: "speed_bw", label: "Speed (B&W)", value: "13 ppm", betterIs: "higher" },
          { key: "speed_color", label: "Speed (Color)", value: "10 ppm", betterIs: "higher" },
          { key: "resolution", label: "Resolution", value: "4800 × 1200 dpi", betterIs: "none" },
          { key: "cost_bw", label: "Cost/page (B&W)", value: "~$0.040", betterIs: "lower" },
          { key: "cost_color", label: "Cost/page (Color)", value: "~$0.100", betterIs: "lower" },
          { key: "functions", label: "Functions", value: "Print, Copy, Scan", betterIs: "none" },
          { key: "adf", label: "Auto Doc. Feeder", value: "Yes", betterIs: "none" },
          { key: "duplex", label: "Auto Duplex", value: "Yes", betterIs: "none" },
          { key: "connectivity", label: "Connectivity", value: "Wi-Fi, Bluetooth, USB", betterIs: "none" },
          { key: "price", label: "Starting Price", value: "~$180", betterIs: "lower" },
        ],
      },
    ],
  },
];
