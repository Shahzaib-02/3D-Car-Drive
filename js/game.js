
    // Game variables
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const startScreen = document.getElementById('startScreen');
    const scoreDiv = document.getElementById('score');
    const highScoreDiv = document.getElementById('highScore');
    const highScoreDisplay = document.getElementById('highScoreDisplay');
    const healthContainer = document.getElementById('healthContainer');
    const healthBar = document.getElementById('healthBar');
    const healthText = document.getElementById('healthText');
    const endGameBtn = document.getElementById('endGameBtn');
    const gameOverScreen = document.getElementById('gameOverScreen');
    const finalScoreDiv = document.getElementById('finalScore');
    const newHighScoreDiv = document.getElementById('newHighScore');
    
    let gameRunning = false;
    let score = 0;
    let highScore = 0;
    let health = 10;
    const maxHealth = 10;
    let carX = 0;
    let coins = [];
    let animationId = null;
    
    // Load high score from localStorage
    function loadHighScore() {
      const saved = localStorage.getItem('carGameHighScore');
      if (saved) {
        highScore = parseInt(saved);
      }
      updateHighScoreDisplay();
    }
    
    // Save high score to localStorage
    function saveHighScore() {
      localStorage.setItem('carGameHighScore', highScore.toString());
    }
    
    // Update high score display
    function updateHighScoreDisplay() {
      highScoreDiv.textContent = `🏆 High Score: ${highScore}`;
      highScoreDisplay.textContent = `🏆 High Score: ${highScore}`;
    }
    
    // Setup canvas
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      carX = canvas.width / 2 - 40;
    }
    
    // Create coin
    function createCoin() {
      return {
        x: canvas.width * 0.15 + Math.random() * (canvas.width * 0.7 - 30),
        y: -30,
        size: 15,
        speed: 3 + Math.random() * 2
      };
    }
    
    // Draw car
    function drawCar() {
      // Car body
      ctx.fillStyle = '#ff0000';
      ctx.fillRect(carX, canvas.height - 100, 80, 50);
      
      // Car roof
      ctx.fillStyle = '#cc0000';
      ctx.fillRect(carX + 15, canvas.height - 90, 50, 30);
      
      // Windows
      ctx.fillStyle = '#87ceeb';
      ctx.fillRect(carX + 20, canvas.height - 85, 40, 20);
      
      // Wheels
      ctx.fillStyle = '#333';
      ctx.fillRect(carX + 10, canvas.height - 50, 15, 10);
      ctx.fillRect(carX + 55, canvas.height - 50, 15, 10);
    }
    
    // Draw coin
    function drawCoin(coin) {
      // Coin circle
      ctx.fillStyle = '#ffd700';
      ctx.beginPath();
      ctx.arc(coin.x + coin.size, coin.y + coin.size, coin.size, 0, Math.PI * 2);
      ctx.fill();
      
      // Coin border
      ctx.strokeStyle = '#ffaa00';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      // Coin shine
      ctx.fillStyle = '#ffed4e';
      ctx.beginPath();
      ctx.arc(coin.x + coin.size - 3, coin.y + coin.size - 3, coin.size / 3, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Update health display
    function updateHealth() {
      const healthPercent = (health / maxHealth) * 100;
      healthBar.style.width = healthPercent + '%';
      healthText.textContent = `Health: ${health}/${maxHealth}`;
      
      // Change color based on health
      if (health <= 3) {
        healthBar.style.background = 'linear-gradient(90deg, #ff4444, #ff6666)';
      } else if (health <= 6) {
        healthBar.style.background = 'linear-gradient(90deg, #ff8800, #ffaa00)';
      } else {
        healthBar.style.background = 'linear-gradient(90deg, #4CAF50, #8BC34A)';
      }
    }
    
    // Game loop
    function gameLoop() {
      if (!gameRunning) return;
      
      // Clear canvas
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw road
      ctx.fillStyle = '#444';
      ctx.fillRect(canvas.width * 0.1, 0, canvas.width * 0.8, canvas.height);
      
      // Draw road lines
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 4;
      ctx.setLineDash([30, 30]);
      ctx.beginPath();
      ctx.moveTo(canvas.width / 3, 0);
      ctx.lineTo(canvas.width / 3, canvas.height);
      ctx.moveTo(canvas.width * 2 / 3, 0);
      ctx.lineTo(canvas.width * 2 / 3, canvas.height);
      ctx.stroke();
      ctx.setLineDash([]);
      
      // Update and draw coins
      coins = coins.filter(coin => {
        coin.y += coin.speed;
        
        // Check collision with car
        if (coin.y + coin.size > canvas.height - 100 &&
            coin.y < canvas.height - 50 &&
            coin.x + coin.size > carX &&
            coin.x < carX + 80) {
          score += 10;
          scoreDiv.textContent = 'Score: ' + score;
          return false;
        }
        
        // Check if coin missed
        if (coin.y > canvas.height) {
          health--;
          updateHealth();
          
          if (health <= 0) {
            endGame();
          }
          return false;
        }
        
        drawCoin(coin);
        return true;
      });
      
      // Add new coins
      if (Math.random() < 0.02) {
        coins.push(createCoin());
      }
      
      // Draw car
      drawCar();
      
      animationId = requestAnimationFrame(gameLoop);
    }
    
    // Start game
    function startGame() {
      gameRunning = true;
      score = 0;
      health = maxHealth;
      coins = [];
      
      scoreDiv.textContent = 'Score: 0';
      updateHealth();
      
      startScreen.style.display = 'none';
      healthContainer.style.display = 'block';
      endGameBtn.style.display = 'block';
      highScoreDiv.style.display = 'block';
      
      gameLoop();
    }
    
    // End game
    function endGame() {
      gameRunning = false;
      cancelAnimationFrame(animationId);
      
      finalScoreDiv.textContent = `Final Score: ${score}`;
      
      // Check if new high score
      let isNewHighScore = false;
      if (score > highScore) {
        highScore = score;
        saveHighScore();
        updateHighScoreDisplay();
        isNewHighScore = true;
      }
      
      // Show new high score message
      if (isNewHighScore) {
        newHighScoreDiv.style.display = 'block';
      } else {
        newHighScoreDiv.style.display = 'none';
      }
      
      gameOverScreen.style.display = 'block';
    }
    
    // Confirm end game
    function confirmEndGame() {
      if (confirm('Are you sure you want to end the game?')) {
        endGame();
      }
    }
    
    // Controls
    document.addEventListener('keydown', (e) => {
      if (!gameRunning) return;
      
      if (e.key === 'ArrowLeft' && carX > canvas.width * 0.1) {
        carX -= 25;
      } else if (e.key === 'ArrowRight' && carX < canvas.width * 0.9 - 80) {
        carX += 25;
      }
    });
    
    // Initialize
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    loadHighScore();
    
    console.log('Game loaded successfully!');
  