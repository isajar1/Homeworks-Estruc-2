import { useMemo, useState } from "react";
import {
  MaxHeap,
  ProductTrie,
  products,
} from "./lib/trieHeap";
import "./styles/main.scss";

function App() {
  const [prefix, setPrefix] = useState("air");
  const [topK, setTopK] = useState(2);

  const trie = useMemo(() => {
    const productTrie = new ProductTrie();

    products.forEach((product) => {
      productTrie.insert(product);
    });

    return productTrie;
  }, []);

  const prefixResults = useMemo(() => trie.searchByPrefix(prefix), [trie, prefix]);

  const topResults = useMemo(() => {
    const heap = new MaxHeap();

    prefixResults.forEach((product) => {
      heap.insert(product);
    });

    return heap.getTopK(topK);
  }, [prefixResults, topK]);

  return (
    <main className="search-app">
      <section className="search-hero">
        <div>
          <span className="badge text-bg-info mb-3">Challenge 11</span>
          <h1>Smart Search with Trie + Heap</h1>
          <p className="mb-0">
            Search by prefix and return the top K most popular products.
          </p>
        </div>
      </section>

      <section className="row g-4 mt-1">
        <div className="col-12 col-lg-4">
          <div className="card shadow-sm h-100">
            <div className="card-body p-4">
              <h2 className="h4">Search controls</h2>

              <label className="form-label mt-3">Prefix</label>
              <input
                className="form-control"
                value={prefix}
                onChange={(event) => setPrefix(event.target.value.toLowerCase())}
                placeholder="air"
              />

              <label className="form-label mt-4">Top K</label>
              <input
                className="form-control"
                type="number"
                min={1}
                value={topK}
                onChange={(event) => setTopK(Number(event.target.value) || 1)}
              />

              <div className="info-box mt-4">
                <p className="mb-1">
                  <strong>Total products:</strong> {products.length}
                </p>
                <p className="mb-0">
                  <strong>Matches found:</strong> {prefixResults.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-8">
          <div className="row g-4">
            <div className="col-12">
              <div className="card shadow-sm">
                <div className="card-body p-4">
                  <h2 className="h4">Top results</h2>
                  <div className="results-grid">
                    {topResults.length > 0 ? (
                      topResults.map((product) => (
                        <article key={product.name} className="product-card featured">
                          <span className="badge text-bg-dark mb-2">Top Result</span>
                          <h3>{product.name}</h3>
                          <p className="mb-0">Popularity: {product.popularity}</p>
                        </article>
                      ))
                    ) : (
                      <div className="empty-box">No products for that prefix.</div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="card shadow-sm">
                <div className="card-body p-4">
                  <h2 className="h4">All prefix matches</h2>
                  <div className="results-grid">
                    {prefixResults.length > 0 ? (
                      prefixResults.map((product) => (
                        <article key={product.name} className="product-card">
                          <h3>{product.name}</h3>
                          <p className="mb-0">Popularity: {product.popularity}</p>
                        </article>
                      ))
                    ) : (
                      <div className="empty-box">No matches found.</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
