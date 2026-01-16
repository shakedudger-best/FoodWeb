import { useState, useEffect } from 'react';

// Products Data
const productsData = {
  categories: [
    { id: 'arancini', name: 'ארנצ\'ריני' },
    { id: 'ravioli', name: 'רביולי' },
    { id: 'pasta', name: 'פסטה טרייה' },
    { id: 'sauce', name: 'רוטב ביתי' }
  ],
  products: [
    {
      id: 1,
      name: 'ארנצ\'ריני ריקוטה ואפונה',
      category: 'arancini',
      categoryName: 'ארנצ\'ריני',
      price: 12,
      description: 'כדורי אורז איטלקיים בעבודת יד ממולאים בריקוטה ואפונה טרייה, מטוגנים בזהב',
      image: '/IMG_7047.jpeg',
      featured: true
    },
    {
      id: 2,
      name: 'ארנצ\'ריני בשר',
      category: 'arancini',
      categoryName: 'ארנצ\'ריני',
      price: 14,
      description: 'כדורי אורז ממולאים ברוגו בשר עשיר, מטוגנים עד הזהב',
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
      featured: true
    },
    {
      id: 3,
      name: 'רביולי ריקוטה ותרד',
      category: 'ravioli',
      categoryName: 'רביולי',
      price: 45,
      description: 'רביולי טרי בעבודת יד ממולא ריקוטה ותרד, מגיע עם רוטב עגבניות ביתי',
      image: '/IMG_7047.jpeg',
      featured: true
    },
    {
      id: 4,
      name: 'רביולי בשר',
      category: 'ravioli',
      categoryName: 'רביולי',
      price: 48,
      description: 'רביולי ממולא בשר טחון איכותי עם תבלינים, מוגש עם רוטב רוזה',
      image: '/IMG_7047.jpeg',
      featured: false
    },
    {
      id: 5,
      name: 'פסטה טרייה - טגליאטלה',
      category: 'pasta',
      categoryName: 'פסטה טרייה',
      price: 38,
      description: 'פסטה טרייה בעבודת יד בצורת טגליאטלה רחבה, מושלמת לרטבים קרמיים',
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400',
      featured: true
    },
    {
      id: 6,
      name: 'רוטב עגבניות ביתי',
      category: 'sauce',
      categoryName: 'רוטב ביתי',
      price: 28,
      description: 'רוטב עגבניות אותנטי מבושל לאט, עם בזיליקום ושמן זית איכותי',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400',
      featured: false
    }
  ]
};

export const useProductsData = () => {
  const [data, setData] = useState(productsData);

  useEffect(() => {
    // Load from API if needed
  }, []);

  return data;
};

export default productsData;
