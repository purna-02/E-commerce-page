import { useState } from "react";
import "./App.css";

function App() {

  // PAGE STATE
  const [page, setPage] =
    useState("home");

  // SEARCH STATE
  const [search, setSearch] =
    useState("");

  // MESSAGE STATE
  const [message, setMessage] =
    useState("");

  // REVIEW STATE
  const [reviewInput, setReviewInput] =
    useState("");

  const [reviews, setReviews] =
    useState([
      "Amazing Product!",
      "Very Nice Sound Quality!"
    ]);

  // PRODUCTS ARRAY

  const products = [

    {
      id: 1,

      name: "Wireless Headphones",

      price: "₹2999",

      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000",

      description:
        "Premium wireless headphones with amazing sound quality."
    },

    {
      id: 2,

      name: "Bluetooth Speaker",

      price: "₹1999",

      image:
        "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?w=1000",

      description:
        "Portable bluetooth speaker with powerful bass."
    },

    {
      id: 3,

      name: "Wireless Earbuds",

      price: "₹2499",

      image:
        "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=1000",

      description:
        "Compact wireless earbuds with crystal-clear audio."
    }

  ];

  // SELECTED PRODUCT

  const [selectedProduct, setSelectedProduct] =
    useState(products[0]);

  // SEARCH FUNCTION

  const handleSearch = () => {

    const value =
      search.toLowerCase().trim();

    // HEADPHONES

    if (
      value === "headphones" ||
      value === "wireless headphones"
    ) {

      setSelectedProduct(products[0]);

      setPage("products");

      setMessage(
        "Wireless Headphones Found!"
      );

    }

    // SPEAKER

    else if (
      value === "speaker" ||
      value === "bluetooth speaker"
    ) {

      setSelectedProduct(products[1]);

      setPage("products");

      setMessage(
        "Bluetooth Speaker Found!"
      );

    }

    // EARBUDS

    else if (
      value === "earbuds" ||
      value === "wireless earbuds"
    ) {

      setSelectedProduct(products[2]);

      setPage("products");

      setMessage(
        "Wireless Earbuds Found!"
      );

    }

    // NOT FOUND

    else {

      setMessage(
        "Product Not Found!"
      );

    }

  };

  // VIEW PRODUCT

  const handleViewProduct = (product) => {

    setSelectedProduct(product);

    setPage("products");

    setMessage(
      `${product.name} Opened!`
    );

  };

  // ADD TO CART

  const handleAddCart = () => {

    setMessage(
      "Product Added Successfully!"
    );

  };

  // DELETE PRODUCT

  const handleDelete = () => {

    setMessage(
      "Product Deleted Successfully!"
    );

  };

  // SUBMIT REVIEW

  const handleReview = () => {

    if (reviewInput !== "") {

      setReviews([
        ...reviews,
        reviewInput
      ]);

      setReviewInput("");

    }

  };

  return (

    <div className="container">

      {/* NAVBAR */}

      <nav className="navbar">

        <h1>E-Shop</h1>

        <ul>

          <li
            onClick={() =>
              setPage("home")
            }
          >
            Home
          </li>

          <li
            onClick={() =>
              setPage("products")
            }
          >
            Products
          </li>

          <li
            onClick={() =>
              setPage("reviews")
            }
          >
            Reviews
          </li>

          <li
            onClick={() =>
              setPage("contact")
            }
          >
            Contact
          </li>

        </ul>

      </nav>

      {/* SEARCH */}

      <div className="search-box">

        <input
          type="text"
          placeholder="Search Product"

          value={search}

          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <button
          onClick={handleSearch}
        >
          Search
        </button>

      </div>

      {/* HOME PAGE */}

      {page === "home" && (

        <div className="home-page">

          <h1>
            Welcome To E-Shop
          </h1>

          <p>
            Best Electronic Products
          </p>

          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200"
            alt="home"
          />

        </div>

      )}

      {/* PRODUCTS PAGE */}

      {page === "products" && (

        <div className="product-card">

          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
          />

          <div className="details">

            <h1>
              {selectedProduct.name}
            </h1>

            <h2>
              {selectedProduct.price}
            </h2>

            <p>
              {selectedProduct.description}
            </p>

            {/* FEATURES */}

            <h3>
              Product Features
            </h3>

            <ul>

              <li>
                Noise Cancellation
              </li>

              <li>
                Long Battery Life
              </li>

              <li>
                Fast Charging
              </li>

            </ul>

            {/* BUTTONS */}

            <div className="button-group">

              <button
                onClick={handleAddCart}
              >
                Add To Cart
              </button>

              <button
                className="delete-btn"

                onClick={handleDelete}
              >
                Delete Product
              </button>

            </div>

            {/* MESSAGE */}

            {message && (

              <div className="message">

                {message}

              </div>

            )}

          </div>

        </div>

      )}

      {/* REVIEWS */}

      {page === "reviews" && (

        <div className="review-section">

          <h1>
            Customer Reviews
          </h1>

          <textarea

            placeholder=
              "Write Review"

            value={reviewInput}

            onChange={(e) =>
              setReviewInput(
                e.target.value
              )
            }

          />

          <button
            onClick={handleReview}
          >
            Submit Review
          </button>

          {/* DISPLAY REVIEWS */}

          {reviews.map(
            (item, index) => (

            <div
              className="review-card"
              key={index}
            >

              ⭐⭐⭐⭐⭐

              <p>{item}</p>

            </div>

          ))}

        </div>

      )}

      {/* CONTACT */}

      {page === "contact" && (

        <div className="contact-page">

          <h1>
            Contact Us
          </h1>

          <p>
            Email: eshop@gmail.com
          </p>

          <p>
            Phone: 9876543210
          </p>

        </div>

      )}

      {/* RELATED PRODUCTS */}

      <div className="related-products">

        <h1>
          Related Products
        </h1>

        <div className="related-grid">

          {products.map((product) => (

            <div
              className="related-card"
              key={product.id}
            >

              <img
                src={product.image}
                alt={product.name}
              />

              <h3>
                {product.name}
              </h3>

              <p>
                {product.price}
              </p>

              <button

                onClick={() =>
                  handleViewProduct(
                    product
                  )
                }

              >
                View Product
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>

  );
}

export default App;