# אתר שף - React Project

אתר שף מקצועי עם React ו-React Router

## מבנה הפרויקט

```
src/
├── components/          # קומפוננטות משותפות
│   ├── Header/
│   ├── Footer/
│   └── Layout/
├── pages/              # דפי האתר
│   ├── Home/
│   ├── About/
│   ├── Recipes/
│   ├── Videos/
│   ├── Products/
│   └── Events/
├── data/               # קבצי נתונים
│   ├── ChefData.js
│   ├── RecipesData.js
│   ├── VideosData.js
│   ├── ProductsData.js
│   └── EventsData.js
├── styles/             # סגנונות גלובליים
│   └── index.css
└── App.js              # קומפוננטת ראשית
```

## התקנה

```bash
npm install
```

## הרצה

```bash
npm start
```

האתר יפתח ב- http://localhost:3000

## בנייה לפרודקשן

```bash
npm run build
```

## דפי האתר

- **/** - דף בית
- **/about** - אודותיי
- **/recipes** - מתכונים
- **/videos** - סרטונים
- **/products** - חנות (מוצרים)
- **/events** - אירועים

## עריכת תוכן

כל התוכן נמצא ב-`src/data/` - ניתן לערוך שם את כל הנתונים:
- `ChefData.js` - פרטים אישיים והיסטוריה תעסוקתית
- `RecipesData.js` - מתכונים
- `VideosData.js` - סרטונים
- `ProductsData.js` - מוצרים למכירה
- `EventsData.js` - סוגי אירועים

## עיצוב

העיצוב משתמש ב-CSS Variables בקובץ `src/styles/index.css` - ניתן לשנות צבעים וסגנונות ממקום אחד.
