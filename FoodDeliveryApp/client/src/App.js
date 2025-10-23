import React, { useState } from 'react';
import './App.css';
import RestaurantCard from './components/RestaurantCard';
import MenuItems from './components/MenuItems';
import { restaurantsData } from './mockData';

function App() {
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const handleRestaurantClick = (restaurant) => {
    setSelectedRestaurant(restaurant);
  };

  const handleBackToList = () => {
    setSelectedRestaurant(null);
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="app-header">
        <h1 className="app-title">🍽️ FoodieHub</h1>
        <p className="app-tagline">Delicious food delivered to your door</p>
      </header>

      {/* Main Content */}
      {selectedRestaurant ? (
        <MenuItems restaurant={selectedRestaurant} onBack={handleBackToList} />
      ) : (
        <div className="restaurants-container">
          <h2 className="section-title">Available Restaurants</h2>
          <div className="restaurants-grid">
            {restaurantsData.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onClick={() => handleRestaurantClick(restaurant)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
