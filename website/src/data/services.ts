export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  basePrice: number;
  pricePerHour: number;
  image: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "garden-maintenance",
    title: "صيانة وتنظيف الحدائق",
    description: "قص العشب، تشذيب الأشجار، تنظيف الحدائق، وإزالة الأعشاب الضارة",
    icon: "TreeDeciduous",
    basePrice: 150,
    pricePerHour: 100,
    image: "garden maintenance",
    features: [
      "قص وتسوية العشب",
      "تشذيب الأشجار والشجيرات",
      "إزالة الأعشاب الضارة",
      "تنظيف وترتيب الحديقة",
    ],
  },
  {
    id: "roof-cleaning",
    title: "تنظيف الأسطح والخزانات",
    description: "تنظيف عميق للأسطح، إزالة الأوساخ والطحالب، وتنظيف الخزانات",
    icon: "Home",
    basePrice: 200,
    pricePerHour: 120,
    image: "roof cleaning",
    features: [
      "تنظيف شامل للأسطح",
      "إزالة الطحالب والعفن",
      "تنظيف وتعقيم الخزانات",
      "غسيل بالضغط العالي",
    ],
  },
  {
    id: "landscaping",
    title: "تنسيق وتصميم الحدائق",
    description: "تصميم حدائق جميلة، زراعة النباتات، وتركيب أنظمة الري",
    icon: "Leaf",
    basePrice: 300,
    pricePerHour: 150,
    image: "landscaping design",
    features: [
      "تصميم حدائق احترافي",
      "زراعة النباتات والأشجار",
      "تركيب أنظمة الري الحديثة",
      "إضافة الديكورات والإضاءة",
    ],
  },
  {
    id: "pest-control",
    title: "مكافحة الآفات والحشرات",
    description: "رش المبيدات، مكافحة الحشرات، وحماية الحدائق من الآفات",
    icon: "Bug",
    basePrice: 180,
    pricePerHour: 110,
    image: "pest control garden",
    features: [
      "رش مبيدات آمنة وفعالة",
      "مكافحة الحشرات الضارة",
      "حماية النباتات من الآفات",
      "خدمات دورية ومتابعة",
    ],
  },
  {
    id: "emergency-cleaning",
    title: "خدمة التنظيف السريع",
    description: "تنظيف فوري للحدائق والأسطح في الحالات الطارئة",
    icon: "Zap",
    basePrice: 250,
    pricePerHour: 180,
    image: "emergency cleaning",
    features: [
      "استجابة فورية خلال ساعة",
      "متوفر 24/7 طوال الأسبوع",
      "تنظيف سريع وفعال",
      "مثالي للمناسبات الطارئة",
    ],
  },
];
