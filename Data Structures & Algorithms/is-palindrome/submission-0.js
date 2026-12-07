class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
        let reverse = clean.split("").reverse().join("")
        if (clean === reverse){
            return true;
        }
        return false;
    }
}
