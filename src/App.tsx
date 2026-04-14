import { useMemo, useState } from "react";
import Tree from "react-d3-tree";
import type { RawNodeDatum } from "react-d3-tree";
import {
  buildTree,
  containsValue,
  inOrder,
  postOrder,
  preOrder,
  type BinaryNode,
} from "./lib/bst";
import "./styles/main.scss";

function toChartData(node: BinaryNode | null): RawNodeDatum | null {
  if (!node) {
    return null;
  }

  const children = [toChartData(node.left), toChartData(node.right)].filter(
    Boolean
  ) as RawNodeDatum[];

  return {
    name: String(node.value),
    children,
  };
}

function App() {
  const [numbersInput, setNumbersInput] = useState("8,3,10,1,6,14,4,7,13");
  const [searchInput, setSearchInput] = useState("7");
  const [searchResult, setSearchResult] = useState("");

  const parsedNumbers = useMemo(
    () =>
      numbersInput
        .split(",")
        .map((item) => Number(item.trim()))
        .filter((value) => !Number.isNaN(value)),
    [numbersInput]
  );

  const tree = useMemo(() => buildTree(parsedNumbers), [parsedNumbers]);
  const chartData = useMemo(() => toChartData(tree), [tree]);
  const preorderList = useMemo(() => preOrder(tree), [tree]);
  const inorderList = useMemo(() => inOrder(tree), [tree]);
  const postorderList = useMemo(() => postOrder(tree), [tree]);

  const handleSearch = () => {
    const target = Number(searchInput);

    if (Number.isNaN(target)) {
      setSearchResult("Write a valid number.");
      return;
    }

    const found = containsValue(tree, target);
    const message = found
      ? `The value ${target} is inside the tree.`
      : `The value ${target} is not in the tree.`;

    console.log(message);
    setSearchResult(message);
  };

  const logTraversals = () => {
    console.log("Preorder:", preorderList);
    console.log("Inorder:", inorderList);
    console.log("Postorder:", postorderList);
  };

  return (
    <main className="tree-app">
      <section className="hero">
        <div>
          <span className="badge text-bg-info mb-3">Challenge 08</span>
          <h1>Binary Search Tree</h1>
          <p className="mb-0">
            Insert numbers, print traversals and visualize the tree.
          </p>
        </div>
        <button className="btn btn-dark" onClick={logTraversals}>
          Print in console
        </button>
      </section>

      <section className="row g-4 mt-1">
        <div className="col-12 col-lg-4">
          <div className="card shadow-sm h-100">
            <div className="card-body p-4">
              <h2 className="h4">Input data</h2>
              <label className="form-label mt-3">Series of numbers</label>
              <textarea
                className="form-control"
                rows={5}
                value={numbersInput}
                onChange={(event) => setNumbersInput(event.target.value)}
              />
              <small className="text-secondary">
                Use commas. Example: 8,3,10,1,6
              </small>

              <div className="mt-4">
                <label className="form-label">Search a value</label>
                <div className="d-flex gap-2">
                  <input
                    className="form-control"
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                  />
                  <button className="btn btn-info text-white" onClick={handleSearch}>
                    Check
                  </button>
                </div>
              </div>

              {searchResult && (
                <div className="alert alert-light border mt-3 mb-0">
                  {searchResult}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-8">
          <div className="card shadow-sm h-100">
            <div className="card-body p-4">
              <h2 className="h4 mb-3">Tree visualization</h2>
              <div className="tree-wrapper">
                {chartData ? (
                  <Tree
                    data={chartData}
                    orientation="vertical"
                    translate={{ x: 280, y: 80 }}
                    pathFunc="step"
                    separation={{ siblings: 1.2, nonSiblings: 1.6 }}
                  />
                ) : (
                  <div className="empty-box">Add valid numbers to build the tree.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="row g-4 mt-1">
        <div className="col-12 col-md-4">
          <div className="card shadow-sm traversal-card">
            <div className="card-body">
              <h3 className="h5">Preorder</h3>
              <p className="mb-0">{preorderList.join(" -> ") || "Empty"}</p>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card shadow-sm traversal-card">
            <div className="card-body">
              <h3 className="h5">Inorder</h3>
              <p className="mb-0">{inorderList.join(" -> ") || "Empty"}</p>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card shadow-sm traversal-card">
            <div className="card-body">
              <h3 className="h5">Postorder</h3>
              <p className="mb-0">{postorderList.join(" -> ") || "Empty"}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
