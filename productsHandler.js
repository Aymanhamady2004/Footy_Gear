document.addEventListener('DOMContentLoaded', function () {

    let all_products = productStorage() 

    let firstBoxIndex = 0;
    const boxesDisplayedPerPage = 8;
    let lastBoxIndex = firstBoxIndex + boxesDisplayedPerPage;

    let pageNumber;

    function updatePage(allProductsDisplayed) {
        for (let i = 0; i < allProductsDisplayed.length; i++) {
            if (i >= firstBoxIndex && i < lastBoxIndex) {
                allProductsDisplayed[i].style.display = "flex"
            }
            else {
                allProductsDisplayed[i].style.display = "none"
            }
        }

        pageNumber = (firstBoxIndex/boxesDisplayedPerPage) + 1;
        document.querySelector('#page-number').innerHTML = pageNumber;
    }
    
    function nextPage(allProductsDisplayed) {
        if (lastBoxIndex < allProductsDisplayed.length) {
            firstBoxIndex = firstBoxIndex + boxesDisplayedPerPage;
            lastBoxIndex = firstBoxIndex + boxesDisplayedPerPage;
        }

        lastBoxIndex = Math.min(lastBoxIndex, allProductsDisplayed.length)
        updatePage(allProductsDisplayed)
    }

    function prevPage(allProductsDisplayed) {
        if (firstBoxIndex >= boxesDisplayedPerPage) {
            firstBoxIndex = firstBoxIndex - boxesDisplayedPerPage;
            lastBoxIndex = firstBoxIndex + boxesDisplayedPerPage;
        }
        updatePage(allProductsDisplayed)
    }

    function displayProducts(productsArray) {
        let productContentHtml = '';
        for (let i = 0; i < productsArray.length; i++) {
            productContentHtml += `
            <a href="product.html" style="text-decoration: none">
                <div class="product" style="display: none">
                    <div class="product-img">
                        <img src="static/images/products/${productsArray[i].type.replace(' ', '-')}-${(i % 8) + 1}.jpg">
                    </div>
                    <div class="product-section-1">
                        <div class="product-title">${productsArray[i].name}</div>
                    </div>
                    <div class="product-section-2">
                        <div class="box-p">Price: $${productsArray[i].price}.00</div>
                        <div>
                            <button class="cart-btn" type="button">ADD TO CART</button>
                        </div>
                    </div>
                </div>
            </a>`
        }

        productContent.innerHTML = productContentHtml;
        displayProductHandler()
    }

    function button_clicked(btn, buttons, all_products) {
        
        
        for (let i = 0; i < buttons.length; i++) {
            buttons[i].classList.remove('active');
        }
        btn.classList.add('active');
        

        let contentType = btn.innerText.toLowerCase(); 
        let currentProductType = all_products.filter(obj => obj.type === contentType); 
        console.log("current: ", currentProductType)

        if (contentType === "all products") {
            displayProducts(all_products);
        }
        else {
            displayProducts(currentProductType);
        }

        firstBoxIndex = 0;
        lastBoxIndex = firstBoxIndex + boxesDisplayedPerPage;
        
        let allProductsDisplayed = document.querySelectorAll('.product');
        updatePage(allProductsDisplayed);
    }

    let buttons = document.querySelectorAll('.product-type-btn');
    let productContent = document.querySelector('#product-content');

    buttons.forEach(function(btn) {
        if (btn.innerText === "All Products") {
            
           
            btn.classList.add('active');
         

            displayProducts(all_products); 

            let allProductsDisplayed = document.getElementsByClassName('product');
            updatePage(allProductsDisplayed) 
            buttonHandler(allProductsDisplayed) 
        }

        btn.addEventListener('click', function () {
            button_clicked(btn, buttons, all_products);
        })
    })

    function buttonHandler(allProductsDisplayed) {
        let clickNext = document.getElementById('next-page-btn');
        let clickPrev = document.getElementById('prev-page-btn');
        let firstPage = document.querySelector('#first-page-btn');
        let lastPage = document.querySelector('#last-page-btn');

        clickNext.addEventListener('click', function () {
            nextPage(allProductsDisplayed)
        })

        clickPrev.addEventListener('click', function () {
            prevPage(allProductsDisplayed)
        })

        firstPage.addEventListener('click', function () {
            firstBoxIndex = 0;
            lastBoxIndex = firstBoxIndex + boxesDisplayedPerPage;
            updatePage(allProductsDisplayed)
        })

        lastPage.addEventListener('click', function () {
            lastBoxIndex = allProductsDisplayed.length;
            if ((allProductsDisplayed.length % boxesDisplayedPerPage) == 0) {
                firstBoxIndex = lastBoxIndex - boxesDisplayedPerPage;
            }
            else {
                firstBoxIndex = parseInt(allProductsDisplayed.length / boxesDisplayedPerPage) * boxesDisplayedPerPage;
            }
            updatePage(allProductsDisplayed)
        })
    }
})