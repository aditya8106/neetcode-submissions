class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permuteUnique(nums) {
        let res = []
        nums.sort((a,b)=>a-b)
        function dfs(curr , visited){
            if(curr.length == nums.length){
                res.push([...curr])
            }
            for(let i=0;i<nums.length;i++){

                if(visited[i]) continue;
                if(i>0&nums[i] == nums[i-1] && !visited[i-1]) continue;
                visited[i] = true
                curr.push(nums[i])
                dfs(curr, visited)
                curr.pop()
                visited[i] = false
            }
        }
        dfs([], new Array(nums.length).fill(false))
        return res
    }
}
