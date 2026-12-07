class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minPrize = prices[0];
        let maxProfit = 0;
        for (let i =0;i<prices.length;i++){
            if(minPrize > prices[i]){
                minPrize = prices[i];
            }
            let profit = prices[i] - minPrize
            maxProfit = Math.max(maxProfit, profit)
        }
        return  maxProfit
    }
}
