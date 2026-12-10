class Solution {
    /**
     * @param {string} tiles
     * @return {number}
     */
    numTilePossibilities(tiles) {
        let arr = tiles.split('').sort()
        let count = 0
        let visited = new Array(arr.length).fill(false)
        function dfs(){
            for(let i = 0;i<arr.length;i++){
                if (visited[i]) continue
                if(i > 0 && arr[i] === arr[i-1] && !visited[i-1]) continue
                visited[i] = true
                count++
                dfs()
                visited[i] = false
            }
        }
        dfs()
        return count
    }
}
