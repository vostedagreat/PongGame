window.onload = function() {
    const canvas = document.getElementById('pongCanvas');
    const ctx = canvas.getContext('2d');

    let gameMode = 'vs-computer';
    let isGamePaused = true;
    let isGameOver = false;
    let playerIsMovingUp = false;
    let playerIsMovingDown = false;
    let player2IsMovingUp = false;
    let player2IsMovingDown = false;
    let playerScore = 0;
    let computerScore = 0;
    let player2Score = 0; // Added score for player 2
    const maxScore = 5;

    const gameStatusEl = document.getElementById('game-status');

    const ball = {
        x: canvas.width / 2,
        y: canvas.height / 2,
        radius: 10,
        speed: 7,
        dx: 7,
        dy: 7,
        color: '#fff'
    };

    const playerPaddle = {
        x: 10,
        y: canvas.height / 2 - 50,
        width: 10,
        height: 100,
        speed: 8,
        color: '#48bb78'
    };

    const computerPaddle = {
        x: canvas.width - 20,
        y: canvas.height / 2 - 50,
        width: 10,
        height: 100,
        speed: 4,
        color: '#ecc94b'
    };
    
    const player2Paddle = {
        x: canvas.width - 20,
        y: canvas.height / 2 - 50,
        width: 10,
        height: 100,
        speed: 8,
        color: '#ff4c05',
    };

    function drawRect(x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
    }

    function drawCircle(x, y, r, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2, false);
        ctx.closePath();
        ctx.fill();
    }
    
    function drawScore() {
        ctx.fillStyle = '#fff';
        ctx.font = '40px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(playerScore, canvas.width / 4, 50);
        
        if (gameMode === 'vs-computer') {
            ctx.fillText(computerScore, canvas.width * 3 / 4, 50);
        } else {
            ctx.fillText(player2Score, canvas.width * 3 / 4, 50);
        }
    }
    
    function drawNet() {
        ctx.beginPath();
        ctx.setLineDash([10, 15]);
        ctx.moveTo(canvas.width / 2, 0);
        ctx.lineTo(canvas.width / 2, canvas.height);
        ctx.strokeStyle = '#e2e8f0';
        ctx.stroke();
    }

    function render() {
        ctx.fillStyle = '#0f172b';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        drawNet();
        drawRect(playerPaddle.x, playerPaddle.y, playerPaddle.width, playerPaddle.height, playerPaddle.color);
        
        if (gameMode === 'vs-computer') {
            drawRect(computerPaddle.x, computerPaddle.y, computerPaddle.width, computerPaddle.height, computerPaddle.color);
        } else {
            drawRect(player2Paddle.x, player2Paddle.y, player2Paddle.width, player2Paddle.height, player2Paddle.color);
        }
        
        drawCircle(ball.x, ball.y, ball.radius, ball.color);
        drawScore();
    }

    function gameLoop() {
        if (!isGamePaused && !isGameOver) {
            update();
            render();
            requestAnimationFrame(gameLoop);
        }
    }
    
    function resetGame() {
        isGamePaused = true;
        isGameOver = false;
        playerScore = 0;
        computerScore = 0;
        player2Score = 0;
        ball.x = canvas.width / 2;
        ball.y = canvas.height / 2;
        ball.dx = (Math.random() > 0.5 ? 1 : -1) * ball.speed;
        ball.dy = (Math.random() > 0.5 ? 1 : -1) * ball.speed;
        playerPaddle.y = canvas.height / 2 - playerPaddle.height / 2;
        computerPaddle.y = canvas.height / 2 - computerPaddle.height / 2;
        player2Paddle.y = canvas.height / 2 - player2Paddle.height / 2;
        render();
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'w') {
            playerIsMovingUp = true;
        } else if (e.key === 's') {
            playerIsMovingDown = true;
        }
        if (gameMode === 'vs-player') {
            if (e.key === 'i') {
                player2IsMovingUp = true;
            } else if (e.key === 'k') {
                player2IsMovingDown = true;
            }
        }
    });
    
    document.addEventListener('keyup', (e) => {
        if (e.key === 'w') {
            playerIsMovingUp = false;
        } else if (e.key === 's') {
            playerIsMovingDown = false;
        }
        if (gameMode === 'vs-player') {
            if (e.key === 'i') {
                player2IsMovingUp = false;
            } else if (e.key === 'k') {
                player2IsMovingDown = false;
            }
        }
    });

    canvas.addEventListener('mousemove', (e) => {
        if (!isGamePaused) {
            const rect = canvas.getBoundingClientRect();
            playerPaddle.y = e.clientY - rect.top - playerPaddle.height / 2;
        }
    });

    canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        if (!isGamePaused) {
            const rect = canvas.getBoundingClientRect();
            const touch = e.touches[0];
            playerPaddle.y = touch.clientY - rect.top - playerPaddle.height / 2;
        }
    });

    document.getElementById('startButton').addEventListener('click', () => {
        if (isGameOver) {
            resetGame();
        }
        if (isGamePaused) {
            isGamePaused = false;
            updateStatus("Game started! Use W/S keys or mouse/touch to control.");
            gameLoop();
        }
    });
    
    document.getElementById('pauseButton').addEventListener('click', () => {
        isGamePaused = !isGamePaused;
        if (isGamePaused) {
            updateStatus("Game paused.");
        } else {
            updateStatus("Game resumed.");
            gameLoop();
        }
    });

    document.getElementById('twoPlayerButton').addEventListener('click', () => {
        if (gameMode === 'vs-computer') {
            gameMode = 'vs-player';
            updateStatus("2-Player mode selected. Player 1: W/S. Player 2: I/K.");
        } else {
            gameMode = 'vs-computer';
            updateStatus("Versus Computer mode selected.");
        }
        resetGame();
    });

    function update() {
        if (playerIsMovingUp && playerPaddle.y > 0) {
            playerPaddle.y -= playerPaddle.speed;
        }
        if (playerIsMovingDown && playerPaddle.y + playerPaddle.height < canvas.height) {
            playerPaddle.y += playerPaddle.speed;
        }

        if (gameMode === 'vs-computer') {
            const computerCenterY = computerPaddle.y + computerPaddle.height / 2;
            if (ball.y > computerCenterY && computerPaddle.y + computerPaddle.height < canvas.height) {
                computerPaddle.y += computerPaddle.speed;
            } else if (ball.y < computerCenterY && computerPaddle.y > 0) {
                computerPaddle.y -= computerPaddle.speed;
            }
        } else {
            if (player2IsMovingUp && player2Paddle.y > 0) {
                player2Paddle.y -= player2Paddle.speed;
            }
            if (player2IsMovingDown && player2Paddle.y + player2Paddle.height < canvas.height) {
                player2Paddle.y += player2Paddle.speed;
            }
        }

        ball.x += ball.dx;
        ball.y += ball.dy;

        if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) {
            ball.dy = -ball.dy;
            playSound(440, 0.1);
        }

        const playerHit = ball.x - ball.radius < playerPaddle.x + playerPaddle.width && ball.y > playerPaddle.y && ball.y < playerPaddle.y + playerPaddle.height;
        let rightPaddle;
        if (gameMode === 'vs-computer') {
            rightPaddle = computerPaddle;
        } else {
            rightPaddle = player2Paddle;
        }
        const rightPaddleHit = ball.x + ball.radius > rightPaddle.x && ball.y > rightPaddle.y && ball.y < rightPaddle.y + rightPaddle.height;

        if (playerHit) {
            const hitPoint = (ball.y - (playerPaddle.y + playerPaddle.height / 2)) / (playerPaddle.height / 2);
            ball.dx = ball.speed * Math.cos(hitPoint * Math.PI / 4);
            ball.dy = ball.speed * Math.sin(hitPoint * Math.PI / 4);
            playSound(660, 0.1);
        } else if (rightPaddleHit) {
            const hitPoint = (ball.y - (rightPaddle.y + rightPaddle.height / 2)) / (rightPaddle.height / 2);
            ball.dx = -ball.speed * Math.cos(hitPoint * Math.PI / 4);
            ball.dy = ball.speed * Math.sin(hitPoint * Math.PI / 4);
            playSound(770, 0.1); // Higher frequency sound for right paddle hit
        }

        if (ball.x < 0) {
            if (gameMode === 'vs-computer') {
                computerScore++;
                updateStatus("Computer scored! " + playerScore + " - " + computerScore);
            } else {
                player2Score++;
                updateStatus("Player 2 scored! " + playerScore + " - " + player2Score);
            }
            resetBall();
        } else if (ball.x > canvas.width) {
            playerScore++;
            updateStatus("Player 1 scored! " + playerScore + " - " + (gameMode === 'vs-computer' ? computerScore : player2Score));
            resetBall();
        }
        
        if (playerScore >= maxScore) {
            isGameOver = true;
            updateStatus("Player 1 wins! Press Start to play again.");
        } else if (gameMode === 'vs-computer' && computerScore >= maxScore) {
            isGameOver = true;
            updateStatus("Computer wins! Press Start to play again.");
        } else if (gameMode === 'vs-player' && player2Score >= maxScore) {
            isGameOver = true;
            updateStatus("Player 2 wins! Press Start to play again.");
        }
    }

    function resetBall() {
        ball.x = canvas.width / 2;
        ball.y = canvas.height / 2;
        ball.dx = (Math.random() > 0.5 ? 1 : -1) * ball.speed;
        ball.dy = (Math.random() > 0.5 ? 1 : -1) * ball.speed;
    }

    function updateStatus(message) {
        if (gameStatusEl) {
            gameStatusEl.textContent = message;
        }
    }

    function playSound(frequency, duration) {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.5, audioContext.currentTime);

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    }
    
    resetGame();
};