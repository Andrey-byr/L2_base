function cache(func) {
    const kash = new Map();
    return function() {
      const num = JSON.stringify(Array.from(arguments))
      if (!kash.has(num)) kash.set(num,func.apply(this, arguments));
      return kash.get(num) 
    }
}