const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');

// Product routes
router.post('/products', inventoryController.createProduct);

// Stock management routes (MUST be before /:id routes)
router.post('/inventories/add-stock', inventoryController.addStock);
router.post('/inventories/remove-stock', inventoryController.removeStock);

// Reservation routes (MUST be before /:id routes)
router.post('/inventories/reservation', inventoryController.reservation);

// Sold routes (MUST be before /:id routes)
router.post('/inventories/sold', inventoryController.sold);

// Inventory routes (MUST be after routes with specific paths)
router.get('/inventories', inventoryController.getAllInventories);
router.get('/inventories/:id', inventoryController.getInventoryById);

module.exports = router;
