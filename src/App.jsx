import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch(
          "https://verbose-succotash-pjp6vrgpr69wfrprv-5000.app.github.dev/books"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data = await response.json();
        setBooks(data.books);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  const addToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  // สร้างหมวดหมู่จากข้อมูลจริง
  const categories = ["All", ...new Set(books.map((b) => b.category).filter(Boolean))];

  // กรองข้อมูล
  const filteredBooks = books.filter((b) => {
    const matchSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === "All" || b.category === category;

    return matchSearch && matchCategory;
  });

  if (loading) return <div className="center">Loading...</div>;
  if (error) return <div className="center">Error: {error}</div>;

  return (
    <div className="app">
      <header className="header">
        <h1>Anime E-Book Store</h1>
        <div className="cart">🛒 {cartCount}</div>
      </header>

      {/* Search + Category */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c, index) => (
            <option key={index} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((b) => (
            <div className="card" key={b.id}>
              <div className="image-wrapper">
                <img src={b.image_url} alt={b.title} />
                <span className="price">{formatPrice(b.price)}</span>
              </div>

              <div className="content">
                <h3>{b.title}</h3>
                <p>{b.author}</p>
                <button onClick={addToCart}>Add to Cart</button>
              </div>
            </div>
          ))
        ) : (
          <div className="center">No books found</div>
        )}
      </div>
    </div>
  );
}

export default App;