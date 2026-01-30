<?php
session_start();

// Inicializar contadores
$cart_item_count = 0;
$cart_subtotal = 0.00;
$cart_items_display = [];

if (isset($_SESSION['cart']) && is_array($_SESSION['cart'])) {
    foreach ($_SESSION['cart'] as $item_id => $item_details) {
        $quantity = $item_details['quantity'] ?? 1;
        $price = $item_details['price'] ?? 0.00;
        $title = $item_details['title'] ?? $item_details['name'] ?? 'Sin título';
        $image = $item_details['image_path'] ?? 'imagenes/default_manual.png';

        $cart_item_count += $quantity;
        $cart_subtotal += $quantity * $price;

        $cart_items_display[] = [
            'id' => $item_id,
            'title' => htmlspecialchars($title),
            'price' => number_format($price, 2),
            'quantity' => $quantity,
            'image' => htmlspecialchars($image)
        ];
    }
}

// Incluir encabezado común (asegúrate que header.php cierre con <body>)
include("header.php"); 
?>

<div class="container">
    <h2>Mi Carrito</h2>

    <?php if (empty($cart_items_display)): ?>
        <p class="empty-cart">Tu carrito está vacío. <a href="shop.php">Ir a la tienda</a></p>
    <?php else: ?>
        <?php foreach ($cart_items_display as $item): ?>
            <div class="cart-item">
                <img src="<?php echo $item['image']; ?>" alt="<?php echo $item['title']; ?>">
                <div class="item-details">
                    <div class="item-title"><?php echo $item['title']; ?></div>
                    <div class="item-price">Precio: $<?php echo $item['price']; ?></div>
                    <div class="item-quantity">
                        Cantidad:
                        <input type="number" value="<?php echo $item['quantity']; ?>" min="1" data-item-id="<?php echo $item['id']; ?>">
                    </div>
                </div>
                <button class="remove-item" data-item-id="<?php echo $item['id']; ?>">&times;</button>
            </div>
        <?php endforeach; ?>

        <div class="subtotal">
            Subtotal: $<?php echo number_format($cart_subtotal, 2); ?>
        </div>

        <div class="actions">
            <a href="shop.php" class="btn-shop">Seguir comprando</a>
            <a href="descargar_carrito.php" class="btn-download">Descargar manuales</a>
        </div>
    <?php endif; ?>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {

    // Eliminar ítem del carrito con AJAX
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function () {
            const itemId = this.dataset.itemId;
            if (confirm('¿Eliminar este artículo del carrito?')) {
                fetch('remove_from_cart.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    },
                    body: `manual_id=${encodeURIComponent(itemId)}`
                })
                .then(res => res.json())
                .then(data => {
                    if (data.success) {
                        this.closest('.cart-item').remove();
                        location.reload(); // para actualizar subtotal
                    } else {
                        alert(data.message || 'Error al eliminar.');
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('Error inesperado al eliminar.');
                });
            }
        });
    });

    // Cambiar cantidad con AJAX
    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.addEventListener('change', function () {
            const itemId = this.dataset.itemId;
            const newQuantity = parseInt(this.value);
            if (newQuantity < 1) {
                alert('Cantidad mínima es 1.');
                this.value = 1;
                return;
            }

            fetch('update_quantity.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: `manual_id=${encodeURIComponent(itemId)}&quantity=${encodeURIComponent(newQuantity)}`
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    location.reload(); // actualiza subtotal
                } else {
                    alert(data.message || 'Error al actualizar cantidad.');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Error inesperado al actualizar cantidad.');
            });
        });
    });

});
</script>

</body>
</html>
