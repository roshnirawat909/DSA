// problem  287 

// o(n^2)

var findDuplicate = function (nums) {

    let ans;

    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {

            if (nums[i] === nums[j]) {
                ans = nums[i];
            }

        }
    }
    return ans;
}

