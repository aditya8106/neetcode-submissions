class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums) {
        let n = nums.length  
        let freq = {}
        let res = []
        for(let num of nums){
            freq[num] = (freq[num] || 0)+1;
            if(freq[num] > n/3 && !res.includes(num)){
                res.push(num)
            }
        }
        return res;
     }
}
