class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
       let set = new Set(nums);
       let longest = 0;
      for(let num of set){

        // only start if previous number missing
        if(!set.has(num - 1)){

            let currentNum = num;
            let count = 1;

            // keep checking next numbers
            while(set.has(currentNum + 1)){
                currentNum++;
                count++;
            }

            longest = Math.max(longest, count);
        }
    }

    return longest;
    }
}
