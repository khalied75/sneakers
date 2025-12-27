// Data & Variables
        const productImages = [
            "../img/image-product-1.jpg",
            "../img/image-product-2.jpg",
            "../img/image-product-3.jpg",
            "../img/image-product-4.jpg"
        ];
        let currentImgIndex = 0;
        let quantity = 0;

        // --- Gallery Logic ---
        function updateImage(index, element) {
            currentImgIndex = index;
            document.getElementById('mainImg').src = productImages[index];
            
            // Update UI for thumbnails
            document.querySelectorAll('.thumb-container').forEach(el => {
                el.classList.remove('active-thumbnail', 'border-orange-500');
                el.classList.add('border-transparent');
            });
            element.classList.add('active-thumbnail', 'border-orange-500');
            element.classList.remove('border-transparent');
        }

        // Mobile Next/Prev
        document.getElementById('nextBtn').onclick = () => {
            currentImgIndex = (currentImgIndex + 1) % productImages.length;
            document.getElementById('mainImg').src = productImages[currentImgIndex];
        };
        document.getElementById('prevBtn').onclick = () => {
            currentImgIndex = (currentImgIndex - 1 + productImages.length) % productImages.length;
            document.getElementById('mainImg').src = productImages[currentImgIndex];
        };

        // --- Mobile Menu Logic ---
        const mobileMenu = document.getElementById('mobileMenu');
        const menuOverlay = document.getElementById('menuOverlay');
        
        document.getElementById('openMenu').onclick = () => {
            mobileMenu.classList.remove('-translate-x-full');
            menuOverlay.classList.remove('hidden');
        };
        
        const closeMenuFunc = () => {
            mobileMenu.classList.add('-translate-x-full');
            menuOverlay.classList.add('hidden');
        };
        document.getElementById('closeMenu').onclick = closeMenuFunc;
        menuOverlay.onclick = closeMenuFunc;

        // --- Cart & Quantity Logic ---
        function changeQty(val) {
            quantity = Math.max(0, quantity + val);
            document.getElementById('qtyVal').innerText = quantity;
        }

        document.getElementById('cartBtn').onclick = () => {
            document.getElementById('cartModal').classList.toggle('hidden');
        };

        function addToCart() {
            const badge = document.getElementById('cartBadge');
            const cartBody = document.getElementById('cartBody');
            
            if (quantity > 0) {
                badge.innerText = quantity;
                badge.classList.remove('hidden');
                cartBody.innerHTML = `
                    <div class="w-full flex flex-col gap-6">
                        <div class="flex items-center justify-between text-gray-500 font-normal">
                            <img src="${productImages[0]}" class="w-12 rounded">
                            <div>
                                <p>Fall Limited Edition Sneakers</p>
                                <p>$125.00 x ${quantity} <b class="text-black">$${125 * quantity}.00</b></p>
                            </div>
                            <button onclick="resetCart()"><img src="https://raw.githubusercontent.com/Arun_dev10/E-commerce-product-page/main/images/icon-delete.svg"></button>
                        </div>
                        <button class="bg-orange-500 text-white w-full py-4 rounded-xl font-bold">Checkout</button>
                    </div>
                `;
            }
        }

        function resetCart() {
            quantity = 0;
            document.getElementById('qtyVal').innerText = 0;
            document.getElementById('cartBadge').classList.add('hidden');
            document.getElementById('cartBody').innerHTML = "Your cart is empty.";
        }