class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    firstMissingPositive(nums) {
        let map  = new Map();
        for(let num of nums){
            map.set(num,true)
        }
        for(let i =0;i<=nums.length+1;i++){
            if(!map.has(i)&& i>0){
                return i;
            }
        }
    }
}
