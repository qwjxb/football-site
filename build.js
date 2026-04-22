const fs = require('fs');

const template = fs.readFileSync('./templates/page.html', 'utf-8');
const data = JSON.parse(fs.readFileSync('./data/pages.json', 'utf-8'));

if (!fs.existsSync('./dist')) {
  fs.mkdirSync('./dist');
}

const clubsHTML = data.clubs.map(club => {
  return `
    <div class="card">
      <h2>${club.name}</h2>
      <p class="city">Город: ${club.city}</p>
      <p>${club.desc}</p>
    </div>
  `;
}).join('');

const output = template.replace('{{clubs}}', clubsHTML);

fs.writeFileSync('./dist/index.html', output);

console.log('⚽ Одна страница со всеми клубами создана!');