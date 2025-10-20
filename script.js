console.log("script.js loaded");

// Elementos do DOM
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const endScreen = document.getElementById('end-screen');
const startButton = document.getElementById('start-button');
const playerNameInput = document.getElementById('player-name');
const helmetColorInput = document.getElementById('helmet-color');
const astroDialogue = document.getElementById('astro-dialogue');
const quizContainer = document.getElementById('quiz-container');
const quizQuestion = document.getElementById('quiz-question');
const quizOptions = document.getElementById('quiz-options');
const puzzleContainer = document.getElementById('puzzle-container');
const dragDropContainer = document.getElementById('drag-drop-container');
const explanationContainer = document.getElementById('explanation-container');
const explanationText = document.getElementById('explanation-text');
const continueBtn = document.getElementById('continue-btn');
const nextButton = document.getElementById('next-button');
const playerResult = document.getElementById('player-result');
const certificateCanvas = document.getElementById('certificate-canvas');
const downloadBtn = document.getElementById('download-btn');

let currentQuestionIndex = 0;
let currentPhase = 0; // 0: quiz, 1: puzzle, 2: drag-drop
let playerName = '';
let correctAnswers = 0;
let totalQuestions = 0;

// 🧩 Perguntas do quiz com explicações
const quizData = [
  {
    question: "O que é necessário para ocorrer um eclipse solar?",
    options: [
      "A Terra ficar entre o Sol e a Lua",
      "A Lua ficar entre o Sol e a Terra",
      "O Sol apagar temporariamente"
    ],
    correct: 1,
    explanation: "Um eclipse solar ocorre quando a Lua fica entre o Sol e a Terra, projetando sua sombra sobre o planeta."
  },
  {
    question: "O que é a umbra da sombra da Terra?",
    options: [
      "Região mais escura da sombra",
      "Parte clara da atmosfera",
      "Luz refletida na Lua"
    ],
    correct: 0,
    explanation: "A umbra é a parte mais escura da sombra da Terra, onde a luz do Sol é completamente bloqueada."
  },
  {
    question: "Quando ocorre um eclipse lunar?",
    options: [
      "Durante o dia",
      "Quando a Lua está entre Sol e Terra",
      "Quando a Terra está entre Sol e Lua"
    ],
    correct: 2,
    explanation: "Um eclipse lunar acontece quando a Terra se posiciona entre o Sol e a Lua, projetando sua sombra na Lua."
  },
  {
    question: "Qual é a diferença entre eclipse total e parcial?",
    options: [
      "Total bloqueia tudo, parcial bloqueia parte",
      "Parcial é mais raro",
      "Total dura mais tempo"
    ],
    correct: 0,
    explanation: "No eclipse total, o corpo celeste é completamente coberto; no parcial, apenas uma parte é coberta."
  },
  {
    question: "Por que eclipses não ocorrem todo mês?",
    options: [
      "A órbita da Lua é inclinada",
      "A Lua é muito pequena",
      "O Sol muda de posição"
    ],
    correct: 0,
    explanation: "A órbita da Lua é inclinada em relação à órbita da Terra, então o alinhamento perfeito é raro."
  }
];

startButton.addEventListener('click', () => {
  console.log("start button clicked");
  playerName = playerNameInput.value.trim() || 'Explorador Anônimo';
  const helmetColor = helmetColorInput.value;

  startScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');

  astroDialogue.innerText = `Olá, ${playerName}! Sou o Astro 🤖. Vamos aprender sobre eclipses!`;
  drawHelmet(helmetColor);
  showQuestion();
});

