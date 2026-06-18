/**
 * China Map Game - Main Entry
 * Initializes Map, UI, Achievements, and Game Loop.
 */

/**
 * 验证城市数据完整性
 * @param {Array} data - 城市数据数组
 * @returns {Object} - {valid: boolean, errors: string[], cleanedData: Array}
 */
function validateCityData(data) {
    const errors = [];
    const cleanedData = [];
    const seenNames = new Set();
    const requiredFields = ['name', 'pinyin', 'lat', 'lng', 'population', 'desc', 'history'];

    if (!Array.isArray(data)) {
        return { valid: false, errors: ['城市数据不是有效的数组'], cleanedData: [] };
    }

    if (data.length === 0) {
        return { valid: false, errors: ['城市数据为空'], cleanedData: [] };
    }

    data.forEach((city, index) => {
        const cityErrors = [];

        // 检查必要字段
        requiredFields.forEach(field => {
            if (city[field] === undefined || city[field] === null) {
                cityErrors.push(`缺少字段 "${field}"`);
            }
        });

        // 检查坐标有效性
        if (typeof city.lat === 'number' && (city.lat < -90 || city.lat > 90)) {
            cityErrors.push(`纬度值无效: ${city.lat}`);
        }
        if (typeof city.lng === 'number' && (city.lng < -180 || city.lng > 180)) {
            cityErrors.push(`经度值无效: ${city.lng}`);
        }

        // 检查重复数据
        if (city.name && seenNames.has(city.name)) {
            cityErrors.push(`城市名称重复: ${city.name}`);
        } else if (city.name) {
            seenNames.add(city.name);
            // 只添加有效且不重复的数据
            if (cityErrors.length === 0) {
                cleanedData.push(city);
            }
        }

        if (cityErrors.length > 0) {
            errors.push(`第 ${index + 1} 条数据 (${city.name || '未知'}): ${cityErrors.join(', ')}`);
        }
    });

    return {
        valid: errors.length === 0,
        errors,
        cleanedData: cleanedData.length > 0 ? cleanedData : data.filter((c, i, arr) => 
            arr.findIndex(x => x.name === c.name) === i
        )
    };
}

/**
 * 显示错误信息
 * @param {UI} ui - UI实例
 * @param {string} message - 错误信息
 */
function showError(ui, message) {
    if (ui && ui.showToast) {
        ui.showToast(message, 'error');
    } else {
        console.error(message);
        alert(message);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    try {
        // 1. Init UI
        const ui = new window.UI();
        window.ui = ui;
        
        // 2. 验证城市数据
        if (!window.cityData) {
            showError(ui, '城市数据加载失败，请刷新页面重试');
            return;
        }

        const validation = validateCityData(window.cityData);
        if (!validation.valid) {
            console.warn('城市数据存在问题:', validation.errors);
            // 使用清理后的数据继续运行
            window.cityData = validation.cleanedData;
            if (validation.cleanedData.length === 0) {
                showError(ui, '城市数据无效，游戏无法启动');
                return;
            }
            ui.showToast(`数据已自动修复，移除了 ${validation.errors.length} 条问题数据`, 'info');
        }

        // 3. Init Achievements
        const achievements = new window.Achievements(ui);
        window.achievements = achievements;
        
        // 4. 错误处理回调
        const onMapError = (message) => {
            ui.showToast(message, 'error');
        };

        // 5. Defines callback for map clicks
        const onCityClick = (city, marker) => {
            if (window.game) {
                window.game.handleCityClick(city, marker);
            }
        };

        // 6. Init Map with error handler
        const map = new window.GameMap('map-container', onCityClick, onMapError);

        // 检查地图是否初始化成功
        if (!map.isMapReady) {
            showError(ui, '地图初始化失败，请检查网络连接');
            return;
        }

        // 7. Init Game
        window.game = new window.Game(map, ui, achievements);

        // 8. Bind Global Controls
        const btnExplore = document.getElementById('btn-explore');
        const btnChallenge = document.getElementById('btn-challenge');
        const btnAchievements = document.getElementById('btn-achievements');

        if (!btnExplore || !btnChallenge) {
            showError(ui, '游戏控件加载失败');
            return;
        }

        const updateButtonState = (mode) => {
            if (mode === 'explore') {
                btnExplore.classList.add('active');
                btnChallenge.classList.remove('active');
            } else {
                btnExplore.classList.remove('active');
                btnChallenge.classList.add('active');
            }
        };

        btnExplore.addEventListener('click', () => {
            window.game.startNormalMode();
            updateButtonState('explore');
            ui.closeModal();
        });

        btnChallenge.addEventListener('click', () => {
            window.game.startChallengeMode();
            updateButtonState('challenge');
            ui.closeModal();
        });

        // 成就按钮事件
        if (btnAchievements) {
            btnAchievements.addEventListener('click', () => {
                ui.showAchievementsList(achievements);
            });
        }

        // Start with Normal Mode
        window.game.startNormalMode();

    } catch (error) {
        console.error('游戏初始化失败:', error);
        const errorMsg = `游戏初始化失败: ${error.message}`;
        if (window.ui) {
            window.ui.showToast(errorMsg, 'error');
        } else {
            alert(errorMsg);
        }
    }
});

// 全局错误处理
window.onerror = function(message, source, lineno, colno, error) {
    console.error('全局错误:', { message, source, lineno, colno, error });
    if (window.ui) {
        window.ui.showToast('发生意外错误，请刷新页面重试', 'error');
    }
    return false;
};

// Promise 未捕获错误处理
window.addEventListener('unhandledrejection', function(event) {
    console.error('未处理的Promise错误:', event.reason);
    if (window.ui) {
        window.ui.showToast('发生网络或数据错误', 'error');
    }
});
