// Написание а синхронного кода
// Асинхронный код в Redux Toolkit — это механизм, позволяющий 
// обрабатывать операции, которые требуют времени, такие как запросы
//  к серверу, чтение файлов или любые другие асинхронные задачи. 
// В Redux Toolkit для этого чаще всего используют функцию 
// createAsyncThunk.

// Асинхронный код — это операции, которые выполняются не мгновенно.
// В Redux Toolkit для работы с асинхронным кодом используют 
// createAsyncThunk.
// createAsyncThunk автоматизирует создание действий и редьюсеров 
// для обработки состояний загрузки, успеха и ошибок.
// Такой подход делает код более читаемым и управляемым при работе
//  с асинхронными операциями.
// Если у вас есть конкретный пример или вопрос — я с удовольствием 
// помогу!

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";

export interface User {
  id: number;
  email: string;
  username: string;
  name: {
    firstname: string;
    lastname: string;
  };
  phone: string;
  address: {
    city: string;
    street: string;
    number: number;
    zipcode: string;
  };
}

interface UsersState {
  list: User[];
  loading: boolean; //нужен для того чтобы при ожидании загрузки отрисовывалося какя то информация в виде спинера или текста
  // Хранение вывода ошибок
  error: string | null;
}

// Создание начального состояния с указанием начального значения
const initialState: UsersState = {
  list: [],// list - представляет пустой массив
  loading: false,// это значение которое будет отрисовывать текст или спиннер
  //  загрузку в режиме ожидания запроса
  error: null, //пустота
};

// как работать с асинхронным кодом в redux-toolkit

export const fetchUsers = createAsyncThunk<User[]>(
  // Указание  аргумента который влияет в дальнейшем на создание actions для именования
  "users/fetchUsers",//Это строковый идентификатор API-запроса.

  async () => {
    const res = await fetch("https://fakestoreapi.com/users");
    // здесь делаем конвертацию переводим из формата json в формат Object
    return await res.json();
  }
);

//const fetchUsers — создаём переменную, в которой будет храниться thunk-функция.
//fetchUsers — это имя асинхронного экшена, который мы будем диспатчить: dispatch(fetchUsers());
//createAsyncThunk — специальная функция из Redux Toolkit.
// Она автоматически создаёт:асинхронный thunk,3 экшена:

//Три основных actions которые создаются в асинхронном коде

// fetchUsers/pending (здесь мы ожидаем промис - когда запрос только начинается)

// fetchUsers/fulfilled (разрешен - когда запрос успешно завершился и данные получены)

// fetchUsers/rejected (откланен - когда запрос завершился ошибкой или не удался)

// <User[]> — это тип успешного результата, который вернётся из нашего запроса.

//Второй аргумент: строка-ключ (action type)
// "users/fetchUsers" Это строковый идентификатор API-запроса.

// "users" — имя слайса (рекомендуется)

// "fetchUsers" — название запрашиваемого действия

// В итоге Redux Toolkit автоматически создаёт 3 экшена:

// | Событие                   | Тип экшена                     |
// | ------------------------- | ------------------------------ |
// | запрос начался            | `"users/fetchUsers/pending"`   |
// | запрос завершился успешно | `"users/fetchUsers/fulfilled"` |
// | запрос упал в ошибку      | `"users/fetchUsers/rejected"`  |

//Это значит, что в extraReducers ты можешь писать .addCase - это аналог написания чистого redux:
// .addCase(fetchUsers.pending, ...)
// .addCase(fetchUsers.fulfilled, ...)
// .addCase(fetchUsers.rejected, ...)

// Что делает createAsyncThunk "под капотом"?
//Когда ты вызываешь:dispatch(fetchUsers());

// Redux Toolkit:

// отправляет экшен
// → "users/fetchUsers/pending"

// далее выполняет  async-функцию

// если она завершилась успешно:
// → отправляет "users/fetchUsers/fulfilled"

// если произошла ошибка:
// → отправляет "users/fetchUsers/rejected"

// Перебирание .addCases

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {}, // здесь reducer заполнять не надо потому что мы пишем асинхронный код_ этот reducer используется/заполняется только для синхронного кода
  extraReducers: (builder) => { // этот reducer используется/заполняется только для асинхронного кода
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.loading = false;
        state.error = "ошибка загрузки пользователей";
      })
  },
})

export const selectUsers = (state: RootState ) => state.users.list;
export const selectLoading = (state: RootState) => state.users.loading;

export default usersSlice.reducer;


//Когда компонент монтируется:

// Происходит следующее:

// ✔ Событие 1:

// fetchUsers.pending
// → ставит loading = true

// ✔ Событие 2:

// Запрос идёт к API:
// https://fakestoreapi.com/users

// ✔ Событие 3 (если успешно):

// fetchUsers.fulfilled
// → кладёт пользователей в state.list
// → убирает loading

// ✔ Событие 4 (если ошибка):

// fetchUsers.rejected
// → loading = false
// → error = "Ошибка загрузки пользователей"


// Итоговое объяснение

// export const fetchUsers = createAsyncThunk<User[]>(
// создаёт асинхронный Redux-экшен, который:

// запускает fetch-запрос

// автоматически создаёт 3 состояния: pending / fulfilled / rejected

// вернёт массив пользователей как payload

// будет обработан в extraReducers
