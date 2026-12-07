class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        let maxvalues = []
        
        for(let i=0;i<=nums.length-k;i++){
            let max = nums[i]
            for(let j = i;j<=i+k-1;j++){
                max =Math.max(max,nums[j]);
                
            }
            maxvalues.push(max);
        }
        return maxvalues;
    }
}
