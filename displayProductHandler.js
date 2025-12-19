
const ProductDisplay = {
    init() {
        this.attachEventListeners();
    },

    attachEventListeners() {
        const products = document.querySelectorAll('.product');
        
        if (!products.length) {
            console.warn('No products to display');
            return;
        }

        products.forEach(product => {
            product.addEventListener('click', (e) => this.handleProductClick(e, product));
        });
    },

    handleProductClick(event, productElement) {
        try {
            const productData = this.extractProductData(productElement);
            this.saveToLocalStorage(productData);
        } catch (error) {
            console.error('Product processing error:', error);
        }
    },

    extractProductData(element) {
        const titleElement = element.querySelector('.product-title');
        const imageElement = element.querySelector('img');
        const priceElement = element.querySelector('.box-p');

        if (!titleElement || !imageElement || !priceElement) {
            throw new Error('Incomplete product data');
        }

        return {
            name: titleElement.textContent.trim(),
            image: imageElement.getAttribute('src'),
            price: priceElement.innerText.replace('Price: ', '').trim()
        };
    },

    saveToLocalStorage(productData) {
        try {
            localStorage.setItem('itemName', productData.name);
            localStorage.setItem('itemImage', productData.image);
            localStorage.setItem('itemPrice', productData.price);
        } catch (error) {
            console.error('Data saving failed:', error);
        }
    },

    clearStorage() {
        localStorage.removeItem('itemName');
        localStorage.removeItem('itemImage');
        localStorage.removeItem('itemPrice');
    }
};

function displayProductHandler() {
    ProductDisplay.init();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', displayProductHandler);
} else {
    displayProductHandler();
}