// 🚀 Desenhar foguete no canvas
function drawHelmet(color) {
  const canvas = document.getElementById('space-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;

  // Fundo estelar com estrelas
  ctx.fillStyle = '#120018';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  // Adicionar estrelas
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 50; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const size = Math.random() * 2;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, 2 * Math.PI);
    ctx.fill();
  }

  // Corpo do foguete (retângulo arredondado)
  ctx.beginPath();
  ctx.roundRect(canvas.width / 2 - 15, canvas.height / 2 - 30, 30, 50, 5);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Ponta do foguete (triângulo)
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, canvas.height / 2 - 30);
  ctx.lineTo(canvas.width / 2 - 15, canvas.height / 2 - 10);
  ctx.lineTo(canvas.width / 2 + 15, canvas.height / 2 - 10);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.stroke();

  // Aletas (triângulos laterais)
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 15, canvas.height / 2 + 20);
  ctx.lineTo(canvas.width / 2 - 25, canvas.height / 2 + 30);
  ctx.lineTo(canvas.width / 2 - 15, canvas.height / 2 + 30);
  ctx.closePath();
  ctx.fillStyle = '#cccccc';
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 + 15, canvas.height / 2 + 20);
  ctx.lineTo(canvas.width / 2 + 25, canvas.height / 2 + 30);
  ctx.lineTo(canvas.width / 2 + 15, canvas.height / 2 + 30);
  ctx.closePath();
  ctx.fillStyle = '#cccccc';
  ctx.fill();
  ctx.stroke();

  // Chamas na base
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 10, canvas.height / 2 + 20);
  ctx.lineTo(canvas.width / 2, canvas.height / 2 + 35);
  ctx.lineTo(canvas.width / 2 + 10, canvas.height / 2 + 20);
  ctx.closePath();
  ctx.fillStyle = '#ff4500';
  ctx.fill();

  // Detalhes: janelas
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height / 2 - 15, 3, 0, 2 * Math.PI);
  ctx.fillStyle = '#87ceeb';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1;
  ctx.stroke();
}

// 📚 Mostrar pergunta
function showQuestion() {
  const current = quizData[currentQuestionIndex];
  quizContainer.classList.remove('hidden');
  quizQuestion.innerText = current.question;
  quizOptions.innerHTML = '';

  current.options.forEach((option, index) => {
    const btn = document.createElement('div');
    btn.classList.add('quiz-option');
    btn.innerText = option;
    btn.addEventListener('click', () => checkAnswer(index));
    quizOptions.appendChild(btn);
  });
}

// ✅ Verificar resposta
function checkAnswer(selectedIndex) {
  const current = quizData[currentQuestionIndex];
  const isCorrect = selectedIndex === current.correct;

  if (isCorrect) {
    correctAnswers++;
    astroDialogue.innerText = "Muito bem! Você acertou! 🌟";
    quizContainer.classList.add('hidden');
    nextButton.classList.remove('hidden');
  } else {
    astroDialogue.innerText = "Você errou!";
    // Mostrar explicação
    explanationText.innerText = "Você errou. " + current.explanation;
    explanationContainer.classList.remove('hidden');
    quizContainer.classList.add('hidden');
    // Não avança automaticamente, espera o usuário clicar em continuar
  }
}

// Continuar após explicação
continueBtn.addEventListener('click', () => {
  explanationContainer.classList.add('hidden');
  nextButton.classList.remove('hidden');
});

// ⏭ Próxima pergunta ou fim do jogo
nextButton.addEventListener('click', () => {
  currentQuestionIndex++;
  nextButton.classList.add('hidden');

  if (currentQuestionIndex < quizData.length) {
    showQuestion();
  } else {
    // Após quiz, mostrar puzzle
    showPuzzle();
  }
});

// 🏁 Finalizar jogo e gerar certificado
function endGame() {
  const totalActivities = quizData.length + 2; // quiz + puzzle + drag-drop
  const percentage = (correctAnswers / totalActivities) * 100;

  gameScreen.classList.add('hidden');
  endScreen.classList.remove('hidden');

  if (percentage >= 50) {
    playerResult.innerText = `${playerName}, você concluiu a missão com ${correctAnswers}/${totalActivities} acertos (${percentage.toFixed(0)}%)!`;
    generateCertificate();
    downloadBtn.classList.remove('hidden');
  } else {
    playerResult.innerText = `Ops, ${playerName}! Você acertou apenas ${percentage.toFixed(0)}%. Precisa de pelo menos 50% para o certificado. Mas veja este vídeo educativo sobre eclipses!`;
    // Esconder certificado
    certificateCanvas.style.display = 'none';
    downloadBtn.classList.add('hidden');
    // Adicionar botão de tentar novamente
    const retryBtn = document.createElement('button');
    retryBtn.innerText = 'Tentar Novamente';
    retryBtn.addEventListener('click', () => {
      location.reload(); // Reiniciar página
    });
    endScreen.appendChild(retryBtn);
  }
}

