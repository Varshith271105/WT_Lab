function removeDP(nums){
    let res = [];
    nums.forEach((c)=>{
        if(!res.includes(c)) res.push(c);
    });
    return res;
}
let nums =  [1, 2, 2, 4, 5, 4, 7, 8, 7, 3, 6];
let res = removeDP(nums);
console.log(nums);
console.log([...new Set(nums)]);
console.log(res);