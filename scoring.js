// Music Genre Scoring System
// This utility handles scoring for all 5 levels and their corresponding genres

class GenreScoring {
    constructor() {
        this.genres = {
            hipHop: 0,  // Level 1: Beat
            rnb: 0,     // Level 2: Rhythm  
            rock: 0,    // Level 3: Tempo
            kpop: 0,    // Level 4: Melody
            indie: 0,   // Level 5: Timbre
            ppop: 0     // P-Pop genre
        };
        
        // Separate scores for options vs artists
        this.optionsScore = 0;  // Total score from question answers
        this.artistsScore = 0;  // Total score from artist selections
        
        this.loadScores();
    }
    
    // Load existing scores from localStorage
    loadScores() {
        this.genres.hipHop = parseInt(localStorage.getItem('hipHopScore') || '0');
        this.genres.rnb = parseInt(localStorage.getItem('rnbScore') || '0');
        this.genres.rock = parseInt(localStorage.getItem('rockScore') || '0');
        this.genres.kpop = parseInt(localStorage.getItem('kpopScore') || '0');
        this.genres.indie = parseInt(localStorage.getItem('indieScore') || '0');
        this.genres.ppop = parseInt(localStorage.getItem('ppopScore') || '0');
        
        // Load separate scores
        this.optionsScore = parseInt(localStorage.getItem('optionsScore') || '0');
        this.artistsScore = parseInt(localStorage.getItem('artistsScore') || '0');
    }
    
    // Save scores to localStorage
    saveScores() {
        localStorage.setItem('hipHopScore', this.genres.hipHop.toString());
        localStorage.setItem('rnbScore', this.genres.rnb.toString());
        localStorage.setItem('rockScore', this.genres.rock.toString());
        localStorage.setItem('kpopScore', this.genres.kpop.toString());
        localStorage.setItem('indieScore', this.genres.indie.toString());
        localStorage.setItem('ppopScore', this.genres.ppop.toString());
        localStorage.setItem('optionsScore', this.optionsScore.toString());
        localStorage.setItem('artistsScore', this.artistsScore.toString());
    }
    
    // Add points based on answer type and selected artist
    addPoints(level, answerType, selectedArtist = null) {
        let points = 0;
        
        // Score based on answer type (1 point for genre-specific answers)
        if (answerType && answerType !== 'both' && answerType !== 'others') {
            const genreForLevel = this.getGenreForLevel(level);
            if (genreForLevel) {
                this.genres[genreForLevel] += 1;
                this.optionsScore += 1;  // Track options score separately
                points += 1;
            }
        }
        
        // Score based on selected artist (2 points)
        if (selectedArtist) {
            const artistGenre = getArtistGenre(selectedArtist);
            if (artistGenre && this.genres[artistGenre] !== undefined) {
                this.genres[artistGenre] += 2;
                this.artistsScore += 2;  // Track artists score separately
                points += 2;
            }
        }
        
        this.saveScores();
        console.log(`Level ${level} - Answer: ${answerType}, Artist: ${selectedArtist}, Points: ${points}`);
        console.log('Current scores:', this.genres);
        console.log('Options vs Artists scores:', { options: this.optionsScore, artists: this.artistsScore });
    }
    
    // Get genre for a specific level
    getGenreForLevel(level) {
        const levelGenreMap = {
            1: 'hipHop',
            2: 'rnb', 
            3: 'rock',
            4: 'kpop',
            5: 'indie'
        };
        return levelGenreMap[level] || null;
    }
    
    // Get current scores
    getScores() {
        return { 
            ...this.genres,
            options: this.optionsScore,
            artists: this.artistsScore
        };
    }
    
    // Get winning genre
    getWinningGenre() {
        let maxScore = -1;
        let winningGenre = null;
        
        for (const [genre, score] of Object.entries(this.genres)) {
            if (score > maxScore) {
                maxScore = score;
                winningGenre = genre;
            }
        }
        
        // If all scores are 0 or equal, return null to indicate no clear preference
        if (maxScore === 0) {
            winningGenre = null;
        }
        
        return winningGenre;
    }
    
    // Reset all scores
    resetScores() {
        this.genres = {
            hipHop: 0,
            rnb: 0,
            rock: 0,
            kpop: 0,
            indie: 0,
            ppop: 0
        };
        this.optionsScore = 0;
        this.artistsScore = 0;
        this.saveScores();
    }
    
