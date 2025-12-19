// cartHandler.js - Updated to save product image

const CartManager = {
    cartKey: 'kickzoneCart',
    
    init() {
        this.loadCart();
        this.attachEventListeners();
    },
    
    loadCart() {
        const savedCart = localStorage.getItem(this.cartKey);
        return savedCart ? JSON.parse(savedCart) : [];
    },
    
    saveCart(cart) {
        localStorage.setItem(this.cartKey, JSON.stringify(cart));
    },
    
    addToCart(product, quantity = 1) {
        let cart = this.loadCart();
        const existingItem = cart.find(item => 
            item.name === product.name && 
            item.image === product.image // لو نفس المنتج ونفس الصورة
        );
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({...product, quantity});
        }
        
        this.saveCart(cart);
        alert(`${quantity} × ${product.name} added to cart!`);
    },
    
    attachEventListeners() {
        // للـ Add to Cart في index.html و products.html
        document.querySelectorAll('.cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault(); // عشان ما يروحش لصفحة المنتج لو داخل <a>
                e.stopPropagation(); // مهم جدًا عشان ما يتنقلش لـ product.html

                const productElement = btn.closest('.product');
                if (!productElement) return;

                const title = productElement.querySelector('.product-title').textContent.trim();
                const priceStr = productElement.querySelector('.box-p').textContent.trim();
                const price = parseFloat(priceStr.replace('Price: $', '').replace('.00', ''));
                const imgElement = productElement.querySelector('.product-img img');
                const image = imgElement ? imgElement.src : 'static/images/football-stadium-bg.jpg';

                this.addToCart({ name: title, price, image });
            });
        });

        // للـ Add to Cart في product.html (صفحة التفاصيل)
        const addToCartBtn = document.querySelector('.single-product-cart-btn');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                const name = document.querySelector('#single-product-title').textContent.trim();
                const priceStr = document.querySelector('#single-product-price').textContent.trim();
                const price = parseFloat(priceStr.replace('$', '').replace('.00', ''));
                const image = document.querySelector('#single-product-box-image img').src;
                const quantitySpan = document.querySelector('#update-cart-container span');
                const quantity = parseInt(quantitySpan.textContent) || 1;

                this.addToCart({ name, price, image }, quantity);
            });
        }

        // أزرار الكمية في product.html
        const plusBtn = document.querySelector('#plus-btn');
        const minusBtn = document.querySelector('#minus-btn');
        const quantitySpan = document.querySelector('#update-cart-container span');
        
        if (plusBtn && minusBtn && quantitySpan) {
            plusBtn.addEventListener('click', () => {
                let qty = parseInt(quantitySpan.textContent);
                quantitySpan.textContent = qty + 1;
            });
            
            minusBtn.addEventListener('click', () => {
                let qty = parseInt(quantitySpan.textContent);
                if (qty > 1) quantitySpan.textContent = qty - 1;
            });
        }

        // أزرار الحجم (اختياري)
        document.querySelectorAll('.single-product-blocks').forEach(btn => {
            if (['S', 'M', 'L'].includes(btn.textContent.trim())) {
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.single-product-blocks').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                });
            }
        });
    }
};

// تشغيل عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => CartManager.init());