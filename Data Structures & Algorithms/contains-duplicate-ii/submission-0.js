class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums, k) {
        let map = new Map()
        let left = 0
        for (let i = 0;i<nums.length;i++){
            if(i > k){
              map.delete(nums[left])
              left++;
            }
            if(map.has(nums[i])){
                return true
            }
            map.set(nums[i]);
        }
        return false
    }
}
