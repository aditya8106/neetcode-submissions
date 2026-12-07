class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length  != t.length){
             return false
        }
        let countS ={}
        let Tcount= {}
        for(let i = 0;i<=s.length;i++){
            countS[s[i]] = (countS[s[i]] || 0) +1;
            Tcount[t[i]] = (Tcount[t[i]] || 0) +1;
        }
        for(let key in countS){
            if(countS[key] !== Tcount[key]){
                return false
            }
        }
        return true
     
        
    }
}
