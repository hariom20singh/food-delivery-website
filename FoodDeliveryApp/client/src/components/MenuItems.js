import React from 'react';

const MenuItems = ({ restaurant, onBack }) => {
  return (
    <div className="menu-container">
      <button className="back-button" onClick={onBack}>← Back to Restaurants</button>
      
      <div className="menu-header">
        <h1 className="menu-title">{restaurant.name}</h1>
        <p className="menu-subtitle">{restaurant.cuisine}</p>
        <div className="menu-info">
          <span className="menu-rating">★ {restaurant.rating}</span>
          <span className="menu-delivery">🕐 {restaurant.deliveryTime}</span>
        </div>
      </div>

      <div className="menu-items-grid">
        {restaurant.menuItems.map((item) => (
          <div key={item.id} className="menu-item-card">
            <img src={item.image} alt={item.name} className="menu-item-image" />
            <div className="menu-item-details">
              <h3 className="menu-item-name">{item.name}</h3>
              <p className="menu-item-description">{item.description}</p>
              <div className="menu-item-footer">
                <span className="menu-item-price">₹{item.price}</span>
                <button className="add-button">Add +</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuItems;