    // Check if all levels are completed
    areAllLevelsCompleted() {
        return localStorage.getItem('level1Completed') === 'true' &&
               localStorage.getItem('level2Completed') === 'true' &&
               localStorage.getItem('level3Completed') === 'true' &&
               localStorage.getItem('level4Completed') === 'true' &&
               localStorage.getItem('level5Completed') === 'true';
    }
}
// Global scoring instance
const genreScoring = new GenreScoring();

// Function to get artist genre based on your reference list
function getArtistGenre(artistName) {
    const hipHopArtists = [
        "travisscott", "shanti", "liluzivert", "drake", "asaprocky", 
        "postmalone", "doja", "aljames", "hev", "tyler", 
        "bryson", "loonie", "kiyo"
    ];
    
    const rnbArtists = [
        "brentfaiyaz", "neyo", "moiradelatorre", "danielcaesar", "jcole", 
        "giveon", "partynextdoor", "niki", "theweeknd", "her", "denise", "khelani", "adie", 
        "frank", "sunkissed", "carlamorrison", "gloc9"
    ];
    
    const rockArtists = [
        "4ofspades", "linkin", "thekillers", "benben", "decavenue", 
        "nirvana", "parokya", "udd", "eraserheads", "kamikazee", 
        "cupofjoe", "thescript", "paramore", "imagine", "metallica", "muse"
    ];
    
    const kpopArtists = [
        "blackpink", "itzy", "mamamoo", "redvelvet", "ateez", 
        "iu", "txt", "enhypen", "newjeans", "straykids", "cortis"
    ];
    
    const ppopArtists = [
        "bini", "sb19", "alamat", "bgyo",
        "BINI", "SB19", "Alamat", "BGYO",
        "Parokya Ni Edgar"
    ];
    
    const indieArtists = [
        "clairo", "theridleys", "girlinred", "rexorange", "phoebe", 
        "arctic", "cas", "unique", "joji", "radiohead", 
        "zild", "the1975", "mac", "hatchie", "sugar"
    ];
    
    if (hipHopArtists.includes(artistName)) return 'hipHop';
    if (rnbArtists.includes(artistName)) return 'rnb';
    if (rockArtists.includes(artistName)) return 'rock';
    if (kpopArtists.includes(artistName)) return 'kpop';
    if (ppopArtists.includes(artistName)) return 'ppop'; // P-Pop is now its own genre
    if (indieArtists.includes(artistName)) return 'indie';
    
    return null; // Unknown artist
}

// Helper function to determine answer type from answer text
function determineAnswerType(answer, level) {
    const answerLower = answer.toLowerCase();
    
    // Level 1 (Beat) - Hip-Hop
    if (level === 1) {
        if (answerLower.includes('strong beats') || answerLower.includes('the beat') || answerLower.includes('yes, most')) {
            return 'strong';
        } else if (answerLower.includes('softer beats') || answerLower.includes('the lyrics') || answerLower.includes('not really')) {
            return 'soft';
        } else if (answerLower.includes('both') || answerLower.includes('both equally') || answerLower.includes('sometimes') || answerLower.includes('no preference')) {
            return 'both';
        }
    }
    
    // Level 2 (Rhythm) - R&B
    if (level === 2) {
        if (answerLower.includes('lively') || answerLower.includes('playful') || answerLower.includes('energetic songs') || answerLower.includes('makes me want to move')) {
            return 'noticeable';
        } else if (answerLower.includes('smooth and chill') || answerLower.includes('slow songs') || answerLower.includes('emotional') || answerLower.includes("i don't listen when relaxing")) {
            return 'soft';
        } else if (answerLower.includes('both') || answerLower.includes('depends on my mood') || answerLower.includes('mood')) {
            return 'both';
        }
    }
    
    // Level 3 (Tempo) - Rock
    if (level === 3) {
        if (answerLower.includes('fast and energetic') || answerLower.includes('fast songs') || answerLower.includes('super energetic')) {
            return 'energetic';
        } else if (answerLower.includes('slow and calming') || answerLower.includes('slow songs') || answerLower.includes('steady pace') || answerLower.includes("i don't listen to music when i'm sad")) {
            return 'calm';
        } else if (answerLower.includes('both') || answerLower.includes('no preference')) {
            return 'both';
        }
    }
    
    // Level 4 (Melody) - K-Pop
    if (level === 4) {
        if (answerLower.includes('catchy and easy to follow') || answerLower.includes('fun and playful') || answerLower.includes('the melody')) {
            return 'energetic';
        } else if (answerLower.includes('emotional and deep') || answerLower.includes('dramatic') || answerLower.includes('the lyrics')) {
            return 'emotional';
        } else if (answerLower.includes('both')) {
            return 'both';
        }
    }
    
    // Level 5 (Timbre) - Indie/Lo-fi
    if (level === 5) {
        if (answerLower.includes('bright and playful') || answerLower.includes('bright and playful sounds') || answerLower.includes('energetic guitar') || answerLower.includes('deep emotional voices')) {
            return 'noticeable';
        } else if (answerLower.includes('soft and dreamy') || answerLower.includes('soft and dreamy sounds') || answerLower.includes('mellow background') || answerLower.includes('soft calm voices')) {
            return 'calm';
        } else if (answerLower.includes('both') || answerLower.includes('depends on mood')) {
            return 'both';
        }
    }
    
    // Default to 'both' if no match
    return 'both';
}

