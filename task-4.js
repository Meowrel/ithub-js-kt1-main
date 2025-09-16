/**
 * Задана переменная word со строковым значением.
 * Создайте переменную result с условием: если из
 * длины переменной word вычисляется квадратный корень
 * (без дробной части) - переменная result должна
 * содержать ответ 1, в противном случае - 0
 *
 * Пример:
 * let word = 'меню'
 * Результат: 1
 */

const word = prompt('Ваше слово')

if(word === null || word.length === 0) {
    throw new Error ("Введите корректное слово")
    //  D Выбросить ошибку с пояснением
}

const wordLength = word.length // длина слова
wordLength ** 0.5 // квадратный корень
Math.pow(wordLength, 0.5) // квадратный корень
Math.sqrt(wordLength) // квадратный корень

const result = word.length === 2 ? 1 : 0 // TODO ПОНЯТЬ ЧТО ТУТ, дописать логику

console.log(result)
