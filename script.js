let calendar = document.querySelector("#calendar");
let body = calendar.querySelector(".body");
let prev = document.querySelector(".prev");
let next = document.querySelector(".next");
const nameMonthInfo = document.querySelector(".info");
const nameYearInfo = document.querySelector(".year");

let date = new Date();
let year = date.getFullYear();
let month = date.getMonth();
console.log(month);

const monthAll = [
  {
    id: 1,
    month: "Январь",
    days: 31,
  },
  {
    id: 2,
    month: "Февраль",
    days: 29,
  },
  {
    id: 3,
    month: "Март",
    days: 31,
  },
  {
    id: 4,
    month: "Апрель",
    days: 30,
  },
  {
    id: 5,
    month: "Май",
    days: 31,
  },
  {
    id: 6,
    month: "Июнь",
    days: 30,
  },
  {
    id: 7,
    month: "Июль",
    days: 31,
  },
  {
    id: 8,
    month: "Август",
    days: 15,
  },
  {
    id: 9,
    month: "Сентябрь",
    days: 30,
  },
  {
    id: 10,
    month: "Октабрь",
    days: 31,
  },
  {
    id: 11,
    month: "Ноябрь",
    days: 30,
  },
  {
    id: 12,
    month: "Декабрь",
    days: 31,
  },
];

let counterMonth = 0;

// monthAll.forEach((item) => {
//   const cardNameMonth = document.createElement("span");

//   nameMonthInfo.innerHTML = item.month;

//   next.onclick = () => {
//     counterMonth += 1;
//     nameMonthInfo.innerHTML = item.month;
//   };
// });
// prev.onclick = () => {
//   counterMonth -= 1;
// };

const showMonthName = () => {};
showMonthName();

draw(body, year, monthAll);

function draw(body, year, monthAll) {
  let arr = range(getLastDay(year, month));
  console.log(arr);
  nameYearInfo.textContent = year;
  let firstWeekDay = getFirstWeekDay(year, month);
  console.log(firstWeekDay);
  let lastWeekDay = getLastWeekDay(year, month);
  console.log(lastWeekDay);
  nameMonthInfo.textContent = monthAll[month].month;
  let nums = chunk(normalize(arr, firstWeekDay, 6 - lastWeekDay), 7);
  console.log(nums);
  createTable(body, nums);
}

function createTable(parent, arr) {
  parent.textContent = "";
  let cells = [];

  for (let sub of arr) {
    let tr = document.createElement("tr");

    for (let num of sub) {
      let td = document.createElement("td");
      td.textContent = num;
      tr.appendChild(td);

      cells.push(td);
    }

    parent.appendChild(tr);
  }

  return cells;
}

function normalize(arr, left, right) {
  for (let i = 0; i < left; i++) {
    arr.unshift("");
  }
  for (let i = 0; i < right; i++) {
    arr.push("");
  }

  return arr;
}

function getFirstWeekDay(year, month) {
  let date = new Date(year, month, 1);
  let num = date.getDay();
  console.log(num);

  if (num == 0) {
    return 6;
  } else {
    return num - 1;
  }
}

function getLastWeekDay(year, month) {
  let date = new Date(year, month + 1, 0);
  let num = date.getDay();

  if (num == 0) {
    return 6;
  } else {
    return num - 1;
  }
}

function getLastDay(year, month) {
  let date = new Date(year, month + 1, 0);
  console.log(date);
  return date.getDate();
}

function range(count) {
  let arr = [];

  for (let i = 1; i <= count; i++) {
    arr.push(i);
  }

  return arr;
}

function chunk(arr, n) {
  let result = [];
  let count = Math.ceil(arr.length / n);
  console.log(count);

  for (let i = 0; i < count; i++) {
    let elems = arr.splice(0, n);

    result.push(elems);
  }
  console.log(result);
  return result;
}

next.addEventListener("click", () => {
  month += 1;
  draw(body, year, monthAll);
});
prev.addEventListener("click", () => {
  month -= 1;
  draw(body, year, monthAll);
});
