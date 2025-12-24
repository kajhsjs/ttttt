// ==================== ИГРОВЫЕ ДВИЖКИ С АНИМАЦИЯМИ ====================

// Класс Dice Game с 3D анимацией костей
class DiceGame {
    constructor() {
        this.dice1 = 1;
        this.dice2 = 1;
        this.result = 0;
        this.animationDuration = 2000;
        this.isRolling = false;
    }
    
    createGameInterface(betAmount) {
        return `
            <div class="dice-game-container">
                <div class="dice-header">
                    <h3><i class="fas fa-dice"></i> Dice Game</h3>
                    <div class="bet-info">
                        <span class="bet-amount">${betAmount} TON</span>
                        <span class="bet-multiplier">Win: 2x</span>
                    </div>
                </div>
                
                <div class="dice-prediction">
                    <div class="prediction-title">Predict the sum:</div>
                    <div class="prediction-options">
                        <button class="prediction-btn" data-prediction="low" onclick="selectPrediction('low')">
                            <i class="fas fa-arrow-down"></i>
                            <span>Under 7</span>
                            <small>2x</small>
                        </button>
                        <button class="prediction-btn active" data-prediction="seven" onclick="selectPrediction('seven')">
                            <i class="fas fa-equals"></i>
                            <span>Exactly 7</span>
                            <small>5x</small>
                        </button>
                        <button class="prediction-btn" data-prediction="high" onclick="selectPrediction('high')">
                            <i class="fas fa-arrow-up"></i>
                            <span>Over 7</span>
                            <small>2x</small>
                        </button>
                    </div>
                </div>
                
                <div class="dice-area">
                    <div class="dice-container">
                        <div class="dice-3d" id="dice1">
                            <div class="dice-face front">⚀</div>
                            <div class="dice-face back">⚁</div>
                            <div class="dice-face right">⚂</div>
                            <div class="dice-face left">⚃</div>
                            <div class="dice-face top">⚄</div>
                            <div class="dice-face bottom">⚅</div>
                        </div>
                        <div class="dice-3d" id="dice2">
                            <div class="dice-face front">⚀</div>
                            <div class="dice-face back">⚁</div>
                            <div class="dice-face right">⚂</div>
                            <div class="dice-face left">⚃</div>
                            <div class="dice-face top">⚄</div>
                            <div class="dice-face bottom">⚅</div>
                        </div>
                    </div>
                    
                    <div class="dice-result" id="diceResult">
                        <div class="result-sum">Sum: <span id="diceSum">2</span></div>
                        <div class="result-prediction" id="resultPrediction">Under 7</div>
                    </div>
                </div>
                
                <div class="dice-controls">
                    <button class="btn btn-roll" onclick="rollDice()" id="rollBtn">
                        <i class="fas fa-play"></i>
                        <span>Roll Dice</span>
                    </button>
                    <button class="btn btn-cancel" onclick="closeGame()">
                        <i class="fas fa-times"></i>
                        <span>Cancel</span>
                    </button>
                </div>
                
                <div class="dice-stats">
                    <div class="stat">
                        <span>Chance:</span>
                        <span>41.67%</span>
                    </div>
                    <div class="stat">
                        <span>Multiplier:</span>
                        <span>5x</span>
                    </div>
                    <div class="stat">
                        <span>RTP:</span>
                        <span>97%</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    rollDice() {
        if (this.isRolling) return;
        this.isRolling = true;
        
        const dice1 = document.getElementById('dice1');
        const dice2 = document.getElementById('dice2');
        const rollBtn = document.getElementById('rollBtn');
        
        // Отключаем кнопку
        rollBtn.disabled = true;
        rollBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Rolling...';
        
        // Запускаем анимацию
        dice1.style.animation = `rollDice ${this.animationDuration}ms ease-out`;
        dice2.style.animation = `rollDice ${this.animationDuration}ms ease-out 100ms`;
        
        // Генерируем случайные значения
        this.dice1 = Math.floor(Math.random() * 6) + 1;
        this.dice2 = Math.floor(Math.random() * 6) + 1;
        this.result = this.dice1 + this.dice2;
        
        // Показываем результат после анимации
        setTimeout(() => {
            this.showResult();
            this.isRolling = false;
            rollBtn.disabled = false;
            rollBtn.innerHTML = '<i class="fas fa-redo"></i> Roll Again';
        }, this.animationDuration);
    }
    
    showResult() {
        const dice1 = document.getElementById('dice1');
        const dice2 = document.getElementById('dice2');
        const diceSum = document.getElementById('diceSum');
        const resultPrediction = document.getElementById('resultPrediction');
        
        // Устанавливаем значения
        this.setDiceFace(dice1, this.dice1);
        this.setDiceFace(dice2, this.dice2);
        
        // Показываем сумму
        diceSum.textContent = this.result;
        
        // Определяем результат
        const prediction = document.querySelector('.prediction-btn.active').dataset.prediction;
        let win = false;
        
        switch(prediction) {
            case 'low':
                win = this.result < 7;
                resultPrediction.textContent = `Under 7 ${win ? '✅ WIN' : '❌ LOSE'}`;
                resultPrediction.className = `result-prediction ${win ? 'win' : 'lose'}`;
                break;
            case 'seven':
                win = this.result === 7;
                resultPrediction.textContent = `Exactly 7 ${win ? '✅ WIN' : '❌ LOSE'}`;
                resultPrediction.className = `result-prediction ${win ? 'win' : 'lose'}`;
                break;
            case 'high':
                win = this.result > 7;
                resultPrediction.textContent = `Over 7 ${win ? '✅ WIN' : '❌ LOSE'}`;
                resultPrediction.className = `result-prediction ${win ? 'win' : 'lose'}`;
                break;
        }
        
        // Эффект победы/поражения
        if (win) {
            document.querySelector('.dice-area').classList.add('win-effect');
            setTimeout(() => {
                document.querySelector('.dice-area').classList.remove('win-effect');
            }, 1000);
        } else {
            document.querySelector('.dice-area').classList.add('lose-effect');
            setTimeout(() => {
                document.querySelector('.dice-area').classList.remove('lose-effect');
            }, 1000);
        }
        
        return { win, dice1: this.dice1, dice2: this.dice2, sum: this.result };
    }
    
    setDiceFace(diceElement, value) {
        // Поворачиваем кубик в зависимости от значения
        const rotations = {
            1: 'rotateX(0deg) rotateY(0deg)',
            2: 'rotateX(0deg) rotateY(-90deg)',
            3: 'rotateX(-90deg) rotateY(0deg)',
            4: 'rotateX(90deg) rotateY(0deg)',
            5: 'rotateX(0deg) rotateY(90deg)',
            6: 'rotateX(180deg) rotateY(0deg)'
        };
        
        diceElement.style.transform = rotations[value];
    }
}

// Класс Slots Game с анимацией барабанов
class SlotsGame {
    constructor() {
        this.symbols = ['🍒', '🍋', '🍊', '🍉', '⭐', '7️⃣', '💎', '🔔'];
        this.reels = [[], [], []];
        this.isSpinning = false;
    }
    
    createGameInterface(betAmount) {
        return `
            <div class="slots-game-container">
                <div class="slots-header">
                    <h3><i class="fas fa-sliders-h"></i> Slot Machine</h3>
                    <div class="bet-info">
                        <span class="bet-amount">${betAmount} TON</span>
                        <span class="bet-lines">Lines: 20</span>
                    </div>
                </div>
                
                <div class="slots-machine">
                    <div class="reels-container">
                        <div class="reel" id="reel1">
                            <div class="reel-strip">
                                ${this.generateReelStrip()}
                            </div>
                        </div>
                        <div class="reel" id="reel2">
                            <div class="reel-strip">
                                ${this.generateReelStrip()}
                            </div>
                        </div>
                        <div class="reel" id="reel3">
                            <div class="reel-strip">
                                ${this.generateReelStrip()}
                            </div>
                        </div>
                    </div>
                    
                    <div class="payline"></div>
                    
                    <div class="slots-result" id="slotsResult">
                        <div class="win-line" id="winLine">No win</div>
                        <div class="win-amount" id="winAmount">0x</div>
                    </div>
                </div>
                
                <div class="paytable">
                    <h4>Paytable:</h4>
                    <div class="paytable-grid">
                        <div class="paytable-item">
                            <span>7️⃣7️⃣7️⃣</span>
                            <span class="multiplier">100x</span>
                        </div>
                        <div class="paytable-item">
                            <span>💎💎💎</span>
                            <span class="multiplier">50x</span>
                        </div>
                        <div class="paytable-item">
                            <span>🔔🔔🔔</span>
                            <span class="multiplier">25x</span>
                        </div>
                        <div class="paytable-item">
                            <span>🍒🍒🍒</span>
                            <span class="multiplier">10x</span>
                        </div>
                    </div>
                </div>
                
                <div class="slots-controls">
                    <button class="btn btn-spin" onclick="spinSlots()" id="spinBtn">
                        <i class="fas fa-play"></i>
                        <span>Spin</span>
                    </button>
                    <button class="btn btn-auto" onclick="toggleAutoSpin()" id="autoBtn">
                        <i class="fas fa-sync"></i>
                        <span>Auto</span>
                    </button>
                    <button class="btn btn-maxbet" onclick="setMaxBet()">
                        <i class="fas fa-arrow-up"></i>
                        <span>Max</span>
                    </button>
                </div>
                
                <div class="slots-info">
                    <div class="info-row">
                        <span>Balance:</span>
                        <span id="slotsBalance">${currentPlayer.balance} TON</span>
                    </div>
                    <div class="info-row">
                        <span>Last Win:</span>
                        <span id="lastWin">0 TON</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    generateReelStrip() {
        let strip = '';
        for (let i = 0; i < 20; i++) {
            const symbol = this.symbols[Math.floor(Math.random() * this.symbols.length)];
            strip += `<div class="symbol">${symbol}</div>`;
        }
        return strip;
    }
    
    spin() {
        if (this.isSpinning) return;
        this.isSpinning = true;
        
        const spinBtn = document.getElementById('spinBtn');
        const reels = [document.getElementById('reel1'), 
                      document.getElementById('reel2'), 
                      document.getElementById('reel3')];
        
        spinBtn.disabled = true;
        spinBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Spinning...';
        
        // Запускаем анимацию каждого барабана
        reels.forEach((reel, index) => {
            const duration = 1000 + index * 300;
            const spins = 5 + index * 2;
            
            reel.style.transition = `transform ${duration}ms cubic-bezier(0.1, 0.7, 0.1, 1)`;
            reel.style.transform = `translateY(-${spins * 100}%)`;
            
            // Генерируем результаты
            setTimeout(() => {
                const resultIndex = Math.floor(Math.random() * this.symbols.length);
                this.reels[index] = [this.symbols[resultIndex]];
                
                // Останавливаем барабан
                reel.style.transition = `transform 500ms ease-out`;
                reel.style.transform = `translateY(-${(spins * 100) - 100}%)`;
                
                // Последний барабан
                if (index === 2) {
                    setTimeout(() => {
                        this.checkWin();
                        this.isSpinning = false;
                        spinBtn.disabled = false;
                        spinBtn.innerHTML = '<i class="fas fa-redo"></i> Spin Again';
                    }, 500);
                }
            }, duration);
        });
    }
    
    checkWin() {
        const symbols = this.reels.map(reel => reel[0]);
        const winLine = document.getElementById('winLine');
        const winAmount = document.getElementById('winAmount');
        
        // Проверяем комбинации
        let multiplier = 0;
        let winType = '';
        
        if (symbols[0] === '7️⃣' && symbols[1] === '7️⃣' && symbols[2] === '7️⃣') {
            multiplier = 100;
            winType = 'JACKPOT! 7️⃣7️⃣7️⃣';
        } else if (symbols[0] === '💎' && symbols[1] === '💎' && symbols[2] === '💎') {
            multiplier = 50;
            winType = 'DIAMONDS 💎💎💎';
        } else if (symbols[0] === '🔔' && symbols[1] === '🔔' && symbols[2] === '🔔') {
            multiplier = 25;
            winType = 'BELLS 🔔🔔🔔';
        } else if (symbols[0] === '🍒' && symbols[1] === '🍒' && symbols[2] === '🍒') {
            multiplier = 10;
            winType = 'CHERRIES 🍒🍒🍒';
        } else if (symbols[0] === symbols[1] || symbols[1] === symbols[2]) {
            multiplier = 2;
            winType = 'DOUBLE ' + symbols[1] + symbols[1];
        }
        
        if (multiplier > 0) {
            winLine.textContent = winType;
            winLine.className = 'win-line win';
            winAmount.textContent = `${multiplier}x WIN!`;
            
            // Анимация выигрыша
            document.querySelector('.slots-machine').classList.add('win-animation');
            setTimeout(() => {
                document.querySelector('.slots-machine').classList.remove('win-animation');
            }, 1000);
        } else {
            winLine.textContent = 'No win';
            winLine.className = 'win-line';
            winAmount.textContent = '0x';
        }
        
        return { win: multiplier > 0, multiplier, symbols };
    }
}

// Класс Plinko Game с физикой
class PlinkoGame {
    constructor() {
        this.rows = 10;
        this.ballPosition = 0;
        this.isDropping = false;
    }
    