// 🖼 Gerar certificado digital simples no canvas
function generateCertificate() {
  const ctx = certificateCanvas.getContext('2d');
  const totalActivities = quizData.length + 2;

  // Fundo
  ctx.fillStyle = '#1b0033';
  ctx.fillRect(0, 0, 600, 400);

  // Moldura
  ctx.strokeStyle = '#9b59b6';
  ctx.lineWidth = 6;
  ctx.strokeRect(20, 20, 560, 360);

  // Texto
  ctx.fillStyle = '#ffffff';
  ctx.font = '24px Orbitron';
  ctx.fillText('Certificado de Mestre dos Eclipses', 60, 80);

  ctx.font = '20px Orbitron';
  ctx.fillText(`Conferido a: ${playerName}`, 60, 140);
  ctx.fillText(`Data: ${new Date().toLocaleDateString()}`, 60, 180);
  ctx.fillText(`Pontuação: ${correctAnswers}/${totalActivities}`, 60, 220);

  ctx.fillStyle = '#ffd700';
  ctx.font = '28px Orbitron';
  ctx.fillText('🏅 PARABÉNS! 🏅', 200, 300);
}

// ⬇️ Baixar certificado como imagem
downloadBtn.addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = `${playerName}_certificado.png`;
  link.href = certificateCanvas.toDataURL();
  link.click();
});

// 🧩 Função para mostrar puzzle
function showPuzzle() {
  puzzleContainer.classList.remove('hidden');
  astroDialogue.innerText = "Agora, vamos montar um puzzle! Arraste os elementos para formar um eclipse solar.";
  
  // Clear previous mobile hint if any
  const oldMobileHint = puzzleContainer.querySelector('.mobile-hint');
  if (oldMobileHint) {
    oldMobileHint.remove();
  }

  // Add clearer, didactic instructions
  const instruction = document.createElement('p');
  instruction.innerText = "Arraste cada símbolo para a bolinha correta. Não é permitido colocar o mesmo símbolo em mais de uma bolinha.";
  instruction.style.fontSize = '1rem';
  instruction.style.color = '#a0a0ff';
  instruction.style.marginBottom = '10px';
  puzzleContainer.insertBefore(instruction, puzzleContainer.firstChild);

  // Reset drop zones
  document.getElementById('drop-zone-sol').innerHTML = '';
  document.getElementById('drop-zone-terra').innerHTML = '';
  document.getElementById('drop-zone-lua').innerHTML = '';

  // Add mobile instruction if on touch device (similar to drag-drop)
  if ('ontouchstart' in window) {
    const mobileMsg = document.createElement('p');
    mobileMsg.classList.add('mobile-hint');
    mobileMsg.innerText = "Dica para celular: Pressione e segure o elemento para arrastar.";
    mobileMsg.style.fontSize = '0.9rem';
    mobileMsg.style.color = '#ddd';
    mobileMsg.style.marginTop = '10px';
    puzzleContainer.appendChild(mobileMsg);
  }
}

// Verificar puzzle
document.getElementById('check-puzzle-btn').addEventListener('click', () => {
  const sol = document.getElementById('drop-zone-sol').innerHTML;
  const lua = document.getElementById('drop-zone-lua').innerHTML;
  const terra = document.getElementById('drop-zone-terra').innerHTML;

  if (sol.includes('☀️') && lua.includes('🌙') && terra.includes('🌍')) {
    correctAnswers++;
    astroDialogue.innerText = "Perfeito! Você formou um eclipse solar! 🌞🌑🌍";
    puzzleContainer.classList.add('hidden');
    showDragDrop();
  } else {
    astroDialogue.innerText = "Ops! Você errou. Tente novamente!";
    // Reset puzzle pieces to initial positions
    const puzzleArea = document.getElementById('puzzle-area');
    const dropZones = document.querySelectorAll('#puzzle-area .drop-zone');
    dropZones.forEach(zone => {
      const piece = zone.querySelector('.puzzle-piece');
      if (piece) {
        zone.innerHTML = '';
        puzzleArea.insertBefore(piece, dropZones[0]);
      }
    });
  }
});

// 🖱 Função para mostrar drag and drop
function showDragDrop() {
  dragDropContainer.classList.remove('hidden');
  astroDialogue.innerText = "Último desafio! Posicione os corpos celestes na ordem correta para um eclipse lunar.";

  // Add mobile instruction if on touch device
  if ('ontouchstart' in window) {
    const mobileMsg = document.createElement('p');
    mobileMsg.innerText = "Dica para celular: Pressione e segure o elemento para arrastar.";
    mobileMsg.style.fontSize = '0.9rem';
    mobileMsg.style.color = '#ddd';
    mobileMsg.style.marginTop = '10px';
    dragDropContainer.appendChild(mobileMsg);
  }
}

