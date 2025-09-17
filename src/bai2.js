const sum = (...nums) => {
  return nums
    .filter(n => typeof n === "number" && !isNaN(n))  
    .reduce((acc, n) => acc + n, 0);                   
};

const avg = (...nums) => {
  const validNums = nums.filter(n => typeof n === "number" && !isNaN(n));
  if (validNums.length === 0) return 0;
  
  const total = validNums.reduce((acc, n) => acc + n, 0);
  return (total / validNums.length).toFixed(2);   
};

console.log("sum(1,2,3) =", sum(1, 2, 3));        
console.log("sum(1,'x',4) =", sum(1, 'x', 4));     
console.log("avg(1,2,3,4) =", avg(1, 2, 3, 4));      
console.log("avg() =", avg());                      
