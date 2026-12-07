class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    findDisappearedNumbers(nums) {
        let mp = new Map()
        let arr =[]
        for(let num of nums){
            mp.set(num,true)
        }
        for(let j =1;j<=nums.length;j++){
            if(!mp.has(j)){
                arr.push(j)
            }


        }
      return arr;
    }
}
