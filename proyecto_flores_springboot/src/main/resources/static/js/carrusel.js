const flores = [
    {
        nombre: "Tulipanes",
        descripcion: "Los tulipanes destacan por sus diferentes colores y formas.",
        imagen: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900"
    },
    {
        nombre: "Rosas",
        descripcion: "Las rosas son conocidas por su belleza y su agradable aroma.",
        imagen: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=900"
    },
    {
        nombre: "Girasoles",
        descripcion: "Los girasoles tienen pétalos amarillos y necesitan abundante luz solar.",
        imagen: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900"
    },
    {
        nombre: "Campanillas",
        descripcion: "Las campanillas tienen flores con una característica forma de campana.",
        imagen: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=900"
    }
];

let actual = 0;

function mostrarFlor() {
    document.getElementById("imagen").src = flores[actual].imagen;
    document.getElementById("imagen").alt = flores[actual].nombre;
    document.getElementById("nombre").textContent = flores[actual].nombre;
    document.getElementById("descripcion").textContent = flores[actual].descripcion;
}

function siguiente() {
    actual = (actual + 1) % flores.length;
    mostrarFlor();
}

function anterior() {
    actual = (actual - 1 + flores.length) % flores.length;
    mostrarFlor();
}
