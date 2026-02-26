// js/api.js - Cliente para conectar con el backend Spring Boot

const API_BASE_URL = 'http://localhost:8080/api';

// Función auxiliar para hacer peticiones fetch
async function fetchAPI(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        },
        ...options
    };
    
    try {
        const response = await fetch(url, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Error en la petición');
        }
        
        return data;
    } catch (error) {
        console.error('❌ Error en API:', error);
        throw error;
    }
}

// === USUARIOS ===

// Registrar nuevo usuario
async function registrarUsuario(nombreUsuario, email, contraseña) {
    return fetchAPI('/usuarios/registro', {
        method: 'POST',
        body: JSON.stringify({ nombreUsuario, email, contraseña })
    });
}

// Login de usuario
async function loginUsuario(nombreUsuario, contraseña) {
    return fetchAPI('/usuarios/login', {
        method: 'POST',
        body: JSON.stringify({ nombreUsuario, contraseña })
    });
}

// === EVENTOS ===

// Crear nuevo evento
async function crearEvento(nombreEvento, fecha, hora, nota, idUsuario, ubicacion = null) {
    const payload = { 
        nombreEvento, 
        fecha, 
        hora, 
        nota: nota || null, 
        idUsuario 
    };
    if (ubicacion) payload.ubicacion = ubicacion;
    
    return fetchAPI('/eventos', {
        method: 'POST',
        body: JSON.stringify(payload)
    });
}

// Obtener eventos de un usuario
async function obtenerEventosUsuario(idUsuario) {
    return fetchAPI(`/eventos/usuario/${idUsuario}`);
}

// Obtener un evento por ID (para editar)
async function obtenerEventoPorId(idEvento) {
    return fetchAPI(`/eventos/${idEvento}`);
}

// Actualizar evento existente
async function actualizarEvento(idEvento, nombreEvento, fecha, hora, nota, idUsuario, ubicacion = null) {
    const payload = { 
        idEvento,
        nombreEvento, 
        fecha, 
        hora, 
        nota: nota || null, 
        idUsuario 
    };
    if (ubicacion) payload.ubicacion = ubicacion;
    
    return fetchAPI(`/eventos/${idEvento}`, {
        method: 'PUT',
        body: JSON.stringify(payload)
    });
}

// Eliminar evento
async function eliminarEvento(idEvento) {
    return fetchAPI(`/eventos/${idEvento}`, {
        method: 'DELETE'
    });
}

// Exportar para usar en otros archivos
window.api = {
    registrarUsuario,
    loginUsuario,
    crearEvento,
    obtenerEventosUsuario,
    obtenerEventoPorId,
    actualizarEvento,
    eliminarEvento,
    API_BASE_URL
};