// Verificar drag and drop
document.getElementById('check-drag-btn').addEventListener('click', () => {
  const zones = document.querySelectorAll('#drop-zones .drop-zone');
  const order = Array.from(zones).map(zone => zone.innerHTML.trim());

  if (order[0].includes('☀️') && order[1].includes('🌍') && order[2].includes('🌙')) {
    correctAnswers++;
    astroDialogue.innerText = "Incrível! Você completou todos os desafios! 🚀";
    dragDropContainer.classList.add('hidden');
    endGame();
  } else {
    astroDialogue.innerText = "Ops! Você errou o drag-and-drop. Tente novamente!";
    // Reset drag items to initial positions
    const dragItemsContainer = document.getElementById('drag-items');
    const dropZones = document.querySelectorAll('#drop-zones .drop-zone');
    dropZones.forEach(zone => {
      const item = zone.querySelector('.drag-item');
      if (item) {
        zone.innerHTML = '';
        dragItemsContainer.appendChild(item);
      }
    });
  }
});

// Drag and drop events para puzzle
document.querySelectorAll('.puzzle-piece').forEach(piece => {
  piece.addEventListener('dragstart', (e) => {
    e.dataTransfer.setData('text', e.target.id);
  });

  // Touch events for mobile - updated to match drag-drop behavior
  piece.addEventListener('touchstart', (e) => {
    e.preventDefault();
    piece.classList.add('dragging');
    const touch = e.touches[0];
    piece.dataset.startX = touch.clientX - piece.offsetLeft;
    piece.dataset.startY = touch.clientY - piece.offsetTop;
  });

  piece.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (piece.classList.contains('dragging')) {
      const touch = e.touches[0];
      piece.style.left = touch.clientX - piece.dataset.startX + 'px';
      piece.style.top = touch.clientY - piece.dataset.startY + 'px';
      piece.style.position = 'absolute';
    }
  });

  piece.addEventListener('touchend', (e) => {
    e.preventDefault();
    if (piece.classList.contains('dragging')) {
      piece.classList.remove('dragging');
      piece.style.position = '';
      piece.style.left = '';
      piece.style.top = '';
      // Insert into drop zone or back to puzzle area based on position
      const touch = e.changedTouches[0];
      const dropZone = document.elementFromPoint(touch.clientX, touch.clientY);
      if (dropZone && dropZone.classList.contains('drop-zone')) {
        dropZone.innerHTML = '';
        dropZone.appendChild(piece);
      } else {
        const puzzleArea = document.getElementById('puzzle-area');
        puzzleArea.appendChild(piece);
      }
    }
  });
});

document.querySelectorAll('.drop-zone').forEach(zone => {
  zone.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text');
    const piece = document.getElementById(id);
    if (piece) {
      // Prevent duplicate placement of the same piece in other drop zones
      const allDropZones = document.querySelectorAll('.drop-zone');
      let isDuplicate = false;
      allDropZones.forEach(dz => {
        if (dz !== zone && dz.contains(piece)) {
          isDuplicate = true;
        }
      });
      if (isDuplicate) {
        astroDialogue.innerText = "Este símbolo já está em outra bolinha. Remova-o antes de colocar aqui.";
        return;
      }

      // If drop zone already has a child, move it back to puzzle area or drag area
      if (zone.children.length > 0) {
        const existingChild = zone.children[0];
        if (existingChild.classList.contains('puzzle-piece')) {
          const puzzleArea = document.getElementById('puzzle-area');
          puzzleArea.appendChild(existingChild);
        } else if (existingChild.classList.contains('drag-item')) {
          const dragItemsContainer = document.getElementById('drag-items');
          dragItemsContainer.appendChild(existingChild);
        }
      }
      zone.innerHTML = '';
      zone.appendChild(piece);
      astroDialogue.innerText = "Símbolo colocado com sucesso!";
    }
  });
});

  // Drag and drop events para drag-drop
  document.querySelectorAll('.drag-item').forEach(item => {
    item.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text', e.target.id);
    });

    // Touch events for mobile
    item.addEventListener('touchstart', (e) => {
      e.preventDefault();
      item.classList.add('dragging');
      const touch = e.touches[0];
      item.dataset.touchId = touch.identifier;
      item.dataset.startX = touch.clientX - item.offsetLeft;
      item.dataset.startY = touch.clientY - item.offsetTop;
    });

    item.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (item.classList.contains('dragging')) {
        const touch = e.touches[0];
        item.style.left = touch.clientX - item.dataset.startX + 'px';
        item.style.top = touch.clientY - item.dataset.startY + 'px';
        item.style.position = 'absolute';
      }
    });

    item.addEventListener('touchend', (e) => {
      e.preventDefault();
      item.classList.remove('dragging');
      item.style.position = '';
      item.style.left = '';
      item.style.top = '';
      // Check if dropped on a zone
      const touch = e.changedTouches[0];
      const dropZone = document.elementFromPoint(touch.clientX, touch.clientY);
      if (dropZone && dropZone.classList.contains('drop-zone')) {
        // Prevent duplicate placement of the same item in other drop zones
        const allDropZones = document.querySelectorAll('.drop-zone');
        let isDuplicate = false;
        allDropZones.forEach(dz => {
          if (dz !== dropZone && dz.contains(item)) {
            isDuplicate = true;
          }
        });
        if (isDuplicate) {
          astroDialogue.innerText = "Este símbolo já está em outra bolinha. Remova-o antes de colocar aqui.";
          return;
        }
        dropZone.innerHTML = '';
        dropZone.appendChild(item);
        astroDialogue.innerText = "Símbolo colocado com sucesso!";
      }
    });
  });

