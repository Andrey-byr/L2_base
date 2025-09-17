function longest(arr, n) {
    return [...arr].sort((a,b)=>{return a.length !== b.length ?b.length-a.length:arr.indexOf(a)-arr.indexOf(b)})[n-1]
}
