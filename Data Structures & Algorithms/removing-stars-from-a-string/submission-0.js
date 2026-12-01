class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    removeStars(s) {
    let res = []
    for(let ch of s){
        if(ch === '*'){
            res.pop()
        }else{
        res.push(ch)
        }
    }
    return res.join('')
    }
}
