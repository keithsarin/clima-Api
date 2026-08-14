let inputCiudad = document.querySelector("#input-ciudad");
let botonClima = document.querySelector(".btn-clima");
let resultadoClima = document.querySelector(".resultado-clima");
let apiKey = "1658201a573e8e8efb8520ba32c6a2f6"; 
botonClima.addEventListener("click", () => {
   resultadoClima.innerHTML = "";
   let ciudad = inputCiudad.value;
   peticionClima(ciudad);
});

function peticionClima(ciudad) {
   
    let urlClima = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;
    
    fetch(urlClima, {
        method: "GET"
    }).then((d) => d.json())
    .then((datos) => {
       
        if (datos.cod == 200) {
           
            resultadoClima.innerHTML = `
                <div class="card" style="width: 18rem;">
                    <div class="card-body">
                        <h5 class="card-title text-capitalize">${datos.name}</h5>
                        <h6 class="card-subtitle mb-2 text-muted">Temperatura actual</h6>
                        <p class="card-text display-4">${datos.main.temp} °C</p>
                        <p class="card-text text-capitalize">${datos.weather[0].description}</p>
                    </div>
                </div>
            `;
        } else {
          
            resultadoClima.innerHTML = `
                <div class="alert alert-danger" role="alert">
                    Ciudad no encontrada. Verifica el nombre e intenta de nuevo.
                </div>
            `;
        }
    }).catch((error) => console.log(error));
}