import { useState, useEffect } from 'react';

// Chef Information Data
const chefData = {
  chefInfo: {
    name: 'שף מקצועי',
    age: 30,
    subtitle: 'שף בן 30 עם תשוקה למטבח איטלקי אוטנטי',
    description: 'שף מקצועי המתמחה בפסטה איטלקית בעבודת יד, ארנצ\'ריני, רביולי ומנות מיוחדות. כל מוצר מוכן בקפידה מחומרי גלם איכותיים ובאהבה רבה.'
  },
  careerHistory: [
    {
      period: '2020 - היום',
      title: 'שף עצמאי - פסטה בעבודת יד',
      description: 'יצירת מוצרי פסטה איטלקיים בעבודת יד, התמחות בארנצ\'ריני, רביולי ופסטה טרייה. ייצור ומכירה ישירה ללקוחות פרטיים ומסעדות'
    },
    {
      period: '2018 - 2020',
      title: 'שף ראשי - מסעדה איטלקית',
      description: 'ניהול המטבח במסעדה איטלקית מובילה, פיתוח תפריטים, הכשרת צוות והתמחות במטבח איטלקי מסורתי'
    },
    {
      period: '2016 - 2018',
      title: 'שף משנה - מסעדת בוטיק',
      description: 'עבודה במטבח עדין, התמחות בטכניקות מתקדמות והכנת מנות מורכבות באיכות גבוהה'
    },
    {
      period: '2014 - 2016',
      title: 'תחילת הקריירה',
      description: 'לימודים במכללה לבישול, עבודה במספר מסעדות וצבירת ניסיון במטבחים שונים'
    }
  ],
  skills: [
    { icon: '🍝', name: 'פסטה טרייה בעבודת יד' },
    { icon: '🥟', name: 'ארנצ\'ריני ורביולי' },
    { icon: '🍅', name: 'מטבח איטלקי מסורתי' },
    { icon: '👨‍🍳', name: 'ניהול מטבח' }
  ]
};

export const useChefData = () => {
  const [data, setData] = useState(chefData);

  // In the future, you can load data from API here
  useEffect(() => {
    // Load data from API or localStorage if needed
  }, []);

  return data;
};

export default chefData;
