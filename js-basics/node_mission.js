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

// console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee} `);

let classType;
let extraFee;

switch (day) {
  case "토":
  case "일":
    classType = "주말반";
    extraFee = 5000;
    break;
  default:
    classType = "평일반";
    extraFee = 0;
    break;
}

let fee = baseFee + extraFee;

if (isMember) {
  fee = Math.round(fee * 0.9);
}

if (isMember && hasCoupon) {
  // 쿠폰은 "회원이면서" 조건
  fee = fee - 5000;
}

const memberLabel = isMember ? "회원" : "비회원";

console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}원`);
console.log(`${course} ${classType} · ${memberLabel} → 월 수강료 ${fee}원`);

let total = 0;
let months = 0;
let amount = 300000;

for (let i = 1; i <= 6; i++) {
  total += fee;
  console.log(`${i}개월: ${total}원`);
  //   console.log(`${fee} + ${1} = ${fee + 1}`);
}

// while (amount < 300000) {
//   amount = amount * 2;
//   amonth++;
// }

total = 0;
months = 0;

while (total < 300000) {
  total += fee;
  months++;
}

console.log(`${months}개월째에 누적 ${total}원으로 30만 원 이상이 됩니다.`); //${amount}원 이상이 됩니다.

const member = [
  ["이수영", "17", "토", true, true],
  ["김칸트", "30", "화", true, false],
  ["박건강", "70", "일", false, true],
  ["최하늘", "45", "수", false, false],
];
