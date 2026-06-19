/**
 * China Map Game - UI Manager
 * Handles all DOM updates, Modals, and Toasts.
 */

class UI {
    constructor() {
        this.els = {
            score: document.getElementById('score'),
            timer: document.getElementById('timer'),
            mode: document.getElementById('mode-display'),
            timerContainer: document.getElementById('timer-container'),
            targetContainer: document.getElementById('target-container'),
            targetCity: document.getElementById('target-city'),
            streakContainer: document.getElementById('streak-container'),
            streak: document.getElementById('streak'),
            modalOverlay: document.getElementById('modal-overlay'),
            modalContent: document.getElementById('modal-content'),
            toastContainer: document.getElementById('toast-container')
        };

        this.defaultCityImage = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MDAgNDUwIj4KICA8cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjQ1MCIgZmlsbD0iIzFlMjkzYiIvPgogIDxjaXJjbGUgY3g9IjY1MCIgY3k9IjEwMCIgcj0iNDAiIGZpbGw9IiNmYmJmMjQiIG9wYWNpdHk9IjAuMyIvPgogIDxjaXJjbGUgY3g9IjY1MCIgY3k9IjEwMCIgcj0iMjUiIGZpbGw9IiNmYmJmMjQiIG9wYWNpdHk9IjAuNiIvPgogIDxwYXRoIGQ9Ik0wLDMyMCBMMTAwLDI4MCBMMTgwLDMxMCBMMjgwLDI0MCBMMzgwLDI5MCBMNDgwLDIzMCBMNTgwLDI3MCBMNjgwLDIyMCBMODAwLDI2MCBMODAwLDQ1MCBMMCw0NTAgWiIgZmlsbD0iIzMzNDE1NSIvPgogIDxwYXRoIGQ9Ik0wLDM2MCBMMTIwLDMzMCBMMjIwLDM3MCBMMzIwLDMyMCBMNDIwLDM2MCBMNTIwLDMxMCBMNjIwLDM1MCBMNzIwLDMwMCBMODAwLDMzMCBMODAwLDQ1MCBMMCw0NTAgWiIgZmlsbD0iIzQ3NTU2OSIvPgogIDxnIGZpbGw9IiM2NDc0OGIiPgogICAgPHJlY3QgeD0iMTgwIiB5PSIyNjAiIHdpZHRoPSI1MCIgaGVpZ2h0PSIxMDAiIHJ4PSIyIi8+CiAgICA8cmVjdCB4PSIyNDAiIHk9IjIzMCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjEzMCIgcng9IjIiLz4KICAgIDxyZWN0IHg9IjI5MCIgeT0iMjUwIiB3aWR0aD0iNTUiIGhlaWdodD0iMTEwIiByeD0iMiIvPgogICAgPHJlY3QgeD0iMzU1IiB5PSIyMjAiIHdpZHRoPSI0NSIgaGVpZ2h0PSIxNDAiIHJ4PSIyIi8+CiAgICA8cmVjdCB4PSI0MTAiIHk9IjI0MCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjEyMCIgcng9IjIiLz4KICAgIDxyZWN0IHg9IjQ3MCIgeT0iMjEwIiB3aWR0aD0iNDAiIGhlaWdodD0iMTUwIiByeD0iMiIvPgogICAgPHJlY3QgeD0iNTIwIiB5PSIyNDUiIHdpZHRoPSI1NSIgaGVpZ2h0PSIxMTUiIHJ4PSIyIi8+CiAgPC9nPgogIDxnIGZpbGw9IiM0NzU1NjkiPgogICAgPHBvbHlnb24gcG9pbnRzPSIxODAsMjYwIDIwNSwyMjAgMjMwLDI2MCIvPgogICAgPHBvbHlnb24gcG9pbnRzPSIyNDAsMjMwIDI2MCwxOTAgMjgwLDIzMCIvPgogICAgPHBvbHlnb24gcG9pbnRzPSIyOTAsMjUwIDMxNywyMDUgMzQ1LDI1MCIvPgogICAgPHBvbHlnb24gcG9pbnRzPSIzNTUsMjIwIDM3NywxODAgNDAwLDIyMCIvPgogICAgPHBvbHlnb24gcG9pbnRzPSI0MTAsMjQwIDQzNSwxOTUgNDYwLDI0MCIvPgogICAgPHBvbHlnb24gcG9pbnRzPSI0NzAsMjEwIDQ5MCwxNzAgNTEwLDIxMCIvPgogICAgPHBvbHlnb24gcG9pbnRzPSI1MjAsMjQ1IDU0NywyMDAgNTc1LDI0NSIvPgogIDwvZz4KPC9zdmc+';
        
        this.closeModal = this.closeModal.bind(this);
        document.getElementById('modal-close').addEventListener('click', this.closeModal);
        this.els.modalOverlay.addEventListener('click', (e) => {
            if (e.target === this.els.modalOverlay) this.closeModal();
        });
    }

