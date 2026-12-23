# Opium link — GitHub/Render static hosting package

This package hosts the visible HTML page supplied as `study.html`.

## Important limitation

The supplied HTML included an obfuscated JavaScript loader that fetched and executed additional code from external GitHub/CDN mirrors. That loader has been removed because its behavior and downloaded code were not independently verified. Therefore, this package preserves the visible page content but **does not provide the original proxy functionality**.

## Deploy on Render

1. Create a new GitHub repository.
2. Upload `package.json`, `server.js`, and the `public` folder.
3. In Render, choose **New → Web Service** and connect the repository.
4. Set Build Command to `npm install`.
5. Set Start Command to `npm start`.
6. Deploy.

The page is served from `public/index.html`. The health check endpoint is `/api/health`.
