function isCircleSorted( arr ){
    let kol=0;
    for(let i=0; i<arr.length;i++){
        kol+=arr[i]>arr[(i+1)%arr.length]?1:0
    }
    return kol<=1
}
console.log(isCircleSorted([2, 3, 4, 5, 6]))