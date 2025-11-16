// script.js - Integración con EmailJS

// ========================================
// Mobile menu toggle
// ========================================
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navUl = document.querySelector('nav ul');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navUl.classList.toggle('active');
    });
}

// ========================================
// Smooth scrolling
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Cerrar menú móvil después de hacer clic
            if (navUl && navUl.classList.contains('active')) {
                navUl.classList.remove('active');
            }
        }
    });
});

// ========================================
// CONFIGURACIÓN DE EMAILJS
// ========================================
// TODO: Completa estos dos valores restantes en EmailJS:
const EMAILJS_CONFIG = {
    publicKey: 'zXaUDkSuARycoZZxk',      // ✅ Ya configurado
    serviceId: 'service_4u9jqnp',          // ⚠️ Obtener de EmailJS > Email Services
    templateId: 'template_q042vca'         // ⚠️ Obtener de EmailJS > Email Templates
};

// Inicializar EmailJS
emailjs.init(EMAILJS_CONFIG.publicKey);

// ========================================
// Función para manejar el envío del formulario
// ========================================
async function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitButton = form.querySelector('.submit-button');
    const originalButtonText = submitButton.textContent;
    
    // Cambiar estado del botón
    submitButton.textContent = '⏳ Enviando...';
    submitButton.disabled = true;
    submitButton.style.opacity = '0.6';
    
    // Obtener datos del formulario
    const formData = {
        nombre: document.getElementById('nombre').value.trim(),
        email: document.getElementById('email').value.trim(),
        asunto: document.getElementById('asunto').value.trim(),
        mensaje: document.getElementById('mensaje').value.trim(),
        fecha: new Date().toLocaleString('es-BO', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    };
    
    try {
        // Enviar email usando EmailJS
        const response = await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.templateId,
            formData
        );
        
        if (response.status === 200) {
            // Mostrar mensaje de éxito
            mostrarNotificacion(
                '¡Gracias por contactarnos! Hemos recibido tu mensaje y te responderemos pronto.',
                'success'
            );
            form.reset();
        } else {
            throw new Error('Error en el envío');
        }
        
    } catch (error) {
        console.error('Error al enviar:', error);
        
        // Mostrar error
        mostrarNotificacion(
            'Hubo un error al enviar el mensaje. Por favor, intenta nuevamente o escríbenos a micaelcardona@gmail.com',
            'error'
        );
        
        // Fallback: ofrecer abrir cliente de correo
        if (confirm('¿Deseas abrir tu cliente de correo para enviar el mensaje?')) {
            const mailtoLink = `mailto:micaelcardona@gmail.com?subject=${encodeURIComponent(formData.asunto)}&body=${encodeURIComponent(
                `Nombre: ${formData.nombre}\nEmail: ${formData.email}\n\nMensaje:\n${formData.mensaje}`
            )}`;
            window.location.href = mailtoLink;
        }
        
    } finally {
        // Restaurar botón
        submitButton.textContent = originalButtonText;
        submitButton.disabled = false;
        submitButton.style.opacity = '1';
    }
}

// ========================================
// Función para mostrar notificaciones
// ========================================
function mostrarNotificacion(mensaje, tipo) {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion-toast';
    
    // Icono según el tipo
    const icono = tipo === 'success' ? '✓' : '✕';
    notificacion.innerHTML = `<strong style="font-size: 18px; margin-right: 8px;">${icono}</strong> ${mensaje}`;
    
    // Estilos
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        max-width: 400px;
        font-size: 14px;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        cursor: pointer;
        ${tipo === 'success' 
            ? 'background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white;' 
            : 'background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white;'}
    `;
    
    // Agregar animaciones CSS
    if (!document.getElementById('notificacion-styles')) {
        const style = document.createElement('style');
        style.id = 'notificacion-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(400px); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(400px); opacity: 0; }
            }
            @media (max-width: 640px) {
                .notificacion-toast {
                    left: 20px !important;
                    right: 20px !important;
                    max-width: calc(100% - 40px) !important;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notificacion);
    
    // Auto-remover después de 5 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.3s ease-in forwards';
        setTimeout(() => notificacion.remove(), 300);
    }, 5000);
    
    // Permitir cerrar con clic
    notificacion.addEventListener('click', () => {
        notificacion.style.animation = 'slideOut 0.3s ease-in forwards';
        setTimeout(() => notificacion.remove(), 300);
    });
}

// ========================================
// Inicialización
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('La Causa - Script inicializado ✓');
    
    // Verificar que EmailJS esté cargado
    if (typeof emailjs === 'undefined') {
        console.error('⚠️ EmailJS no está cargado. Verifica que el script esté en el HTML.');
        alert('Error: EmailJS no está cargado. Por favor, contacta al administrador.');
    } else {
        console.log('✓ EmailJS cargado correctamente');
    }
    
    // Agregar efectos visuales a los campos del formulario
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.transform = 'scale(1.01)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        input.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
        });
    });
});