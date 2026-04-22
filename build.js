const fs = require('fs');
const path = require('path');

const template = fs.readFileSync('./templates/page.html', 'utf-8');
const pages = JSON.parse(fs.readFileSync('./data/pages.json', 'utf-8'));

if (!fs.existsSync('./dist')) {
  fs.mkdirSync('./dist');
}

pages.forEach(page => {
  let output = template
    .replace(/{{title}}/g, page.title)
    .replace(/{{content}}/g, page.content)
    .replace(/{{city}}/g, page.city)
    .replace(/{{stadium}}/g, page.stadium);

  const filePath = path.join('./dist', `${page.slug}.html`);
  fs.writeFileSync(filePath, output);
});

console.log('⚽ Футбольный сайт сгенерирован!');