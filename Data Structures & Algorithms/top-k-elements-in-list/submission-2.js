class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let fre = {}
        let max = 0
        for (let num of nums){
            fre[num] = (fre[num]||0)+1;
        }
        max = Object.keys(fre).sort((a,b)=>fre[b]-fre[a])
        
           max = max.slice(0,k)
        
        return max;
    }
}
