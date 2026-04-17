/**
 * AXLE ENGINE: INTERNAL NOTIFIER SYSTEM
 * Listens for 'engine-msg' events and displays them in-world.
 */

window.addEventListener('engine-msg', (e) => {
    const scene = document.querySelector('a-scene');
    const camera = document.querySelector('#mainCamera');
    
    // Create the notification plane
    const notifyPlane = document.createElement('a-plane');
    const msgId = 'msg-' + Date.now();
    
    notifyPlane.setAttribute('id', msgId);
    notifyPlane.setAttribute('width', '2');
    notifyPlane.setAttribute('height', '0.5');
    notifyPlane.setAttribute('color', '#000');
    notifyPlane.setAttribute('opacity', '0.8');
    notifyPlane.classList.add('axle-alert');

    // Text element
    const text = document.createElement('a-text');
    text.setAttribute('value', e.detail.text || "SYSTEM NOTIFICATION");
    text.setAttribute('align', 'center');
    text.setAttribute('color', e.detail.color || "#0f0");
    text.setAttribute('width', '4');

    notifyPlane.appendChild(text);

    // Position it relative to camera (HUD style)
    // We attach it to the rig or directly in front of camera
    const pos = camera.object3D.position;
    notifyPlane.setAttribute('position', `0 -0.5 -1.5`); 
    
    camera.appendChild(notifyPlane);

    // Auto-destruct sequence
    setTimeout(() => {
        notifyPlane.setAttribute('animation', 'property: opacity; to: 0; dur: 1000');
        setTimeout(() => notifyPlane.remove(), 1000);
    }, 3000);
});

// Helper function to call it easily
window.axleNotify = function(message, color = "#0f0") {
    const event = new CustomEvent('engine-msg', {
        detail: { text: message, color: color }
    });
    window.dispatchEvent(event);
};