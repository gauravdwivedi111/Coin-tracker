const apiUrl = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

let cryptoData = [];

function fetchDataThen() {
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            cryptoData = data;
            renderTable(data);
        })
        .catch(error => {
            console.log("Error fetching data:", error);
        });
}

async function fetchDataAsync() {
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        cryptoData = data;
        renderTable(data);
    } catch (error) {
        console.log("Error fetching data:", error);
    }
}

function renderTable(data) {
    const tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    data.forEach(coin => {
        const row = document.createElement("tr");

        let changeColor = coin.price_change_percentage_24h >= 0 ? "lime" : "red";

        row.innerHTML = `
            <td><img src="${coin.image}" width="30"/></td>
            <td>${coin.name}</td>
            <td>${coin.symbol.toUpperCase()}</td>
            <td>$${coin.current_price.toLocaleString()}</td>
            <td>$${coin.total_volume.toLocaleString()}</td>
            <td>$${coin.market_cap.toLocaleString()}</td>
            <td style="color:${changeColor}">
                ${coin.price_change_percentage_24h.toFixed(2)}%
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function searchCrypto() {
    const searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const filteredData = cryptoData.filter(coin =>
        coin.name.toLowerCase().includes(searchValue) ||
        coin.symbol.toLowerCase().includes(searchValue)
    );

    renderTable(filteredData);
}

function sortByMarketCap() {
    const sortedData = [...cryptoData].sort((a, b) =>
        b.market_cap - a.market_cap
    );

    renderTable(sortedData);
}

function sortByChange() {
    const sortedData = [...cryptoData].sort((a, b) =>
        b.price_change_percentage_24h - a.price_change_percentage_24h
    );

    renderTable(sortedData);
}

fetchDataAsync();