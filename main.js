/**
 * JavaScript 3일차 과제
 * 배달 주문하기
 *
 * 출력 확인법
 * menu 변수 값을 원하는 값으로 변경 후, Terminal 창에 다음 코드를 작성해주세요.
 * node main
 *
 * 요구사항
 * 메뉴 변수를 변경하면 메뉴 값에 맞게 메뉴와 가격을 출력합니다.
 */

let menu = ''; // 메뉴 변수
let priceText = ''; // 메뉴에 맞는 가격 변수
// 여기에 작성해주세요.

console.log(priceText);

let menu = '김밥';

if (menu === '떡볶이') {
  console.log(`${menu}: 15000원`);
} else if (menu === '김밥') {
  console.log(`${menu}: 3000원`);
} else if (menu === '튀김') {
  console.log(`${menu}: 2000원`);
} else if (menu === '우동') {
  console.log(`${menu}: 7500원`);
} else {
  console.log('없는 메뉴입니다.');
}
