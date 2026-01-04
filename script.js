function convertTemp() {
    let temp = document.getElementById("tempInput").value;
    let unit = document.getElementById("unit").value;
    let result = document.getElementById("result");

    if (temp === "") {
        result.textContent = "Please enter a temperature value";
        return;
    }

    temp = Number(temp);

    if (unit === "cToF") {
        let fahrenheit = (temp * 9/5) + 32;
        result.textContent = `${fahrenheit.toFixed(2)} °F`;
    } 
    else {
        let celsius = (temp - 32) * 5/9;
        result.textContent = `${celsius.toFixed(2)} °C`;
    }
}
