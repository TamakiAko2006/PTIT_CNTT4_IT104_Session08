function getFirstEvenNumber(arr: unknown[]): number | undefined {
    return arr.find(el => typeof el === "number" && el % 2 === 0) as number | undefined;
}

console.log(getFirstEvenNumber([1, 2, 3])); 
console.log(getFirstEvenNumber(["a", "b", "c"])); 
