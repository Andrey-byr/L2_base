function wave(str){
    let mas=[]
    for(let i=0;i<str.length ;i++){
        if(str[i]==' '){continue }
        mas.push(str.substring(0,i)+str[i].toUpperCase()+str.substring(i+1))
    }
    return mas
  }