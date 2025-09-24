<?php
session_start();
header("Content-Type: application/json");

// Initialize cart if not exists
if (!isset($_SESSION['cart'])) {
    $_SESSION['cart'] = [];
}

// Handle Add to Cart
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);

    if (isset($data['id'], $data['title'], $data['price'])) {
        $_SESSION['cart'][] = [
            "id" => $data['id'],
            "title" => $data['title'],
            "price" => $data['price']
        ];
    }
}

// Calculate total
$total = 0;
foreach ($_SESSION['cart'] as $item) {
    $total += $item['price'];
}

// Return JSON response
echo json_encode([
    "cart" => $_SESSION['cart'],
    "total" => $total
]);
