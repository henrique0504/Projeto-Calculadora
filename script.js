document.addEventListener('DOMContentLoaded', function() {

    function somar(a, b) {
        return a + b;
    }

    function subtrair(a, b) {
        return a - b;
    }

    function multiplicar(a, b) {
        return a * b;
    }

    function dividir(a, b) {
        return a / b;
    }

    const valor1 = document.querySelector("#valor1");
    const valor2 = document.querySelector("#valor2");
    const valorResultado = document.querySelector('#resultado');

    document.querySelector('#btnSomar').addEventListener('click', function() {
        let resultado = somar(Number(valor1.value), Number(valor2.value));
        valorResultado.textContent = resultado;
    });
    
    document.querySelector('#btnSubtrair').addEventListener('click', function() {
        let resultado = subtrair(Number(valor1.value), Number(valor2.value));
        valorResultado.textContent = resultado;
    });
    
    document.querySelector('#btnMultiplicar').addEventListener('click', function() {
        let resultado = multiplicar(Number(valor1.value), Number(valor2.value));
        valorResultado.textContent = resultado;
    });
    
    document.querySelector('#btnDividir').addEventListener('click', function() {
        let resultado = dividir(Number(valor1.value), Number(valor2.value));
        valorResultado.textContent = resultado;
    });

    document.querySelector('#btnReset').addEventListener('click', function() {
        valorResultado.textContent = '0';
        valor1.value = '';
        valor2.value = '';
    });


});
