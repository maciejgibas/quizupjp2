const questions = [
  { q: 'Co oznacza skrót „3D” w nazwie „druk 3D”?', options: ['Trzy Drogi','Trzy Wymiary','Trzy Działania','Trzy Detale'], correct: 'b' },
  { q: 'Jak nazywa się proces tworzenia obiektów poprzez nakładanie warstw materiału?', options: ['Obróbka skrawaniem','Frezowanie addytywne','Wytwarzanie przyrostowe','Formowanie ciśnieniowe'], correct: 'c' },
  { q: 'Kto jest uznawany za twórcę nowoczesnego druku 3D?', options: ['Chuck Hull','Elon Musk','Steve Jobs','James Dyson'], correct: 'a' },
  { q: 'W którym roku powstała pierwsza drukarka 3D?', options: ['1965','1979','1983','1995'], correct: 'c' },
  { q: 'Jak nazywa się technologia druku 3D wykorzystująca roztopiony plastikowy filament?', options: ['SLA','SLS','FDM','DLP'], correct: 'c' },
  { q: 'Co oznacza skrót FDM?', options: ['Flexible Design Modeling','Fused Deposition Modeling','Formed Digital Molding','Fast Design Manufacturing'], correct: 'b' },
  { q: 'Jakie są trzy najczęściej używane materiały w domowym druku 3D?', options: ['PLA, ABS, PETG','PVC, Nylon, Stal','Silikon, Guma, Miedź','Drewno, Szkło, Piasek'], correct: 'a' },
  { q: 'Czym różni się PLA od ABS?', options: ['PLA jest bardziej elastyczne','ABS jest biodegradowalne','PLA jest ekologiczne i łatwiejsze w druku','Nie ma żadnej różnicy'], correct: 'c' },
  { q: 'Jaką funkcję pełni stół grzewczy w drukarce 3D?', options: ['Oświetla model','Przechowuje filament','Zapobiega odklejaniu się wydruku od stołu','Schładza filament'], correct: 'c' },
  { q: 'Co to jest slicer?', options: ['Program, który dzieli model 3D na warstwy do druku','Narzędzie do cięcia filamentów','Element grzewczy drukarki','Część mechaniczna drukarki'], correct: 'a' },
  { q: 'W jakim formacie zapisuje się najczęściej modele do druku 3D?', options: ['.pdf','.docx','.stl','.png'], correct: 'c' },
  { q: 'Czym jest kalibracja drukarki 3D?', options: ['Procesem malowania wydruków','Zmianą filamentu','Ustawieniem poprawnych parametrów osi i stołu roboczego','Testowaniem jakości filamentu'], correct: 'c' },
  { q: 'W jaki sposób druk 3D wykorzystywany jest w medycynie?', options: ['Do tworzenia biżuterii','Do drukowania protez i modeli anatomicznych','Do produkcji leków syntetycznych','Do diagnostyki rentgenowskiej'], correct: 'b' },
  { q: 'Jakie zalety ma druk 3D w porównaniu z tradycyjną produkcją?', options: ['Wymaga dużych serii produkcyjnych','Ogranicza możliwości personalizacji','Pozwala tworzyć szybko i tanio prototypy','Wymaga form wtryskowych'], correct: 'c' },
  { q: 'Jakie są ograniczenia druku 3D?', options: ['Brak potrzeby energii','Brak zużycia materiałów','Długi czas drukowania i ograniczona wytrzymałość materiałów','Możliwość drukowania wszystkiego'], correct: 'c' },
  { q: 'Co to jest druk 4D?', options: ['Druk z czterech filamentów','Druk 3D z materiałów reagujących na otoczenie (np. temperaturę)','Druk z wykorzystaniem czterech głowic','Druk w czterech kolorach'], correct: 'b' },
  { q: 'Jak druk 3D wspiera zrównoważoną produkcję?', options: ['Zwiększa ilość odpadów','Zużywa więcej energii niż fabryki','Pozwala produkować lokalnie i zmniejsza transport','Wymaga dużych magazynów'], correct: 'c' },
  { q: 'W jakich branżach najczęściej używa się druku 3D?', options: ['Medycyna, przemysł, architektura','Kulinaria, muzyka, rolnictwo','Energetyka, górnictwo, rolnictwo','Fryzjerstwo, moda, hotelarstwo'], correct: 'a' },
  { q: 'Czy można drukować elementy z metalu?', options: ['Nie, tylko z plastiku','Tak, przy użyciu technologii SLM lub DMLS','Tylko po podgrzaniu plastiku','Tak, ale tylko w domowych drukarkach'], correct: 'b' },
  { q: 'Jak druk 3D może wpłynąć na przyszłość edukacji i przemysłu?', options: ['Utrudni nauczanie techniczne','Ułatwi naukę projektowania i prototypowania','Zastąpi całkowicie nauczycieli','Ograniczy kreatywność studentów'], correct: 'b' },
];

// funkcja do losowania elementów tablicy
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

// losowanie kolejności pytań
const quizQuestions = shuffle(questions);

// losowe ułożenie odpowiedzi w każdym pytaniu
quizQuestions.forEach(q => {
  // zachowaj poprawną odpowiedź po przetasowaniu
  const originalOptions = [...q.options];
  const correctIndex = ["a", "b", "c", "d"].indexOf(q.correct);
  const correctAnswerText = originalOptions[correctIndex];

  q.options = shuffle(originalOptions);

  // ustal nowy indeks poprawnej odpowiedzi po przetasowaniu
  const newCorrectIndex = q.options.indexOf(correctAnswerText);
  q.correct = ["a", "b", "c", "d"][newCorrectIndex];
});

let current = 0;
const answers = {};

const qNumber = document.getElementById("question-number");
const qText = document.getElementById("question-text");
const optionsDiv = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const progressBar = document.querySelector(".progress");

function renderQuestion() {
  const q = quizQuestions[current];
  qNumber.textContent = `Pytanie ${current + 1} z ${quizQuestions.length}`;
  qText.textContent = q.q;
  optionsDiv.innerHTML = "";

  q.options.forEach((opt, i) => {
    const letter = ["a", "b", "c", "d"][i];
    const optDiv = document.createElement("div");
    optDiv.className = "option";
    optDiv.innerHTML = `<strong>${letter.toUpperCase()}.</strong> ${opt}`;
    optDiv.addEventListener("click", () => selectOption(letter, optDiv));
    if (answers[current] === letter) optDiv.classList.add("selected");
    optionsDiv.appendChild(optDiv);
  });

  prevBtn.style.display = current === 0 ? "none" : "inline-block";
  nextBtn.textContent = current === quizQuestions.length - 1 ? "Zakończ" : "Dalej →";

  updateProgress();
}

function updateProgress() {
  const percent = ((current) / quizQuestions.length) * 100;
  progressBar.style.width = `${percent}%`;
}

function selectOption(letter, el) {
  document.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
  el.classList.add("selected");
  answers[current] = letter;
}

nextBtn.addEventListener("click", () => {
  if (current < quizQuestions.length - 1) {
    current++;
    renderQuestion();
  } else {
    finishQuiz();
  }
});

prevBtn.addEventListener("click", () => {
  if (current > 0) {
    current--;
    renderQuestion();
  }
});

function finishQuiz() {
  let score = 0;
  quizQuestions.forEach((q, i) => {
    if (answers[i] === q.correct) score++;
  });

  localStorage.setItem("quizResult", JSON.stringify({ score, total: quizQuestions.length }));
  window.location.href = "result.html";
}

renderQuestion();
