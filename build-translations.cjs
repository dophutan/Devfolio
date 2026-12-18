const { writeFileSync } = require('node:fs');
const { translations, ...embeddedPortfolio } = require('./data.json');

writeFileSync('translations.js', `// Generated from data.json by npm run build.\nconst translations = ${JSON.stringify(translations, null, 2)};\nconst embeddedPortfolio = ${JSON.stringify(embeddedPortfolio, null, 2)};\n`);
