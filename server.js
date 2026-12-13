const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function evaluateBmi(bmi) {
  if (bmi < 18.5) {
    return { label: 'Underweight', theme: 'underweight' };
  }
  if (bmi < 25) {
    return { label: 'Normal weight', theme: 'normal' };
  }
  if (bmi < 30) {
    return { label: 'Overweight', theme: 'overweight' };
  }
  return { label: 'Obese', theme: 'obese' };
}

function renderLayout(title, headerTitle, headerSubtitle, bodyContent) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <main class="app-card">
        <header class="card-header">
          <h1>${headerTitle}</h1>
          <p>${headerSubtitle}</p>
        </header>
        <section class="card-body">
          ${bodyContent}
          <a href="/" class="return-btn">&larr; Back to Calculator</a>
        </section>
      </main>
    </body>
    </html>
  `;
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  if (
    !req.body.weight ||
    !req.body.height ||
    !Number.isFinite(weight) ||
    !Number.isFinite(height) ||
    weight <= 0 ||
    height <= 0
  ) {
    const errorHtml = `
      <div class="status-panel obese">
        <span class="status-label">Invalid input data</span>
        <p style="margin-top: 8px; font-size: 14px;">
          Weight and height must be finite numbers strictly greater than 0.
        </p>
      </div>
    `;
    return res
      .status(400)
      .send(renderLayout('Validation Error', 'Calculation Failed', 'Check your input parameters', errorHtml));
  }

  const bmiValue = weight / (height * height);
  const formattedBmi = bmiValue.toFixed(2);
  const { label, theme } = evaluateBmi(bmiValue);

  const resultHtml = `
    <div class="status-panel ${theme}">
      <span class="score-number">${formattedBmi}</span>
      <span class="status-label">Category: ${label}</span>
    </div>
  `;

  res.send(
    renderLayout(
      'BMI Calculation Result',
      'Calculation Summary',
      `Input: ${weight} kg &bull; ${height} m`,
      resultHtml
    )
  );
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});