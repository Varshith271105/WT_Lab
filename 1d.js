function binsearch (arr,t){
    let start = 0,end = arr.length-1;
    while(start<=end){
        let mid = Math.floor((start+end)/2);
        if(arr[mid]==t) return true;
        if(arr[mid]>t) end=mid-1;
        else start=mid+1;
    }
    return false;
}

arr =  [1, 3, 5, 7, 8, 9];
let x = 10;
console.log(binsearch(arr,x));