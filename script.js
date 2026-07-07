const settingsPopup = document.getElementById("settings-popup");
const settingsOverlay = document.getElementById("settings-overlay");

// === Settings Sliders ===
const musicSlider = document.getElementById("musicRange");
const soundSlider = document.getElementById("soundRange");
const brightnessSlider = document.getElementById("brightnessRange");
const gameScreen = document.body;

// Global volume variables
let globalSFXVolume = parseInt(localStorage.getItem("sfxVolume") || "70", 10) / 100;
let globalMusicVolume = parseInt(localStorage.getItem("musicVolume") || "70", 10) / 100;
let lobbyBgm; // Global lobby BGM variable

function updateSliderGradient(slider, color) {
  const value = (slider.value - slider.min) / (slider.max - slider.min) * 100;
  slider.style.background = `linear-gradient(to right, ${color} ${value}%, #b0b0b0 ${value}%)`;
}

// Brightness (bottom slider)
brightnessSlider.addEventListener("input", () => {
  const value = brightnessSlider.value / 50;
  gameScreen.style.filter = `brightness(${value})`;
  updateSliderGradient(brightnessSlider, "#ff4da6");
  localStorage.setItem("brightness", brightnessSlider.value);
});

// Music / BGM (middle slider)
musicSlider.addEventListener("input", () => {
  updateSliderGradient(musicSlider, "#ff4da6");
  globalMusicVolume = musicSlider.value / 100;
  localStorage.setItem("musicVolume", musicSlider.value);
  
  // Update lobby BGM volume if it exists
  if (lobbyBgm) {
    lobbyBgm.volume = globalMusicVolume;
  }
  
  console.log("Music volume updated to:", globalMusicVolume);
});

// Sound / SFX (top slider)
soundSlider.addEventListener("input", () => {
  updateSliderGradient(soundSlider, "#ff4da6");
  globalSFXVolume = soundSlider.value / 100;
  localStorage.setItem("sfxVolume", soundSlider.value);
  
  // Play a test sound to preview the volume
  const testSound = new Audio('recommendations/tapbutton.mp3');
  testSound.volume = globalSFXVolume;
  testSound.play().catch(err => console.warn("Test sound play blocked:", err));
  
  console.log("SFX volume updated to:", globalSFXVolume);
});

// Initialize sliders with saved values
const savedSFX = localStorage.getItem("sfxVolume");
const savedMusic = localStorage.getItem("musicVolume");
const savedBrightness = localStorage.getItem("brightness");

if (savedSFX) {
  soundSlider.value = savedSFX;
  globalSFXVolume = savedSFX / 100;
}
if (savedMusic) {
  musicSlider.value = savedMusic;
  globalMusicVolume = savedMusic / 100;
}
if (savedBrightness) {
  brightnessSlider.value = savedBrightness;
  gameScreen.style.filter = `brightness(${savedBrightness / 50})`;
}

updateSliderGradient(musicSlider, "#ff4da6");
updateSliderGradient(soundSlider, "#ff4da6");
updateSliderGradient(brightnessSlider, "#ff4da6");

// Helper function to play SFX with correct volume
window.playSFX = function(soundPath) {
  const sfx = new Audio(soundPath);
  sfx.volume = globalSFXVolume;
  sfx.play().catch(err => console.warn("SFX play blocked:", err));
};