    createGameInterface(betAmount) {
        return `
            <div class="plinko-game-container">
                <div class="plinko-header">
                    <h3><i class="fas fa-bullseye"></i> Plinko</h3>
                    <div class="bet-info">
                        <span class="bet-amount">${betAmount} TON</span>
                        <span class="risk-level">Risk: Medium</span>
                    </div>
                </div>
                
                <div class="plinko-board-container">
                    <div class="plinko-board" id="plinkoBoard">
                        ${this.generateBoard()}
                    </div>
                    
                    <div class="plinko-ball" id="plinkoBall"></div>
                    
                    <div class="plinko-slots">
                        ${this.generateSlots()}
                    </div>
                </div>
                
                <div class="plinko-controls">
                    <div class="drop-position">
                        <input type="range" id="ballPosition" min="0" max="100" value="50" 
                               oninput="updateBallPosition(this.value)">
                        <div class="position-labels">
                            <span>Left</span>
                            <span>Center</span>
                            <span>Right</span>
                        </div>
                    </div>
                    
                    <div class="risk-selector">
                        <button class="risk-btn active" data-risk="low" onclick="selectRisk('low')">
                            <span>Low</span>
                            <small>2-10x</small>
                        </button>
                        <button class="risk-btn" data-risk="medium" onclick="selectRisk('medium')">
                            <span>Medium</span>
                            <small>5-50x</small>
                        </button>
                        <button class="risk-btn" data-risk="high" onclick="selectRisk('high')">
                            <span>High</span>
                            <small>10-100x</small>
                        </button>
                    </div>
                    
                    <button class="btn btn-drop" onclick="dropBall()" id="dropBtn">
                        <i class="fas fa-arrow-down"></i>
                        <span>Drop Ball</span>
                    </button>
                </div>
                
                <div class="plinko-multipliers">
                    <h4>Multipliers:</h4>
                    <div class="multiplier-grid">
                        <div class="multiplier-slot" data-value="100x">100x</div>
                        <div class="multiplier-slot" data-value="50x">50x</div>
                        <div class="multiplier-slot" data-value="20x">20x</div>
                        <div class="multiplier-slot" data-value="10x">10x</div>
                        <div class="multiplier-slot" data-value="5x">5x</div>
                        <div class="multiplier-slot" data-value="2x">2x</div>
                        <div class="multiplier-slot" data-value="5x">5x</div>
                        <div class="multiplier-slot" data-value="10x">10x</div>
                        <div class="multiplier-slot" data-value="20x">20x</div>
                        <div class="multiplier-slot" data-value="50x">50x</div>
                        <div class="multiplier-slot" data-value="100x">100x</div>
                    </div>
                </div>
            </div>
        `;
    }
    
