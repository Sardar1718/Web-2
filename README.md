# Assignment 1: BMI Calculator with Routing in Node.js

**Student:** Sardar Amangeldin  
**Group:** SE-2511  

---

## Objective
The goal of this assignment is to learn the fundamentals of server-side programming using Node.js and Express.js, including HTTP request handling, routing (`GET` and `POST`), form data parsing via middleware, input validation, and dynamic HTML rendering with CSS styling.

---

## Step-by-Step Implementation

### Step 1: Project Initialization and Dependencies Setup
Initialized a new Node.js project using `npm init -y` and installed the `express` framework (`npm install express`). Organized the project structure with `server.js` in the root directory, static assets (`index.html` and `style.css`) inside the `public/` folder, and excluded `node_modules/` via `.gitignore`.

![Step 1 - Project Setup](screenshots/step1.png)

---

### Step 2: Express Server and Routing Configuration
Configured an Express server listening on port `3000`. Enabled `express.urlencoded({ extended: true })` middleware to parse incoming form data into `req.body`, and `express.static('public')` to serve CSS files. Implemented two routes:
- `GET /`: Serves the main HTML input form.
- `POST /calculate-bmi`: Validates user input, calculates BMI using the formula $\text{BMI} = \frac{\text{weight}}{\text{height}^2}$, and returns a color-coded HTML response.

![Step 2 - Server Running](screenshots/step2.png)

---

### Step 3: Responsive HTML Form and Client-Side Validation
Built a clean, responsive UI in `public/index.html` and `public/style.css` with metric input fields for weight (kg) and height (m), a reference scale for BMI categories, and client-side JavaScript validation to prevent empty or non-positive submissions.

![Step 3 - Main Form Interface](screenshots/step3.png)

---

### Step 4: BMI Calculation and Color-Coded Categories
Tested the calculation logic across all BMI categories (Underweight `< 18.5`, Normal weight `18.5–24.9`, Overweight `25.0–29.9`, Obese `>= 30.0`), verifying that each category renders with its corresponding status color.

![Step 4 - BMI Results](screenshots/step4.png)

---

### Step 5: Input Validation and Error Handling
Verified both client-side alerts and server-side validation (`Number.isFinite()` and `> 0`), returning HTTP status `400` and a clear error message when invalid numbers are submitted.

![Step 5 - Validation Error](screenshots/step5.png)

---

## Summary
During this assignment, I built a complete server-side BMI Calculator web application with Node.js and Express. I practiced configuring middleware for URL-encoded form parsing, separating static frontend files from backend routing logic, and implementing two-layer (client and server) input validation. The most important takeaway was understanding how HTTP `GET` and `POST` requests interact between a browser form and an Express server.