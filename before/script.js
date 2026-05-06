// Console.log desnecessário
console.log("Site carregado");

function loadImages() {
    const images = document.querySelectorAll('.gallery img');
    images.forEach(img => {
        // forçando recálculo de layout
        img.style.display = 'block';
        img.getBoundingClientRect();
    });
}
window.addEventListener('load', loadImages);
