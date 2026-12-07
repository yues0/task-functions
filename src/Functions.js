/**
 * 1. Колбек для array.filter, отбирает числа больше num
 */
export function higherThan(num) {
    // Возвращаем функцию-колбек, которая принимает текущий элемент
    return function (element) {
        return element > num;
    };
}

/**
 * 2. Колбек для array.filter, отбирает строки, содержащие подстроку substr
 */
export function hasSubstring(substr) {
    return function (element) {
        // Метод includes проверяет наличие подстроки с учетом регистра
        return element.includes(substr);
    };
}

/**
 * 3. Функция каррирования (замыкание), умножающая два числа
 */
export function multiply(num) {
    // Возвращаем функцию, которая принимает второе число
    return function (secondNum) {
        return num * secondNum;
    };
}
