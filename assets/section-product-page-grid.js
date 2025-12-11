document.addEventListener('DOMContentLoaded', function () {
    const forms = document.querySelectorAll('#product-page-grid .product-form');

    forms.forEach(function (form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();

            const formData = new FormData(form);
            const addButton = form.querySelector('.js-add-to-cart');

            if (addButton) {
                addButton.disabled = true;
                addButton.textContent = '{{ section.settings.adding_label | escape }}';
            }

            fetch('/cart/add.js', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
                .then(function (response) {
                    if (!response.ok) {
                        throw new Error('Add to cart failed');
                    }
                    return response.json();
                })
                .then(function () {
                    return fetch('/cart.js', {
                        method: 'GET',
                        headers: {
                            'Accept': 'application/json'
                        }
                    });
                })
                .then(function (response) {
                    if (!response.ok) {
                        throw new Error('Fetching cart failed');
                    }
                    return response.json();
                })
                .then(function (cart) {
                    const count = cart.item_count;

                    const bubbleCountEl = document.querySelector(
                        '.cart-bubble__text-count'
                    );
                    const bubbleHiddenEl = document.querySelector(
                        '#cart-bubble-text .visually-hidden'
                    );

                    if (bubbleCountEl) {
                        bubbleCountEl.textContent = count;
                    }
                    if (bubbleHiddenEl) {
                        bubbleHiddenEl.textContent = 'Total items in cart: ' + count;
                    }

                    if (addButton) {
                        addButton.disabled = false;
                        addButton.textContent =
                            '{{ section.settings.added_label | escape }}';
                        setTimeout(function () {
                            addButton.textContent =
                                '{{ section.settings.add_to_cart_label | escape }}';
                        }, 1500);
                    }
                })
                .catch(function () {
                    if (addButton) {
                        addButton.disabled = false;
                        addButton.textContent =
                            '{{ section.settings.add_to_cart_label | escape }}';
                    }
                    alert('Sorry, there was a problem adding to cart.');
                });
        });
    });
});
