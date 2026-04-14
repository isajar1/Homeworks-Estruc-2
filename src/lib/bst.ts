export interface BinaryNode {
  value: number;
  left: BinaryNode | null;
  right: BinaryNode | null;
}

function insertNode(root: BinaryNode | null, value: number): BinaryNode {
  if (!root) {
    return {
      value,
      left: null,
      right: null,
    };
  }

  if (value < root.value) {
    root.left = insertNode(root.left, value);
  } else {
    root.right = insertNode(root.right, value);
  }

  return root;
}

export function buildTree(values: number[]) {
  let root: BinaryNode | null = null;

  values.forEach((value) => {
    root = insertNode(root, value);
  });

  return root;
}

export function containsValue(root: BinaryNode | null, target: number): boolean {
  if (!root) {
    return false;
  }

  if (root.value === target) {
    return true;
  }

  if (target < root.value) {
    return containsValue(root.left, target);
  }

  return containsValue(root.right, target);
}

export function preOrder(root: BinaryNode | null): number[] {
  if (!root) {
    return [];
  }

  return [root.value, ...preOrder(root.left), ...preOrder(root.right)];
}

export function inOrder(root: BinaryNode | null): number[] {
  if (!root) {
    return [];
  }

  return [...inOrder(root.left), root.value, ...inOrder(root.right)];
}

export function postOrder(root: BinaryNode | null): number[] {
  if (!root) {
    return [];
  }

  return [...postOrder(root.left), ...postOrder(root.right), root.value];
}
