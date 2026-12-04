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
     * @param {number} k
     * @return {number}
     */
    kthLargestLevelSum(root, k) {
        let queue = []
        if(root == null) return -1

        queue.push(root)
        let res =[]
        while(queue.length){
            let size = queue.length
            let level =[]
            for(let i =0;i<size;i++){
                let curr =  queue.shift()
                level.push(curr.val)
                if(curr.left !== null) { 
                    queue.push(curr.left)
                }
                if(curr.right !== null) {
                    queue.push(curr.right)
                } 
            }
            res.push(level.reduce((a,b)=>a+b))
        }
        res.sort((a,b)=>b-a)

        return res.length < k ? -1 : res[k-1]
    }
}
