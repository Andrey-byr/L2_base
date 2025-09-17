
Array.prototype.square=function(){return this.map(el=>el**2)}
Array.prototype.cube=function(){return this.map(el=>el**3)}
Array.prototype.average=function(){return this.length!==0?this.sum()/this.length:NaN}
Array.prototype.sum=function(){return this.reduce((num,el) => num + el,0)}
Array.prototype.even=function(){return this.filter(el=> el%2==0)}
Array.prototype.odd=function(){return this.filter(el=>el%2!==0)}

const numbers = [1, 2, 3, 4, 5]