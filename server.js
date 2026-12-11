const express = require('express');
const path = require('path');
const {calculateBmi, getCategory, isPositiveNumber, getGaugePosition} = require('./bmi')

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use(express.static(path.join(__dirname, 'public')));

function renderPage(panelHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI result</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <div class="layout">
    <aside class="intro">
      <h1>BMI calculator</h1>
      <p class="lead">Body mass index compares your weight with your height. Enter both to see where you land.</p>
      <ul class="legend">
        <li class="underweight">Underweight<span>below 18.5</span></li>
        <li class="normal">Normal weight<span>18.5 to 24.9</span></li>
        <li class="overweight">Overweight<span>25 to 29.9</span></li>
        <li class="obese">Obese<span>30 and above</span></li>
      </ul>
    </aside>
    <main class="panel">
      ${panelHtml}
    </main>
  </div>
</body>
</html>`;
}

function renderResult(bmi, category) {
  const position = getGaugePosition(bmi).toFixed(1);
  return `<section class="result ${category.css}">
        <p class="result-label">Your BMI</p>
        <p class="result-value">${bmi.toFixed(1)}</p>
        <p class="result-category"><span class="dot"></span>${category.label}</p>

        <div class="gauge" aria-hidden="true">
          <div class="track">
            <span class="seg underweight" style="flex: 8.5"></span>
            <span class="seg normal" style="flex: 6.5"></span>
            <span class="seg overweight" style="flex: 5"></span>
            <span class="seg obese" style="flex: 10"></span>
            <span class="marker" style="left: ${position}%"></span>
          </div>
          <div class="ticks">
            <span style="left: 28.3%">18.5</span>
            <span style="left: 50%">25</span>
            <span style="left: 66.7%">30</span>
          </div>
        </div>

        <a class="button secondary" href="/">Calculate again</a>
      </section>`;
}

function renderError() {
  return `<section class="result error">
        <h2>Check your numbers</h2>
        <p class="error-text">Enter weight in kilograms and height in meters. Both must be numbers greater than 0.</p>
        <a class="button secondary" href="/">Back to the form</a>
      </section>`;
}


app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height); 
    
    if (!isPositiveNumber(weight) || !isPositiveNumber(height)) {
        return res
          .status(400)
          .send(renderPage(renderError()));
    }

    const bmi = calculateBmi(weight, height);
    const category = getCategory(bmi);

    res.send(
      renderPage(renderResult(bmi, category)));
});

app.listen(PORT, () => {
  console.log(`Server running at http:/localhost:${PORT}`);

});