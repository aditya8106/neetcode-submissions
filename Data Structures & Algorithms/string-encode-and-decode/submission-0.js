class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let res = "";

        for (let str of strs) {
            res += str.length + "#" + str;
        }

        return res;
    }


    /**
     * @param {string} str
     * @returns {string[]}
     */
     decode(s) {
        let res = [];
        let i = 0;

        while (i < s.length) {

            // find #
            let j = i;

            while (s[j] !== "#") {
                j++;
            }

            // length of word
            let length = Number(s.slice(i, j));

            // actual word
            let word = s.slice(j + 1, j + 1 + length);

            res.push(word);

            // move i to next encoded string
            i = j + 1 + length;
        }

        return res;
    }
}
