var radios = document.querySelectorAll('input[name="color"]');
let txt_resultado = document.getElementById('txt_resultado');

function semaforo(color){
    switch(color){
        case 'rojo':
            txt_resultado.textContent = 'Detengase';
            break;
        case 'amarillo':
            txt_resultado.textContent = 'Cuidado';
            break;
        case 'verde':
            txt_resultado.textContent = 'Avance';
            break;
        default:
            break;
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
