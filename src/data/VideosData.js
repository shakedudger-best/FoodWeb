import { useState, useEffect } from 'react';

// Videos Data
const videosData = {
  categories: [
    { id: 'tutorial', name: 'הדרכות' },
    { id: 'cooking', name: 'בישול' },
    { id: 'pasta', name: 'פסטה' },
    { id: 'recipes', name: 'מתכונים' }
  ],
  videos: [
    {
      id: 1,
      title: 'איך מכינים ארנצ\'ריני',
      category: 'tutorial',
      categoryName: 'הדרכות',
      description: 'סרטון הדרכה מפורט להכנת ארנצ\'ריני מושלמים בעבודת יד',
      youtubeId: 'dQw4w9WgXcQ', // Replace with your YouTube video ID
      thumbnail: 'https://images.unsplash.com/photo-1613279966257-d7e1dd4fce51?w=600'
    },
    {
      id: 2,
      title: 'הכנת רביולי טרי',
      category: 'pasta',
      categoryName: 'פסטה',
      description: 'תהליך הכנת רביולי טרי בעבודת יד מקצועית',
      youtubeId: 'dQw4w9WgXcQ', // Replace with your YouTube video ID
      thumbnail: 'https://images.unsplash.com/photo-1595865749889-b37a43c4eba4?w=600'
    },
    {
      id: 3,
      title: 'פסטה טרייה בעבודת יד',
      category: 'pasta',
      categoryName: 'פסטה',
      description: 'איך להכין פסטה טרייה מושלמת בבית',
      youtubeId: 'dQw4w9WgXcQ', // Replace with your YouTube video ID
      thumbnail: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600'
    },
    {
      id: 4,
      title: 'רוטב בולונז מסורתי',
      category: 'cooking',
      categoryName: 'בישול',
      description: 'בישול רוגו בשר איטלקי אותנטי',
      youtubeId: 'dQw4w9WgXcQ', // Replace with your YouTube video ID
      thumbnail: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600'
    }
  ]
};

export const useVideosData = () => {
  const [data, setData] = useState(videosData);

  useEffect(() => {
    // Load from API if needed
  }, []);

  return data;
};

export default videosData;
