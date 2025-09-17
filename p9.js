function solution(str){
   return str.split('').reduce((kop,el,ind,ar)=>{if(ind%2==0)kop.push(el+(ar[ind+1]||'_')); return kop},[])
}