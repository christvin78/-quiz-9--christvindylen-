"use client";

import { useEffect, useState } from "react";
import {
  Card,
  Row,
  Col,
  Spin,
  Typography,
  Rate,
  Input,
  Select,
  Badge,
  message,
} from "antd";
import {
  ShoppingCartOutlined,
  HeartOutlined,
  HeartFilled,
  BulbOutlined,
} from "@ant-design/icons";

const { Title } = Typography;
const { Search } = Input;
const { Option } = Select;

export default function Home() {
  const [products, setProducts] = useState([]);
  const [visible, setVisible] = useState(8);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [cartCount, setCartCount] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=100");
        const data = await res.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const filteredProducts = products
    .filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase().trim())
    )
    .filter((p) => (category === "all" ? true : p.category === category))
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });

  const handleAddToCart = (product) => {
    message.success(`${product.title} added to cart!`);
    setCartCount((prev) => prev + 1);
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const categories = [...new Set(products.map((p) => p.category))];
  const handleLoadMore = () => setVisible((prev) => prev + 4);

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <div>🛍️ Ant Design Store</div>
        <div className="nav-actions">
          <button
            className="toggle-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            <BulbOutlined /> {darkMode ? "Light" : "Dark"}
          </button>
          <Badge count={favorites.length} title="Favorites">
            <HeartOutlined style={{ fontSize: 22, color: "white" }} />
          </Badge>
          <Badge count={cartCount} title="Cart">
            <ShoppingCartOutlined style={{ fontSize: 22, color: "white" }} />
          </Badge>
        </div>
      </div>

      {/* Hero */}
      <div className="hero">
        <h1>Welcome to Ant Design Store</h1>
        <p>Explore the best products with elegant design and smooth UI.</p>
        <button
          onClick={() =>
            window.scrollTo({ top: 600, behavior: "smooth" })
          }
        >
          Start Shopping
        </button>
      </div>

      {/* Main Section */}
      <div className="container">
        <Title level={2} style={{ textAlign: "center", marginBottom: "20px" }}>
          Discover Our Products
        </Title>

        <div className="filter-bar">
          <Search
            placeholder="Search products..."
            onChange={(e) => setQuery(e.target.value)}
            style={{ width: 250 }}
            allowClear
          />
          <Select value={category} onChange={setCategory} style={{ width: 200 }}>
            <Option value="all">All Categories</Option>
            {categories.map((c) => (
              <Option key={c} value={c}>
                {c.toUpperCase()}
              </Option>
            ))}
          </Select>
          <Select value={sort} onChange={setSort} style={{ width: 200 }}>
            <Option value="default">Default</Option>
            <Option value="price-asc">Price: Low → High</Option>
            <Option value="price-desc">Price: High → Low</Option>
            <Option value="rating">Best Rating</Option>
          </Select>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", marginTop: "100px" }}>
            <Spin size="large" />
          </div>
        ) : (
          <>
            <Row gutter={[24, 24]}>
              {filteredProducts.slice(0, visible).map((product) => (
                <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
                  <Card
                    hoverable
                    cover={
                      <img
                        alt={product.title}
                        src={product.thumbnail}
                        style={{
                          height: 220,
                          objectFit: "cover",
                          borderTopLeftRadius: "12px",
                          borderTopRightRadius: "12px",
                        }}
                      />
                    }
                    actions={[
                      favorites.includes(product.id) ? (
                        <HeartFilled
                          style={{ color: "red" }}
                          onClick={() => toggleFavorite(product.id)}
                        />
                      ) : (
                        <HeartOutlined
                          onClick={() => toggleFavorite(product.id)}
                        />
                      ),
                      <ShoppingCartOutlined
                        onClick={() => handleAddToCart(product)}
                      />,
                    ]}
                  >
                    <Card.Meta
                      title={product.title}
                      description={
                        <div>
                          <p
                            style={{
                              color: "#555",
                              fontSize: "14px",
                              marginBottom: "6px",
                            }}
                          >
                            {product.category.toUpperCase()}
                          </p>
                          <Rate
                            disabled
                            defaultValue={Math.round(product.rating)}
                            style={{ fontSize: 14 }}
                          />
                          <p
                            style={{
                              fontWeight: "bold",
                              color: "#1677ff",
                              marginTop: "8px",
                            }}
                          >
                            ${product.price}
                          </p>
                        </div>
                      }
                    />
                  </Card>
                </Col>
              ))}
            </Row>

            {visible < filteredProducts.length && (
              <div className="load-more">
                <button onClick={handleLoadMore}>Load More</button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
