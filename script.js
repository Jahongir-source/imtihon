const questionNumberEl = document.getElementById("question-number");
const timerEl = document.getElementById("timer");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");

let questions = [];
let currentIndex = 0;
let score = 0;
let timeLeft = 20 * 60;
let timerInterval;

async function loadQuestions() {
  optionsEl.innerHTML = "<p>Savollar yuklanmoqda...</p>";

  try {
    const API_URL = ""; 

    if (API_URL) {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("API javob bermadi");
      questions = await response.json();
    } else {
      questions = [
        {
          question: "1. Aholi punktlarida yengil avtomobillarning eng yuqori harakatlanish tezligi qancha?",
          options: ["50 km/soat", "60 km/soat", "70 km/soat", "80 km/soat"],
          correct: 1
        },
        {
          question: "2. Svetoforning qaysi chirog'i harakatlanishni taqiqlaydi?",
          options: ["Yashil", "Qizil", "Yashil miltillovchi", "Sariq miltillovchi"],
          correct: 1
        },
        {
          question: "3. Xavfsizlik kamarini taqish kimlar uchun majburiy?",
          options: ["Faqat haydovchi uchun", "Old o'rindiqdagilar uchun", "Konstruksiyasida nazarda tutilgan barcha uchun", "Shahar tashqarisida hamma uchun"],
          correct: 2
        },
        {
          question: "4. Maktab va maktabgacha ta'lim tashkilotlari atrofidagi yo'llarda eng yuqori tezlik qancha?",
          options: ["20 km/soat", "30 km/soat", "40 km/soat", "50 km/soat"],
          correct: 1
        },
        {
          question: "5. Turar-joy dahalarida transport vositalarining eng yuqori tezligi necha km/soat?",
          options: ["10 km/soat", "20 km/soat", "30 km/soat", "40 km/soat"],
          correct: 1
        },
        {
          question: "6. Tumanli ob-havo sharoitida qaysi chiroqlarni yoqish shart?",
          options: ["Faqat gabarit chiroqlarni", "Yaqinni yorituvchi yoki tumanga qarshi chiroqlarni", "Faqat uzoqni yorituvchi chiroqlarni", "Avariya signalini"],
          correct: 1
        },
        {
          question: "7. Piyodalar o'tish joyidan necha metr masofada to'xtash va to'xtab turish taqiqlanadi?",
          options: ["3 metr", "5 metr", "10 metr", "15 metr"],
          correct: 1
        },
        {
          question: "8. Chorrahalarning kesishmasidan kamida necha metr oldin va keyin to'xtash taqiqlanadi?",
          options: ["3 metr", "5 metr", "10 metr", "15 metr"],
          correct: 1
        },
        {
          question: "9. Qaysi holatda quvib o'tish qat'iyan taqiqlanadi?",
          options: ["Asosiy yo'ldagi chorrahada", "Piyodalar o'tish joyida piyodalar bo'lganda", "Tashqi yoritish bor yo'lda", "Ikki tasmali yo'lda"],
          correct: 1
        },
        {
          question: "10. Transport vositasini boshqarish vaqtida telefondan foydalanishga qachon ruxsat beriladi?",
          options: ["Faqat tirbandlikda", "Qo'lni band qilmaydigan qurilmalar (garnitura) orqali", "Sekin harakatlanganda", "Hech qachon ruxsat berilmaydi"],
          correct: 1
        },
        {
          question: "11. Yosh bolalarni yengil avtomobilning old o'rindig'ida maxsus bolalar o'rindig'isiz necha yoshgacha tashish taqiqlanadi?",
          options: ["7 yoshgacha", "10 yoshgacha", "12 yoshgacha", "14 yoshgacha"],
          correct: 2
        },
        {
          question: "12. Yo'nalishli transport vositalari bekatidan necha metr masofada to'xtash taqiqlanadi?",
          options: ["5 metr", "10 metr", "15 metr", "20 metr"],
          correct: 2
        },
        {
          question: "13. Temir yo'l kesishmasigacha kamida necha metr qolganda quvib o'tish taqiqlanadi?",
          options: ["50 metr", "100 metr", "150 metr", "200 metr"],
          correct: 1
        },
        {
          question: "14. Mast holda transport vositasini boshqarish qanday oqibatga olib keladi?",
          options: ["Faqat ogohlantirishga", "Haydovchilik huquqidan mahrum qilish va jarimaga", "Faqat kichik jarimaga", "Avtomobilni qayta ro'yxatdan o'tkazishga"],
          correct: 1
        },
        {
          question: "15. Asosiy va ikkinchi darajali yo'llar kesishgan chorrahada kim birinchi o'tadi?",
          options: ["O'ng tomondan kelayotgan transport", "Asosiy yo'lda harakatlanayotgan transport", "Chap tomondan kelayotgan transport", "Tezligi yuqori bo'lgan transport"],
          correct: 1
        },
        {
          question: "16. Teng ahamiyatli yo'llar kesishgan tartibga solinmagan chorrahada haydovchi kimga yo'l berishi kerak?",
          options: ["Chap tomondan yaqinlashayotgan transportga", "O'ng tomondan yaqinlashayotgan transportga", "Faqat yuk avtomobillariga", "Hech kimga"],
          correct: 1
        },
        {
          question: "17. Avariya to'xtash belgisi aholi punktlarida transport vositasidan kamida necha metr masofaga qo'yiladi?",
          options: ["5 metr", "10 metr", "15 metr", "30 metr"],
          correct: 2
        },
        {
          question: "18. Aholi punktlaridan tashqarida avariya to'xtash belgisi kamida necha metr masofaga qo'yiladi?",
          options: ["15 metr", "20 metr", "30 metr", "50 metr"],
          correct: 2
        },
        {
          question: "19. Qaysi joyda orqaga harakatlanish (zadniy xod) taqiqlanadi?",
          options: ["Hovli ichida", "Chorrahalarda va piyodalar o'tish joylarida", "Avtoturargohda", "Bir tomonlama harakatli yo'lda"],
          correct: 1
        },
        {
          question: "20. Barcha avtomobillarda qaysi jihozlar bo'lishi shart?",
          options: ["Tibbiyot qutichasi, o't o'chirgich va avariya to'xtash belgisi", "Faqat zaxira g'ildirak", "Faqat shatakka olish arqoni", "Faqat nasos va domkrat"],
          correct: 0
        }
      ];
    }

    startTimer();
    showQuestion();
  } catch (error) {
    optionsEl.innerHTML = `<p style="color:red;">Xatolik yuz berdi: ${error.message}</p>`;
  }
}

