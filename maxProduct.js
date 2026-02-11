function maxProduct(arr) {
  const [max1, max2] = arr.reduce(
    ([a, b], n) =>
      n > a ? [n, a] : n > b ? [a, n] : [a, b],
    [-Infinity, -Infinity]
  );

  return max1 * max2;
}