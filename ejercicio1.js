let form = document.querySelector("form");

function validar(e) {
    e.preventDefault();  
    let mensaje = ''; 

    let nameInput = document.getElementById("nombre").value.trim();
    let primer = document.getElementById("1apellido").value.trim();
    let segundo = document.getElementById("2apellido").value.trim();
    let love = document.getElementById("Amor").value.trim();

    if (nameInput !== 'saray' && nameInput !== 'Saray' && nameInput !== 'SARAY') {
        alert('¡Quien tu ereh?!!');
        return;
    } else {
        mensaje += 'Nombre introducido: ' + nameInput + '\n';
    }

    if (primer !== 'barnes' && primer !== 'Barnes' && primer !== 'BARNES') {
        alert('Que mierda apellido');
        return;
    } else {
        mensaje += 'Primer Apellido introducido: ' + primer + '\n';
    }

    if (segundo !== 'sanchis' && segundo !== 'Sanchis' && segundo !== 'SANCHIS') {
        alert('Que mierda apellido');
        return;
    } else {
        mensaje += 'Segundo Apellido introducido: ' + segundo + '\n';
    }

    if (love !== 'marcos' && love !== 'Marcos' && love !== 'MARCOS') {
        alert('¿¿¿¿¿¿HAY OTRO????');
        return;
    } else {
        mensaje += 'El amor de tu vida es: ' + love + '\n';
        mensaje += 'muy bn chiquilla';
    }

    if(mensaje){
        alert(mensaje); 
        window.location.href = "file:///C:/Users/marco/OneDrive/Escritorio/quikituki/fotos.html";
      
} 
  
}

form.addEventListener("submit", (e) => validar(e));
