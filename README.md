# Design of Login and Key Menus Using Scripts and LLMs

This is a front-end prototype that shows how a login screen and a key menu can work together using JavaScript and LLM-style guidance.

## Files

index.html is the main page with the login form and menu screen.
style.css handles the visual design and layout.
script.js manages form validation, screen transitions, and menu suggestions.

## How to Run

Open index.html directly in a browser. Enter any email and a password of at least 6 characters, then click Sign in to reach the menu screen.

## How It Works

After a successful login, the app transitions to the main menu. Clicking any menu button shows a guided suggestion below. The suggestion text is pre-reviewed LLM output — no live API call is made during the demo.
