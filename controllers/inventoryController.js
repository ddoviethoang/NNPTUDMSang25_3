const Inventory = require('../models/Inventory');
const Product = require('../models/Product');

// Get all inventories with product information
exports.getAllInventories = async (req, res) => {
  try {
    const inventories = await Inventory.find().populate('product');
    res.status(200).json({
      success: true,
      data: inventories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get inventory by ID with product information
exports.getInventoryById = async (req, res) => {
  try {
    const inventory = await Inventory.findById(req.params.id).populate('product');
    if (!inventory) {
      return res.status(404).json({
        success: false,
        message: 'Inventory not found'
      });
    }
    res.status(200).json({
      success: true,
      data: inventory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Add stock
exports.addStock = async (req, res) => {
  try {
    const { product, quantity } = req.body;

    if (!product || !quantity || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Product ID and positive quantity are required'
      });
    }

    // Check if product exists
    const existingProduct = await Product.findById(product);
    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Find or create inventory
    let inventory = await Inventory.findOne({ product });
    if (!inventory) {
      return res.status(404).json({
        success: false,
        message: 'Inventory not found for this product'
      });
    }

    inventory.stock += quantity;
    await inventory.save();

    const updatedInventory = await inventory.populate('product');

    res.status(200).json({
      success: true,
      message: `Stock increased by ${quantity}`,
      data: updatedInventory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Remove stock
exports.removeStock = async (req, res) => {
  try {
    const { product, quantity } = req.body;

    if (!product || !quantity || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Product ID and positive quantity are required'
      });
    }

    // Check if product exists
    const existingProduct = await Product.findById(product);
    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Find inventory
    const inventory = await Inventory.findOne({ product });
    if (!inventory) {
      return res.status(404).json({
        success: false,
        message: 'Inventory not found for this product'
      });
    }

    if (inventory.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient stock. Available: ${inventory.stock}, Requested: ${quantity}`
      });
    }

    inventory.stock -= quantity;
    await inventory.save();

    const updatedInventory = await inventory.populate('product');

    res.status(200).json({
      success: true,
      message: `Stock decreased by ${quantity}`,
      data: updatedInventory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Reservation: decrease stock and increase reserved
exports.reservation = async (req, res) => {
  try {
    const { product, quantity } = req.body;

    if (!product || !quantity || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Product ID and positive quantity are required'
      });
    }

    // Check if product exists
    const existingProduct = await Product.findById(product);
    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Find inventory
    const inventory = await Inventory.findOne({ product });
    if (!inventory) {
      return res.status(404).json({
        success: false,
        message: 'Inventory not found for this product'
      });
    }

    if (inventory.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient stock for reservation. Available: ${inventory.stock}, Requested: ${quantity}`
      });
    }

    inventory.stock -= quantity;
    inventory.reserved += quantity;
    await inventory.save();

    const updatedInventory = await inventory.populate('product');

    res.status(200).json({
      success: true,
      message: `Reserved ${quantity} items`,
      data: updatedInventory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Sold: decrease reserved and increase soldCount
exports.sold = async (req, res) => {
  try {
    const { product, quantity } = req.body;

    if (!product || !quantity || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Product ID and positive quantity are required'
      });
    }

    // Check if product exists
    const existingProduct = await Product.findById(product);
    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Find inventory
    const inventory = await Inventory.findOne({ product });
    if (!inventory) {
      return res.status(404).json({
        success: false,
        message: 'Inventory not found for this product'
      });
    }

    if (inventory.reserved < quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient reserved items. Available: ${inventory.reserved}, Requested: ${quantity}`
      });
    }

    inventory.reserved -= quantity;
    inventory.soldCount += quantity;
    await inventory.save();

    const updatedInventory = await inventory.populate('product');

    res.status(200).json({
      success: true,
      message: `Sold ${quantity} items`,
      data: updatedInventory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create product and auto-create inventory
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category, sku } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        success: false,
        message: 'Name and price are required'
      });
    }

    // Create product
    const product = new Product({
      name,
      description,
      price,
      category,
      sku
    });

    await product.save();

    // Auto-create inventory
    const inventory = new Inventory({
      product: product._id,
      stock: 0,
      reserved: 0,
      soldCount: 0
    });

    await inventory.save();

    const populatedInventory = await inventory.populate('product');

    res.status(201).json({
      success: true,
      message: 'Product created successfully with inventory',
      data: {
        product,
        inventory: populatedInventory
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
