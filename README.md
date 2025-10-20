CurrencyX – Currency Converter App

A simple and modern React Native (Expo) mobile app that allows users to convert values between multiple currencies in real time, using up-to-date exchange rates.
Built with clean architecture, reusable components, and a responsive UI.

🚀 Features

🌍 Convert between multiple currencies (USD, EUR, BRL, etc.)

🔄 Quick swap button to invert selected currencies

⏱ Real-time exchange rates fetched from a public API

🧮 Instant calculation with live feedback

🎨 Minimalist and responsive interface

🌀 Loading indicator while fetching data

🧱 Project Structure
src/
┣ components/ # Reusable UI elements (Button, Input, ResultCard)
┣ constants/ # Currency list and configuration
┣ services/ # API integration for exchange rates
┣ utils/ # Utility functions (convertCurrency)
┗ styles/ # Global styles and theme

🧩 Technologies

React Native (Expo)

JavaScript (ES6+)

Fetch API for exchange rate data

Flexbox for responsive layout

▶️ How to Run

Clone this repository:

git clone https://github.com/yourusername/CurrencyX.git

Navigate to the project folder:

cd CurrencyX

Install dependencies:

npm install

Start the app with Expo:

npx expo start

Scan the QR code using Expo Go on your mobile device.