    updateScore(score) {
        if (this.els.score) {
            this.els.score.textContent = score;
        }
    }

    updateTimer(time) {
        if (this.els.timer) {
            this.els.timer.textContent = time;
            if (time <= 10) {
                this.els.timer.parentElement.classList.add('urgent');
            } else {
                this.els.timer.parentElement.classList.remove('urgent');
            }
        }
    }

    updateMode(modeName) {
        if (this.els.mode) {
            this.els.mode.textContent = modeName;
        }
    }

    showTimer() {
        if (this.els.timerContainer) {
            this.els.timerContainer.style.display = 'flex';
        }
    }

    hideTimer() {
        if (this.els.timerContainer) {
            this.els.timerContainer.style.display = 'none';
        }
    }

    updateTarget(cityName) {
        if (this.els.targetCity) {
            this.els.targetCity.textContent = cityName;
        }
    }

    showTarget() {
        if (this.els.targetContainer) {
            this.els.targetContainer.style.display = 'flex';
        }
    }

    hideTarget() {
        if (this.els.targetContainer) {
            this.els.targetContainer.style.display = 'none';
        }
    }

    // 连击相关方法
    updateStreak(streak) {
        if (this.els.streak) {
            this.els.streak.textContent = streak;
            // 连击高时添加动画效果
            if (streak >= 3) {
                this.els.streakContainer?.classList.add('hot');
            } else {
                this.els.streakContainer?.classList.remove('hot');
            }
        }
    }

    showStreak() {
        if (this.els.streakContainer) {
            this.els.streakContainer.style.display = 'flex';
        }
    }

    hideStreak() {
        if (this.els.streakContainer) {
            this.els.streakContainer.style.display = 'none';
        }
    }

    showScore() {
        if (this.els.score) {
            this.els.score.parentElement.style.display = 'flex';
        }
    }

    hideScore() {
        if (this.els.score) {
            this.els.score.parentElement.style.display = 'none';
        }
    }

    showCityPopup(city) {
        const cityImage = city.image || this.defaultCityImage;
        const content = `
            <div class="city-popup">
                <div class="city-image-container">
                    <div class="city-image-placeholder">
                        <svg class="placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <circle cx="8.5" cy="8.5" r="1.5"></circle>
                            <polyline points="21 15 16 10 5 21"></polyline>
                        </svg>
                    </div>
                    <img 
                        class="city-image" 
                        src="${cityImage}" 
                        alt="${city.name}"
                        onload="this.parentElement.classList.add('loaded')"
                        onerror="this.onerror=null; this.src='${this.defaultCityImage}'; this.parentElement.classList.add('loaded', 'fallback');"
                    />
                </div>
                <h2>${city.name}</h2>
                <div class="city-meta">
                    <p><strong>人口:</strong> ${city.population}</p>
                    <p><strong>坐标:</strong> ${city.lat.toFixed(2)}, ${city.lng.toFixed(2)}</p>
                </div>
                <div class="city-desc">
                    <p>${city.desc}</p>
                </div>
                <div class="city-history">
                    <h3>历史文化</h3>
                    <p>${city.history}</p>
                </div>
            </div>
        `;
        this.openModal(content);
    }

