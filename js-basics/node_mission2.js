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

// 5번 : 요금 규칙 함수로 나누기

// 함수선언문 사용

console.log(`호이스팅 확인 : ${getBaseFee(17)}원`); // getBaseFee 선언보다 위에서 호출 입력
// 호이스팅 40000원 출력 확인

function getBaseFee(age) {
  if (Number.isNaN(age)) return null; // 숫자가 아니면 null
  if (age <= 19) return 40000; // 청소년
  if (age <= 64) return 60000; // 성인
  return 30000; // 경로
}

// 함수 표현식 사용

const getWeekendFee = function (day) {
  switch (day) {
    case "토":
    case "일":
      return 5000;
    default:
      return 0;
  }
};

// 화살표 함수 사용

const applyDiscount = (fee, isMember, hasCoupon = false) => {
  if (!isMember) return fee; // 비회원은 할인 없음
  let result = Math.round(fee * 0.9); // 회원 10% 할인 후 반올림
  if (hasCoupon) result -= 5000; // 회원 + 쿠폰이면 5,000원 추가 할인
  return result;
};
// 함수 선언문 사용
function calcFee(ageText, day, isMember, hasCoupon = false) {
  const baseFee = getBaseFee(Number(ageText)); // 문자열을 숫자로 바꿔서 전달
  if (baseFee === null) return null;
  const fee = baseFee + getWeekendFee(day); // 규칙 1, 2
  return applyDiscount(fee, isMember, hasCoupon); // 규칙 3, 4
}

// 이수영 (17,토, 회원,쿠폰있음) 의 수강료 출력
console.log(`이수영: ${calcFee("17", "토", true, true)}원`);
// 김칸트 (30,화,회원,생략) 네 번째 인수 생략 → 기본값 false
console.log(`김칸트: ${calcFee("30", "화", true)}원`);
// 정우주 (abc, 월, 비회원, 쿠폰없음) calcFee ?? "나이확인"
console.log(
  `정우주: ${calcFee("abc", "월", false, false) ?? "나이를 확인해 주세요"}`,
);

// 객체 배열과 콜백으로 명단 처리
// { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true }

// 1. 1일차 수강생 정보 members에 담기
// 틀린내용 members = [대괄호] / {중괄호 뒤에는}, 쉼표 붙이기
const members = [
  { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
  {
    name: "김칸트",
    ageText: "38",
    day: "화",
    isMember: true,
    hasCoupon: false,
  },
  {
    name: "박건강",
    ageText: "70",
    day: "일",
    isMember: false,
    hasCoupon: true,
  },
  {
    name: "최하늘",
    ageText: "45",
    day: "수",
    isMember: false,
    hasCoupon: false,
  },
];

// 2. push 사용, unshift 사용
members.push({
  name: "정우주:",
  ageText: "abc",
  day: "월",
  isMember: false,
  hasCoupon: false,
});
members.unshift({
  name: "한바다:",
  ageText: "8",
  day: "일",
  isMember: true,
  hasCoupon: false,
});

// 3. lengh [0] at(-1) 사용
console.log(
  `수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`,
);

// for..of 하나씩 콜백 forEachMember(list, action)

function forEachMember(list, action) {
  for (const member of list) {
    action(member);
  }
}
// 5. forEachmember(members, (m) => { 형태로 호출
const names = [];
const fees = [];

forEachMember(members, (m) => {
  names.push(m.name);

  const fee = calcFee(m.ageText, m.day, m.isMember, m.hasCoupon);
  if (fee === null) {
    console.log(`${m.name}: 나이를 확인해 주세요`);
    return;
  }
  fees.push(fee);
  console.log(`${m.name}: ${fee}원`);
});

const totalFee = fees.reduce((sum, f) => sum + f, 0);
const avgFee = Math.round(totalFee / fees.length);

console.log(
  `계산 완료 ${fees.length}명 · 합계 ${totalFee.toLocaleString("ko-KR")}원 · 평균 ${avgFee.toLocaleString("ko-KR")}원`,
);

console.log(
  `박건강 등록 여부: ${names.includes("박건강")} / 최하늘 위치: ${names.indexOf("최하늘")} / 강하늘 위치: ${names.indexOf("강하늘")}`,
);
console.log(`기존 수강생: ${names.slice(1, 5).join(",")}`);
