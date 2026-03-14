for (let i = 1; i <= 5; i++) {
  console.log("Multiplication Table for " + i);

  for (let j = 1; j <= 10; j++) {
    console.log(i + " x " + j + " = " + (i * j));
  }

  console.log("----------------");
}


let i = 1;

while (i <= 5) {
  console.log("Multiplication Table for " + i);

  let j = 1;

  while (j <= 10) {
    console.log(i + " x " + j + " = " + (i * j));
    j++;
  }

  console.log("----------------");
  i++;
}