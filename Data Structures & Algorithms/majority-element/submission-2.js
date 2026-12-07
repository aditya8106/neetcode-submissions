class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let freq = {}
        let n = nums.length
        for(let key of nums){
            freq[key] = (freq[key] ||0) +1;
            if(freq[key] > n/2  ){
                return Number(key);
            }
        }
    }
}