// Function to check if should go to results
function checkAndGoToResults(currentLevel = null) {
    // If currentLevel is provided, only check if all previous levels are completed
    if (currentLevel) {
        const levelsToCheck = [];
        for (let i = 1; i <= currentLevel; i++) {
            levelsToCheck.push(localStorage.getItem(`level${i}Completed`) === 'true');
        }
        
        // Debug localStorage values
        console.log("LocalStorage values:");
        for (let i = 1; i <= 5; i++) {
            console.log(`Level ${i} completed:`, localStorage.getItem(`level${i}Completed`));
        }
        
        // Only go to results if all 5 levels are completed
        const allCompleted = genreScoring.areAllLevelsCompleted();
        console.log("areAllLevelsCompleted() result:", allCompleted);
        
        if (allCompleted) {
            return true;
        }
        return false;
    }
    
    // Original behavior if no currentLevel provided
    if (genreScoring.areAllLevelsCompleted()) {
        return true;
    }
    return false;
}

// Function to clear all level completion flags (for testing)
function clearAllLevelCompletion() {
    for (let i = 1; i <= 5; i++) {
        localStorage.removeItem(`level${i}Completed`);
    }
    console.log('All level completion flags cleared');
}

// Genre-based artist selection based on answers
function getArtistsBasedOnAnswers(level, playerAnswers) {
    console.log(`Level ${level} - Getting artists based on answer genres`);
    
    // Genre mappings for each level and answer
    const genreMappings = {
        1: {
            "Strong beats": ["hipHop", "rock"],
            "Softer beats": ["rnb", "indie"],
            "No preference": ["kpop"],
            "The beat": ["hipHop", "kpop"],
            "The lyrics": ["indie", "rock"],
            "Both equally": ["rnb"],
            "Yes, most of the time": ["hipHop", "kpop"],
            "Sometimes": ["rnb"],
            "Not really": ["indie"]
        },
        2: {
            "Smooth and chill": ["rnb", "indie"],
            "Lively and playful": ["kpop"],
            "Depends on mood": ["hipHop"],
            "Slow songs": ["rnb", "indie"],
            "Energetic songs": ["rock"],
            "I don't listen when relaxing": ["hipHop"],
            "Emotional": ["indie", "rnb"],
            "Makes me want to move": ["kpop", "hipHop"],
            "Both": ["rock"]
        },
        3: {
            "Fast and energetic": ["rock", "kpop"],
            "Slow and calming": ["rnb", "indie"],
            "No preference": ["hipHop"],
            "Slow songs": ["indie"],
            "Fast songs": ["rock", "hipHop"],
            "I don't listen when sad": ["rnb"],
            "Super energetic": ["rock", "kpop"],
            "Steady pace": ["hipHop"],
            "Both": ["rnb"]
        },
        4: {
            "Catchy and easy to follow": ["kpop"],
            "Emotional and deep": ["indie", "rnb"],
            "Both": ["rock"],
            "Fun and playful": ["kpop"],
            "Dramatic": ["rock"],
            "Both": ["hipHop"],
            "The melody": ["kpop", "indie"],
            "The lyrics": ["hipHop", "rock"],
            "Both": ["rnb"]
        },
        5: {
            "Soft and dreamy": ["indie", "rnb"],
            "Bright and playful": ["kpop"],
            "Both": ["hipHop"],
            "Mellow background": ["indie"],
            "Energetic guitar": ["rock"],
            "Depends on mood": ["rnb"],
            "Soft calm voices": ["indie", "rnb"],
            "Deep emotional voices": ["rock"],
            "Both": ["hipHop", "kpop"]
        }
    };
    
    // All artists by genre (from scoring progress file)
    const artistsByGenre = {
        hipHop: ["travisscott", "shanti", "liluzivert", "drake", "asaprocky", "postmalone", "doja", "aljames", "hev", "tyler", "bryson", "loonie", "kiyo"],
        rnb: ["brentfaiyaz", "neyo", "moiradelatorre", "danielcaesar", "jcole", "giveon", "partynextdoor", "niki", "theweeknd", "her", "denise", "khelani", "adie", "frank", "sunkissed", "carlamorrison", "gloc9"],
        rock: ["4ofspades", "linkin", "thekillers", "benben", "decavenue", "nirvana", "parokya", "udd", "eraserheads", "kamikazee", "cupofjoe", "thescript", "paramore", "imagine", "metallica", "muse"],
        kpop: ["blackpink", "itzy", "mamamoo", "redvelvet", "ateez", "iu", "txt", "enhypen", "newjeans", "straykids", "cortis", "bini", "sb19", "alamat", "bgyo"],
        indie: ["clairo", "theridleys", "girlinred", "rexorange", "phoebe", "arctic", "cas", "unique", "joji", "radiohead", "zild", "the1975", "mac", "hatchie", "sugar"]
    };
    
    // Level-specific artist pools (only artists that exist in each level's HTML)
    const levelArtistPools = {
        1: ["4ofspades", "blackpink", "brentfaiyaz", "clairo", "travisscott", "bini", "neyo", "linkin", "shanti", "theridleys", "girlinred", "itzy", "liluzivert", "moiradelatorre", "thekillers"],
        2: ["benben", "danielcaesar", "drake", "rexorange", "sb19", "asaprocky", "decavenue", "jcole", "mamamoo", "phoebe", "arctic", "giveon", "nirvana", "postmalone", "redvelvet"],
        3: ["alamat", "cas", "doja", "parokya", "partynextdoor", "aljames", "ateez", "niki", "udd", "unique", "eraserheads", "hev", "iu", "joji", "theweeknd"],
        4: ["carla", "her", "kamikazee", "lilwayne", "txt", "cupofjoe", "denise", "enhypen", "tyler", "zild", "bgyo", "bryson", "khelani", "the1975", "thescript"],
        5: ["adie", "loonie", "mac", "newjeans", "paramore", "frank", "gloc9", "hatchie", "imagine", "straykids", "kiyo", "metallica", "muse", "sugar", "sunkissed"]
    };
    
    // Collect genres from player answers
    let targetGenres = [];
    const levelMappings = genreMappings[level];
    
    playerAnswers.forEach(answer => {
        if (answer && answer !== "Others" && levelMappings[answer]) {
            targetGenres.push(...levelMappings[answer]);
        }
    });
    
    // Remove duplicates
    targetGenres = [...new Set(targetGenres)];
    console.log(`Level ${level} - Target genres from answers:`, targetGenres);
    
    // Get artists from target genres
    let artistPool = [];
    targetGenres.forEach(genre => {
        if (artistsByGenre[genre]) {
            artistPool.push(...artistsByGenre[genre]);
        }
    });
    
    // Filter to only include artists that exist in this level
    const levelArtists = levelArtistPools[level];
    const filteredArtists = artistPool.filter(artist => levelArtists.includes(artist));
    
    console.log(`Level ${level} - Artists from genres:`, artistPool);
    console.log(`Level ${level} - Available in level:`, levelArtists);
    console.log(`Level ${level} - Filtered artists:`, filteredArtists);
    
    // If no artists found after filtering, fall back to random level artists
    let finalArtists = filteredArtists;
    if (filteredArtists.length === 0) {
        console.log(`Level ${level} - No genre artists found, using random level artists`);
        finalArtists = levelArtists.sort(() => Math.random() - 0.5).slice(0, 5);
    } else {
        // Remove duplicates and shuffle
        finalArtists = [...new Set(filteredArtists)].sort(() => Math.random() - 0.5).slice(0, 5);
    }
    
    console.log(`Level ${level} - Final artists:`, finalArtists);
    return finalArtists;
}

// Function to clear all game data (for fresh start)
function clearAllGameData() {
    clearAllLevelCompletion();
    genreScoring.resetScores();
    localStorage.removeItem('selectedArtistLevel1');
    localStorage.removeItem('selectedArtistLevel2');
    localStorage.removeItem('selectedArtistLevel3');
    localStorage.removeItem('selectedArtistLevel4');
    localStorage.removeItem('selectedArtistLevel5');
    console.log('All game data cleared');
}