    generateBoard() {
        let board = '';
        for (let row = 0; row < this.rows; row++) {
            board += `<div class="plinko-row" id="row${row}">`;
            for (let col = 0; col <= row; col++) {
                board += `<div class="peg" data-row="${row}" data-col="${col}"></div>`;
            }
            board += `</div>`;
        }
        return board;
    }
    
    generateSlots() {
        const multipliers = [100, 50, 20, 10, 5, 2, 5, 10, 20, 50, 100];
        let slots = '';
        multipliers.forEach((multiplier, index) => {
            slots += `<div class="slot" data-multiplier="${multiplier}" data-index="${index}">${multiplier}x</div>`;
        });
        return slots;
    }
    
    dropBall() {
        if (this.isDropping) return;
        this.isDropping = true;
        
        const ball = document.getElementById('plinkoBall');
        const dropBtn = document.getElementById('dropBtn');
        const position = parseInt(document.getElementById('ballPosition').value);
        
        dropBtn.disabled = true;
        dropBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Dropping...';
        
        // Сбрасываем позицию
        ball.style.left = `${position}%`;
        ball.style.top = '0px';
        ball.style.opacity = '1';
        
        // Анимация падения
        this.animateDrop(ball, position).then(finalSlot => {
            // Показываем результат
            const multiplier = finalSlot.getAttribute('data-multiplier');
            this.showResult(multiplier);
            
            this.isDropping = false;
            dropBtn.disabled = false;
            dropBtn.innerHTML = '<i class="fas fa-redo"></i> Drop Again';
        });
    }
    
