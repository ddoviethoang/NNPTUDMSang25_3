const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');

// Product routes
router.post('/products', inventoryController.createProduct);

// Inventory routes
router.get('/inventories', inventoryController.getAllInventories);
router.get('/inventories/:id', inventoryController.getInventoryById);

// Stock management routes
router.post('/add-stock', inventoryController.addStock);
router.post('/remove-stock', inventoryController.removeStock);

// Reservation routes
router.post('/reservation', inventoryController.reservation);

// Sold routes
router.post('/sold', inventoryController.sold);

module.exports = router;
