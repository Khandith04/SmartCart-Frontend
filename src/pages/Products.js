import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Products() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const getProducts = async () => {

    const response = await API.get("/products");

    setProducts(response.data);
  };

  const searchProducts = async () => {

    const response = await API.get(
      `/products/search/${search}`
    );

    setProducts(response.data);
  };

  const addToCart = async (product) => {

    try {

      await API.post("/cart", {
        productName: product.name,
        quantity: 1,
        price: product.price,
      });

      alert("Added To Cart");

    } catch (error) {
      alert("Failed To Add Cart");
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div style={{ padding: "40px" }}>

      <h2>Products</h2>

      <button onClick={() => navigate("/cart")}>
        Go To Cart
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Search Product"
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={searchProducts}>
        Search
      </button>

      <br /><br />

      {
        products.map((product) => (
          <div key={product.id}>

            <h3>{product.name}</h3>

            <p>₹ {product.price}</p>

            <button onClick={() => addToCart(product)}>
              Add To Cart
            </button>

            <hr />

          </div>
        ))
      }

    </div>
  );
}

export default Products;