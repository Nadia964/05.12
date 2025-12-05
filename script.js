// Задание 1

const containsChar = (line, symbol) => {
    return line.includes(symbol);
};

console.log(containsChar('hello', 'e'));
console.log(containsChar('world', 'z'));
console.log(containsChar('Hello', 'h'));

// Задание 2

const reverse = (text) => {
  let reversed = '';
  for (let index = text.length - 1; index >= 0; index--) {
    reversed += text[index];
  }
  return reversed;
};

console.log(reverse('listen'));
console.log(reverse('hello'));

// Задание 3

const wordsToRegister = (phrase) => {
  let formatted = '';
  for (let index = 0; index < phrase.length; index++) {
    if (index % 2 === 0) {
      formatted += phrase[index].toUpperCase();
    } else {
      formatted += phrase[index].toLowerCase();
    }
  }
  return formatted;
};

console.log(wordsToRegister('hello'));
console.log(wordsToRegister('test test'));

// Задание 4

const sumOfDigitsInString = (text) => {
  let total = 0;
  for (let index = 0; index < text.length; index++) {
    if (!isNaN(text[index]) && text[index] !== ' ') {
      total += Number(text[index]);
    }
  }
  return total;
};

console.log(sumOfDigitsInString('abc123'));
console.log(sumOfDigitsInString('5 apples and 3 oranges'));

// Задание 5

const checkChars = (input, target, replacement) => {
  if (input.replaceAll(target, replacement) === input) {
    return 'Error';
  }

  return input.replaceAll(target, replacement);
};

console.log(checkChars('Test!', '!', '?'));
console.log(checkChars('Hello world', 'a', 'b'));
console.log(checkChars('hexlet', 'e', 'o'));