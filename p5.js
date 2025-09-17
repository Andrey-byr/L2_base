function primeFactors(n){
    let rez=``
    for(let i=2;i<=n;i++){
        let kol=0
        while(n%i==0){
            kol++
            n/=i
        }
        rez+=kol==0?``:kol==1?`(${i})`:`(${i}**${kol})`
    }
    return rez
}