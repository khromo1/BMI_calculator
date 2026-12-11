# BMI Calculator

**Name:** Temirlan Tynybekov
**Group:** SE-2514
**Assignment:** Assignment 1 — Server-Side Programming Fundamentals with Node.js

## Objective

Build a small web application with Node.js and Express that calculates Body Mass Index (BMI). The user enters weight and height in an HTML form, the server validates the input, calculates the BMI, determines the category, and returns a result page with a colored scale.

Formula: `BMI = weight (kg) / height (m)²`

| BMI | Category |
|---|---|
| below 18.5 | Underweight |
| 18.5 to below 25 | Normal weight |
| 25 to below 30 | Overweight |
| 30 and above | Obese |

The categories use "less than the next boundary" checks, so values such as 24.95 or 29.97 fall into a category instead of between two ranges.

## Technologies

- Node.js
- Express
- HTML, CSS, and a small amount of client-side JavaScript

## Project structure

```
BMICalculator/
├── server.js        # Express server, routes, page rendering
├── bmi.js           # BMI formula, categories, validation, scale position
├── public/
│   ├── index.html   # Form page
│   └── style.css    # Styles
├── screenshots/     # Screenshots used in this README
├── package.json
└── README.md
```

## How to run

```bash
npm install
node server.js
```

Then open http://localhost:3000 in a browser.

## Steps

### Step 1. Project setup and server start

Created the project, ran `npm init -y`, and installed Express with `npm install express`. In `server.js` the Express app is created, the `express.urlencoded()` middleware is added to read form data into `req.body`, and the server listens on port 3000.

![Server running](screenshots/01-server-running.png)

### Step 2. Form page (`GET /`)

The `GET /` route sends `public/index.html` with `res.sendFile`. The page has two number fields (`weight` in kg, `height` in m) and a button. The form sends a `POST` request to `/calculate-bmi`. Static files such as `style.css` are served with `express.static`.

![Form](screenshots/02-form.png)

### Step 3. Calculation (`POST /calculate-bmi`)

The route reads `weight` and `height` from `req.body`, converts them from strings to numbers with `Number()`, calculates the BMI with `calculateBmi()`, and finds the category with `getCategory()`. Both functions are in `bmi.js`. The server returns an HTML page with the BMI value rounded to one decimal place, the category, and a scale with a marker. The marker position comes from `getGaugePosition()`.

Underweight:

![Underweight](screenshots/03-underweight.png)

Normal weight:

![Normal weight](screenshots/04-normal.png)

Overweight:

![Overweight](screenshots/05-overweight.png)

Obese:

![Obese](screenshots/06-obese.png)

### Step 4. Input validation

Validation happens in two places:

- **In the browser:** a script on the form page blocks the submit and shows a message if a value is not a number or is not greater than 0.
- **On the server:** `isPositiveNumber()` checks that each value is a finite number greater than 0. If not, the server responds with status `400` and a page that explains what to fix. The server check is needed because browser checks can be bypassed.

![Validation error](screenshots/07-validation-error.png)

### Step 5. Design

The page uses a two-column layout: a dark column with the title and the category ranges, and a panel with the form or the result. Each category has its own color, used for the BMI number, the dot, and the scale. The layout is responsive and switches to one column on narrow screens.

## Result

The application runs locally on http://localhost:3000. It shows the form, validates the input in the browser and on the server, calculates the BMI, shows the category with a color-coded scale, and handles invalid input with a clear error message.
