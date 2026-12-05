class Solution {
    /**
     * @param {string[]} folder
     * @return {string[]}
     */
    removeSubfolders(folder) {
            folder.sort();

                let result = [];

                    for (let path of folder) {
                            if (
                                        result.length === 0 ||
                                                    !path.startsWith(result[result.length - 1] + "/")
                                                            ) {
                                                                        result.push(path);
                                                                                }
                                                                                    }

                                                                                        return result;
    }
}