document.addEventListener("DOMContentLoaded", () => {
  // Initialize lobby BGM
  lobbyBgm = new Audio("lobby bgm/LOBBY BGM.m4a");
  lobbyBgm.loop = true;
  lobbyBgm.volume = globalMusicVolume;

  function playLobbyBgm() {
    lobbyBgm.play().catch(err => console.warn("Lobby BGM autoplay blocked:", err));
  }

  function stopLobbyBgm() {
    lobbyBgm.pause();
    lobbyBgm.currentTime = 0;
  }

  // Start music on first user interaction anywhere on screen
  function startMusicOnInteraction() {
    playLobbyBgm();
    document.removeEventListener('click', startMusicOnInteraction);
    document.removeEventListener('keydown', startMusicOnInteraction);
    document.removeEventListener('touchstart', startMusicOnInteraction);
  }

  // Add listeners for any interaction
  document.addEventListener('click', startMusicOnInteraction, { once: true });
  document.addEventListener('keydown', startMusicOnInteraction, { once: true });
  document.addEventListener('touchstart', startMusicOnInteraction, { once: true });

  // Add keyboard Enter support for main lobby buttons and credits
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
      // Check if credits overlay is active
      const creditsOverlay = document.querySelector('div[style*="position: fixed"]');
      if (creditsOverlay && creditsOverlay.style.opacity === '1') {
        // Find X button in credits and click it
        const creditsXBtn = document.querySelector('img[src*="xcredits.png"]');
        if (creditsXBtn) {
          creditsXBtn.click();
        }
        return;
      }
      
      // Check if settings popup is active
      const settingsPopupEl = document.getElementById('settings-popup');
      if (settingsPopupEl && settingsPopupEl.classList.contains('show')) {
        // Find hovered element in settings
        const hoveredSettingsEl = document.querySelector('#settings-x-btn:hover, #settings-exit-btn:hover, #settings-music-slider:hover, #settings-sfx-slider:hover');
        if (hoveredSettingsEl) {
          hoveredSettingsEl.click();
        } else {
          // Fallback to X button
          const settingsXBtn = document.getElementById('settings-x-btn');
          if (settingsXBtn) {
            settingsXBtn.click();
          }
        }
        return;
      }
      
      // Check if name popup is active
      const namePopup = document.getElementById('name-popup');
      if (namePopup && !namePopup.classList.contains('hidden')) {
        // Try to confirm name if input has value
        const nameInput = document.getElementById('name-input');
        const confirmBtn = document.getElementById('name-confirm-btn');
        if (nameInput && nameInput.value.trim() !== '' && confirmBtn) {
          confirmBtn.click();
        }
        return;
      }
      
      // Check if show level screen is active
      const showLevelScreen = document.getElementById('show-level-screen');
      if (showLevelScreen && showLevelScreen.style.display !== 'none') {
        const showLevelBtn = document.getElementById('show-level-btn');
        if (showLevelBtn) {
          showLevelBtn.click();
        }
        return;
      }
      
      // Check if difficulty selection screen is active
      const difficultyScreen = document.getElementById('difficulty-screen-level1');
      if (difficultyScreen && difficultyScreen.style.display !== 'none') {
        // Find hovered difficulty button
        const hoveredDiffBtn = document.querySelector('.diff-btn:hover');
        if (hoveredDiffBtn) {
          hoveredDiffBtn.click();
        } else {
          // Fallback to easy button
          const easyBtn = document.querySelector('.diff-btn[data-difficulty="easy"]');
          if (easyBtn) {
            easyBtn.click();
          }
        }
        return;
      }
      
      // Check if before level confirmation is active
      const beforeLevelContainer = document.querySelector('div[style*="position: fixed"][style*="z-index: 10000"]');
      if (beforeLevelContainer && beforeLevelContainer.style.opacity === '1') {
        // Find hovered confirmation button
        const hoveredConfirmBtn = document.querySelector('#before-level-confirm-yes:hover, #before-level-confirm-no:hover');
        if (hoveredConfirmBtn) {
          hoveredConfirmBtn.click();
        } else {
          // Fallback to YES button
          const yesBtn = document.getElementById('before-level-confirm-yes');
          if (yesBtn) {
            yesBtn.click();
          }
        }
        return;
      }
      
      // Character selection screen
      const charScreen = document.getElementById('character-select-screen');
      if (charScreen && charScreen.style.display !== 'none') {
        // Find hovered element (avatar or confirm button)
        const hoveredCharElement = document.querySelector('.avatar:hover, #confirm-btn:hover');
        if (hoveredCharElement) {
          hoveredCharElement.click();
        } else {
          // Fallback to first avatar
          const avatar1 = document.getElementById('avatar1');
          if (avatar1) {
            avatar1.click();
          }
        }
        return;
      }
      
      // Main menu buttons - find hovered element
      const hoveredElement = document.querySelector('#start-btn:hover, #tutorial-btn:hover, #settings-btn:hover, .credits-button:hover');
      if (hoveredElement) {
        // Click the hovered main menu button
        hoveredElement.click();
      } else {
        // Fallback: click first available main menu button
        const mainMenuButtons = ['#start-btn', '#tutorial-btn', '#settings-btn', '.credits-button'];
        for (const selector of mainMenuButtons) {
          const button = document.querySelector(selector);
          if (button) {
            button.click();
            break;
          }
        }
      }
    }
  });

  // === GAME INTRO VIDEO ===
  const gameIntroScreen = document.getElementById("game-intro-screen");
  const gameIntroVideo = document.getElementById("game-intro-video");
  
  // Start lobby music immediately if no intro video
  if (!gameIntroVideo) {
    playLobbyBgm();
  }
  
  if (gameIntroVideo) {
    gameIntroVideo.addEventListener('ended', () => {
      // Hide intro screen and show main intro
      gameIntroScreen.style.display = 'none';
      document.getElementById('intro-screen').style.display = 'flex';
      // Start music after video ends
      playLobbyBgm();
    });
    
    // Handle video loading errors
    gameIntroVideo.addEventListener('error', () => {
      console.error('Game intro video failed to load');
      // Fallback to main intro screen
      gameIntroScreen.style.display = 'none';
      document.getElementById('intro-screen').style.display = 'flex';
      // Start music on error fallback
      playLobbyBgm();
    });
  }

  // === DIFFICULTY SELECTION FOR LEVEL 1 ===
  const difficultyButtons = document.querySelectorAll("#difficulty-screen-level1 .diff-btn");

  difficultyButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const difficulty = btn.getAttribute("data-difficulty");
      
      if (difficulty) {
        // Store difficulty choice
        localStorage.setItem("level1Difficulty", difficulty);
        console.log("Selected difficulty:", difficulty);
        
        // Redirect to level1.html
        window.location.href = "level1.html";
      }
    });
  });

  // Check if returning from retry - show level title then difficulty screen
  if (localStorage.getItem('showLevel1Difficulty') === 'true') {
    localStorage.removeItem('showLevel1Difficulty');
    document.getElementById("intro-screen").style.display = "none";
    document.getElementById("character-select-screen").style.display = "none";
    
    // Show level title screen first
    const levelTitleScreen = document.getElementById("level-title-screen-level1");
    const difficultyScreen = document.getElementById("difficulty-screen-level1");
    
    if (levelTitleScreen && difficultyScreen) {
      levelTitleScreen.style.display = "flex";
      
      setTimeout(() => {
        levelTitleScreen.classList.add('hidden');
        setTimeout(() => {
          levelTitleScreen.style.display = "none";
          difficultyScreen.style.display = "block";
          difficultyScreen.classList.add('show');
        }, 800);
      }, 2500);
    }
    return;
  }

  // === Intro screen animation ===
  const buttonContainer = document.getElementById("button-container");
  buttonContainer.classList.add("show");

  // === Start button ===
  const startBtn = document.getElementById("start-btn");
  const introScreen = document.getElementById("intro-screen");
  const charScreen = document.getElementById("character-select-screen");
  const avatar1 = document.getElementById("avatar1");
  const avatar2 = document.getElementById("avatar2");
  const avatars = [avatar1, avatar2];
  const confirmBtn = document.getElementById("confirm-btn");
  let selectedAvatar = null;

  startBtn.addEventListener("click", () => {
    // Play tap button sound with SFX volume
    playSFX('recommendations/tapbutton.mp3');
    
    introScreen.style.display = "none";
    charScreen.style.display = "block";

    setTimeout(() => {
      avatar1.classList.add("animate-left");
      avatar2.classList.add("animate-right");
    }, 300);
  });

  // === Tutorial Button ===
  const tutorialBtn = document.getElementById("tutorial-btn");
  tutorialBtn.addEventListener("click", () => {
    // Play tap button sound with SFX volume
    playSFX('recommendations/tapbutton.mp3');
    
    setTimeout(() => {
      window.location.href = "tutorial.html";
    }, 100);
  });

  // === Settings popup ===
  const settingsBtn = document.getElementById("settings-btn");

  settingsBtn.addEventListener("click", () => {
    // Play tap button sound with SFX volume
    playSFX('recommendations/tapbutton.mp3');
    
    settingsPopup.classList.toggle("show");
    settingsOverlay.classList.toggle("show");
  });

  settingsOverlay.addEventListener("click", () => {
    settingsPopup.classList.remove("show");
    settingsOverlay.classList.remove("show");
  });

  // X button in settings - close settings popup
  const settingsXBtn = document.getElementById("settings-x-btn");
  if (settingsXBtn) {
    settingsXBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      
      // Play tap button sound with SFX volume
      playSFX('recommendations/tapbutton.mp3');
      
      console.log("X button clicked - closing settings");
      settingsPopup.classList.remove("show");
      settingsOverlay.classList.remove("show");
    });
  }

  // Exit button in settings - go back to lobby (close settings)
  const settingsExitBtn = document.getElementById("settings-exit-btn");
  if (settingsExitBtn) {
    settingsExitBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      
      // Play tap button sound with SFX volume
      playSFX('recommendations/tapbutton.mp3');
      
      console.log("Exit button clicked - closing settings");
      settingsPopup.classList.remove("show");
      settingsOverlay.classList.remove("show");
    });
  }

  // === Credits button ===
  const creditsBtn = document.querySelector(".credits-button");

  creditsBtn.addEventListener("click", () => {
    // Play tap button sound with SFX volume
    playSFX('recommendations/tapbutton.mp3');
    
    // Show credits image
    const creditsOverlay = document.createElement('div');
    creditsOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: black;
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 999999;
      opacity: 0;
      transition: opacity 0.3s ease-in-out;
      pointer-events: all;
    `;
    
    const creditsImage = document.createElement('img');
    creditsImage.src = 'images/creditspic.jpg';
    creditsImage.style.cssText = `
      width: 100vw;
      height: 100vh;
      object-fit: cover;
      transform: translateY(-5vh);
    `;
    
    creditsOverlay.appendChild(creditsImage);
    document.body.appendChild(creditsOverlay);
    
    // Also disable pointer events on button container while credits are open
    const buttonContainer = document.getElementById('button-container');
    if (buttonContainer) {
      buttonContainer.style.pointerEvents = 'none';
    }
    
    // Trigger fade-in transition
    setTimeout(() => {
      creditsOverlay.style.opacity = '1';
    }, 10);
    
    // Create X button to close credits
    const xButton = document.createElement('img');
    xButton.src = 'afterdiff/xcredits.png';
    xButton.style.cssText = `
      position: absolute;
      top: 20px;
      right: 20px;
      width: 60px;
      height: 60px;
      cursor: pointer;
      z-index: 1000000;
      transition: transform 0.2s ease;
    `;
    
    creditsOverlay.appendChild(xButton);
    
    // Close credits when clicking X button
    xButton.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent overlay click
      
      // Play tap button sound with SFX volume
      playSFX('recommendations/tapbutton.mp3');
      
      creditsOverlay.style.opacity = '0';
      
      // Restore pointer events on button container
      const buttonContainer = document.getElementById('button-container');
      if (buttonContainer) {
        buttonContainer.style.pointerEvents = 'auto';
      }
      
      setTimeout(() => {
        document.body.removeChild(creditsOverlay);
      }, 300);
    });
    
    // Add hover effect for X button
    xButton.addEventListener("mouseenter", () => {
      xButton.style.transform = 'scale(1.1)';
    });
    
    xButton.addEventListener("mouseleave", () => {
      xButton.style.transform = 'scale(1)';
    });
  });

  // === Avatar selection & confirm button logic ===
  avatars.forEach((avatar) => {
    avatar.addEventListener("click", (e) => {
      e.stopPropagation();

      avatars.forEach((av) => av.classList.remove("selected"));
      avatar.classList.add("selected");
      selectedAvatar = avatar;

      confirmBtn.classList.add("enabled");
    });
  });

  confirmBtn.addEventListener("click", (e) => {
    // Play tap button sound with SFX volume
    playSFX('recommendations/tapbutton.mp3');
    
    e.stopPropagation();

    if (!selectedAvatar) return;

    const namePopup = document.getElementById("name-popup");
    namePopup.classList.add("show");
    namePopup.classList.remove("boy-theme", "girl-theme");

    if (selectedAvatar.id === "avatar1") {
      namePopup.classList.add("boy-theme");
    } else if (selectedAvatar.id === "avatar2") {
      namePopup.classList.add("girl-theme");
    }
    // ✅ Focus input only when popup shows
  const nameInput = document.getElementById("name-input");
  });

  // Handle name confirmation
  const nameConfirmBtn = document.getElementById("name-confirm-btn");
  const nameInput = document.getElementById("name-input");

  if (nameConfirmBtn) {
    nameConfirmBtn.addEventListener("click", (e) => {
      // Play tap button sound with SFX volume
      playSFX('recommendations/tapbutton.mp3');
      
      e.preventDefault();
      e.stopPropagation();
      
      const avatarName = nameInput.value.trim();

      if (avatarName === "") {
        nameInput.classList.add("shake");
        setTimeout(() => nameInput.classList.remove("shake"), 500);
        return;
      }

      localStorage.setItem("playerName", avatarName);
      localStorage.setItem("avatarChosen", selectedAvatar.alt);
      // Save selected avatar image path
      localStorage.setItem("selectedAvatar", selectedAvatar.src);

      document.getElementById("name-popup").classList.remove("show");
      document.getElementById("character-select-screen").style.display = "none";

      // Show level screen and keep it visible
      const showLevelScreen = document.getElementById("show-level-screen");
      showLevelScreen.style.display = "block";
      
      // Stop lobby music and play progact sound
      stopLobbyBgm();
      const progactSound = new Audio('recommendations/progact.m4a');
      progactSound.volume = globalMusicVolume * 0.8;
      progactSound.play().catch(err => console.warn("Progact sound play blocked:", err));

      // Add click handler for show level button
      const showLevelBtn = document.getElementById("show-level-btn");
      showLevelBtn.addEventListener("click", () => {
        // Play tap button sound with SFX volume
        playSFX('recommendations/tapbutton.mp3');
        
        // Play progact sound again for transition
        const progactSound2 = new Audio('recommendations/progact.m4a');
        progactSound2.volume = globalMusicVolume * 0.8;
        progactSound2.play().catch(err => console.warn("Progact sound play blocked:", err));
        
        // Show bforelvl1bg video with buttons
        const beforeLevelContainer = document.createElement('div');
        beforeLevelContainer.style.cssText = `
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: 10000;
          opacity: 0;
          transition: opacity 0.5s ease;
        `;
        
        // Create video element
        const bgVideo = document.createElement('video');
        bgVideo.src = 'lastdesigns/bforelvl1bg.mp4';
        bgVideo.style.cssText = `
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        `;
        bgVideo.autoplay = true;
        bgVideo.loop = true;
        bgVideo.muted = true;
        
        beforeLevelContainer.appendChild(bgVideo);
        
        // Create YES button
        const yesBtn = document.createElement('img');
        yesBtn.src = 'lastdesigns/bforeyesbut.png';
        yesBtn.id = 'before-level-confirm-yes';
        yesBtn.style.cssText = `
          position: absolute;
          bottom: 10%;
          left: 23%;
          width: 350px;
          height: auto;
          cursor: pointer;
          transition: transform 0.2s ease, filter 0.2s ease;
        `;
        yesBtn.addEventListener('mouseenter', () => {
          yesBtn.style.transform = 'scale(1.1)';
          yesBtn.style.filter = 'brightness(1.2)';
        });
        yesBtn.addEventListener('mouseleave', () => {
          yesBtn.style.transform = 'scale(1)';
          yesBtn.style.filter = 'brightness(1)';
        });
        yesBtn.addEventListener('click', () => {
          // Play tap button sound with SFX volume
          playSFX('recommendations/tapbutton.mp3');
          
          setTimeout(() => {
            window.location.href = "level1.html?fromStart=true";
          }, 300);
        });
        
        // Create NO button
        const noBtn = document.createElement('img');
        noBtn.src = 'lastdesigns/bforenobut.png';
        noBtn.id = 'before-level-confirm-no';
        noBtn.style.cssText = `
          position: absolute;
          bottom: 11%;
          right: 23%;
          width: 320px;
          height: auto;
          cursor: pointer;
          transition: transform 0.2s ease, filter 0.2s ease;
        `;
        noBtn.addEventListener('mouseenter', () => {
          noBtn.style.transform = 'scale(1.1)';
          noBtn.style.filter = 'brightness(1.2)';
        });
        noBtn.addEventListener('mouseleave', () => {
          noBtn.style.transform = 'scale(1)';
          noBtn.style.filter = 'brightness(1)';
        });
        noBtn.addEventListener('click', () => {
          // Play tap button sound with SFX volume
          playSFX('recommendations/tapbutton.mp3');
          
          // Remove overlay and go back to lobby
          beforeLevelContainer.style.opacity = '0';
          setTimeout(() => {
            document.body.removeChild(beforeLevelContainer);
            // Restart lobby BGM
            playLobbyBgm();
          }, 500);
        });
        
        beforeLevelContainer.appendChild(yesBtn);
        beforeLevelContainer.appendChild(noBtn);
        document.body.appendChild(beforeLevelContainer);
        
        // Fade in the container
        setTimeout(() => {
          beforeLevelContainer.style.opacity = '1';
        }, 50);
      });

      nameInput.blur();
    });
  }

  // Click outside avatars → reset selection
  document.addEventListener("click", (e) => {
    const clickedOnAvatar = e.target.classList.contains("avatar");
    const clickedOnConfirm = e.target.id === "confirm-btn";

    if (!clickedOnAvatar && !clickedOnConfirm) {
      avatars.forEach((av) => av.classList.remove("selected"));
      confirmBtn.classList.remove("enabled");
    }
  });
});

// Prevent image drag
document.querySelectorAll('img').forEach(img => img.setAttribute('draggable', 'false'));