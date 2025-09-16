// 1) Генерация массива чисел от start до end с шагом step (по умолчанию 1)
function getRange(start, end, step = 1) {
  const result = [];

  if (step > 0) {
    for (let i = start; i <= end; i += step) {
      result.push(i);
    }
  } else {
    for (let i = start; i >= end; i += step) {
      result.push(i);
    }
  }

  return result;
}

// 2) Переворот строки без reverse
function myReverse(str) {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

// 3) Маскировка банковской карты
function maskCard(card, maskChar = 'X') {
  const first6 = card.slice(0, 6);       // первые 6
  const last4 = card.slice(-4);          // последние 4
  const middleLength = card.length - 10; // сколько символов маскировать
  const middle = maskChar.repeat(middleLength); 
  return first6 + middle + last4;
}


console.log(getRange(1, 10));       // [1,2,3,4,5,6,7,8,9,10]
console.log(getRange(10, 30, 5));   // [10,15,20,25,30]
console.log(myReverse("123456789")); // "987654321"
console.log(maskCard("4815154823541789")); // "481515XXXXXX1789"
console.log(maskCard("4815154823541789", "*")); // "481515******1789"
