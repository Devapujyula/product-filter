import { useMemo, useState } from "react";
import ProductGrid from "./components/ProductGrid";
import useProducts from "./hooks/useProducts";

function App() {
  const { products, loading } = useProducts();

  // Search input - user type cheesindhi store cheyyi
  const [searchQuery, setSearchQuery] = useState("");

  // Category filter - user select chesindhi store cheyyi
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Sort order - price low-> high or high->low
  const [sortOrder, setSortOrder] = useState("none");

  const filteredProducts = useMemo(() => {
    // Step 1: Search filter
    let result = products.filter((product) =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    // Step 2: Category filter
    if (selectedCategory !== "all") {
      result = result.filter(
        (product) => product.category === selectedCategory,
      );
    }

    // Step 3: Sort
    if (sortOrder === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;

    // Dependency array — honest ga anni deps list chesam
  }, [products, searchQuery, selectedCategory, sortOrder]);

  // // Step 1: Search filter
  // let filteredProducts = products.filter((product) =>
  //   // product title lo searchQuery undha aa check cheyyi
  //   // toLowerCase - case insensitive search
  //   product.title.toLowerCase().includes(searchQuery.toLowerCase()),
  // );

  // // Step 2: Category filter
  // // "all" select chesthe - anni products show cheyyi
  // // specific category select chesthe - aa category matarame filter cheyyi
  // if (selectedCategory !== "all") {
  //   filteredProducts = filteredProducts.filter(
  //     (product) => product.category === selectedCategory,
  //   );
  // }

  // // Step 3: Sort
  // // "low" - price low to high
  // // "high" - price high to low
  // if (sortOrder === "low") {
  //   filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  // } else if (sortOrder === "high") {
  //   filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  // }

  if (loading) return <h2>Loading...!</h2>;

  return (
    <div>
      <h1>Product Filter</h1>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* Category filter */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="all">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewelery</option>
        <option value="men's clothing">Men's Clothing</option>
        <option value="women's clothing">Women's Clothing</option>
      </select>

      <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="none">No Sort</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>
      <ProductGrid products={filteredProducts} />
    </div>
  );
}

export default App;
