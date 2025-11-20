import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface SandwichState {
  value: string;
}

const initialState: SandwichState = {
  value: "",
};

export const sandwichSlice = createSlice({
  name: "sandwich", //  имя кусочка состояния. Redux Toolkit сам создаёт типы action на основе этого имени.
  initialState, //→ Подключаем начальное состояние.
  reducers: {
    setSandwichImage() {},
    //→ Раздел, где мы описываем функции, которые изменяют состояние.// Каждый reducer автоматически создаёт action.
    addIngredient(state, action: PayloadAction<string>) {
      state.value += action.payload;
    },
    clean(state) {
      state.value = "";
    },
  },
});



export const { addIngredient, clean } = sandwichSlice.actions;
// → Отсюда приходят готовые action creators, которые можно сразу диспатчить.

export default sandwichSlice.reducer;
// → Экспортируем reducer, чтобы подключить его в store.
