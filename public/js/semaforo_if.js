var radios = document.querySelectorAll('input[name="color"]');
let txt_resultado = document.getElementById('txt_resultado');

function semaforo(color){
    if(color == 'rojo'){
        txt_resultado.textContent = 'Detengase';
    } else if(color == 'amarillo'){
        txt_resultado.textContent = 'Cuidado';
    }else if(color == 'verde'){
        txt_resultado.textContent = 'Avance';
    }
}

var verificador = document.querySelector('input[name="color"]:checked');        
if(verificador){
    semaforo(verificador.value);
}else{
    txt_resultado.textContent = "Por favor seleccione";
}

radios.forEach(function(radio){
    radio.addEventListener('change', function(event){
        let color = this.value;
        semaforo(color);
    });
});
