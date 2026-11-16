# Artloom – Local Artisan and Handicraft Marketplace

Project 36 | SDG 8 (Decent Work) and SDG 11 (Sustainable Communities)

A low-cost, mobile-friendly platform where local artisans list their crafts and buyers send enquiries directly to them. Languages: English, Kannada, Hindi.

## Folder structure
```
artloom/
├── server.js        Express back-end + JSON database logic
├── package.json
├── db.json          Database file (created automatically on first run)
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

## Run on your computer
1. Install Node.js (version 18 or newer) from https://nodejs.org
2. In the project folder run:
```bash
npm install
npm start
```
3. Open http://localhost:3000

Admin PIN is `1234` by default. To change it: `ADMIN_PIN=yourpin npm start` (Windows PowerShell: `$env:ADMIN_PIN="yourpin"; npm start`).

## Features
- Artisan profiles, products and photos
- Search by name or product, filter by craft and region
- Enquiry / order request form (saved in the database)
- Admin panel: verify or remove artisans, read enquiries
- Data is shared between all users (saved in `db.json`)

## Upload to GitHub
```bash
git init
git add .
git commit -m "Artloom: front-end, server and database"
git branch -M main
git remote add origin https://github.com/<your-username>/artloom.git
git push -u origin main
```

## Deploy free (so others can use it)
GitHub Pages only hosts static files, so it cannot run `server.js`. Use a free Node host such as Render:
1. Create a new **Web Service** from your GitHub repo.
2. Build command: `npm install`  |  Start command: `npm start`
3. Add environment variable `ADMIN_PIN` with your own PIN.

Note: free hosts may reset `db.json` when the service restarts. For permanent storage, switch the database layer in `server.js` (the `readDB` and `writeDB` functions) to MongoDB Atlas, Supabase or SQLite.

## Course rules followed
Non-commercial, politically neutral, no payments or ads.

## Team
 Sanjana M Angadi -Leader
 poornima patil
 priya Dodmani
 Basamma Morbad