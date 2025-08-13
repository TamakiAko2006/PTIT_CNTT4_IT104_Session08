function partialUpdate<T>(obj:T,updates:Partial<T>):T{
    return {...obj,...updates}
}
console.log(partialUpdate({id:1,name:"Encore",age:8},{age:9}));