    animateDrop(ball, startPosition) {
        return new Promise(resolve => {
            const rows = this.rows;
            const pegs = document.querySelectorAll('.peg');
            const slots = document.querySelectorAll('.slot');
            const boardWidth = document.getElementById('plinkoBoard').offsetWidth;
            
            let currentRow = 0;
            let currentCol = Math.floor((startPosition / 100) * rows);
            let left = startPosition;
            
            const dropInterval = setInterval(() => {
                // Двигаем мяч вниз
                const top = (currentRow * 40) + 'px';
                ball.style.top = top;
                
                // Ищем пег в этой строке
                const peg = Array.from(pegs).find(p => 
                    parseInt(p.getAttribute('data-row')) === currentRow &&
                    parseInt(p.getAttribute('data-col')) === currentCol
                );
                
                if (peg) {
                    // Анимация удара о пег
                    peg.classList.add('hit');
                    setTimeout(() => peg.classList.remove('hit'), 300);
                    
                    // Случайное отклонение влево или вправо
                    const direction = Math.random() > 0.5 ? 1 : -1;
                    currentCol += direction;
                    left = (currentCol / currentRow) * (100 / rows) * 100;
                    ball.style.left = `${Math.max(0, Math.min(100, left))}%`;
                }
                
                currentRow++;
                
                // Достигли дна
                if (currentRow > rows) {
                    clearInterval(dropInterval);
                    
                    // Определяем слот
                    const slotIndex = Math.round((left / 100) * (slots.length - 1));
                    const finalSlot = slots[Math.max(0, Math.min(slots.length - 1, slotIndex))];
                    
                    // Анимация попадания в слот
                    finalSlot.classList.add('win');
                    ball.style.opacity = '0';
                    
                    setTimeout(() => {
                        finalSlot.classList.remove('win');
                        resolve(finalSlot);
                    }, 1000);
                }
            }, 200);
        });
    }
    
