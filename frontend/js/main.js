document.addEventListener('DOMContentLoaded', () => {
    loadLabourCategories();
});

async function loadLabourCategories() {
    const categoriesContainer = document.getElementById('categories');
    if(!categoriesContainer) return;

    try {
        const res = await fetch('http://localhost:3000/api/labour/categories');
        const categories = await res.json();

        categoriesContainer.innerHTML = '<h2>Categories</h2>' + categories.map(c => `
            <div class="category-card">
                <h3>${c.name}</h3>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading labour categories:', error);
        categoriesContainer.innerHTML = '<h2>Error loading categories</h2>';
    }
}
