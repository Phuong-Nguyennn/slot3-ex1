const people = [
  { name: "Ann", age: 19 },
  { name: "Akali", age: 12 },
  { name: "Sybau", age: 15 },
  { name: "Yasuo", age: 22 },
  { name: "Zed", age: 13 }
];

const teens = people
  .filter(person => person.age >= 13 && person.age <= 19)
  .map(person => `${person.name} (${person.age})`);

teens.forEach(teen => console.log(teen));
