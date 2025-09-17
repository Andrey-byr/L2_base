function hasTwoCubeSums(n) {
    const kol=parseInt(Math.pow(Math.abs(n),(1.0/3.0))+1)
    let mas=[]
    for (let i=-kol;i<kol;i++){
        for(let j=i+1;j<=kol;j++){
            if ((Math.pow(i, 3.0) + Math.pow(j, 3.0) == n) && (i!=j&&i!=0&&j!=0)){
                mas.push(i)
                mas.push(j)
            }
        }
    } 
    const ras=mas.length/2
    return ( mas.length%2==0&& ras>=2&& mas.length!=0)? true:false
}
