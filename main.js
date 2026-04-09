const catImage = document.getElementById('cat-image');
const btnNew = document.getElementById('btn-new');
const btnTag = document.getElementById('btn-tag');
const tagInput = document.getElementById('tag-input');

async function loadCat(url) {
    try {
        catImage.style.opacity = '0.6';
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('Falha ao carregar imagem');
        }
        
        const blob = await response.blob();
        const imageUrl = URL.createObjectURL(blob);
        
        catImage.src = imageUrl;
        catImage.style.opacity = '1';
        
        // Limpeza de URL anterior
        catImage.onload = () => {
            if (catImage.dataset.previousUrl) {
                URL.revokeObjectURL(catImage.dataset.previousUrl);
            }
            catImage.dataset.previousUrl = imageUrl;
        };
        
    } catch (error) {
        console.error(error);
        catImage.style.opacity = '1';
        alert('Erro ao carregar a imagem. Tente novamente.');
    }
}

// Novo Gato aleatório
btnNew.addEventListener('click', async () => {
    await loadCat('https://cataas.com/cat');
});

// Gato com tag
btnTag.addEventListener('click', async () => {
    const tag = tagInput.value.trim();
    
    if (tag === '') {
        alert('Digite uma tag no campo acima.');
        return;
    }
    
    await loadCat(`https://cataas.com/cat/${encodeURIComponent(tag)}`);
});

// Enter no input
tagInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        btnTag.click();
    }
});

// Carregar gato inicial
window.onload = async () => {
    await loadCat('https://cataas.com/cat');
};