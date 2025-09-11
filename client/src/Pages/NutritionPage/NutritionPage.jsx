import React, { useState, useEffect } from 'react';
import axios from 'axios';
//import FoodItemList from '../../Components/Food/FoodItemList';
import './NutritionPage.css';
import { jwtDecode } from 'jwt-decode';

const NutritionPage = () => {
  const [logs, setLogs] = useState([]);
  const [foodItems, setFoodItems] = useState([]);
  const [mealType, setMealType] = useState('breakfast');
  const [foodItemName, setFoodItemName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [selectedFoodItem, setSelectedFoodItem] = useState(null);
  const [showCustomFoodForm, setShowCustomFoodForm] = useState(false);
  const [customFoodName, setCustomFoodName] = useState('');
  const [customCalories, setCustomCalories] = useState('');
  const [customCarbs, setCustomCarbs] = useState('');
  const [customProteins, setCustomProteins] = useState('');
  const [customFats, setCustomFats] = useState('');
  const [customCategory, setCustomCategory] = useState('');

  
  const getUserIdFromToken = () => {
    const token = localStorage.getItem('authToken');
    if (token) {
      const decoded = jwtDecode(token);
      return decoded.userId;
    }
    return null;
  };
  
  const userId = getUserIdFromToken();

  useEffect(() => {
    const fetchLogs = async () => {
      if (!userId) return;
      try {
        const response = await axios.get(`http://localhost:5000/FitnessTracker/nutrition/user/${userId}`);
        setLogs(response.data);
      } catch (error) {
        console.error('Error fetching nutrition logs:', error.response ? error.response.data : error.message);
      }
    };

    const fetchFoodItems = async () => {
      try {
        const response = await axios.get('http://localhost:5000/FitnessTracker/fooditems');
        setFoodItems(response.data);
      } catch (error) {
        console.error('Error fetching food items:', error.response ? error.response.data : error.message);
      }
    };

    fetchLogs();
    fetchFoodItems();
  }, [userId]);

  const handleFoodItemChange = (e) => {
    const itemName = e.target.value;
    setFoodItemName(itemName);
    const item = foodItems.find(foodItem => foodItem.itemName === itemName);
    setSelectedFoodItem(item || null);
  };
  const handleAddCustomFood = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post('http://localhost:5000/FitnessTracker/foodItems', {
      itemName: customFoodName,
      calories: Number(customCalories),
      macros: {
        carbs: Number(customCarbs),
        proteins: Number(customProteins),
        fats: Number(customFats)
      },
      category: customCategory
    });

    // Add new food to dropdown
    setFoodItems([...foodItems, response.data.foodItem]);

    // Reset form
    setCustomFoodName('');
    setCustomCalories('');
    setCustomCarbs('');
    setCustomProteins('');
    setCustomFats('');
    setCustomCategory('');
    setShowCustomFoodForm(false);

  } catch (error) {
    console.error('Error adding custom food:', error.response ? error.response.data : error.message);
  }
};


  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!selectedFoodItem) return;

  // Scale nutrients based on quantity
  const scaledCalories = (selectedFoodItem.calories / 100) * quantity;
  const scaledCarbs = (selectedFoodItem.macros.carbs / 100) * quantity;
  const scaledProteins = (selectedFoodItem.macros.proteins / 100) * quantity;
  const scaledFats = (selectedFoodItem.macros.fats / 100) * quantity;

  try {
    const response = await axios.post('http://localhost:5000/FitnessTracker/nutrition', {
      userId,
      mealType,
      foodItems: [
        {
          itemName: selectedFoodItem.itemName,
          quantity: Number(quantity),
          calories: scaledCalories,
          macros: {
            carbs: scaledCarbs,
            proteins: scaledProteins,
            fats: scaledFats
          },
        }
      ],
      logDate: new Date(),
    });

    setLogs([response.data, ...logs]);
    setFoodItemName('');
    setQuantity('');
    setSelectedFoodItem(null);
  } catch (error) {
    console.error('Error submitting new nutrition log:', error.response ? error.response.data : error.message);
  }
};


  const calculateTotals = () => {
  return logs.reduce((totals, log) => {
    if (log.foodItems) {
      log.foodItems.forEach(item => {
        totals.calories += (item.calories || 0);
        totals.carbs += (item.macros?.carbs || 0);
        totals.proteins += (item.macros?.proteins || 0);
        totals.fats += (item.macros?.fats || 0);
      });
    }
    return totals;
  }, { calories: 0, carbs: 0, proteins: 0, fats: 0 });
};

  

  const totals = calculateTotals();

  return (
    <div className="container nutrition text-center mt-4">
      <div className="row justify-content-center">
        {/* Recent Items Section */}
        <div className="col-md-6">
          <h3>Recently Consumed Items</h3>
          <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
            <table className="table table-light table-sm">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Calories</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {logs.length > 0 ? (
                  // take only the 10 most recent
                  logs.slice(0, 10).map(log =>
                    (log.foodItems ?? []).map((item, i) => (
                      <tr key={`${log._id}-${i}`}>
                        <td>{item.itemName}</td>
                        <td>{item.quantity}</td>
                        <td>{item.calories} Kcal</td>
                        <td>{new Date(log.logDate).toLocaleDateString()}</td>
                      </tr>
                    ))
                  )
                ) : (
                  <tr><td colSpan="4">No recent items</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>


        {/* Form Section */}
        <div className="col-md-6">
          <h3>Add New Log</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Meal Type</label>
              <select
                className="form-control"
                value={mealType}
                onChange={(e) => setMealType(e.target.value)}
              >
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snacks">Snacks</option>
              </select>
            </div>

            <div className="form-group">
              <label>Food Item</label>
              <select
                className="form-control"
                value={foodItemName}
                onChange={handleFoodItemChange}
                required
              >
                <option value="">Select a food item</option>
                {foodItems.length > 0 ? (
                  foodItems.map(item => (
              <option key={item._id} value={item.itemName}>
                {item.itemName} ({item.category})
              </option>
            ))

                ) : (
                  <option value="">No food items available</option>
                )}
              </select>
            </div>

            <button
              type="button"
              className="btn btn-link mt-2"
              onClick={() => setShowCustomFoodForm(!showCustomFoodForm)}
            >
              {showCustomFoodForm ? 'Cancel Adding Food' : 'Add New Food'}
            </button>
            {selectedFoodItem && (
              <div className="form-group">
                <label>Selected Food Item Details</label>
                <div>
                  <p><strong>Item:</strong> {selectedFoodItem.itemName}</p>
                  <p><strong>Calories:</strong> {(selectedFoodItem.calories || 0)} Kcal</p>
                  <p><strong>Carbs:</strong> {(selectedFoodItem.macros?.carbs || 0)}g</p>
                  <p><strong>Proteins:</strong> {(selectedFoodItem.macros?.proteins || 0)}g</p>
                  <p><strong>Fats:</strong> {(selectedFoodItem.macros?.fats || 0)}g</p>
                </div>
              </div>
            )}

            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                className="form-control"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary mt-3">Add Log</button>
          </form>

            {showCustomFoodForm && (
              <div className="card mt-3 p-3">
                <h5>Add Custom Food</h5>
                <form onSubmit={handleAddCustomFood}>
                  <div className="form-group">
                    <label>Food Name</label>
                    <input type="text" className="form-control" value={customFoodName} onChange={(e) => setCustomFoodName(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label>Calories (per 100g)</label>
                    <input type="number" className="form-control" value={customCalories} onChange={(e) => setCustomCalories(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label>Carbs (g)</label>
                    <input type="number" className="form-control" value={customCarbs} onChange={(e) => setCustomCarbs(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label>Proteins (g)</label>
                    <input type="number" className="form-control" value={customProteins} onChange={(e) => setCustomProteins(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label>Fats (g)</label>
                    <input type="number" className="form-control" value={customFats} onChange={(e) => setCustomFats(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <input type="text" className="form-control" value={customCategory} onChange={(e) => setCustomCategory(e.target.value)} required />
                  </div>
                  <button type="submit" className="btn btn-success mt-2">Add Food</button>
                </form>
              </div>
            )}
        </div>
      </div>


   {/* Display Totals */}
   <div className="row mt-4">
  <div className="col-md-12">
    <div className="card">
      <div className="card-body">
        <h4 className="card-title">Total Intake</h4>
        <p><strong>Calories:</strong> {totals.calories.toFixed(2)} Kcal</p>
        <p><strong>Carbs:</strong> {totals.carbs.toFixed(2)} g</p>
        <p><strong>Proteins:</strong> {totals.proteins.toFixed(2)} g</p>
        <p><strong>Fats:</strong> {totals.fats.toFixed(2)} g</p>
      </div>
    </div>
  </div>
</div>


   {/* Display new entries as cards 
      <div className="row mt-4">
    {logs.map(log => (
        <div className="col-md-4" key={log._id}>
            <div className="card mb-4">
                <div className="card-body">
                    <h5 className="card-title">{log.mealType?.charAt(0).toUpperCase() + log.mealType?.slice(1) || 'N/A'}</h5>
                    <table className="table table-sm">
                        <tbody>
                            {log.foodItems && log.foodItems.length > 0 ? (
                                log.foodItems.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.itemName || 'N/A'}</td>
                                        <td>{item.quantity || 'N/A'}</td>
                                        <td>{item.calories || 0} cal</td>
                                        <td>Carbs: {item.macros?.carbs || 0}g</td>
                                        <td>Proteins: {item.macros?.proteins || 0}g</td>
                                        <td>Fats: {item.macros?.fats || 0}g</td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="6">No food items</td></tr>
                            )}
                        </tbody>
                    </table>
                    <p className="card-text">Date: {new Date(log.logDate).toLocaleDateString() || 'N/A'}</p>
                </div>
            </div>
        </div>
    ))}
</div>
*/}

    </div>
  );
};

export default NutritionPage;