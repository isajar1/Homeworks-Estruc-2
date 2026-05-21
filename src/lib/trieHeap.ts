export interface Product {
  name: string;
  popularity: number;
}

interface TrieNode {
  children: Map<string, TrieNode>;
  products: Product[];
  isEnd: boolean;
}

function createNode(): TrieNode {
  return {
    children: new Map<string, TrieNode>(),
    products: [],
    isEnd: false,
  };
}

export const products: Product[] = [
  { name: "air max", popularity: 90 },
  { name: "air force", popularity: 95 },
  { name: "air jordan", popularity: 85 },
  { name: "adidas boost", popularity: 80 },
  { name: "adidas campus", popularity: 76 },
  { name: "nike revolution", popularity: 70 },
  { name: "puma runner", popularity: 68 },
];

export class ProductTrie {
  root: TrieNode;

  constructor() {
    this.root = createNode();
  }

  insert(product: Product) {
    let current = this.root;

    for (const char of product.name.toLowerCase()) {
      if (!current.children.has(char)) {
        current.children.set(char, createNode());
      }

      current = current.children.get(char)!;
      current.products.push(product);
    }

    current.isEnd = true;
  }

  searchByPrefix(prefix: string) {
    let current = this.root;

    for (const char of prefix.toLowerCase()) {
      const nextNode = current.children.get(char);

      if (!nextNode) {
        return [];
      }

      current = nextNode;
    }

    return current.products;
  }
}

export class MaxHeap {
  heap: Product[];

  constructor() {
    this.heap = [];
  }

  insert(product: Product) {
    this.heap.push(product);
    this.bubbleUp(this.heap.length - 1);
  }

  bubbleUp(index: number) {
    let currentIndex = index;

    while (currentIndex > 0) {
      const parentIndex = Math.floor((currentIndex - 1) / 2);

      if (this.heap[parentIndex].popularity >= this.heap[currentIndex].popularity) {
        break;
      }

      [this.heap[parentIndex], this.heap[currentIndex]] = [
        this.heap[currentIndex],
        this.heap[parentIndex],
      ];

      currentIndex = parentIndex;
    }
  }

  extractMax() {
    if (this.heap.length === 0) {
      return null;
    }

    if (this.heap.length === 1) {
      return this.heap.pop() ?? null;
    }

    const max = this.heap[0];
    this.heap[0] = this.heap.pop()!;
    this.bubbleDown(0);
    return max;
  }

  bubbleDown(index: number) {
    let currentIndex = index;

    while (true) {
      const leftIndex = currentIndex * 2 + 1;
      const rightIndex = currentIndex * 2 + 2;
      let largestIndex = currentIndex;

      if (
        leftIndex < this.heap.length &&
        this.heap[leftIndex].popularity > this.heap[largestIndex].popularity
      ) {
        largestIndex = leftIndex;
      }

      if (
        rightIndex < this.heap.length &&
        this.heap[rightIndex].popularity > this.heap[largestIndex].popularity
      ) {
        largestIndex = rightIndex;
      }

      if (largestIndex === currentIndex) {
        break;
      }

      [this.heap[currentIndex], this.heap[largestIndex]] = [
        this.heap[largestIndex],
        this.heap[currentIndex],
      ];

      currentIndex = largestIndex;
    }
  }

  getTopK(k: number) {
    const tempHeap = new MaxHeap();

    this.heap.forEach((product) => tempHeap.insert(product));

    const result: Product[] = [];

    for (let i = 0; i < k; i += 1) {
      const product = tempHeap.extractMax();

      if (!product) {
        break;
      }

      result.push(product);
    }

    return result;
  }
}
