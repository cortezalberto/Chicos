// =====================================
// 1. MENÚ DESPLEGABLE
// =====================================
const menuBtn = document.getElementById('menuBtn');
const menuContent = document.getElementById('menuContent');

if (menuBtn && menuContent) {
    menuBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        menuContent.classList.toggle('show');
    });

    document.addEventListener('click', function(event) {
        if (menuContent.classList.contains('show')) {
            if (!menuBtn.contains(event.target) && !menuContent.contains(event.target)) {
                menuContent.classList.remove('show');
            }
        }
    });
}

// =====================================
// 2. FUNCIONES DE SESIÓN
// =====================================

// Guardar usuario en localStorage
function guardarSesion(usuario) {
    localStorage.setItem('usuario', JSON.stringify(usuario));
}

// Obtener usuario de localStorage
function obtenerSesion() {
    const usuario = localStorage.getItem('usuario');
    return usuario ? JSON.parse(usuario) : null;
}

// Cerrar sesión
function cerrarSesion() {
    localStorage.removeItem('usuario');
    window.location.href = 'registro.html';
}

// Verificar si el usuario está logueado
function verificarSesion() {
    const usuario = obtenerSesion();
    if (!usuario) {
        window.location.href = 'registro.html';
        return false;
    }
    return true;
}

// Exportar funciones globales
window.auth = {
    guardarSesion,
    obtenerSesion,
    cerrarSesion,
    verificarSesion
};