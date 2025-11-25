// В Redux Toolkit, функция createSlice предназначена для упрощения
//  процесса создания редьюсеров и связанных с ними действий (actions).
//  Она автоматизирует и структурирует код, делая работу с состоянием
//  более удобной и читаемой.

// Основные цели createSlice:

// Автоматическая генерация действий (actions):
// createSlice создает автоматически действия, соответствующие 
// редьюсерам, которые вы определяете внутри слайса. Вам не нужно 
// вручную писать типы и функции-обработчики для каждого действия.

// Упрощение редьюсеров:
// Вы определяете "редьюсеры" внутри слайса в виде функций, 
// которые могут напрямую изменять состояние (используя Immer.js 
// под капотом), что делает код более чистым и лаконичным.

// Структуризация кода:
// Весь связанный с определенной частью состояния код (редьюсеры, 
// действия, типы) объединяется в один слайс, что повышает читаемость
//  и удобство поддержки.

// Пример использования:

 
// import { createSlice } from '@reduxjs/toolkit';

// const counterSlice = createSlice({
//   name: 'counter',            // имя слайса
//   initialState: { value: 0 }, // начальное состояние
//   reducers: {
//     increment: (state) => {
//       state.value += 1;       // Можно напрямую изменять состояние
//     },
//     decrement: (state) => {
//       state.value -= 1;
//     },
//     reset: (state) => {
//       state.value = 0;
//     },
//   },
// });

// Получаем генераторы действий
// export const { increment, decrement, reset } = counterSlice.actions;
//  Экспортируем редьюсер для добавления в стор
// export default counterSlice.reducer;

// Итак, createSlice нужен для:

// Упрощения определения редьюсеров и автоматической генерации связанных 
// с ними действий.
// Структурирования кода по логике части состояния.
// Облегчения работы с неизменяемостью через использование Immer.js,
//  что позволяет писать более понятный и короткий код.
// Если есть дополнительные вопросы — обращайтесь!

import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";


interface CounterState {// начальное состояние

    value: number; //изначально значение

}

const initialState: CounterState = { //первоначальное значение которое
//  мы видим при отрисовке страницы

    value:0 // изначальное значение
}

export const counterSlice = createSlice({

name:"counter", //  имя кусочка/ломтик состояния. Redux Toolkit сам
// создаёт  типы action на основе этого имени.
initialState, //→ Подключаем начальное состояние.
reducers:{  //→ Раздел, где мы описываем функции, которые изменяют 
// состояние.// Каждый reducer автоматически создаёт action.
increment(state) {
    state.value += 1;
},

decrement(state) {
    state.value -= 1;
},

    incrementByTen: (state) => {
      state.value += 10;
    },
    decrementByTen: (state) => {
      state.value -= 10;
    },


// → Пример reducer с параметром.
// action.payload — это число, которое передаётся в action.
incrementByAmount (state, action: PayloadAction<number>){
    state.value += action.payload
},

},
});

export const { increment,incrementByTen,decrement, decrementByTen,incrementByAmount} = counterSlice.actions;
// → Отсюда приходят готовые action creators, которые можно сразу диспатчить.

export default counterSlice.reducer
 // → Экспортируем reducer, чтобы подключить его в store.