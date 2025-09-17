function expandedForm(num) {
    return num.toString().split('').map((elem,ind,num)=>{return elem==0?'':elem*(10**(num.length-ind-1))}).filter(Boolean).join(" + ")
}