
const CLERK_PUBLISHABLE_KEY = 'pk_test_b3JnYW5pY1vY2VzLTU1LnclcmsuYWNjb3VudHMuZGV2JA'; // Tu llave de la imagen

async function iniciarSeguridad() {
    const script = document.createElement('script');
    script.setAttribute('data-clerk-publishable-key', CLERK_PUBLISHABLE_KEY);
    script.async = true;
    script.src = `https://cdn.jsdelivr.net/npm/@clerk/clerk-js@latest/dist/clerk.browser.js`;
    
    script.onload = async () => {
        await window.Clerk.load();


        if (!window.Clerk.user) {
            window.location.href = 'login.html'; 
            return;
        }

     
        const path = window.location.pathname;
        const esReporte = path.includes('reporte_') || path.includes('graficos.html');
        
        
        const rol = window.Clerk.user.publicMetadata.role || 'VENDEDOR'; 

        if (esReporte && rol === 'VENDEDOR') {
            alert('⛔ ACCESO DENEGADO: No tienes permiso para ver ganancias o reportes.');
            window.location.href = 'nueva_venta.html';
        }
    };
    document.head.appendChild(script);
}

iniciarSeguridad();