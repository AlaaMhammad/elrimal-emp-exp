import { Booking } from "./booking";

// Create demo bookings for the demo account
export const createDemoBookings = (userId: string): Booking[] => {
  const today = new Date();
  const bookings: Booking[] = [
    {
      id: "BK1001",
      serviceId: "garden-maintenance",
      serviceTitle: "صيانة وتنظيف الحدائق",
      userId: userId,
      date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days from now
      duration: 4,
      address: "الرياض، حي النخيل، فيلا رقم 123",
      notes: "قص العشب وتشذيب الأشجار والشجيرات",
      totalPrice: 550,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1002",
      serviceId: "roof-cleaning",
      serviceTitle: "تنظيف الأسطح والخزانات",
      userId: userId,
      date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 5 days from now
      duration: 6,
      address: "جدة، حي الروضة، عمارة سكنية - 5 طوابق",
      notes: "تنظيف السطح بالكامل مع تعقيم الخزان",
      totalPrice: 920,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1003",
      serviceId: "landscaping",
      serviceTitle: "تنسيق وتصميم الحدائق",
      userId: userId,
      date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days ago
      duration: 8,
      address: "الدمام، شارع الأمير محمد، فيلا الخليج",
      notes: "تم التصميم والزراعة بشكل رائع - عمل احترافي",
      totalPrice: 1500,
      status: "completed",
      createdAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1004",
      serviceId: "pest-control",
      serviceTitle: "مكافحة الآفات والحشرات",
      userId: userId,
      date: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // tomorrow
      duration: 3,
      address: "الرياض، حي الياسمين، فيلا رقم 401",
      notes: "رش مبيدات ومكافحة النمل الأبيض في الحديقة",
      totalPrice: 510,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1005",
      serviceId: "emergency-cleaning",
      serviceTitle: "خدمة التنظيف السريع",
      userId: userId,
      date: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days ago
      duration: 2,
      address: "مكة المكرمة، حي العزيزية، قصر الياسمين",
      notes: "تنظيف سريع قبل المناسبة - خدمة ممتازة",
      totalPrice: 610,
      status: "completed",
      createdAt: new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1006",
      serviceId: "garden-maintenance",
      serviceTitle: "صيانة وتنظيف الحدائق",
      userId: userId,
      date: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 5,
      address: "المدينة المنورة، حي السلام، فيلا الياسمين",
      notes: "صيانة دورية شهرية - قص وتنظيف كامل",
      totalPrice: 650,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1007",
      serviceId: "roof-cleaning",
      serviceTitle: "تنظيف الأسطح والخزانات",
      userId: userId,
      date: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 4,
      address: "الخبر، كورنيش الخبر، برج البحر - شقة 12",
      notes: "تنظيف السطح وإزالة الأتربة المتراكمة",
      totalPrice: 680,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1008",
      serviceId: "landscaping",
      serviceTitle: "تنسيق وتصميم الحدائق",
      userId: userId,
      date: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 10,
      address: "الرياض، شارع العليا، فيلا المروج",
      notes: "تصميم حديقة بنظام ري تلقائي وإضاءة",
      totalPrice: 1800,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1009",
      serviceId: "pest-control",
      serviceTitle: "مكافحة الآفات والحشرات",
      userId: userId,
      date: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 4,
      address: "جدة، حي الشاطئ، قصر الورود",
      notes: "مكافحة شاملة للحشرات - نتائج ممتازة",
      totalPrice: 620,
      status: "completed",
      createdAt: new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1010",
      serviceId: "emergency-cleaning",
      serviceTitle: "خدمة التنظيف السريع",
      userId: userId,
      date: new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 3,
      address: "أبها، حي المنسك، شارع الجامعة",
      notes: "تنظيف طارئ للحديقة والسطح",
      totalPrice: 790,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    },
    {
      id: "BK1011",
      serviceId: "garden-maintenance",
      serviceTitle: "صيانة وتنظيف الحدائق",
      userId: userId,
      date: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 6,
      address: "الطائف، حي شهار، فيلا الربيع",
      notes: "صيانة شاملة مع زراعة ورود جديدة",
      totalPrice: 750,
      status: "completed",
      createdAt: new Date(today.getTime() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1012",
      serviceId: "roof-cleaning",
      serviceTitle: "تنظيف الأسطح والخزانات",
      userId: userId,
      date: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 5,
      address: "الرياض، حي السفارات، مبنى رقم 88",
      notes: "تنظيف وتعقيم الخزانات - عمل نظيف ومرتب",
      totalPrice: 800,
      status: "completed",
      createdAt: new Date(today.getTime() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return bookings;
};

export const initializeDemoData = (userId: string): void => {
  // Always create fresh demo bookings for demo account
  if (userId === "demo@elrimalempexp.shop" || userId === "demo@atlassouf.shop" || userId === "demo@athathsouf.shop") {
    const demoBookings = createDemoBookings(userId);
    localStorage.setItem("bookings", JSON.stringify(demoBookings));
  } else {
    // For new users, check if bookings exist
    const existingBookings = localStorage.getItem("bookings");
    if (!existingBookings || existingBookings === "[]") {
      const demoBookings = createDemoBookings(userId);
      localStorage.setItem("bookings", JSON.stringify(demoBookings));
    }
  }
};
