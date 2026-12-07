class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let map = new Map();
        let str1 = ''
        for(let str of strs){
            str1 = str.split('').sort().join('')
            if(!map.has(str1))
            {
                map.set(str1,[])
            }
            map.get(str1).push(str)
        }
        return Array.from(map.values());
    
    }
}