    showResult(multiplier) {
        // Показываем результат выигрыша
        const resultDiv = document.createElement('div');
        resultDiv.className = 'plinko-result';
        resultDiv.innerHTML = `
            <div class="result-content">
                <i class="fas fa-trophy"></i>
                <div class="result-text">
                    <div class="result-title">WIN!</div>
                    <div class="result-multiplier">${multiplier}x MULTIPLIER</div>
                </div>
            </div>
        `;
        
        document.querySelector('.plinko-board-container').appendChild(resultDiv);
        
        setTimeout(() => {
            resultDiv.remove();
        }, 3000);
    }
}

// Класс Mines Game
class MinesGame {
    constructor() {
        this.gridSize = 5;
        this.minesCount = 5;
        this.grid = [];
        this.revealed = [];
        this.gameOver = false;
    }
    
    createGameInterface(betAmount) {
        this.generateGrid();
        
        return `
            <div class="mines-game-container">
                <div class="mines-header">
                    <h3><i class="fas fa-bomb"></i> Mines</h3>
                    <div class="bet-info">
                        <span class="bet-amount">${betAmount} TON</span>
                        <span class="mines-count">Mines: ${this.minesCount}</span>
                    </div>
                </div>
                
                <div class="mines-stats">
                    <div class="stat">
                        <span>Multiplier:</span>
                        <span id="currentMultiplier">1.00x</span>
                    </div>
                    <div class="stat">
                        <span>Tiles left:</span>
                        <span id="tilesLeft">${this.gridSize * this.gridSize}</span>
                    </div>
                    <div class="stat">
                        <span>Potential win:</span>
                        <span id="potentialWin">${betAmount} TON</span>
                    </div>
                </div>
                
                <div class="mines-grid" id="minesGrid">
                    ${this.generateGridHTML()}
                </div>
                
                <div class="mines-controls">
                    <button class="btn btn-cashout" onclick="cashoutMines()" id="cashoutBtn" disabled>
                        <i class="fas fa-money-bill-wave"></i>
                        <span>Cashout</span>
                        <span id="cashoutAmount">${betAmount} TON</span>
                    </button>
                    <button class="btn btn-reveal" onclick="revealTile()" id="revealBtn">
                        <i class="fas fa-search"></i>
                        <span>Reveal Tile</span>
                    </button>
                </div>
                
                <div class="mines-instructions">
                    <p><i class="fas fa-info-circle"></i> Find diamonds, avoid mines. Cashout anytime to win.</p>
                </div>
            </div>
        `;
    }
    
    generateGrid() {
        this.grid = [];
        this.revealed = [];
        
        // Создаем пустую сетку
        for (let i = 0; i < this.gridSize; i++) {
            this.grid[i] = [];
            this.revealed[i] = [];
            for (let j = 0; j < this.gridSize; j++) {
                this.grid[i][j] = 'empty';
                this.revealed[i][j] = false;
            }
        }
        
        // Расставляем мины
        let minesPlaced = 0;
        while (minesPlaced < this.minesCount) {
            const x = Math.floor(Math.random() * this.gridSize);
            const y = Math.floor(Math.random() * this.gridSize);
            
            if (this.grid[x][y] === 'empty') {
                this.grid[x][y] = 'mine';
                minesPlaced++;
            }
        }
    }
    
