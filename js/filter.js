// Filter functionality for collection pages

document.addEventListener('DOMContentLoaded', () => {
    const categoryFilter = document.getElementById('categoryFilter');
    const occasionFilter = document.getElementById('occasionFilter');
    const fabricFilter = document.getElementById('fabricFilter');
    const colorFilter = document.getElementById('colorFilter');
    const ageFilter = document.getElementById('ageFilter');
    const resetBtn = document.getElementById('resetFilters');
    
    // Get all product cards
    const productCards = document.querySelectorAll('.product-card');
    const categoryBlocks = document.querySelectorAll('.category-block');
    
    // Filter function
    function filterProducts() {
        const selectedCategory = categoryFilter ? categoryFilter.value : 'all';
        const selectedOccasion = occasionFilter ? occasionFilter.value : 'all';
        const selectedFabric = fabricFilter ? fabricFilter.value : 'all';
        const selectedColor = colorFilter ? colorFilter.value : 'all';
        const selectedAge = ageFilter ? ageFilter.value : 'all';
        
        let visibleCount = 0;
        
        productCards.forEach(card => {
            const cardCategory = card.closest('.category-block')?.dataset.category || 'all';
            const cardOccasion = card.dataset.occasion || '';
            const cardFabric = card.dataset.fabric || '';
            const cardColor = card.dataset.color || '';
            const cardAge = card.dataset.age || '';
            
            // Check if card matches all filters
            const categoryMatch = selectedCategory === 'all' || cardCategory === selectedCategory;
            const occasionMatch = selectedOccasion === 'all' || cardOccasion === selectedOccasion;
            const fabricMatch = selectedFabric === 'all' || cardFabric === selectedFabric;
            const colorMatch = selectedColor === 'all' || cardColor === selectedColor;
            const ageMatch = !ageFilter || selectedAge === 'all' || cardAge === selectedAge || cardAge === 'all';
            
            if (categoryMatch && occasionMatch && fabricMatch && colorMatch && ageMatch) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Show/hide category blocks based on selection
        if (categoryFilter && selectedCategory !== 'all') {
            categoryBlocks.forEach(block => {
                if (block.dataset.category === selectedCategory) {
                    block.style.display = 'block';
                } else {
                    block.style.display = 'none';
                }
            });
        } else {
            categoryBlocks.forEach(block => {
                block.style.display = 'block';
            });
        }
        
        // Show no results message if no products visible
        showNoResultsMessage(visibleCount);
    }
    
    // Show/hide no results message
    function showNoResultsMessage(count) {
        const existingMessage = document.querySelector('.no-results-message');
        
        if (count === 0) {
            if (!existingMessage) {
                const message = document.createElement('div');
                message.className = 'no-results-message';
                message.innerHTML = `
                    <i class="fas fa-search"></i>
                    <h3>No Products Found</h3>
                    <p>Try adjusting your filters to find what you're looking for.</p>
                `;
                document.querySelector('.collection-section .container').appendChild(message);
            }
        } else {
            if (existingMessage) {
                existingMessage.remove();
            }
        }
    }
    
    // Add event listeners to filters
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }
    if (occasionFilter) {
        occasionFilter.addEventListener('change', filterProducts);
    }
    if (fabricFilter) {
        fabricFilter.addEventListener('change', filterProducts);
    }
    if (colorFilter) {
        colorFilter.addEventListener('change', filterProducts);
    }
    if (ageFilter) {
        ageFilter.addEventListener('change', filterProducts);
    }
    
    // Reset filters
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (categoryFilter) categoryFilter.value = 'all';
            if (occasionFilter) occasionFilter.value = 'all';
            if (fabricFilter) fabricFilter.value = 'all';
            if (colorFilter) colorFilter.value = 'all';
            if (ageFilter) ageFilter.value = 'all';
            
            filterProducts();
        });
    }
});

// Add CSS for no results message
const style = document.createElement('style');
style.textContent = `
    .no-results-message {
        text-align: center;
        padding: 4rem 2rem;
        color: var(--light-gray);
    }
    
    .no-results-message i {
        font-size: 4rem;
        color: var(--accent-rose-gold);
        margin-bottom: 1rem;
        opacity: 0.5;
    }
    
    .no-results-message h3 {
        font-size: 2rem;
        margin-bottom: 1rem;
        color: var(--cream);
    }
    
    .no-results-message p {
        font-size: 1.1rem;
        color: var(--medium-gray);
    }
    
    .error-message {
        color: #ff6b6b;
        font-size: 0.875rem;
        margin-top: 0.5rem;
        display: block;
    }
    
    .form-group input.error,
    .form-group select.error,
    .form-group textarea.error {
        border-color: #ff6b6b !important;
    }
    
    .success-message {
        background: rgba(76, 175, 80, 0.2);
        border: 1px solid #4CAF50;
        color: #4CAF50;
        padding: 1.5rem;
        border-radius: 8px;
        margin-bottom: 2rem;
        display: flex;
        align-items: center;
        gap: 1rem;
        animation: fadeInUp 0.5s ease;
    }
    
    .success-message i {
        font-size: 1.5rem;
    }
`;
document.head.appendChild(style);
