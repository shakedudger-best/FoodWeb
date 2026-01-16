import { useState, useEffect } from 'react';

// Recipes Data
const recipesData = {
  categories: [
    { id: 'pasta', name: 'פסטה' },
    { id: 'arancini', name: 'ארנצ\'ריני' },
    { id: 'ravioli', name: 'רביולי' },
    { id: 'sauces', name: 'רטבים' },
    { id: 'desserts', name: 'קינוחים' }
  ],
  recipes: [
    {
      id: 1,
      name: 'פסטה קרבנארה',
      category: 'pasta',
      categoryName: 'פסטה',
      description: 'פסטה קרבנארה מסורתית עם גוואנצ\'לה, ביצים וגבינת פקורינו',
      time: '30 דקות',
      servings: '4 מנות',
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400',
      difficulty: 'בינוני'
    },
    {
      id: 2,
      name: 'ארנצ\'ריני ריקוטה ואפונה',
      category: 'arancini',
      categoryName: 'ארנצ\'ריני',
      description: 'כדורי אורז מטוגנים ממולאים בריקוטה ואפונה טרייה',
      time: '60 דקות',
      servings: '12 יחידות',
      image: '/IMG_7047.jpeg',
      difficulty: 'קל'
    },
    {
      id: 3,
      name: 'רביולי ריקוטה ותרד',
      category: 'ravioli',
      categoryName: 'רביולי',
      description: 'רביולי טרי בעבודת יד ממולא ריקוטה ותרד',
      time: '90 דקות',
      servings: '6 מנות',
      image: 'https://images.unsplash.com/photo-1595865749889-b37a43c4eba4?w=400',
      difficulty: 'מתקדם'
    },
    {
      id: 4,
      name: 'רוטב בולונז',
      category: 'sauces',
      categoryName: 'רטבים',
      description: 'רוגו בשר עשיר מבושל שעות עם יין אדום',
      time: '3 שעות',
      servings: '6 מנות',
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400',
      difficulty: 'קל'
    },
    {
      id: 5,
      name: 'טירמיסו',
      category: 'desserts',
      categoryName: 'קינוחים',
      description: 'טירמיסו מסורתי עם מסקפונה וקפה',
      time: '45 דקות',
      servings: '8 מנות',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
      difficulty: 'בינוני'
    }
  ]
};

export const useRecipesData = () => {
  const [data, setData] = useState(recipesData);

  useEffect(() => {
    // Load from API if needed
  }, []);

  return data;
};

export default recipesData;
