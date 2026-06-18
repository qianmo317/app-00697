/**
 * China Map Game - Achievements
 * Tracks user progress and unlocks achievements.
 */

class Achievements {
    constructor(ui) {
        this.ui = ui;
        this.storageKey = 'china_map_game_progress';
        this.data = this.load();
        
        // 成就定义 - 调整目标为累计获得1000分
        this.definitions = {
            'first_glimpse': { 
                id: 'first_glimpse',
                title: "初窥门径", 
                desc: "成功识别 10 个城市", 
                icon: "👀",
                requirement: { type: 'discovery', value: 10 }
            },
            'city_expert': { 
                id: 'city_expert',
                title: "城市通", 
                desc: "成功识别 50 个城市", 
                icon: "🏙️",
                requirement: { type: 'discovery', value: 50 }
            },
            'map_master': { 
                id: 'map_master',
                title: "地图大师", 
                desc: "在挑战模式中累计获得 1000 分", 
                icon: "👑",
                requirement: { type: 'total_score', value: 1000 }
            },
            'speed_demon': {
                id: 'speed_demon',
                title: "神速",
                desc: "在挑战模式中连续答对 5 题",
                icon: "⚡",
                requirement: { type: 'streak', value: 5 }
            },
            'geography_king': {
                id: 'geography_king',
                title: "地理之王",
                desc: "在挑战模式中单次获得 200 分", 
                icon: "🏆",
                requirement: { type: 'challenge_score', value: 200 }
            }
        };
    }

    load() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            const data = stored ? JSON.parse(stored) : null;
            
            // 数据验证和默认值
            return {
                discoveredCount: data?.discoveredCount || 0,
                unlocked: Array.isArray(data?.unlocked) ? data.unlocked : [],
                bestScore: data?.bestScore || 0,
                bestStreak: data?.bestStreak || 0,
                totalScore: data?.totalScore || 0
            };
        } catch (error) {
            console.error('加载成就数据失败:', error);
            return {
                discoveredCount: 0,
                unlocked: [],
                bestScore: 0,
                bestStreak: 0,
                totalScore: 0
            };
        }
    }

    save() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.data));
        } catch (error) {
            console.error('保存成就数据失败:', error);
        }
    }

    incrementDiscovery() {
        this.data.discoveredCount++;
        this.save();
        this.checkDiscoveryMilestones();
    }

    checkDiscoveryMilestones() {
        if (this.data.discoveredCount >= 10) this.unlock('first_glimpse');
        if (this.data.discoveredCount >= 50) this.unlock('city_expert');
    }

    // 检查挑战模式分数成就
    checkChallengeScore(score) {
        // 更新最高分
        if (score > this.data.bestScore) {
            this.data.bestScore = score;
        }
        
        // 更新累计总分
        this.data.totalScore = (this.data.totalScore || 0) + score;
        this.save();

        // 检查成就
        if (this.data.totalScore >= 1000) this.unlock('map_master');
        if (score >= 200) this.unlock('geography_king');
    }

    // 检查连击成就
    checkStreak(streak) {
        if (streak > this.data.bestStreak) {
            this.data.bestStreak = streak;
            this.save();
        }
        if (streak >= 5) this.unlock('speed_demon');
    }

    unlock(id) {
        if (this.data.unlocked.includes(id)) return;
        
        const achievement = this.definitions[id];
        if (achievement) {
            this.data.unlocked.push(id);
            this.save();
            this.ui.showAchievement(achievement);
        }
    }

    getUnlocked() {
        return this.data.unlocked.map(id => this.definitions[id]).filter(Boolean);
    }

    // 获取所有成就及其状态
    getAllAchievements() {
        return Object.entries(this.definitions).map(([id, def]) => ({
            ...def,
            id,
            unlocked: this.data.unlocked.includes(id),
            progress: this.getProgress(id)
        }));
    }

    // 获取成就进度
    getProgress(id) {
        const def = this.definitions[id];
        if (!def || !def.requirement) return { current: 0, target: 0, percentage: 0 };

        let current = 0;
        const target = def.requirement.value;

        switch (def.requirement.type) {
            case 'discovery':
                current = this.data.discoveredCount;
                break;
            case 'challenge_score':
                current = this.data.bestScore;
                break;
            case 'total_score':
                current = this.data.totalScore || 0;
                break;
            case 'streak':
                current = this.data.bestStreak;
                break;
        }

        return {
            current: Math.min(current, target),
            target,
            percentage: Math.min(100, Math.round((current / target) * 100))
        };
    }

    // 获取统计数据
    getStats() {
        return {
            discoveredCount: this.data.discoveredCount,
            bestScore: this.data.bestScore,
            totalScore: this.data.totalScore || 0,
            bestStreak: this.data.bestStreak,
            unlockedCount: this.data.unlocked.length,
            totalAchievements: Object.keys(this.definitions).length
        };
    }
}

window.Achievements = Achievements;
