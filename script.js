/* ==========================================
   JAVASCRIPT FILE - SCRIPT.JS
   CodeMaster Pro Website Scripts
   ========================================== */

// SMOOTH SCROLLING
// When clicking on anchor links, smoothly scroll to the section
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// CONSOLE WELCOME MESSAGE
console.log('%c Welcome to CodeMaster Pro! ', 'background: #059669; color: white; font-size: 20px; padding: 10px;');
console.log('%c Web Developed by Suraj ', 'background: #0d9488; color: white; font-size: 14px; padding: 5px;');
console.log('%c Contact: surajorg641@gmail.com ', 'background: #1e293b; color: #34d399; font-size: 12px; padding: 5px;');