    generateGridHTML() {
        let html = '';
        for (let i = 0; i < this.gridSize; i++) {
            for (let j = 0; j < this.gridSize; j++) {
                html += `
                    <div class="tile" data-x="${i}" data-y="${j}" onclick="selectTile(${i}, ${j})">
                        <div class="tile-content">
                            <i class="fas fa-gem"></i>
                        </div>
                    </div>
                `;
            }
        }
        return html;
    }
    
    revealTile(x, y) {
        if (this.gameOver || this.revealed[x][y]) return null;
        
        this.revealed[x][y] = true;
        const tile = document.querySelector(`.tile[data-x="${x}"][data-y="${y}"]`);
        
        if (this.grid[x][y] === 'mine') {
            // Мина - игра окончена
            tile.classList.add('mine');
            tile.innerHTML = '<i class="fas fa-bomb"></i>';
            this.gameOver = true;
            this.revealAllMines();
            return { gameOver: true, win: false };
        } else {
            // Алмаз - продолжаем
            tile.classList.add('diamond');
            tile.innerHTML = '<i class="fas fa-gem"></i>';
            
            // Обновляем множитель
            const revealedCount = this.getRevealedCount();
            const multiplier = this.calculateMultiplier(revealedCount);
            this.updateMultiplier(multiplier);
            
            return { gameOver: false, win: false, multiplier };
        }
    }
    
    cashout() {
        if (this.gameOver) return 0;
        
        const revealedCount = this.getRevealedCount();
        const multiplier = this.calculateMultiplier(revealedCount);
        this.gameOver = true;
        this.revealAllMines();
        
        return multiplier;
    }
    
    getRevealedCount() {
        let count = 0;
        for (let i = 0; i < this.gridSize; i++) {
            for (let j = 0; j < this.gridSize; j++) {
                if (this.revealed[i][j] && this.grid[i][j] !== 'mine') {
                    count++;
                }
            }
        }
        return count;
    }
    
    calculateMultiplier(revealedCount) {
        const base = 1.0;
        const increment = 0.5;
        return parseFloat((base + (revealedCount * increment)).toFixed(2));
    }
    
    updateMultiplier(multiplier) {
        document.getElementById('currentMultiplier').textContent = `${multiplier}x`;
        const betAmount = parseFloat(document.querySelector('.bet-amount').textContent);
        document.getElementById('potentialWin').textContent = `${(betAmount * multiplier).toFixed(2)} TON`;
        
        // Активируем кнопку кэшаута
        const cashoutBtn = document.getElementById('cashoutBtn');
        cashoutBtn.disabled = false;
        document.getElementById('cashoutAmount').textContent = `${(betAmount * multiplier).toFixed(2)} TON`;
    }
    
