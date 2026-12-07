class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
   threeSum(nums) {
      let set = new Set()
      let res =[]
      for (let i = 0;i<nums.length;i++){
            let sum = 0
          for (let j=i+1;j<=nums.length-1;j++) {
              for (let k=j+1;k<=nums.length-1;k++){
               
                sum=nums[i]+nums[j]+nums[k]

                if(sum == 0){
                    let trip = [nums[i],nums[j],nums[k]].sort((a,b)=>a-b); 
                     set.add(JSON.stringify(trip))                 
                }
                
                
              }
             
          }
          
      }
      for (let item of set){
        res.push(JSON.parse(item))

        
      }
   return res;
      
  }
}