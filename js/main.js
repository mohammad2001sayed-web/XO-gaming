let turn = "x";
let title = document.querySelector(".title");
let squares = [];
let isGameActive = true; // 1. متغير لمنع اللعب بعد الفوز أو التعادل

function game(id) {
  // لو اللعبة انتهت، اخرج وماتخليش حد يضغط
  if (!isGameActive) return;

  let element = document.getElementById(id);
  if (turn === "x" && element.innerHTML.trim() == "") {
    element.innerHTML = "x";
    turn = "o";
    title.innerHTML = "o";
  } else if (turn === "o" && element.innerHTML.trim() == "") {
    element.innerHTML = "o";
    turn = "x";
    title.innerHTML = "x";
  }
  winner();
}

function winner() {
  for (let i = 1; i < 10; i++) {
    // استخدمنا .trim() هنا كمان عشان نضمن إن المصفوفة مفيهاش مسافات مخفية من الـ HTML
    squares[i] = document.getElementById("item" + i).innerHTML.trim();
  }

  if (
    squares[1] == squares[2] &&
    squares[2] == squares[3] &&
    squares[1] != ""
  ) {
    end(1, 2, 3);
  } else if (
    squares[4] == squares[5] &&
    squares[5] == squares[6] &&
    squares[4] != ""
  ) {
    end(4, 5, 6);
  } else if (
    squares[7] == squares[8] &&
    squares[8] == squares[9] &&
    squares[7] != ""
  ) {
    end(7, 8, 9);
  } else if (
    squares[1] == squares[4] &&
    squares[4] == squares[7] &&
    squares[1] != ""
  ) {
    end(1, 4, 7);
  } else if (
    squares[2] == squares[5] &&
    squares[5] == squares[8] &&
    squares[2] != ""
  ) {
    end(2, 5, 8);
  } else if (
    squares[3] == squares[6] &&
    squares[6] == squares[9] &&
    squares[3] != ""
  ) {
    end(3, 6, 9);
  } else if (
    squares[1] == squares[5] &&
    squares[5] == squares[9] &&
    squares[5] != ""
  ) {
    end(1, 5, 9);
  } else if (
    squares[3] == squares[5] &&
    squares[5] == squares[7] &&
    squares[3] != ""
  ) {
    end(3, 5, 7);
  } else {
    // التحقق من التعادل
    let draw = true;
    for (let i = 1; i < 10; i++) {
      if (squares[i] == "") {
        draw = false;
      }
    }
    if (draw) {
      isGameActive = false; // إيقاف اللعبة
      title.innerHTML = "Draw";

      // حفظ الـ Interval في متغير عشان نعرف نوقفه
      let drawInterval = setInterval(function () {
        title.innerHTML += ".";
      }, 1000);

      setTimeout(function () {
        clearInterval(drawInterval); // إيقاف العداد قبل الريفرش
        location.reload();
      }, 4000);
    }
  }
}

function end(num1, num2, num3) {
  isGameActive = false; // 2. إيقاف اللعبة فوراً ومنع أي ضغطات زيادة

  title.innerHTML = `${squares[num1]} winner`;
  document.getElementById("item" + num1).style.background = "#000";
  document.getElementById("item" + num2).style.background = "#000";
  document.getElementById("item" + num3).style.background = "#000";

  // تخرين الـ Interval وتنظيفه
  let winInterval = setInterval(function () {
    title.innerHTML += ".";
  }, 1000);

  setTimeout(function () {
    clearInterval(winInterval); // تنظيف الذاكرة وإيقاف العداد
    location.reload();
  }, 4000);
}
