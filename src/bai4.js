const ages = [33, 12, 20, 16];

const [first, , third = 0, ...restAges] = ages;

console.log("first =", first);       
console.log("third =", third);       
console.log("restAges =", restAges); 