    revealAllMines() {
        for (let i = 0; i < this.gridSize; i++) {
            for (let j = 0; j < this.gridSize; j++) {
                if (this.grid[i][j] === 'mine' && !this.revealed[i][j]) {
                    const tile = document.querySelector(`.tile[data-x="${i}"][data-y="${j}"]`);
                    tile.classList.add('mine-hidden');
                    tile.innerHTML = '<i class="fas fa-bomb"></i>';
                }
            }
        }
    }
}

// ==================== УПРАВЛЕНИЕ ИГРАМИ ====================
let currentGame = null;
let currentGameType = null;
let currentBet = 0;

// Функция запуска игры
function launchGame(gameType, betAmount) {
    currentGameType = gameType;
    currentBet = betAmount;
    
    // Закрываем предыдущую игру
    closeGame();
    
    // Создаем интерфейс игры
    const gameContainer = document.createElement('div');
    gameContainer.className = 'game-overlay';
    gameContainer.id = 'gameOverlay';
    
    switch(gameType) {
        case 'dice':
            currentGame = new DiceGame();
            gameContainer.innerHTML = currentGame.createGameInterface(betAmount);
            break;
        case 'slots':
            currentGame = new SlotsGame();
            gameContainer.innerHTML = currentGame.createGameInterface(betAmount);
            break;
        case 'plinko':
            currentGame = new PlinkoGame();
            gameContainer.innerHTML = currentGame.createGameInterface(betAmount);
            break;
        case 'mines':
            currentGame = new MinesGame();
            gameContainer.innerHTML = currentGame.createGameInterface(betAmount);
            break;
    }
    
    document.body.appendChild(gameContainer);
    
    // Добавляем стили для игры
    addGameStyles();
}

// Глобальные функции для игр
window.rollDice = function() {
    if (!currentGame || currentGameType !== 'dice') return;
    const result = currentGame.rollDice();
    
    if (result && result.win) {
        // Выигрыш
        const winAmount = currentBet * 5; // 5x за 7
        updateBalance(winAmount);
        showNotification(`🎉 Dice win! +${winAmount} TON`, 'success');
    }
};

window.spinSlots = function() {
    if (!currentGame || currentGameType !== 'slots') return;
    const result = currentGame.spin();
    
    // Результат обрабатывается в классе
};

window.dropBall = function() {
    if (!currentGame || currentGameType !== 'plinko') return;
    currentGame.dropBall();
};

window.selectTile = function(x, y) {
    if (!currentGame || currentGameType !== 'mines') return;
    const result = currentGame.revealTile(x, y);
    
    if (result && result.gameOver) {
        if (result.win) {
            const winAmount = currentBet * result.multiplier;
            updateBalance(winAmount);
            showNotification(`💎 Mines cashout! +${winAmount} TON`, 'success');
        } else {
            showNotification('💣 Mine hit! Game over', 'error');
        }
    }
};

window.cashoutMines = function() {
    if (!currentGame || currentGameType !== 'mines') return;
    const multiplier = currentGame.cashout();
    const winAmount = currentBet * multiplier;
    updateBalance(winAmount);
    showNotification(`💰 Cashout! +${winAmount} TON`, 'success');
};

window.closeGame = function() {
    const overlay = document.getElementById('gameOverlay');
    if (overlay) {
        overlay.remove();
    }
    currentGame = null;
};

// Вспомогательные функции
function addGameStyles() {
    const styles = document.createElement('style');
    styles.textContent = getGameStyles();
    document.head.appendChild(styles);
}

function getGameStyles() {
    return `
        /* Общие стили для игр */
        .game-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: var(--background);
            z-index: 1000;
            padding: 20px;
            overflow-y: auto;
            animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        /* Dice Game */
        .dice-game-container {
            max-width: 500px;
            margin: 0 auto;
            padding: 20px;
        }
        
        .dice-area {
            background: var(--surface);
            border-radius: 20px;
            padding: 30px;
            margin: 20px 0;
            text-align: center;
            border: 2px solid var(--border);
            position: relative;
        }
        
        .dice-container {
            display: flex;
            justify-content: center;
            gap: 40px;
            margin: 30px 0;
            perspective: 1000px;
        }
        
        .dice-3d {
            width: 80px;
            height: 80px;
            position: relative;
            transform-style: preserve-3d;
            transition: transform 1s ease-out;
        }
        
        .dice-face {
            position: absolute;
            width: 100%;
            height: 100%;
            background: white;
            border: 2px solid #333;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 40px;
            backface-visibility: hidden;
        }
        
        .dice-face.front { transform: translateZ(40px); }
        .dice-face.back { transform: rotateY(180deg) translateZ(40px); }
        .dice-face.right { transform: rotateY(90deg) translateZ(40px); }
        .dice-face.left { transform: rotateY(-90deg) translateZ(40px); }
        .dice-face.top { transform: rotateX(90deg) translateZ(40px); }
        .dice-face.bottom { transform: rotateX(-90deg) translateZ(40px); }
        
        @keyframes rollDice {
            0% { transform: rotateX(0) rotateY(0) rotateZ(0); }
            100% { transform: rotateX(720deg) rotateY(360deg) rotateZ(180deg); }
        }
        
        .win-effect {
            animation: winPulse 1s ease;
        }
        
        @keyframes winPulse {
            0% { box-shadow: 0 0 0 0 rgba(52, 199, 89, 0.4); }
            70% { box-shadow: 0 0 0 20px rgba(52, 199, 89, 0); }
            100% { box-shadow: 0 0 0 0 rgba(52, 199, 89, 0); }
        }
        
        /* Slots Game */
        .slots-machine {
            background: linear-gradient(135deg, #1a1a1a, #2a2a2a);
            border-radius: 20px;
            padding: 20px;
            margin: 20px 0;
            border: 2px solid var(--border);
            position: relative;
            overflow: hidden;
        }
        
        .reels-container {
            display: flex;
            justify-content: center;
            gap: 10px;
            height: 200px;
            margin: 20px 0;
            overflow: hidden;
        }
        
        .reel {
            width: 80px;
            height: 100%;
            background: rgba(0, 0, 0, 0.3);
            border-radius: 10px;
            overflow: hidden;
            position: relative;
            border: 2px solid rgba(255, 255, 255, 0.1);
        }
        
        .reel-strip {
            position: absolute;
            width: 100%;
            transition: transform 0.5s ease-out;
        }
        
        .symbol {
            width: 80px;
            height: 80px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 40px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .payline {
            position: absolute;
            top: 50%;
            left: 0;
            right: 0;
            height: 2px;
            background: var(--primary);
            transform: translateY(-50%);
            z-index: 1;
        }
        
        .win-animation {
            animation: slotWin 1s ease;
        }
        
        @keyframes slotWin {
            0% { background: linear-gradient(135deg, #1a1a1a, #2a2a2a); }
            50% { background: linear-gradient(135deg, #34c759, #2a2a2a); }
            100% { background: linear-gradient(135deg, #1a1a1a, #2a2a2a); }
        }
        
        /* Plinko Game */
        .plinko-board-container {
            background: var(--surface);
            border-radius: 20px;
            padding: 30px;
            margin: 20px 0;
            position: relative;
            min-height: 400px;
            border: 2px solid var(--border);
        }
        
        .plinko-board {
            position: relative;
            width: 100%;
            height: 300px;
            margin: 0 auto;
        }
        
        .plinko-row {
            display: flex;
            justify-content: center;
            gap: 40px;
            margin-bottom: 20px;
        }
        
        .peg {
            width: 20px;
            height: 20px;
            background: var(--primary);
            border-radius: 50%;
            transition: all 0.3s;
        }
        
        .peg.hit {
            transform: scale(1.5);
            background: var(--warning);
            box-shadow: 0 0 15px var(--warning);
        }
        
        .plinko-ball {
            position: absolute;
            width: 30px;
            height: 30px;
            background: linear-gradient(135deg, #ff9500, #ffcc00);
            border-radius: 50%;
            top: 0;
            left: 50%;
            transform: translateX(-50%);
            z-index: 10;
            transition: all 0.2s linear;
            box-shadow: 0 0 10px rgba(255, 149, 0, 0.5);
        }
        
        .plinko-slots {
            display: flex;
            justify-content: space-between;
            margin-top: 30px;
        }
        
        .slot {
            flex: 1;
            background: var(--surface-light);
            border: 2px solid var(--border);
            border-radius: 8px;
            padding: 10px;
            text-align: center;
            font-weight: bold;
            font-size: 14px;
            transition: all 0.3s;
        }
        
        .slot.win {
            background: linear-gradient(135deg, #34c759, #2a2a2a);
            border-color: var(--success);
            transform: scale(1.1);
            box-shadow: 0 0 20px var(--success);
        }
        
        /* Mines Game */
        .mines-grid {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 10px;
            margin: 20px 0;
            max-width: 300px;
            margin-left: auto;
            margin-right: auto;
        }
        
        .tile {
            aspect-ratio: 1;
            background: var(--surface-light);
            border: 2px solid var(--border);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s;
            font-size: 24px;
        }
        
        .tile:hover {
            border-color: var(--primary);
            transform: scale(1.05);
        }
        
        .tile.diamond {
            background: linear-gradient(135deg, #34c759, #2a2a2a);
            border-color: var(--success);
        }
        
        .tile.diamond i {
            color: white;
            animation: diamondSparkle 1s ease;
        }
        
        .tile.mine {
            background: linear-gradient(135deg, #ff3b30, #2a2a2a);
            border-color: var(--danger);
        }
        
        .tile.mine i {
            color: white;
            animation: mineExplode 0.5s ease;
        }
        
        .tile.mine-hidden {
            background: rgba(255, 59, 48, 0.3);
            border-color: rgba(255, 59, 48, 0.5);
        }
        
        @keyframes diamondSparkle {
            0% { transform: scale(0); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
        
        @keyframes mineExplode {
            0% { transform: scale(1); }
            50% { transform: scale(1.5); }
            100% { transform: scale(1); }
        }
        
        /* Общие элементы управления */
        .btn {
            background: var(--primary);
            color: white;
            border: none;
            border-radius: 12px;
            padding: 15px 25px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            transition: all 0.2s;
            width: 100%;
        }
        
        .btn:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(0, 136, 204, 0.3);
        }
        
        .btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }
        
        .btn-cancel {
            background: var(--surface-light);
            color: var(--text);
        }
        
        /* Адаптивность */
        @media (max-width: 480px) {
            .dice-container {
                gap: 20px;
            }
            
            .dice-3d {
                width: 60px;
                height: 60px;
            }
            
            .dice-face {
                font-size: 30px;
            }
            
            .reel {
                width: 60px;
            }
            
            .symbol {
                width: 60px;
                height: 60px;
                font-size: 30px;
            }
            
            .mines-grid {
                gap: 8px;
            }
        }
    `;
}