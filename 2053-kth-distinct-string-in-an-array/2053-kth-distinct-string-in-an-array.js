/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
function kthDistinct(arr, k) {
  const freq = new Map();
  for (const str of arr) {
    freq.set(str, (freq.get(str) || 0) + 1);
  }
  let count = 0;
  for (const str of arr) {
    if (freq.get(str) === 1) {
      count++;
      if (count === k) {
        return str;
      }
    }
  }
  return "";
}
