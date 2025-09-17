function toWeirdCase(string){
    let rez=``
    for(let word of string.split(' ')){
        for(let i=0;i<word.length;i++)
            rez+=i%2==0?word[i].toUpperCase():word[i].toLowerCase()
        rez+=` `
    }
    return rez.slice(0,-1)
}
