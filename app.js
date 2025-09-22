document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Element Selection ---
  const treeGrid = document.getElementById('grid');
  const cartList = document.getElementById('cart-list');
  const cartTotalEl = document.getElementById('cart-total');
  const clearCartBtn = document.getElementById('clear-cart');
  const categoriesContainer = document.getElementById('categories');
  const allTreeCards = document.querySelectorAll('.card.tree');

  let cart = [];


  const renderCart = () => {
    // Clear the current cart list
    cartList.innerHTML = '';

    // If cart is empty
    if (cart.length === 0) {
      cartList.innerHTML = '<p style="text-align: center; color: var(--muted);">Your cart is empty.</p>';
      cartTotalEl.textContent = '৳0';
      return;
    }

    let total = 0;

    // Create and append each cart item to the list
    cart.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `
        <div class="cart-item__details">
          <span>${item.name}</span>
          <small>৳${item.price} x ${item.quantity}</small>
        </div>
        <button class="cart-item__remove" data-name="${item.name}" aria-label="Remove ${item.name}">&times;</button>
      `;
      cartList.appendChild(li);
      total += item.price * item.quantity;
    });

    // Update total price
    cartTotalEl.textContent = `৳${total}`;
  };

    @param {string} name - The name of the tree.
    @param {number} price - The price of the tree.
   
  const addToCart = (name, price) => {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    renderCart();
  };
  
 
    @param {string} name - The name of the item to remove.
   
  const removeFromCart = (name) => {
    cart = cart.filter(item => item.name !== name);
    renderCart();
  };

 
  const clearCart = () => {
    cart = [];
    renderCart();
  };
  
  
  
    @param {string} 
   
  const filterTrees = (category) => {
    allTreeCards.forEach(card => {
      const cardCategory = card.querySelector('.card__tag').textContent;
      
      if (category === 'All Trees' || cardCategory === category) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  };

  // --- Event Listeners ---


  if (treeGrid) {
    treeGrid.addEventListener('click', (e) => {
      if (e.target.classList.contains('add-to-cart')) {
        const card = e.target.closest('.card.tree');
        const name = card.querySelector('h4').textContent;
        const priceString = card.querySelector('.price').textContent;
        const price = parseInt(priceString.replace('৳', ''));

        addToCart(name, price);
      }
    });
  }

  // Listen for clicks on remove buttons within the cart
  if (cartList) {
    cartList.addEventListener('click', (e) => {
      if (e.target.classList.contains('cart-item__remove')) {
        const name = e.target.dataset.name;
        removeFromCart(name);
      }
    });
  }
  
  // Listen for clicks on the "Clear" cart button
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', clearCart);
  }
  
  // Listen for clicks on category filter pills
  if (categoriesContainer) {
    categoriesContainer.addEventListener('click', (e) => {
      if(e.target.classList.contains('pill')) {
        // Update active pill style
        document.querySelector('.pill--active').classList.remove('pill--active');
        e.target.classList.add('pill--active');
        
        // Filter the trees
        const selectedCategory = e.target.textContent;
        filterTrees(selectedCategory);
      }
    });
  }


  renderCart(); 
});