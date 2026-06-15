document.addEventListener('DOMContentLoaded', () => {

    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Capturamos los valores
            const email = document.getElementById('email').value.trim();
            const pass = document.getElementById('password').value.trim();

            // --- RESTRICCIONES TÉCNICAS  ---

            // 1. Restricción: Campos obligatorios
            if (email === "" || pass === "") {
                alert("❌ Error: Los campos no pueden estar vacíos.");
                return;
            }

            // 2. Restricción: Formato de correo válido
            // Debe tener algo antes del @, algo después, y un punto.
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert("❌ Error: El formato del correo electrónico no es válido (ejemplo@dominio.com).");
                return;
            }

            // 3. Restricción: Longitud mínima de contraseña
            // Esto demuestra que validas la seguridad de la entrada
            if (pass.length < 6) {
                alert("❌ Error: Por seguridad, la contraseña debe tener al menos 6 caracteres.");
                return;
            }

            // --- ACCESO EXITOSO ---
           
            
            
            alert("✅ Validaciones aprobadas. Iniciando sesión en In Talent...");
            window.location.href = "dashboard.html";
        });
    }

    // Lógica para cerrar sesión
    const btnCerrar = document.getElementById('btnCerrar');
    if (btnCerrar) {
        btnCerrar.addEventListener('click', () => {
            window.location.href = "index.html";
        });
    }
});