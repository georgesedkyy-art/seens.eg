import { Product } from "./types";

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "فستان سهرة كلاسيكي",
    description: "فستان سهرة أسود بتصميم فرنسي أنيق، مصنوع من أجود أنواع الحرير الطبيعي.",
    price: 1250,
    category: "نساء",
    imageUrl: "https://images.unsplash.com/photo-1539008835279-434680931243?q=80&w=600&auto=format&fit=crop",
    sizes: ["S", "M", "L"],
    stock: 10
  },
  {
    id: "2",
    name: "قميص كتان إيطالي",
    description: "قميص رجالي من الكتان الصافي، خفيف ومريح ومثالي للأجواء الصيفية الراقية.",
    price: 450,
    category: "رجال",
    imageUrl: "https://images.unsplash.com/photo-1594932224010-3c22dca6ed93?q=80&w=600&auto=format&fit=crop",
    sizes: ["M", "L", "XL"],
    stock: 15
  },
  {
    id: "3",
    name: "جاكيت جلد عصري",
    description: "جاكيت من الجلد الطبيعي بتصميم روك كلاسيكي، يعطي لمسة من القوة والأناقة.",
    price: 2100,
    category: "رجال",
    imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop",
    sizes: ["S", "M", "L", "XL"],
    stock: 5
  },
  {
    id: "4",
    name: "حقيبة يد مخملية",
    description: "حقيبة يد نسائية من المخمل الفاخر مع سلسلة ذهبية، مناسبة للحفلات الرسمية.",
    price: 890,
    category: "إكسسوارات",
    imageUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop",
    sizes: ["N/A"],
    stock: 8
  },
  {
    id: "5",
    name: "فستان صيفي مزهر",
    description: "فستان ناعم بنقشات الزهور، خامة قطنية مريحة تمنحك إطلالة حيوية.",
    price: 650,
    category: "نساء",
    imageUrl: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600&auto=format&fit=crop",
    sizes: ["XS", "S", "M"],
    stock: 12
  },
  {
    id: "6",
    name: "ساعة كلاسيكية فاخرة",
    description: "ساعة يد بسوار جلدي ومينا بسيط، تجمع بين الدقة والأناقة التاريخية.",
    price: 3200,
    category: "إكسسوارات",
    imageUrl: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=600&auto=format&fit=crop",
    sizes: ["N/A"],
    stock: 3
  }
];
