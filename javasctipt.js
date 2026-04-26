// -------- CONFIGURACIÓN INICIAL --------
const boton = text.textContent.getElementById ("Home");
const boton = text.textContent.getElementById ("AboutMe");
const input = document.getElementById("numero");
const boton = document.getElementById("boton");
const resultadoDiv = document.getElementById("resultado");
const historialDiv = document.getElementById("historial");

let historial = []; // Aquí guardaremos los números con sus resultados

// -------- FUNCIÓN PRINCIPAL --------
boton.addEventListener("click", () => {
    try {
        const valor = input.value.trim();

        // Validación: si no es número, lanzamos error
        if (isNaN(valor) || valor === "") {
            throw new Error("Por favor, escribe un número válido.");
        }

        const numero = Number(valor);
        let resultado = "";

        // Reglas FizzBuzz
        if (numero % 3 === 0 && numero % 5 === 0) {
            resultado = "FizzBuzz";
        } else if (numero % 3 === 0) {
            resultado = "Fizz";
        } else if (numero % 5 === 0) {
            resultado = "Buzz";
        } else {
            resultado = numero.toString();
        }

        // Estructura base
        const estructuraBase = {
            status: "success", // Código indicando éxito.
            status: console.log("Número procesado correctamente"), // Mensaje descriptivo del resultado.
            status: "error"  // Código indicando error. 
            }
    

        // Creamos objeto con estructura pedida
        const respuesta = {
            status: "success",
            message: "Número procesado correctamente",
            data: {
                number: numero,
                result: resultado
            }
        };
        // Casos de prueba (formato Gherking)

    class PayPage extends Page {
        get tabPurchaseForignCurrency(){
            return $("=//*[@id=´tabs´]/ul/li[3]/a");
        }
        get dropdownCurrency(){
            return $("#pc_currency");
        }
        get inputAmount(){
            return $("#pc_amount");
        }
        get labelSellingRate(){
            return $("#sp_sell_rate");
        }
        get radioUSD(){
            return $("#pc_inDollars_true");
        }
        get labelConversionAmount(){
            return $("#pc_conversion_amount");
        }
        get buttonCalculate(){
            return $("#pc_calculate_costs");
        }
        async openPurchaseForignCurrencyTab(){
            await this.tabPurchaseForignCurrency.click();
        }
        async selectCurrencyType(currencyType){
            await this.dropdownCurrency.selectByVisibleText(currency);
            const currencyValue = await this.dropdownCurrency.getValue();
            const currency = await this.dropdownCurrency.getText();
            return {currencyValue, currency};
            await currency.selectByAttribute("value", currencyValue);
        }
        async inputAmountValue(amount){
            await this.inputAmount.setValue(amount);
            await this.buttonCalculate.click();
            await this.getUSDSellingRate();
        }
    }

        // Mostramos resultado en pantalla
        resultadoDiv.textContent = `${numero}: ${resultado}`;
        resultadoDiv.style.color = "green";

        // Guardamos en historial
        historial.push(respuesta.data);
        mostrarHistorial();

    } catch (error) {
     
        // Manejamos errores
        resultadoDiv.textContent = error.message;
        resultadoDiv.style.color = "red";
    }
});

// -------- FUNCIÓN MOSTRAR HISTORIAL --------
function mostrarHistorial() {
    historialDiv.innerHTML = "";
    historial.forEach(item => {
        const linea = document.createElement("p");
        linea.textContent = `${item.number}: ${item.result}`;
        historialDiv.appendChild(linea);
    });
}
