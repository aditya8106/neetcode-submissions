class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let maxwater =0
        for(let i=0;i<heights.length;i++){
            for(let j=i+1;j<=heights.length-1;j++){
                let res = Math.min(heights[i],heights[j])*(j-i);
                maxwater= Math.max(maxwater, res)
            }

        }
        return maxwater;
    }
}
