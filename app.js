function isPalindrome(word) {
  // Clean the input (lowercase + remove non-alphanumeric)
  word = word.toLowerCase().replace(/[^a-z0-9]/g, '');

  // Recursive check
  function check(str) {
    if (str.length <= 1) return true;
    if (str[0] !== str[str.length - 1]) return false;
    return check(str.slice(1, -1));
  }

  return check(word);
}

// Tests
console.log(isPalindrome("gag"));                     // true
console.log(isPalindrome("Racecar"));                 // true
console.log(isPalindrome("A man a plan a canal Panama")); // true
console.log(isPalindrome("hello"));                   // falsegit