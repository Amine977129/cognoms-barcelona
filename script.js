// Font consultada:
// https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
// https://www.w3schools.com/js/js_api_fetch.asp


const url = "https://opendata-ajuntament.barcelona.cat/resources/bcn/EstadisticaPadro/pad/2025/2025_pad_m_cognom.json";

fetch(url)
  .then(response => response.json())
  .then(data => {

      const tbody = document.querySelector("#taula tbody");

      data.forEach(item => {
          const row = document.createElement("tr");

          const cellCognom = document.createElement("td");
          cellCognom.textContent = item.COGNOM;

          const cellValor = document.createElement("td");
          cellValor.textContent = item.Valor;

          row.appendChild(cellCognom);
          row.appendChild(cellValor);

          tbody.appendChild(row);
      });

  })
  .catch(error => console.error("Error:", error));