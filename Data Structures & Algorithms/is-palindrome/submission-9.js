class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {

        let newString = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()

        let i = 0
        let j = newString.length - 1 

         while (i < j){

            if(newString[i] === newString[j] ){

                i++
                j--
            } else {
                return false
            }

         }
        return true
    }
}
