// src/Services/dataService.js

// Local fallback data (what you had originally)
const catalog = [
  {
    _id: "1",
    title: "Orange",
    category: "Fruit",
    price: 5,
    image: "orangeimg.jpg",
  },
  {
    _id: "2",
    title: "Chocolate",
    category: "Grocery",
    price: 5,
    image: "chocolate.png",
  },
  {
    _id: "3",
    title: "Strawberry",
    category: "Fruit",
    price: 5,
    image: "strawberry.jpg",
  },
  {
    _id: "4",
    title: "Milk",
    category: "Grocery",
    price: 5,
    image: "milk.jpg",
  },
];

class DataService {
  // This method demonstrates an API call.
  // If the call fails, we return the local catalog.
  async getProducts() {
    try {
      const response = await fetch("http://localhost:5000/api/products");

      // If you don't have a backend, this will fail and go to catch.
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      console.log("Loaded products from backend:", data);
      return data;
    } catch (error) {
      console.warn("Could not load from backend, using local catalog:", error);
      return catalog;
    }
  }
}

export default new DataService();
