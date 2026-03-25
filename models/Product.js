const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    category: {
      type: String,
      trim: true
    },
    sku: {
      type: String,
      unique: true,
      sparse: true
    }
  },
  { timestamps: true }
);

// Auto-generate SKU if not provided
productSchema.pre('save', function(next) {
  if (!this.sku) {
    this.sku = `SKU-${this.name.toUpperCase().replace(/\s+/g, '-')}-${Date.now()}`;
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);