document.querySelectorAll('#drop-zones .drop-zone').forEach(zone => {
  zone.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text');
    const item = document.getElementById(id);
    if (item) {
      zone.innerHTML = '';
      zone.appendChild(item);
    }
  });
});
// Drag and Drop – Eclipse Visual Challenge
const dragChallenge = document.getElementById('drag-drop-challenge');
const dragArea = document.getElementById('drag-area');
const checkAlignmentBtn = document.getElementById('check-alignment');

let draggingElement = null;

document.querySelectorAll('.draggable').forEach(el => {
  el.addEventListener('dragstart', (e) => {
    draggingElement = e.target;
    setTimeout(() => e.target.classList.add('dragging'), 0);
  });

  el.addEventListener('dragend', (e) => {
    draggingElement = null;
    e.target.classList.remove('dragging');
  });

  // Touch events for mobile
  el.addEventListener('touchstart', (e) => {
    e.preventDefault();
    draggingElement = e.target;
    e.target.classList.add('dragging');
    const touch = e.touches[0];
    e.target.dataset.startX = touch.clientX - e.target.offsetLeft;
    e.target.dataset.startY = touch.clientY - e.target.offsetTop;
  });

  el.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (draggingElement) {
      const touch = e.touches[0];
      draggingElement.style.left = touch.clientX - draggingElement.dataset.startX + 'px';
      draggingElement.style.top = touch.clientY - draggingElement.dataset.startY + 'px';
      draggingElement.style.position = 'absolute';
    }
  });

  el.addEventListener('touchend', (e) => {
    e.preventDefault();
    if (draggingElement) {
      draggingElement.classList.remove('dragging');
      draggingElement.style.position = '';
      draggingElement.style.left = '';
      draggingElement.style.top = '';
      // Insert into dragArea based on position
      const touch = e.changedTouches[0];
      const afterElement = getDragAfterElement(dragArea, touch.clientX);
      if (afterElement == null) {
        dragArea.appendChild(draggingElement);
      } else {
        dragArea.insertBefore(draggingElement, afterElement);
      }
      draggingElement = null;
    }
  });
});

dragArea.addEventListener('dragover', (e) => {
  e.preventDefault();
  const afterElement = getDragAfterElement(dragArea, e.clientX);
  if (afterElement == null) {
    dragArea.appendChild(draggingElement);
  } else {
    dragArea.insertBefore(draggingElement, afterElement);
  }
});

function getDragAfterElement(container, x) {
  const draggableElements = [...container.querySelectorAll('.draggable:not(.dragging)')];
  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = x - box.left - box.width / 2;
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// 🧠 Verificar se a ordem dos elementos representa um eclipse
checkAlignmentBtn.addEventListener('click', () => {
  const order = [...dragArea.querySelectorAll('.draggable')].map(el => el.id);

  if (order.join('-') === 'sun-moon-earth' || order.join('-') === 'sun-earth-moon') {
    astroDialogue.innerText = "Excelente alinhamento! Você criou um eclipse! 🌞🌑🌍";
  } else {
    astroDialogue.innerText = "Hmm... ainda não está certo. Tente outra ordem! 🤖";
  }
});