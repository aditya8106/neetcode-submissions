class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number[]}
     */
    intersection(nums1, nums2) {
     let map = new Map()
     let set = new Set()
     for(let i = 0; i<nums1.length;i++){
        map.set(nums1[i],true)
     }
     for (let j = 0;j<nums2.length;j++){
        if(map.has(nums2[j])){
            set.add(nums2[j])
        }
     }
     return [...set]
    }
}
