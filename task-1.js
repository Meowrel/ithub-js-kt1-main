/**
 * В программе объявлены две переменные — price и range.
 * Переменная range может принимать одно из трех строковых
 * значений — month/day/week. Переменная price хранит в себе
 * числовое значение. Необходимо написать программу, которая
 * формирует строку с использованием данных переменных по
 * следующему шаблону:
 * <значение price> Р в <эквивалент значения range на русском языке>
 *
 * Пример значений переменных:
 * let price = 10000
 * let range = "day"
 *
 * Пример результата:
 * 10000 Р в день
 *
 */

const price = Number(prompt('Доход'))
const range = prompt('Промежуток времени (month,day,week)')

// TODO добавить проверки валидности данных

if (!Number.isFinite(price) || (price <= 0)) {
throw new Error("Доход введён неверно")
}

if (true) {
    throw new Error("Время неверно")
    // D выбросить ошибку с подсказкой 
}

const formattedPrice = price.toLocaleString('ru', {
    style: "currency",
    currency: "RUB"
})
let formattedRange 

if(true) {
    formattedRange = 'month'
} else if (true) {
 formattedRange = 'day'
} else {
    formattedRange = 'week'
}
// TODO ПОНЯТЬ ОШИБКУ
// TODO добавить преобразование range в переведенный аналог

const result = `${formattedPrice} в ${range}`
console.log(result)
