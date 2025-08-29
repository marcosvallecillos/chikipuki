let img = document.getElementsByTagName('img')[0];
let td = document.getElementsByTagName('td')[0];

img.src = 'img/logo.jpg';
img.style.borderRadius = '40px';  
img.style.width = '150px';
img.style.marginTop = '120px';
img.style.marginBottom = '10px';

let contents = [
    { title: 'Saray', route: `url('img/saray.jpg')` },
    { title: 'Marcos', route: `url('img/yo.jpg')` },
    { title: 'Juntos', route: `url('img/logo.jpg')` }
];

// Muestra las categorías iniciales
function showCategories() {
    for (let index = 0; index < contents.length; index++) {
        let h1 = document.createElement('h1');
        h1.style.backgroundImage = contents[index].route;
        h1.style.color = 'white';
        h1.style.height = '400px';
        h1.style.width = '33%';
        h1.style.display = 'inline-block';
        h1.style.backgroundSize = 'cover';
        h1.style.backgroundPosition = 'center';
        h1.textContent = contents[index].title;

        // Agregar evento para eliminar categorías y mostrar fotos
        h1.addEventListener('click', () => deleteCategories(index + 1));

        td.appendChild(h1);
    }
}

// Función para eliminar categorías y mostrar fotos de la categoría seleccionada
function deleteCategories(index) {
    clearContainer(); // Limpiar el contenedor
    currentIndex = index - 1; // Guardar el índice de la categoría actual
    createPhotos(index); // Mostrar las fotos de la categoría seleccionada
}

// Crear fotos de la categoría seleccionada
function createPhotos(index) {
    let categories = ['saray', 'marcos', 'juntos'];
    let selectedCategory = categories[index - 1]; // Ajustar para que el índice sea correcto
    for (let i = 1; i <= 5; i++) {
        let imgElement = document.createElement('img');
        imgElement.src = `./img/${selectedCategory}/${i}.jpg`; // Cambiar para usar el índice correcto
        imgElement.style.height = '200px';
        imgElement.style.width = '17%';
        imgElement.style.margin = '10px'; // Espacio entre imágenes
        imgElement.addEventListener('click', () => enlargePhoto(imgElement.src)); // Evento de clic para ampliar
        td.appendChild(imgElement);
    }
}

// Función para ampliar la foto
function enlargePhoto(src) {
    clearContainer(); // Limpiar el contenedor
    let largeImg = document.createElement('img');
    largeImg.src = src; // Usar la fuente de la imagen clicada
    largeImg.style.width = '80%'; // Ancho de la imagen grande
    largeImg.style.cursor = 'pointer'; // Cambiar el cursor para indicar que es clicable
    largeImg.addEventListener('click', () => {
        // Volver a mostrar las fotos de la categoría actual
        clearContainer(); // Limpiar el contenedor
        createPhotos(currentIndex + 1); // Regresar a la categoría correcta
    });
    td.appendChild(largeImg); // Agregar la imagen grande al contenedor
}

// Limpiar el contenedor
function clearContainer() {
    while (td.firstChild) {
        td.removeChild(td.firstChild);
    }
}

// Manejar el logo para regresar a las categorías
img.addEventListener('click', () => {
    clearContainer(); // Limpiar el contenedor
    showCategories(); // Mostrar las categorías de nuevo
});

// Variable para mantener el índice de la categoría actual
let currentIndex = 0;

// Mostrar las categorías inicialmente
showCategories();
