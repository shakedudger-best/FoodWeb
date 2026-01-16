import { useState, useEffect } from 'react';

// Events Data
const eventsData = {
  eventTypes: [
    {
      id: 1,
      name: 'אירועים פרטיים',
      icon: '🎉',
      description: 'שירות קייטרינג מלא לאירועים משפחתיים ואישיים',
      features: [
        'תפריט מותאם אישית',
        'צוות שירות מקצועי',
        'הכנה במקום או משלוח',
        'מגוון מנות איטלקיות',
        'קינוחים ביתיים'
      ],
      priceRange: '₪150 לאדם'
    },
    {
      id: 2,
      name: 'אירועי חברה',
      icon: '🏢',
      description: 'שירותי קייטרינג לעסקים ואירועי חברה',
      features: [
        'תפריטים עסקיים',
        'שירות מהיר ואמין',
        'מגוון מנות קלות',
        'הגשה מקצועית',
        'גמישות בהזמנות'
      ],
      priceRange: '₪100 לאדם'
    },
    {
      id: 3,
      name: 'אירועים קטנים',
      icon: '👥',
      description: 'קייטרינג לאירועים קטנים ואינטימיים (עד 30 איש)',
      features: [
        'שירות אישי',
        'תפריט מותאם',
        'מנות מיוחדות',
        'אווירה ביתית',
        'מחירים הוגנים'
      ],
      priceRange: '₪120 לאדם'
    }
  ],
  contactInfo: {
    phone: '03-1234567',
    mobile: '052-1234567',
    email: 'events@chef.co.il',
    whatsapp: '052-1234567'
  }
};

export const useEventsData = () => {
  const [data, setData] = useState(eventsData);

  useEffect(() => {
    // Load from API if needed
  }, []);

  return data;
};

export default eventsData;
