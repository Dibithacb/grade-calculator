function getTotal(sub1, sub2, sub3, sub4, sub5) {
  let total = sub1 + sub2 + sub3 + sub4 + sub5;
  return total;
}

let eng = parseInt(prompt("Enter the marks obtained in English"));
let hin = parseInt(prompt("Enter the marks obtained in Hindi"));
let mat = parseInt(prompt("Enter the marks obtained in Maths"));
let sci = parseInt(prompt("Enter the marks obtained in Science"));
let mal = parseInt(prompt("Enter the marks obtained in Malayalam"));

let Total = getTotal(eng, hin, mat, sci, mal);
let average = Total / 5;
let tot = alert(`Total marks Obtained is : ${Total}`);
let avg = alert(`The average is : ${average} `);

if (average >= 90) {
  grade = "A+";
} else if (average >= 80) {
  grade = "A";
} else if (average >= 70) {
  grade = "B";
} else if (average >= 60) {
  grade = "C";
} else if (average >= 50) {
  grade = "D";
} else {
  grade = "F";
}

let res = alert(`Your Grade is ${grade}`);
