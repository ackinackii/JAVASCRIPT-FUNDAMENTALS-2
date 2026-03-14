const students = [
  { name: "John", score: 80 },
  { name: "Mary", score: 95 },
  { name: "Peter", score: 60 },
  { name: "Sarah", score: 70 },
  { name: "David", score: 50 }
];

const passed = students.filter(student => student.score >= 70);
console.log(passed);

const names = students.map(student => student.name);
console.log(names);

const totalScore = students.reduce((total, student) => total + student.score, 0);
console.log(totalScore);

students.sort((a, b) => b.score - a.score);
console.log(students);

const highScore = students.some(student => student.score > 90);
console.log(highScore);

const allPassed = students.every(student => student.score >= 50);
console.log(allPassed);


