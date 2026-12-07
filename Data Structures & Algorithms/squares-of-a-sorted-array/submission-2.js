class Solution {
        /**
             * @param {number[]} nums
                  * @return {number[]}
                       */
                           sortedSquares(nums) {
                                   for(let i =0;i<nums.length;i++){
                                               nums[i]= nums[i]**2;
                                                       }
                                                               nums.sort((a,b)=>a-b);
                                                                       
                                                                               return nums
                                                                                   }
                                                                                   }
