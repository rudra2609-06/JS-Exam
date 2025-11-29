# Product Management System

A simple product management application built with HTML, Tailwind CSS, and vanilla JavaScript. This application allows users to add, edit, delete, and search products with data persistence using localStorage.

## Features

- **Add Products**: Create new products with name, category, price, and image URL
- **Edit Products**: Modify existing product details
- **Delete Products**: Remove products from the list
- **Search Products**: Real-time search functionality to filter products by name
- **Data Persistence**: All data is saved to browser's localStorage
- **Responsive Design**: Built with Tailwind CSS for a clean, modern interface

## Technologies Used

- HTML5
- CSS (Tailwind CSS via CDN)
- JavaScript (Vanilla)
- localStorage for data persistence

## File Structure

```
project/
│
├── index.html          # Main HTML file
├── JS/
│   └── script.js       # JavaScript functionality
└── img/
    └── logo.svg        # Flipkart logo
```

## Getting Started

1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start adding products!

## Usage

### Adding a Product

1. Fill in the product form with:
   - Product Name
   - Category (Electronics, Beauty, or Baby Care)
   - Price (must be greater than 0)
   - Image URL
2. Click the "Submit" button
3. Product will appear in the table below

### Editing a Product

1. Click the "Edit" button next to any product
2. Form will auto-fill with product details
3. Modify the information
4. Click "Submit" to save changes

### Deleting a Product

1. Click the "Delete" button next to any product
2. Product will be removed from the list

### Searching Products

1. Use the search bar in the header
2. Type product name to filter results in real-time

## Data Storage

All product data is stored in the browser's localStorage under the key "Products". Data persists between sessions until localStorage is cleared.

## Browser Compatibility

This application works on all modern browsers that support:
- ES6 JavaScript
- localStorage API
- Tailwind CSS

## Notes

- Price validation ensures only positive numbers are accepted
- Each product gets a unique ID based on timestamp
- The product table is hidden when no products exist