function showQuestion() {
  if (currentIndex >= questions.length) {
    finishQuiz();
    return;
  }

  const current = questions[currentIndex];
  questionNumberEl.textContent = `Savol: ${currentIndex + 1} / ${questions.length}`;
  resultEl.textContent = "";

  optionsEl.innerHTML = `<h3>${current.question}</h3>`;

  current.options.forEach((optionText, index) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = optionText;
    btn.onclick = () => checkAnswer(btn, index, current.correct);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, selectedIndex, correctIndex) {
  const allButtons = document.querySelectorAll(".option");
  allButtons.forEach(btn => (btn.disabled = true));

  if (selectedIndex === correctIndex) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("wrong");
    allButtons[correctIndex].classList.add("correct");
  }

  setTimeout(() => {
    currentIndex++;
    showQuestion();
  }, 1500);
}

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerEl.textContent = `Vaqt: ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (timeLeft <= 0) {
      finishQuiz();
    }
  }, 1000);
}

function finishQuiz() {
  clearInterval(timerInterval);
  optionsEl.innerHTML = "";
  questionNumberEl.textContent = "Imtihon yakunlandi!";
  resultEl.innerHTML = `
    <p>Siz ${questions.length} ta savoldan <strong>${score}</strong> tasiga to'g'ri javob berdingiz.</p>
    <button class="option" style="text-align:center; background:#007bff; color:white;" onclick="location.reload()">Qayta topshirish</button>
  `;
}

loadQuestions();
