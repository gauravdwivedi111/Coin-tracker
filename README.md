# Coin Tracker — Real-Time Cryptocurrency Monitor

Coin Tracker is a lightweight, responsive web application that helps users monitor cryptocurrency prices in real time. It retrieves live market caps, percentage changes, and price data from the CoinGecko API.

---

## Key Features

*   **Real-Time API Consumption**: Pulls live data from CoinGecko's REST API endpoint for the top 10 market-cap cryptocurrencies.
*   **Dual Fetch Implementation**: Demonstrates two separate methods of handling asynchronous JavaScript API calls:
    1.  Standard Promise chains (`fetch().then()`) in `fetchDataThen()`.
    2.  Asynchronous function syntax (`async/await`) in `fetchDataAsync()`.
*   **Clean CSS Glassmorphism**: Designed with a sleek, responsive table view, custom search filters, and automatic value conversions.

---

## Technical Details

*   **Stack**: HTML5, CSS3, Vanilla ES6 JavaScript (zero external dependencies/frameworks).
*   **Target API**: [CoinGecko API v3](https://www.coingecko.com/en/api)
*   **Error Handling**: Catches network failures, API rate limiting, and prints diagnostic console logs.

---

## Setup and Running Locally

Since this is a client-only static application, you can run it directly:

1.  Clone the repository or navigate to the project directory:
    ```bash
    cd "coin tracker"
    ```
2.  Open `index.html` in any web browser.
3.  Alternatively, serve it locally using a simple web server:
    ```bash
    # Using python 3
    python -m http.server 8000
    ```
    Then visit: `http://localhost:8000`

---

## Project Structure

```text
coin-tracker/
├── index.html                   # HTML structure & table containers
├── script.js                    # Fetch logic, render methods, search handlers
├── style.css                    # Color theme, spacing, glassmorphic styles
└── README.md                    # Root Documentation (this file)
```

---

## Author
*   **Gaurav Dwivedi** - [GitHub Profile](https://github.com/gauravdwivedi111)

---

## License
This project is licensed under the MIT License - see the LICENSE file for details.
