/**
 * China Map Game - Game Logic
 * Manages game state, scoring, timer, and modes (Normal/Challenge).
 */

class Game {
    constructor(map, ui, achievements) {
        this.map = map;
        this.ui = ui;
        this.achievements = achievements;
        
        this.score = 0;
        this.timer = 60;
        this.timerInterval = null;
        this.isPlayingChallenge = false;
        
        this.currentTargetCity = null;
        this.challengeCities = [];
        this.usedCities = []; // 已使用过的城市
        this.currentStreak = 0; // 当前连击数
        this.maxCitiesPerRound = 20; // 每轮显示的城市数量
    }

    startNormalMode() {
        this.isPlayingChallenge = false;
        clearInterval(this.timerInterval);
        this.ui.updateMode("探索模式");
        this.ui.hideTimer();
        this.ui.hideScore();
        this.ui.hideTarget();
        this.ui.hideStreak();
        this.map.renderMarkers(window.cityData, 'normal');
    }

    startChallengeMode() {
        this.isPlayingChallenge = true;
        this.score = 0;
        this.timer = 60;
        this.currentStreak = 0;
        this.usedCities = [];
        
        this.ui.updateMode("挑战模式");
        this.ui.updateScore(this.score);
        this.ui.showScore();
        this.ui.showTimer();
        this.ui.showTarget();
        this.ui.updateStreak(0);
        this.ui.showStreak();
        
        // 选择初始城市
        this.refreshChallengeCities();
        
        this.nextChallengeRound();
        this.startTimer();
    }

    // 刷新挑战城市（当城市用完时自动补充）
    refreshChallengeCities() {
        const availableCities = window.cityData.filter(
            city => !this.usedCities.includes(city.name)
        );
        
        // 如果可用城市不足，重置已使用列表
        if (availableCities.length < this.maxCitiesPerRound) {
            this.usedCities = [];
            this.challengeCities = this.getRandomCities(this.maxCitiesPerRound);
        } else {
            const shuffled = [...availableCities].sort(() => 0.5 - Math.random());
            this.challengeCities = shuffled.slice(0, this.maxCitiesPerRound);
        }
        
        this.map.renderMarkers(this.challengeCities, 'challenge');
    }

    nextChallengeRound() {
        // 如果当前城市用完，刷新新的一批
        if (this.challengeCities.length === 0) {
            this.refreshChallengeCities();
        }

        // 从当前显示的标记中选择目标
        const randomIndex = Math.floor(Math.random() * this.challengeCities.length);
        this.currentTargetCity = this.challengeCities[randomIndex];
        
        this.ui.updateTarget(this.currentTargetCity.name);
    }

    handleCityClick(city, marker) {
        if (this.isPlayingChallenge) {
            if (this.currentTargetCity && city.name === this.currentTargetCity.name) {
                // 正确！
                this.currentStreak++;
                this.score += 10;
                
                // 连击奖励
                if (this.currentStreak >= 3) {
                    const bonus = Math.min(this.currentStreak, 5); // 最多5分额外奖励
                    this.score += bonus;
                    this.ui.showToast(`正确! +${10 + bonus}分 (${this.currentStreak}连击!)`, "success");
                } else {
                    this.ui.showToast("正确! +10分", "success");
                }
                
                this.ui.updateScore(this.score);
                this.ui.updateStreak(this.currentStreak);
                
                // 从地图移除已正确识别的标记
                this.map.map.removeLayer(marker);
                this.usedCities.push(city.name);
                this.challengeCities = this.challengeCities.filter(c => c.name !== city.name);
                
                // 检查连击成就
                this.achievements.checkStreak(this.currentStreak);

                this.nextChallengeRound();
            } else {
                // 错误！
                this.currentStreak = 0; // 重置连击
                this.score -= 5;
                if (this.score < 0) this.score = 0;
                this.ui.updateScore(this.score);
                this.ui.updateStreak(0);
                this.ui.showToast(`错误! 这是 ${city.name}`, "error");
            }
        } else {
            // 探索模式：显示城市信息
            this.ui.showCityPopup(city);
            this.achievements.incrementDiscovery();
        }
    }

    startTimer() {
        clearInterval(this.timerInterval);
        this.ui.updateTimer(this.timer);
        
        this.timerInterval = setInterval(() => {
            this.timer--;
            this.ui.updateTimer(this.timer);
            
            if (this.timer <= 0) {
                this.endChallenge(false);
            }
        }, 1000);
    }

    endChallenge(clearedAll) {
        clearInterval(this.timerInterval);
        this.isPlayingChallenge = false;
        
        // 检查挑战分数成就
        this.achievements.checkChallengeScore(this.score);
        
        this.ui.showGameOver(this.score, clearedAll, this.currentStreak);
    }

    getRandomCities(count) {
        const shuffled = [...window.cityData].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, Math.min(count, shuffled.length));
    }
}

window.Game = Game;
