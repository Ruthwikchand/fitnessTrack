const mongoose = require('mongoose');

const nutritionSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  mealType: {
    type: String,
    enum: ['breakfast', 'lunch', 'dinner', 'snacks'],
    required: true
  },
  foodItems: [{
    foodItemId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'FoodItem',   // link to FoodItem collection
        required: false,   // allow manual entry too
      },
    itemName: {
      type: String,
      },
    quantity: {
      type: Number,
      required:true
    },
    calories: {
      type: Number
    },
    macros: {
      carbs: {
        type: Number
      },
      proteins: {
        type: Number
      },
      fats: {
        type: Number
      }
    }
  }],
  logDate: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Nutrition', nutritionSchema);