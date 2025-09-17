function findMissing(list) {  
    const firstRas=list[1]-list[0]    
    const secondRas=list[list.length-1]-list[list.length-2]
    const Ras=firstRas<=secondRas?firstRas:secondRas
    let a=list[0]
    list.forEach(i => {
        if(a==i){a=i+Ras }
    });
    return a
}