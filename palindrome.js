function isPalindrome(str) {
  let cleaned = str.toLowerCase();
  let reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));