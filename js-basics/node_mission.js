// KANT 체육센터 수강료 계산기

const name = "이수영";
const ageText = "5";
const course = "수영기초";
const day = "토";
const isMember = "true";
const hasCoupon = "true";

console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`,
);

const age = Number(ageText);
console.log(typeof ageText, typeof age);

let ageGroup;
let baseFee;

if (age <= 19) {
  ageGroup = "청소년";
  baseFee = 40000;
} else if (age <= 64) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "경로";
  baseFee = 30000;
}

console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee} `);

// const isMember = "";
// const has Coupon ="";
