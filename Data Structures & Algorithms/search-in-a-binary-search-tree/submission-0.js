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
     * @param {number} val
     * @return {TreeNode}
     */
    searchBST(root, val) {
       let curr = root
       while(curr !== null){
        if(val === curr.val)return curr;
        curr = val < curr.val ? curr.left : curr.right
       }
       return null
    }
}