    showAchievement(ach) {
        this.showToast(`
            <div class="achievement-toast">
                <span class="icon">${ach.icon}</span>
                <div class="text">
                    <h4>解锁成就: ${ach.title}</h4>
                    <p>${ach.desc}</p>
                </div>
            </div>
        `, "achievement");
    }

    // 显示成就列表
    showAchievementsList(achievements) {
        const allAchievements = achievements.getAllAchievements();
        const stats = achievements.getStats();
        
        const achievementCards = allAchievements.map(ach => {
            const statusClass = ach.unlocked ? 'unlocked' : 'locked';
            const progressBar = !ach.unlocked ? `
                <div class="achievement-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${ach.progress.percentage}%"></div>
                    </div>
                    <span class="progress-text">${ach.progress.current}/${ach.progress.target}</span>
                </div>
            ` : '';
            
            return `
                <div class="achievement-card ${statusClass}">
                    <div class="achievement-icon">${ach.icon}</div>
                    <div class="achievement-info">
                        <h4>${ach.title}</h4>
                        <p>${ach.desc}</p>
                        ${progressBar}
                    </div>
                    <div class="achievement-status">
                        ${ach.unlocked ? '✓' : '🔒'}
                    </div>
                </div>
            `;
        }).join('');

        const content = `
            <div class="achievements-modal">
                <h2>🏆 成就系统</h2>
                <div class="achievements-stats">
                    <div class="stat-item">
                        <span class="stat-value">${stats.unlockedCount}/${stats.totalAchievements}</span>
                        <span class="stat-label">已解锁</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${stats.discoveredCount}</span>
                        <span class="stat-label">识别城市</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${stats.bestScore}</span>
                        <span class="stat-label">最高分</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${stats.totalScore}</span>
                        <span class="stat-label">累计总分</span>
                    </div>
                </div>
                <div class="achievements-list">
                    ${achievementCards}
                </div>
            </div>
        `;
        this.openModal(content);
    }

    showGameOver(score, clearedAll, maxStreak = 0) {
        const title = clearedAll ? "挑战通关! 🏆" : "时间到! ⏰";
        const streakInfo = maxStreak > 0 ? `<p class="streak-info">最高连击: <span>${maxStreak}</span></p>` : '';
        const content = `
            <div class="game-over">
                <h2>${title}</h2>
                <div class="final-score">最终得分: <span>${score}</span></div>
                ${streakInfo}
                <p>${clearedAll ? "你真是个地理天才！" : "再接再厉，挑战更高分！"}</p>
                <div class="game-over-buttons">
                    <button class="btn-primary" onclick="window.ui.closeModal(); document.getElementById('btn-challenge').click()">再玩一次</button>
                    <button class="btn-secondary" onclick="window.ui.closeModal(); document.getElementById('btn-explore').click()">返回探索</button>
                </div>
            </div>
        `;
        this.openModal(content);
    }
    
    // Type: info, success, error, achievement
    showToast(html, type = "info") {
        if (!this.els.toastContainer) return;
        
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = html;
        
        this.els.toastContainer.appendChild(toast);
        
        // Animation in
        setTimeout(() => toast.classList.add('show'), 10);
        
        // Remove after 3s
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    openModal(htmlContent) {
        if (this.els.modalContent && this.els.modalOverlay) {
            this.els.modalContent.innerHTML = htmlContent;
            this.els.modalOverlay.classList.add('active');
        }
    }

    closeModal() {
        if (this.els.modalOverlay) {
            this.els.modalOverlay.classList.remove('active');
        }
    }
}

window.UI = UI;
