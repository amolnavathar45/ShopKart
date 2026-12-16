import { useState } from "react";
import "./products.css";

const products = [
  {
    id: 1,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
  },
  {
    id: 2,
    name: "Apple iPhone 15",
    category: "Electronics",
    price: "59,999",
    originalPrice: "69,999",
    rating: 4.8,
    reviews: 3200,
    discount: "14%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600",
  },
  {
    id: 3,
    name: "Sony Wireless Headphones",
    category: "Electronics",
    price: "4,999",
    originalPrice: "6,999",
    rating: 4.5,
    reviews: 1450,
    discount: "29%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 4,
    name: "boAt Rockerz 450",
    category: "Electronics",
    price: "1,499",
    originalPrice: "2,499",
    rating: 4.3,
    reviews: 2800,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600",
  },
  {
    id: 5,
    name: "Apple MacBook Air M2",
    category: "Electronics",
    price: "84,999",
    originalPrice: "99,999",
    rating: 4.9,
    reviews: 950,
    discount: "15%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
  },
  {
    id: 6,
    name: "Nike Air Max Sneakers",
    category: "Fashion",
    price: "5,499",
    originalPrice: "7,999",
    rating: 4.5,
    reviews: 1200,
    discount: "31%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    id: 7,
    name: "Adidas Running Shoes",
    category: "Fashion",
    price: "3,299",
    originalPrice: "4,999",
    rating: 4.4,
    reviews: 870,
    discount: "34%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600",
  },
  {
    id: 8,
    name: "Men's Casual Denim Jacket",
    category: "Fashion",
    price: "1,899",
    originalPrice: "2,999",
    rating: 4.2,
    reviews: 650,
    discount: "37%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
  },
  {
    id: 9,
    name: "Women's Handbag",
    category: "Fashion",
    price: "2,499",
    originalPrice: "3,999",
    rating: 4.6,
    reviews: 1100,
    discount: "38%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
  },
  {
    id: 10,
    name: "Classic Wrist Watch",
    category: "Accessories",
    price: "1,799",
    originalPrice: "2,999",
    rating: 4.3,
    reviews: 780,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 11,
    name: "Modern Sunglasses",
    category: "Accessories",
    price: "999",
    originalPrice: "1,499",
    rating: 4.1,
    reviews: 560,
    discount: "33%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
  },
  {
    id: 12,
    name: "Leather Wallet",
    category: "Accessories",
    price: "799",
    originalPrice: "1,299",
    rating: 4.4,
    reviews: 920,
    discount: "38%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
  },
  {
    id: 13,
    name: "Modern Office Chair",
    category: "Home & Furniture",
    price: "6,999",
    originalPrice: "9,999",
    rating: 4.5,
    reviews: 740,
    discount: "30%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600",
  },
  {
    id: 14,
    name: "Minimalist Table Lamp",
    category: "Home & Furniture",
    price: "1,299",
    originalPrice: "1,999",
    rating: 4.2,
    reviews: 430,
    discount: "35%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
  },
  {
    id: 15,
    name: "Modern Sofa Set",
    category: "Home & Furniture",
    price: "24,999",
    originalPrice: "32,999",
    rating: 4.7,
    reviews: 380,
    discount: "24%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
  },
  {
    id: 16,
    name: "Stainless Steel Water Bottle",
    category: "Lifestyle",
    price: "599",
    originalPrice: "999",
    rating: 4.3,
    reviews: 1600,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
  },
  {
    id: 17,
    name: "Premium Travel Backpack",
    category: "Accessories",
    price: "1,899",
    originalPrice: "2,799",
    rating: 4.5,
    reviews: 980,
    discount: "32%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
  },
  {
    id: 18,
    name: "Canon DSLR Camera",
    category: "Electronics",
    price: "42,999",
    originalPrice: "49,999",
    rating: 4.8,
    reviews: 670,
    discount: "14%",
    isAvailable: false,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
  },
  {
    id: 19,
    name: "Gaming Mechanical Keyboard",
    category: "Electronics",
    price: "2,499",
    originalPrice: "3,499",
    rating: 4.6,
    reviews: 1350,
    discount: "29%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
  },
  {
    id: 20,
    name: "Premium Coffee Mug",
    category: "Lifestyle",
    price: "399",
    originalPrice: "699",
    rating: 4.2,
    reviews: 520,
    discount: "43%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600",
  },
];

