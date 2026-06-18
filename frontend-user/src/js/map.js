/**
 * China Map Game - Map Logic
 * Handles Leaflet map initialization, tile layers, and marker interactions.
 */

class GameMap {
    constructor(containerId, onCityClick, onError) {
        this.containerId = containerId;
        this.onCityClick = onCityClick;
        this.onError = onError || ((msg) => console.error(msg));
        this.map = null;
        this.markers = [];
        this.targetCityMarker = null;
        this.isMapReady = false;
        this.tileLoadFailed = false;
        
        this.initMap();
    }

    initMap() {
        try {
            // 检查容器是否存在
            const container = document.getElementById(this.containerId);
            if (!container) {
                throw new Error(`地图容器 "${this.containerId}" 不存在`);
            }

            // Initialize Leaflet Map centered on China
            this.map = L.map(this.containerId, {
                center: [35.8617, 104.1954],
                zoom: 4,
                minZoom: 3,
                maxZoom: 10,
                zoomControl: false,
                attributionControl: false
            });

            // 主瓦片图层
            const mainTileLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}', {
                attribution: 'Tiles &copy; Esri &mdash; Source: US National Park Service',
                maxZoom: 8
            });

            // 备用瓦片图层（OpenStreetMap）
            const fallbackTileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors',
                maxZoom: 19
            });

            // 监听瓦片加载错误
            mainTileLayer.on('tileerror', (error) => {
                if (!this.tileLoadFailed) {
                    this.tileLoadFailed = true;
                    console.warn('主瓦片图层加载失败，切换到备用图层');
                    this.map.removeLayer(mainTileLayer);
                    fallbackTileLayer.addTo(this.map);
                    this.onError('地图加载出现问题，已切换到备用地图');
                }
            });

            // 监听地图加载完成
            this.map.on('load', () => {
                this.isMapReady = true;
            });

            mainTileLayer.addTo(this.map);
            this.isMapReady = true;

            // Handle map clicks
            this.map.on('click', (e) => {
               // If we want gameplay where user clicks ANYWHERE on map to guess:
               // this.onCityClick(e.latlng);
            });
        } catch (error) {
            this.onError(`地图初始化失败: ${error.message}`);
            console.error('地图初始化错误:', error);
        }
    }

    // Standard Mode: Show all cities as clickable markers? 
    // Prompt: "Then out of prefecture-level cities, let user click". 
    // Interpretation A: Game says "Find Beijing", user clicks Beijing marker.
    // Interpretation B: Map has NO markers, user clicks approximate location.
    // Prompt says: "Challenge mode... random markers appear... user must click them".
    // This implies in Challenge mode markers ARE visible. 
    // What about Normal mode? "Out of prefecture-level cities, let user click". 
    // Let's assume markers are distinct for better UX, or invisible tap zones?
    // "Click a city" -> "Popup shows detailed info". This implies markers are there to be clicked.
    // So: Normal Mode -> Show All Markers. Click -> Info Popup.
    // Challenge Mode -> Show N Random Markers. Game says "Find Shanghai". User clicks Shanghai marker.
    
    renderMarkers(cities, mode = 'normal') {
        this.clearMarkers();

        cities.forEach(city => {
            const marker = L.circleMarker([city.lat, city.lng], {
                radius: 8,
                fillColor: "#ffbd03", // Gold
                color: "#fff",
                weight: 2,
                opacity: 1,
                fillOpacity: 0.8
            });
            
            // Interaction
            marker.on('click', () => {
                this.onCityClick(city, marker);
            });

            // Only show tooltip in Normal Mode to prevent cheating in Challenge Mode
            if (mode !== 'challenge') {
                marker.bindTooltip(city.name, {
                    permanent: false, 
                    direction: 'top',
                    className: 'city-tooltip' // Custom CSS
                });
            }

            marker.addTo(this.map);
            this.markers.push(marker);
        });
    }

    clearMarkers() {
        this.markers.forEach(marker => this.map.removeLayer(marker));
        this.markers = [];
    }

    // Zooms to a specific city
    flyTo(lat, lng) {
        this.map.flyTo([lat, lng], 8, {
            animate: true,
            duration: 1.5
        });
    }

    resetView() {
        this.map.flyTo([35.8617, 104.1954], 4);
    }
}

window.GameMap = GameMap;
