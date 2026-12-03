/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    minDiffInBST(root) {
        let smalldiff = Infinity
        let prev  = null
        function dfs(node){
            if(node ===  null) return;
            dfs(node.left)
            if(prev != null){
            let diff = node.val - prev
            smalldiff = Math.min(smalldiff,diff)
            }
            prev = node.val
            dfs(node.right)
        }
        dfs(root)
        return smalldiff
    }
}