const categories = [...new Set(products.map((product) => product.category))];

function Products() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [selectedRating, setSelectedRating] = useState(0);
  const [availability, setAvailability] = useState("");

  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(
        selectedCategories.filter((item) => item !== category),
      );
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleRatingChange = (rating) => {
    setSelectedRating((currentRating) =>
      currentRating === rating ? 0 : rating,
    );
  };

  const handleAvailabilityChange = (value) => {
    setAvailability((currentAvailability) =>
      currentAvailability === value ? "" : value,
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setMaxPrice(20000);
    setSelectedRating(0);
    setAvailability("");
  };

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);
    const priceMatch = Number(product.price.replace(",", "")) <= maxPrice;

    const ratingMatch = product.rating >= selectedRating;

    const availabilityMatch =
      availability === "" ||
      (availability === "inStock" && product.isAvailable) ||
      (availability === "outOfStock" && !product.isAvailable);

    return categoryMatch && priceMatch && ratingMatch && availabilityMatch;
  });

  return (
    <div className="products-page">
      <section className="products-banner">
        <div className="banner-content">
          <h1>
            {" "}
            All <span>Products</span>{" "}
          </h1>
          <p> Explore our wide range of top quality products </p>
        </div>
      </section>

      <section className="products-content">
        <aside className="filter-sidebar">
          <div className="filter-title">
            <h3>FILTERS</h3>
            <button type="button" onClick={clearFilters}>
              Clear All
            </button>
          </div>

          <div className="filter-group">
            <h4>Categories</h4>
            {categories.map((category) => (
              <label key={category}>
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                {category}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Price Range</h4>
            <input
              type="range"
              min="199"
              max="20000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />

            <div className="price-range">
              <span>₹199</span>
              <span>₹{maxPrice}</span>
            </div>
          </div>

          <div className="filter-group">
            <h4>Ratings</h4>
            <label>
              {" "}
              <input
                type="checkbox"
                checked={selectedRating === 5}
                onChange={() => handleRatingChange(5)}
              />{" "}
              ⭐⭐⭐⭐⭐ & above
            </label>

            <label>
              {" "}
              <input
                type="checkbox"
                checked={selectedRating === 4}
                onChange={() => handleRatingChange(4)}
              />{" "}
              ⭐⭐⭐⭐☆ & above
            </label>

            <label>
              {" "}
              <input
                type="checkbox"
                checked={selectedRating === 3}
                onChange={() => handleRatingChange(3)}
              />{" "}
              ⭐⭐⭐☆☆ & above
            </label>
          </div>

          <div className="filter-group">
            <h4>Availability</h4>
            <label>
              {" "}
              <input
                type="checkbox"
                checked={availability === "inStock"}
                onChange={() => handleAvailabilityChange("inStock")}
              />{" "}
              In Stock
            </label>
            <label>
              {" "}
              <input
                type="checkbox"
                checked={availability === "outOfStock"}
                onChange={() => handleAvailabilityChange("outOfStock")}
              />{" "}
              Out of Stock
            </label>
          </div>
        </aside>

        <div className="products-area">
          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div className="product-card" key={product.id}>
                  <div className="product-image">
                    {product.discount && (
                      <span className="discount-badge">
                        -{product.discount}
                      </span>
                    )}
                    <button
                      className="wishlist-button"
                      type="button"
                      aria-label={`Add ${product.name} to wishlist`}
                    >
                      ♡
                    </button>
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="product-info">
                    <small>{product.category}</small>
                    <h3>{product.name}</h3>
                    <div className="rating">
                      ⭐ {product.rating}
                      <span> ({product.reviews})</span>
                    </div>
                    <div className="product-price">
                      {" "}
                      ₹{product.price}
                      <del>₹{product.originalPrice}</del>
                    </div>
                    <button className="add-cart-button" type="button">
                      🛒 Add to Cart
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-products">
                <h3>No Products Found !</h3>
                <p>Try changing your filters.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Products;
