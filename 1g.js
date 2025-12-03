function quicksort(nums){
    if(nums.length<=1) return nums;
    let pivot = nums[nums.length-1];
    let left = [];let right = [];
    for(let i=0;i<nums.length-1;i++){
        if(nums[i]<pivot) left.push(nums[i]);
        else right.push(nums[i]);
    }
    return [...quicksort(left),pivot,...quicksort(right)];
}
console.log(quicksort( [3, 0, 2, 5, -1, 4, 1 ]))