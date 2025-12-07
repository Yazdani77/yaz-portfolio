// ===================================
// CONFIGURATION & STATE
// ===================================
const CONFIG = {
    UPDATE_INTERVAL: 60000, // 1 minute
    CRYPTO_API: 'https://api.coingecko.com/api/v3',
    COINS_PER_PAGE: 100,
    CACHE_DURATION: 300000, // 5 minutes
};

const state = {
    allCoins: [],
    displayedCoins: [],
    currentPage: 1,
    totalPages: 1,
    currentView: 'top',
    sortBy: 'market_cap',
    perPage: 30,
    searchResults: [],
    charts: {},
    globalData: {},
    trendingCoins: [],
    lastUpdate: null,
    cache: new Map(),
    transactions: [], // On-chain transactions
    filteredTransactions: [],
};

// ===================================
// INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    createFloatingParticles();
});

async function initializeApp() {
    console.log('🚀 CryptoVault Pro initializing...');

    showLoading();

    try {
        await Promise.all([
            fetchGlobalData(),
            fetchAllCoins(),
            fetchTrendingCoins(),
        ]);

        updateDashboard();
        initializeCharts();
        startAutoUpdate();

        console.log('✅ App initialized successfully');
    } catch (error) {
        console.error('❌ Initialization error:', error);
        showError('Failed to load data. Please refresh the page.');
    }
}

function setupEventListeners() {
    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    refreshBtn?.addEventListener('click', async () => {
        refreshBtn.classList.add('loading');
        await fetchAllCoins(true); // Force refresh
        refreshBtn.classList.remove('loading');
    });

    // Search
    const searchInput = document.getElementById('coinSearch');
    searchInput?.addEventListener('input', debounce(handleSearch, 300));
    searchInput?.addEventListener('focus', () => {
        if (searchInput.value) handleSearch();
    });

    // Close search results when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-box')) {
            document.getElementById('searchResults')?.classList.remove('active');
        }
    });

    // View controls
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentView = btn.dataset.view;
            updateTopCoinsDisplay();
        });
    });

    // Filters
    document.getElementById('sortBy')?.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        updateCoinsTable();
    });

    document.getElementById('perPage')?.addEventListener('change', (e) => {
        state.perPage = parseInt(e.target.value);
        state.currentPage = 1;
        updateCoinsTable();
    });

    // Modal
    document.getElementById('modalClose')?.addEventListener('click', closeModal);
    document.getElementById('modalOverlay')?.addEventListener('click', closeModal);

    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
}

// ===================================
// DATA FETCHING
// ===================================
async function fetchGlobalData() {
    try {
        const response = await fetch(`${CONFIG.CRYPTO_API}/global`);
        const data = await response.json();
        state.globalData = data.data;

        updateGlobalStats();
    } catch (error) {
        console.error('Error fetching global data:', error);
    }
}

async function fetchAllCoins(forceRefresh = false) {
    const cacheKey = 'allCoins';
    const cached = state.cache.get(cacheKey);

    if (!forceRefresh && cached && Date.now() - cached.timestamp < CONFIG.CACHE_DURATION) {
        state.allCoins = cached.data;
        updateDashboard();
        return;
    }

    try {
        const response = await fetch(
            `${CONFIG.CRYPTO_API}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1&sparkline=true&price_change_percentage=1h,24h,7d`
        );
        const data = await response.json();

        state.allCoins = data.map(coin => ({
            ...coin,
            activity: calculateActivity(coin),
            buyingPressure: calculateBuyingPressure(coin),
        }));

        state.cache.set(cacheKey, {
            data: state.allCoins,
            timestamp: Date.now()
        });

        state.lastUpdate = new Date();
        updateDashboard();

    } catch (error) {
        console.error('Error fetching coins:', error);
        throw error;
    }
}

async function fetchTrendingCoins() {
    try {
        const response = await fetch(`${CONFIG.CRYPTO_API}/search/trending`);
        const data = await response.json();
        state.trendingCoins = data.coins.map(c => c.item);
        updateTrendingList();
    } catch (error) {
        console.error('Error fetching trending:', error);
    }
}

async function fetchCoinDetails(coinId) {
    try {
        console.log(`Fetching details for: ${coinId}`);

        // Fetch all data in parallel with individual error handling
        const detailsPromise = fetch(`${CONFIG.CRYPTO_API}/coins/${coinId}`)
            .then(r => {
                if (!r.ok) throw new Error(`Details fetch failed: ${r.status}`);
                return r.json();
            })
            .catch(err => {
                console.error(`Error fetching details for ${coinId}:`, err);
                return null;
            });

        const marketPromise = fetch(`${CONFIG.CRYPTO_API}/coins/${coinId}/market_chart?vs_currency=usd&days=30`)
            .then(r => {
                if (!r.ok) throw new Error(`Market data fetch failed: ${r.status}`);
                return r.json();
            })
            .catch(err => {
                console.error(`Error fetching market data for ${coinId}:`, err);
                return { prices: [] };
            });

        const [details, market] = await Promise.all([detailsPromise, marketPromise]);

        if (!details) {
            throw new Error('Failed to fetch coin details');
        }

        console.log(`✅ Successfully fetched data for ${coinId}`);
        return { details, market };

    } catch (error) {
        console.error(`❌ Error fetching coin details for ${coinId}:`, error);
        return null;
    }
}

// ===================================
// CALCULATIONS & ANALYTICS
// ===================================
function calculateActivity(coin) {
    // Simulate activity based on volume and price change
    const volumeScore = Math.min(coin.total_volume / 1000000000, 100);
    const changeScore = Math.abs(coin.price_change_percentage_24h || 0);
    return Math.min((volumeScore + changeScore) / 2, 100);
}

function calculateBuyingPressure(coin) {
    // Simulate buying pressure based on positive price movement and volume
    const priceChange = coin.price_change_percentage_24h || 0;
    if (priceChange > 0) {
        return Math.min((priceChange * 10 + coin.total_volume / 100000000), 100);
    }
    return Math.max(20, 50 - Math.abs(priceChange) * 5);
}

function getTopGainers(count = 5) {
    return [...state.allCoins]
        .sort((a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0))
        .slice(0, count);
}

function getTopLosers(count = 5) {
    return [...state.allCoins]
        .sort((a, b) => (a.price_change_percentage_24h || 0) - (b.price_change_percentage_24h || 0))
        .slice(0, count);
}

function getHighVolume(count = 5) {
    return [...state.allCoins]
        .sort((a, b) => b.total_volume - a.total_volume)
        .slice(0, count);
}

function getMostActive(count = 5) {
    return [...state.allCoins]
        .sort((a, b) => b.activity - a.activity)
        .slice(0, count);
}

// ===================================
// UI UPDATES
// ===================================
function updateGlobalStats() {
    const { total_market_cap, total_volume, market_cap_change_percentage_24h_usd } = state.globalData;

    document.getElementById('totalCoins').textContent = state.allCoins.length;
    document.getElementById('totalMarketCap').textContent = formatLargeNumber(total_market_cap?.usd);
    document.getElementById('totalVolume').textContent = formatLargeNumber(total_volume?.usd);
}

function updateDashboard() {
    updateGlobalStats();
    updateTopCoinsDisplay();
    updateCoinsTable();
    updateActivityCards();
    updateWhaleTracker();
    updateHeatmap(); // Add Heatmap update
    updateAISentiment(); // Add AI Sentiment update
}

// ===================================
// CRYPTO HEATMAP
// ===================================
function updateHeatmap() {
    const container = document.getElementById('cryptoHeatmap');
    if (!container || state.allCoins.length === 0) return;

    // Take top 50 coins for heatmap
    const topCoins = state.allCoins.slice(0, 50);

    container.innerHTML = topCoins.map(coin => {
        const change = coin.price_change_percentage_24h || 0;
        const intensity = Math.min(Math.abs(change) * 10, 100); // Calculate color intensity

        // Determine color based on change
        let bgColor;
        if (change >= 0) {
            bgColor = `rgba(0, 255, 157, ${0.2 + (intensity / 150)})`; // Green
        } else {
            bgColor = `rgba(255, 42, 109, ${0.2 + (intensity / 150)})`; // Red
        }

        // Dynamic font size based on market cap (simulated by rank)
        const fontSize = Math.max(0.8, 1.5 - (coin.market_cap_rank * 0.02)) + 'rem';

        return `
            <div class="heatmap-item" style="background-color: ${bgColor};" onclick="showCoinDetails('${coin.id}')">
                <div class="heatmap-symbol" style="font-size: ${fontSize}">${coin.symbol.toUpperCase()}</div>
                <div class="heatmap-change">${change >= 0 ? '+' : ''}${change.toFixed(2)}%</div>
                <div class="heatmap-price">$${formatPrice(coin.current_price)}</div>
            </div>
        `;
    }).join('');
}

// ===================================
// AI SENTIMENT & PREDICTION
// ===================================
function updateAISentiment() {
    // 1. Calculate Fear & Greed (Simulated based on market data)
    const marketChange = state.globalData?.market_cap_change_percentage_24h_usd || 0;
    const btc = state.allCoins.find(c => c.symbol === 'btc');
    const btcChange = btc?.price_change_percentage_24h || 0;

    // Base score 50 (Neutral), adjusted by market moves
    let score = 50 + (marketChange * 2) + (btcChange * 1.5);
    score = Math.max(0, Math.min(100, score)); // Clamp between 0-100

    // Update Gauge
    const gaugeFill = document.getElementById('sentimentFill');
    const sentimentValue = document.getElementById('sentimentValue');
    const sentimentLabel = document.getElementById('sentimentLabel');
    const sentimentText = document.getElementById('sentimentText');

    if (gaugeFill && sentimentValue) {
        // Rotate gauge fill (0 to 180 degrees)
        const rotation = (score / 100) * 180;
        gaugeFill.style.transform = `rotate(${rotation - 180}deg)`; // -180 to 0

        sentimentValue.textContent = Math.round(score);

        let label = 'Neutral';
        let color = 'var(--text-secondary)';

        if (score >= 75) { label = 'Extreme Greed'; color = 'var(--accent-green)'; }
        else if (score >= 60) { label = 'Greed'; color = 'var(--accent-green)'; }
        else if (score <= 25) { label = 'Extreme Fear'; color = 'var(--accent-red)'; }
        else if (score <= 40) { label = 'Fear'; color = 'var(--accent-red)'; }

        sentimentLabel.textContent = label;
        sentimentLabel.style.color = color;
        sentimentText.textContent = label.toLowerCase();
        sentimentText.style.color = color;
    }

    // 2. Generate AI Predictions
    updateAIPredictions();
}

function updateAIPredictions() {
    const container = document.getElementById('aiPredictions');
    if (!container) return;

    // Find interesting coins to predict
    const coins = state.allCoins.slice(0, 20);
    const predictions = [];

    // Generate 3 predictions
    for (let i = 0; i < 3; i++) {
        const coin = coins[Math.floor(Math.random() * coins.length)];
        const isBullish = Math.random() > 0.5;
        const confidence = Math.floor(Math.random() * 20) + 75; // 75-95%

        predictions.push({
            coin: coin,
            direction: isBullish ? 'bullish' : 'bearish',
            confidence: confidence,
            reason: isBullish ? 'Strong accumulation detected' : 'Overbought RSI divergence'
        });
    }

    container.innerHTML = predictions.map(pred => `
        <div class="prediction-item ${pred.direction}" onclick="showCoinDetails('${pred.coin.id}')">
            <div style="display: flex; align-items: center; gap: 1rem;">
                <img src="${pred.coin.image}" style="width: 32px; height: 32px; border-radius: 50%;">
                <div>
                    <div style="font-weight: 700;">${pred.coin.name}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">${pred.reason}</div>
                </div>
            </div>
            <div style="text-align: right;">
                <div style="font-weight: 700; color: ${pred.direction === 'bullish' ? 'var(--accent-green)' : 'var(--accent-red)'}">
                    ${pred.direction === 'bullish' ? 'BULLISH 🚀' : 'BEARISH 📉'}
                </div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">${pred.confidence}% Confidence</div>
            </div>
        </div>
    `).join('');
}
// ===================================
// WHALE TRACKER FUNCTIONALITY
// ===================================
function detectWhaleMovements() {
    // Detect potential whale activity based on volume spikes and price movements
    const whaleMovements = [];

    state.allCoins.forEach(coin => {
        const volumeToMarketCapRatio = coin.total_volume / coin.market_cap;
        const priceChange = Math.abs(coin.price_change_percentage_24h || 0);

        // High volume + significant price change = potential whale activity
        if (volumeToMarketCapRatio > 0.15 && priceChange > 3) {
            const isBuy = coin.price_change_percentage_24h > 0;
            const impact = calculateWhaleImpact(volumeToMarketCapRatio, priceChange);

            whaleMovements.push({
                coin: coin,
                type: isBuy ? 'buy' : 'sell',
                amount: coin.total_volume,
                impact: impact,
                timestamp: Date.now() - Math.random() * 3600000, // Random time within last hour
            });
        }
    });

    // Sort by impact and timestamp
    return whaleMovements.sort((a, b) => b.timestamp - a.timestamp).slice(0, 10);
}

function calculateWhaleImpact(volumeRatio, priceChange) {
    const score = (volumeRatio * 100) + priceChange;

    if (score > 30) return 'high';
    if (score > 15) return 'medium';
    return 'low';
}

function getWhaleBuyPressure() {
    // Coins with strong buying pressure (high volume + positive price change)
    return state.allCoins
        .filter(coin => {
            const change = coin.price_change_percentage_24h || 0;
            const volumeRatio = coin.total_volume / coin.market_cap;
            return change > 5 && volumeRatio > 0.1;
        })
        .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
        .slice(0, 5);
}

function getWhaleSellPressure() {
    // Coins with strong selling pressure (high volume + negative price change)
    return state.allCoins
        .filter(coin => {
            const change = coin.price_change_percentage_24h || 0;
            const volumeRatio = coin.total_volume / coin.market_cap;
            return change < -5 && volumeRatio > 0.1;
        })
        .sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)
        .slice(0, 5);
}

function getWhaleAccumulation() {
    // Coins showing accumulation patterns (steady growth + increasing volume)
    return state.allCoins
        .filter(coin => {
            const change24h = coin.price_change_percentage_24h || 0;
            const change7d = coin.price_change_percentage_7d_in_currency || 0;
            const volumeRatio = coin.total_volume / coin.market_cap;

            // Positive both 24h and 7d + high volume = accumulation
            return change24h > 0 && change7d > 0 && volumeRatio > 0.08;
        })
        .sort((a, b) => b.total_volume - a.total_volume)
        .slice(0, 5);
}

function updateWhaleTracker() {
    updateWhaleMovements();
    updateWhalePressure();
}

function updateWhaleMovements() {
    const movementsList = document.getElementById('whaleMovementsList');
    if (!movementsList) return;

    const movements = detectWhaleMovements();

    movementsList.innerHTML = movements.map((movement, index) => {
        const timeAgo = getTimeAgo(movement.timestamp);
        const impactClass = movement.impact;
        const impactText = movement.impact.toUpperCase();

        return `
            <div class="whale-movement ${movement.type}" style="animation-delay: ${index * 0.1}s">
                <div class="whale-movement-icon ${movement.type}">
                    ${movement.type === 'buy' ? '📈' : '📉'}
                </div>
                <div class="whale-movement-details">
                    <div class="whale-movement-coin">
                        <span class="whale-movement-coin-name">${movement.coin.name}</span>
                        <span class="whale-movement-type ${movement.type}">${movement.type}</span>
                    </div>
                    <div class="whale-movement-amount">$${formatLargeNumber(movement.amount)}</div>
                    <div class="whale-movement-time">${timeAgo}</div>
                </div>
                <div class="whale-movement-impact">
                    <div class="whale-impact-label">Impact</div>
                    <div class="whale-impact-value ${impactClass}">${impactText}</div>
                </div>
            </div>
        `;
    }).join('');
}

function updateWhalePressure() {
    // Buy Pressure
    const buyPressureList = document.getElementById('buyPressureList');
    const buyPressure = getWhaleBuyPressure();

    if (buyPressureList) {
        document.getElementById('buyPressureCount').textContent = buyPressure.length;
        buyPressureList.innerHTML = buyPressure.map(coin => `
            <div class="whale-list-item" onclick="showCoinDetails('${coin.id}')">
                <div class="whale-list-coin">
                    <img src="${coin.image}" alt="${coin.name}" class="whale-list-coin-logo">
                    <span class="whale-list-coin-name">${coin.name}</span>
                </div>
                <div class="whale-list-value">
                    <div class="whale-list-amount">$${formatLargeNumber(coin.total_volume)}</div>
                    <div class="whale-list-change positive">+${coin.price_change_percentage_24h.toFixed(2)}%</div>
                </div>
            </div>
        `).join('');
    }

    // Sell Pressure
    const sellPressureList = document.getElementById('sellPressureList');
    const sellPressure = getWhaleSellPressure();

    if (sellPressureList) {
        document.getElementById('sellPressureCount').textContent = sellPressure.length;
        sellPressureList.innerHTML = sellPressure.map(coin => `
            <div class="whale-list-item" onclick="showCoinDetails('${coin.id}')">
                <div class="whale-list-coin">
                    <img src="${coin.image}" alt="${coin.name}" class="whale-list-coin-logo">
                    <span class="whale-list-coin-name">${coin.name}</span>
                </div>
                <div class="whale-list-value">
                    <div class="whale-list-amount">$${formatLargeNumber(coin.total_volume)}</div>
                    <div class="whale-list-change negative">${coin.price_change_percentage_24h.toFixed(2)}%</div>
                </div>
            </div>
        `).join('');
    }

    // Accumulation
    const accumulationList = document.getElementById('accumulationList');
    const accumulation = getWhaleAccumulation();

    if (accumulationList) {
        document.getElementById('accumulationCount').textContent = accumulation.length;
        accumulationList.innerHTML = accumulation.map(coin => `
            <div class="whale-list-item" onclick="showCoinDetails('${coin.id}')">
                <div class="whale-list-coin">
                    <img src="${coin.image}" alt="${coin.name}" class="whale-list-coin-logo">
                    <span class="whale-list-coin-name">${coin.name}</span>
                </div>
                <div class="whale-list-value">
                    <div class="whale-list-amount">$${formatLargeNumber(coin.total_volume)}</div>
                    <div class="whale-list-change positive">+${coin.price_change_percentage_24h.toFixed(2)}%</div>
                </div>
            </div>
        `).join('');
    }
}

function getTimeAgo(timestamp) {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);

    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
}

function updateTopCoinsDisplay() {
    const grid = document.getElementById('topCoinsGrid');
    if (!grid) return;

    let coins = [];
    switch (state.currentView) {
        case 'gainers':
            coins = getTopGainers(10);
            break;
        case 'losers':
            coins = getTopLosers(10);
            break;
        case 'volume':
            coins = getHighVolume(10);
            break;
        default:
            coins = state.allCoins.slice(0, 10);
    }

    grid.innerHTML = coins.map((coin, index) => createCoinCard(coin, index)).join('');
}

function createCoinCard(coin, index) {
    const change = coin.price_change_percentage_24h || 0;
    const isPositive = change >= 0;

    return `
        <div class="asset-card pop-in" style="animation-delay: ${index * 0.1}s" onclick="showCoinDetails('${coin.id}')">
            <div class="card-glow"></div>
            <div class="card-shine"></div>
            
            <div class="card-header">
                <div class="asset-info">
                    <div class="asset-icon-wrapper">
                        <img src="${coin.image}" alt="${coin.name}" class="coin-logo" style="width: 56px; height: 56px; border-radius: 50%;">
                    </div>
                    <div class="asset-details">
                        <h3 class="asset-name">${coin.name}</h3>
                        <span class="asset-symbol">${coin.symbol.toUpperCase()}</span>
                    </div>
                </div>
                <div class="trend-badge ${isPositive ? 'up' : 'down'}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                    </svg>
                </div>
            </div>
            
            <div class="card-body">
                <div class="price-display">
                    <span class="price-label">Current Price</span>
                    <div class="price">$${formatPrice(coin.current_price)}</div>
                </div>
                <div class="price-change ${isPositive ? 'positive' : 'negative'}">
                    <span class="change-value">${isPositive ? '▲' : '▼'} ${Math.abs(change).toFixed(2)}%</span>
                </div>
                <div class="activity-indicator">
                    <div class="activity-bar">
                        <div class="activity-fill" style="width: ${coin.activity}%"></div>
                    </div>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">${Math.round(coin.activity)}% active</span>
                </div>
            </div>
        </div>
    `;
}

function updateCoinsTable() {
    const tbody = document.getElementById('coinsTableBody');
    if (!tbody) return;

    let sortedCoins = [...state.allCoins];

    // Sort
    switch (state.sortBy) {
        case 'volume':
            sortedCoins.sort((a, b) => b.total_volume - a.total_volume);
            break;
        case 'price_change':
            sortedCoins.sort((a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0));
            break;
        case 'price':
            sortedCoins.sort((a, b) => b.current_price - a.current_price);
            break;
        default:
            sortedCoins.sort((a, b) => b.market_cap - a.market_cap);
    }

    // Paginate
    const start = (state.currentPage - 1) * state.perPage;
    const end = start + state.perPage;
    const paginatedCoins = sortedCoins.slice(start, end);

    tbody.innerHTML = paginatedCoins.map((coin, index) => createTableRow(coin, start + index + 1)).join('');

    updatePagination(sortedCoins.length);
}

function createTableRow(coin, rank) {
    const change24h = coin.price_change_percentage_24h || 0;
    const change7d = coin.price_change_percentage_7d_in_currency || 0;

    return `
        <tr>
            <td>${rank}</td>
            <td>
                <div class="coin-info">
                    <img src="${coin.image}" alt="${coin.name}" class="coin-logo">
                    <div class="coin-name-wrapper">
                        <div class="coin-name">${coin.name}</div>
                        <div class="coin-symbol">${coin.symbol.toUpperCase()}</div>
                    </div>
                </div>
            </td>
            <td class="price-cell">$${formatPrice(coin.current_price)}</td>
            <td><span class="change-cell ${change24h >= 0 ? 'positive' : 'negative'}">${change24h >= 0 ? '+' : ''}${change24h.toFixed(2)}%</span></td>
            <td><span class="change-cell ${change7d >= 0 ? 'positive' : 'negative'}">${change7d >= 0 ? '+' : ''}${change7d.toFixed(2)}%</span></td>
            <td>$${formatLargeNumber(coin.market_cap)}</td>
            <td>$${formatLargeNumber(coin.total_volume)}</td>
            <td>${formatLargeNumber(coin.circulating_supply)} ${coin.symbol.toUpperCase()}</td>
            <td>
                <div class="activity-indicator">
                    <div class="activity-bar">
                        <div class="activity-fill" style="width: ${coin.activity}%"></div>
                    </div>
                </div>
            </td>
            <td><button class="btn-details" onclick="showCoinDetails('${coin.id}')">View</button></td>
        </tr>
    `;
}

function updatePagination(totalItems) {
    state.totalPages = Math.ceil(totalItems / state.perPage);
    const pagination = document.getElementById('pagination');
    if (!pagination) return;

    let html = `
        <button class="pagination-btn" onclick="changePage(${state.currentPage - 1})" ${state.currentPage === 1 ? 'disabled' : ''}>Previous</button>
    `;

    // Show page numbers
    for (let i = 1; i <= Math.min(state.totalPages, 5); i++) {
        html += `<button class="pagination-btn ${i === state.currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    }

    if (state.totalPages > 5) {
        html += `<span style="color: var(--text-muted);">...</span>`;
        html += `<button class="pagination-btn" onclick="changePage(${state.totalPages})">${state.totalPages}</button>`;
    }

    html += `
        <button class="pagination-btn" onclick="changePage(${state.currentPage + 1})" ${state.currentPage === state.totalPages ? 'disabled' : ''}>Next</button>
    `;

    pagination.innerHTML = html;
}

function changePage(page) {
    if (page < 1 || page > state.totalPages) return;
    state.currentPage = page;
    updateCoinsTable();
    document.getElementById('all-coins')?.scrollIntoView({ behavior: 'smooth' });
}

function updateActivityCards() {
    // Most Active
    const activeList = document.getElementById('activeList');
    const mostActive = getMostActive(5);
    if (activeList) {
        document.getElementById('activeCount').textContent = mostActive.length;
        activeList.innerHTML = mostActive.map(coin => `
            <div class="activity-item" onclick="showCoinDetails('${coin.id}')">
                <span class="activity-item-name">${coin.name} (${coin.symbol.toUpperCase()})</span>
                <span class="activity-item-value">${Math.round(coin.activity)}%</span>
            </div>
        `).join('');
    }

    // Top Gainers
    const gainersList = document.getElementById('gainersList');
    const gainers = getTopGainers(5);
    if (gainersList) {
        document.getElementById('gainersCount').textContent = gainers.length;
        gainersList.innerHTML = gainers.map(coin => `
            <div class="activity-item" onclick="showCoinDetails('${coin.id}')">
                <span class="activity-item-name">${coin.name} (${coin.symbol.toUpperCase()})</span>
                <span class="activity-item-value positive">+${coin.price_change_percentage_24h.toFixed(2)}%</span>
            </div>
        `).join('');
    }

    // Top Losers
    const losersList = document.getElementById('losersList');
    const losers = getTopLosers(5);
    if (losersList) {
        document.getElementById('losersCount').textContent = losers.length;
        losersList.innerHTML = losers.map(coin => `
            <div class="activity-item" onclick="showCoinDetails('${coin.id}')">
                <span class="activity-item-name">${coin.name} (${coin.symbol.toUpperCase()})</span>
                <span class="activity-item-value negative">${coin.price_change_percentage_24h.toFixed(2)}%</span>
            </div>
        `).join('');
    }
}

function updateTrendingList() {
    const trendingList = document.getElementById('trendingList');
    if (!trendingList) return;

    document.getElementById('trendingCount').textContent = state.trendingCoins.length;
    trendingList.innerHTML = state.trendingCoins.slice(0, 5).map((coin, index) => `
        <div class="activity-item" onclick="showCoinDetails('${coin.id}')">
            <span class="activity-item-name">${coin.name} (${coin.symbol.toUpperCase()})</span>
            <span class="activity-item-value">#${index + 1}</span>
        </div>
    `).join('');
}

// ===================================
// SEARCH FUNCTIONALITY
// ===================================
function handleSearch() {
    const input = document.getElementById('coinSearch');
    const resultsContainer = document.getElementById('searchResults');
    const query = input.value.trim().toLowerCase();

    if (!query) {
        resultsContainer.classList.remove('active');
        return;
    }

    const results = state.allCoins.filter(coin =>
        coin.name.toLowerCase().includes(query) ||
        coin.symbol.toLowerCase().includes(query)
    ).slice(0, 10);

    if (results.length > 0) {
        resultsContainer.innerHTML = results.map(coin => `
            <div class="search-result-item" onclick="showCoinDetails('${coin.id}')">
                <img src="${coin.image}" alt="${coin.name}" class="search-result-icon">
                <div class="search-result-info">
                    <div class="search-result-name">${coin.name}</div>
                    <div class="search-result-symbol">${coin.symbol.toUpperCase()}</div>
                </div>
                <div style="font-weight: 700;">$${formatPrice(coin.current_price)}</div>
            </div>
        `).join('');
        resultsContainer.classList.add('active');
    } else {
        resultsContainer.innerHTML = '<div style="padding: 1rem; text-align: center; color: var(--text-muted);">No results found</div>';
        resultsContainer.classList.add('active');
    }
}

// ===================================
// COIN DETAILS MODAL
// ===================================
async function showCoinDetails(coinId) {
    const modal = document.getElementById('coinModal');
    const modalBody = document.getElementById('modalBody');

    modal.classList.add('active');
    modalBody.innerHTML = '<div style="text-align: center; padding: 3rem;"><div style="font-size: 2rem; margin-bottom: 1rem;">⏳</div>Loading coin details...</div>';

    try {
        const data = await fetchCoinDetails(coinId);
        if (!data || !data.details) {
            throw new Error('Failed to load coin details');
        }

        const { details, market } = data;

        // Find coin in our list or use API data
        let coin = state.allCoins.find(c => c.id === coinId);

        // If not found in our list, create from API data
        if (!coin) {
            coin = {
                id: details.id,
                name: details.name,
                symbol: details.symbol,
                current_price: details.market_data?.current_price?.usd || 0,
                market_cap: details.market_data?.market_cap?.usd || 0,
                total_volume: details.market_data?.total_volume?.usd || 0,
                price_change_percentage_24h: details.market_data?.price_change_percentage_24h || 0,
                activity: 50, // Default activity
            };
        }

        const change24h = coin.price_change_percentage_24h || 0;
        const high24h = details.market_data?.high_24h?.usd;
        const low24h = details.market_data?.low_24h?.usd;
        const ath = details.market_data?.ath?.usd;
        const atl = details.market_data?.atl?.usd;

        modalBody.innerHTML = `
            <div class="modal-header">
                <img src="${details.image?.large || details.image?.small || ''}" alt="${details.name}" class="modal-coin-logo" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2264%22 height=%2264%22%3E%3Crect fill=%22%23667%22 width=%2264%22 height=%2264%22/%3E%3C/svg%3E'">
                <div class="modal-coin-info">
                    <h2>${details.name}</h2>
                    <div class="modal-coin-symbol">${details.symbol?.toUpperCase()}</div>
                </div>
            </div>
            
            <div class="modal-stats-grid">
                <div class="modal-stat">
                    <div class="modal-stat-label">Current Price</div>
                    <div class="modal-stat-value">$${formatPrice(coin.current_price)}</div>
                </div>
                <div class="modal-stat">
                    <div class="modal-stat-label">Market Cap</div>
                    <div class="modal-stat-value">$${formatLargeNumber(coin.market_cap)}</div>
                </div>
                <div class="modal-stat">
                    <div class="modal-stat-label">24h Volume</div>
                    <div class="modal-stat-value">$${formatLargeNumber(coin.total_volume)}</div>
                </div>
                <div class="modal-stat">
                    <div class="modal-stat-label">24h Change</div>
                    <div class="modal-stat-value" style="color: ${change24h >= 0 ? 'var(--accent-green)' : 'var(--accent-red)'}">
                        ${change24h >= 0 ? '+' : ''}${change24h.toFixed(2)}%
                    </div>
                </div>
                <div class="modal-stat">
                    <div class="modal-stat-label">Market Cap Rank</div>
                    <div class="modal-stat-value">#${details.market_cap_rank || 'N/A'}</div>
                </div>
                <div class="modal-stat">
                    <div class="modal-stat-label">Activity Score</div>
                    <div class="modal-stat-value">${Math.round(coin.activity)}%</div>
                </div>
                ${high24h ? `
                <div class="modal-stat">
                    <div class="modal-stat-label">24h High</div>
                    <div class="modal-stat-value">$${formatPrice(high24h)}</div>
                </div>
                ` : ''}
                ${low24h ? `
                <div class="modal-stat">
                    <div class="modal-stat-label">24h Low</div>
                    <div class="modal-stat-value">$${formatPrice(low24h)}</div>
                </div>
                ` : ''}
                ${ath ? `
                <div class="modal-stat">
                    <div class="modal-stat-label">All-Time High</div>
                    <div class="modal-stat-value">$${formatPrice(ath)}</div>
                </div>
                ` : ''}
                ${atl ? `
                <div class="modal-stat">
                    <div class="modal-stat-label">All-Time Low</div>
                    <div class="modal-stat-value">$${formatPrice(atl)}</div>
                </div>
                ` : ''}
            </div>
            
            ${market && market.prices && market.prices.length > 0 ? `
            <div class="modal-chart-section">
                <h3>📈 30-Day Price History</h3>
                <div class="chart-wrapper">
                    <canvas id="modalChart"></canvas>
                </div>
            </div>
            ` : '<div style="text-align: center; padding: 2rem; color: var(--text-muted);">Price history not available</div>'}
            
            ${details.description?.en ? `
            <div style="margin-top: 2rem;">
                <h3 style="margin-bottom: 1rem;">About ${details.name}</h3>
                <p style="color: var(--text-secondary); line-height: 1.8;">
                    ${details.description.en.substring(0, 600)}${details.description.en.length > 600 ? '...' : ''}
                </p>
            </div>
            ` : ''}
            
            ${details.links?.homepage?.[0] ? `
            <div style="margin-top: 2rem;">
                <a href="${details.links.homepage[0]}" target="_blank" rel="noopener noreferrer" 
                   style="display: inline-block; padding: 0.75rem 1.5rem; background: linear-gradient(135deg, var(--accent-cyan), var(--accent-magenta)); 
                   color: white; text-decoration: none; border-radius: var(--radius-md); font-weight: 600; transition: transform 0.2s;">
                    Visit Official Website →
                </a>
            </div>
            ` : ''}
        `;

        // Create chart if data is available
        if (market && market.prices && market.prices.length > 0) {
            setTimeout(() => {
                const canvas = document.getElementById('modalChart');
                if (canvas) {
                    createModalChart(canvas, market.prices);
                }
            }, 100);
        }

    } catch (error) {
        console.error('Error showing coin details:', error);
        modalBody.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
                <h3 style="color: var(--accent-red); margin-bottom: 1rem;">Failed to Load Coin Details</h3>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">
                    Unable to fetch data for this cryptocurrency. Please try again later.
                </p>
                <button onclick="closeModal()" class="btn-details" style="padding: 0.75rem 2rem;">
                    Close
                </button>
            </div>
        `;
    }
}

function closeModal() {
    document.getElementById('coinModal')?.classList.remove('active');
}

// ===================================
// CHARTS
// ===================================
function initializeCharts() {
    createVolumeChart();
    createDominanceChart();
    createComparisonChart();
}

function createVolumeChart() {
    const canvas = document.getElementById('volumeChart');
    if (!canvas) return;

    const topCoins = state.allCoins.slice(0, 10);

    new Chart(canvas, {
        type: 'bar',
        data: {
            labels: topCoins.map(c => c.symbol.toUpperCase()),
            datasets: [{
                label: '24h Volume',
                data: topCoins.map(c => c.total_volume / 1000000),
                backgroundColor: 'rgba(0, 245, 255, 0.6)',
                borderColor: 'rgba(0, 245, 255, 1)',
                borderWidth: 2,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                    titleColor: '#F9FAFB',
                    bodyColor: '#D1D5DB',
                    callbacks: {
                        label: (context) => `$${context.parsed.y.toFixed(2)}M`
                    }
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: {
                        color: '#9CA3AF',
                        callback: (value) => `$${value}M`
                    }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#9CA3AF' }
                }
            }
        }
    });
}

function createDominanceChart() {
    const canvas = document.getElementById('dominanceChart');
    if (!canvas) return;

    const topCoins = state.allCoins.slice(0, 5);

    new Chart(canvas, {
        type: 'doughnut',
        data: {
            labels: topCoins.map(c => c.name),
            datasets: [{
                data: topCoins.map(c => c.market_cap),
                backgroundColor: [
                    'rgba(0, 245, 255, 0.8)',
                    'rgba(255, 0, 229, 0.8)',
                    'rgba(255, 215, 0, 0.8)',
                    'rgba(168, 85, 247, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                ],
                borderWidth: 0,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        color: '#F9FAFB',
                        padding: 15,
                        font: { size: 12 }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                    callbacks: {
                        label: (context) => `${context.label}: $${formatLargeNumber(context.parsed)}`
                    }
                }
            }
        }
    });
}

function createComparisonChart() {
    const canvas = document.getElementById('comparisonChart');
    if (!canvas) return;

    const topCoins = state.allCoins.slice(0, 5);

    new Chart(canvas, {
        type: 'line',
        data: {
            labels: Array(7).fill('').map((_, i) => `Day ${i + 1}`),
            datasets: topCoins.map((coin, index) => ({
                label: coin.name,
                data: coin.sparkline_in_7d?.price?.slice(0, 7) || [],
                borderColor: [
                    '#00F5FF',
                    '#FF00E5',
                    '#FFD700',
                    '#A855F7',
                    '#3B82F6'
                ][index],
                backgroundColor: 'transparent',
                borderWidth: 2,
                tension: 0.4,
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: '#F9FAFB',
                        padding: 15,
                        usePointStyle: true,
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#9CA3AF' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#9CA3AF' }
                }
            }
        }
    });
}

function createModalChart(canvas, priceData) {
    const ctx = canvas.getContext('2d');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: priceData.map((_, i) => i),
            datasets: [{
                label: 'Price',
                data: priceData.map(p => p[1]),
                borderColor: '#00F5FF',
                backgroundColor: 'rgba(0, 245, 255, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                    callbacks: {
                        label: (context) => `$${context.parsed.y.toFixed(2)}`
                    }
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: {
                        color: '#9CA3AF',
                        callback: (value) => `$${value.toFixed(0)}`
                    }
                },
                x: {
                    display: false
                }
            }
        }
    });
}

// ===================================
// FLOATING PARTICLES
// ===================================
function createFloatingParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const startX = Math.random() * 100;
        const duration = 5 + Math.random() * 10;
        const delay = Math.random() * 5;
        const size = 2 + Math.random() * 4;

        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(0, 245, 255, 0.6), rgba(255, 0, 229, 0.4));
            border-radius: 50%;
            left: ${startX}%;
            bottom: -10px;
            opacity: 0;
            filter: blur(1px);
            animation: floatUp ${duration}s ease-in ${delay}s infinite;
            box-shadow: 0 0 10px rgba(0, 245, 255, 0.5);
        `;

        particlesContainer.appendChild(particle);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) translateX(0) scale(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) translateX(${Math.random() * 50 - 25}px) scale(1);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===================================
// UTILITY FUNCTIONS
// ===================================
function formatPrice(price) {
    if (price >= 1) {
        return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    } else if (price >= 0.01) {
        return price.toFixed(4);
    } else {
        return price.toFixed(8);
    }
}

function formatLargeNumber(num) {
    if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
    if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
    return num?.toFixed(2) || '0';
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function showLoading() {
    // Loading is shown via skeleton in HTML
}

function showError(message) {
    console.error(message);
    // Could add a toast notification here
}

function startAutoUpdate() {
    setInterval(() => {
        console.log('🔄 Auto-updating data...');
        fetchAllCoins();
        fetchGlobalData();
        generateNewTransactions(); // Generate new transactions periodically
    }, CONFIG.UPDATE_INTERVAL);
}

// ===================================
// ON-CHAIN ANALYTICS
// ===================================
function generateWalletAddress(blockchain) {
    const prefixes = {
        ethereum: '0x',
        bitcoin: '1',
        solana: '',
        bsc: '0x'
    };

    const prefix = prefixes[blockchain] || '0x';
    const length = blockchain === 'solana' ? 44 : 40;
    const chars = '0123456789abcdef';
    let address = prefix;

    for (let i = 0; i < length; i++) {
        address += chars[Math.floor(Math.random() * chars.length)];
    }

    return address;
}

function generateTransactions() {
    const transactions = [];
    const blockchains = ['ethereum', 'bitcoin', 'solana', 'bsc'];
    const tokens = ['BTC', 'ETH', 'USDT', 'USDC', 'SOL', 'BNB'];

    // Generate 50 transactions
    for (let i = 0; i < 50; i++) {
        const blockchain = blockchains[Math.floor(Math.random() * blockchains.length)];
        const token = tokens[Math.floor(Math.random() * tokens.length)];
        const amount = Math.random() * 1000 + 10; // 10 to 1010 tokens
        const usdValue = amount * (Math.random() * 50000 + 1000); // Random USD value

        let txType = 'normal';
        if (usdValue > 1000000) txType = 'whale';
        else if (usdValue > 100000) txType = 'large';

        transactions.push({
            id: `tx_${Date.now()}_${i}`,
            timestamp: Date.now() - Math.random() * 3600000, // Last hour
            blockchain: blockchain,
            from: generateWalletAddress(blockchain),
            to: generateWalletAddress(blockchain),
            token: token,
            amount: amount,
            usdValue: usdValue,
            type: txType,
        });
    }

    return transactions.sort((a, b) => b.timestamp - a.timestamp);
}

function initializeOnChainAnalytics() {
    state.transactions = generateTransactions();
    state.filteredTransactions = state.transactions;

    updateOnChainStats();
    updateTransactionTable();
    setupOnChainEventListeners();
}

function setupOnChainEventListeners() {
    // Apply Filters
    const applyFiltersBtn = document.getElementById('applyFilters');
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', applyTransactionFilters);
    }

    // Refresh Transactions
    const refreshBtn = document.getElementById('refreshTransactions');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
            state.transactions = generateTransactions();
            applyTransactionFilters();
        });
    }

    // Export CSV
    const exportBtn = document.getElementById('exportTransactions');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportTransactionsToCSV);
    }
}

function applyTransactionFilters() {
    const blockchainFilter = document.getElementById('blockchainFilter')?.value || 'all';
    const txTypeFilter = document.getElementById('txTypeFilter')?.value || 'all';
    const tokenFilter = document.getElementById('tokenFilter')?.value || 'all';

    let filtered = [...state.transactions];

    // Apply blockchain filter
    if (blockchainFilter !== 'all') {
        filtered = filtered.filter(tx => tx.blockchain === blockchainFilter);
    }

    // Apply type filter
    if (txTypeFilter === 'large') {
        filtered = filtered.filter(tx => tx.usdValue > 100000);
    } else if (txTypeFilter === 'whale') {
        filtered = filtered.filter(tx => tx.usdValue > 1000000);
    } else if (txTypeFilter === 'recent') {
        const oneHourAgo = Date.now() - 3600000;
        filtered = filtered.filter(tx => tx.timestamp > oneHourAgo);
    }

    // Apply token filter
    if (tokenFilter !== 'all') {
        filtered = filtered.filter(tx => tx.token.toLowerCase() === tokenFilter.toLowerCase());
    }

    state.filteredTransactions = filtered;
    updateOnChainStats();
    updateTransactionTable();
}

function updateOnChainStats() {
    const transactions = state.filteredTransactions;

    const totalTx = transactions.length;
    const totalVolume = transactions.reduce((sum, tx) => sum + tx.usdValue, 0);
    const whaleTx = transactions.filter(tx => tx.type === 'whale').length;
    const avgTx = totalTx > 0 ? totalVolume / totalTx : 0;

    document.getElementById('totalTransactions').textContent = totalTx.toLocaleString();
    document.getElementById('totalTxVolume').textContent = `$${formatLargeNumber(totalVolume)}`;
    document.getElementById('whaleTransactions').textContent = whaleTx;
    document.getElementById('avgTransaction').textContent = `$${formatLargeNumber(avgTx)}`;
}

function updateTransactionTable() {
    const tbody = document.getElementById('transactionTableBody');
    if (!tbody) return;

    const transactions = state.filteredTransactions.slice(0, 20); // Show first 20

    tbody.innerHTML = transactions.map(tx => {
        const timeAgo = getTimeAgo(tx.timestamp);
        const fromShort = shortenAddress(tx.from);
        const toShort = shortenAddress(tx.to);

        return `
            <tr>
                <td class="tx-time">${timeAgo}</td>
                <td><span class="tx-blockchain ${tx.blockchain}">${tx.blockchain.toUpperCase()}</span></td>
                <td><span class="tx-address" onclick="copyToClipboard('${tx.from}')" title="${tx.from}">${fromShort}</span></td>
                <td><span class="tx-address" onclick="copyToClipboard('${tx.to}')" title="${tx.to}">${toShort}</span></td>
                <td>
                    <div class="tx-token">
                        <span>${tx.token}</span>
                    </div>
                </td>
                <td class="tx-amount">${tx.amount.toFixed(4)}</td>
                <td class="tx-usd-value">$${formatLargeNumber(tx.usdValue)}</td>
                <td><span class="tx-type ${tx.type}">${tx.type}</span></td>
                <td><button class="btn-tx-details" onclick="showTransactionDetails('${tx.id}')">View</button></td>
            </tr>
        `;
    }).join('');
}

function shortenAddress(address) {
    if (!address) return '';
    if (address.length <= 12) return address;
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Could add a toast notification here
        console.log('Address copied:', text);
    });
}

function showTransactionDetails(txId) {
    const tx = state.transactions.find(t => t.id === txId);
    if (!tx) return;

    alert(`Transaction Details:\n\nBlockchain: ${tx.blockchain}\nFrom: ${tx.from}\nTo: ${tx.to}\nToken: ${tx.token}\nAmount: ${tx.amount.toFixed(4)}\nUSD Value: $${formatLargeNumber(tx.usdValue)}\nType: ${tx.type}\nTime: ${new Date(tx.timestamp).toLocaleString()}`);
}

function exportTransactionsToCSV() {
    const transactions = state.filteredTransactions;

    let csv = 'Time,Blockchain,From Address,To Address,Token,Amount,USD Value,Type\n';

    transactions.forEach(tx => {
        const time = new Date(tx.timestamp).toLocaleString();
        csv += `"${time}","${tx.blockchain}","${tx.from}","${tx.to}","${tx.token}",${tx.amount},${tx.usdValue},"${tx.type}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `crypto-transactions-${Date.now()}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
}

function generateNewTransactions() {
    // Add a few new transactions to simulate real-time activity
    const newTx = generateTransactions().slice(0, 3);
    state.transactions = [...newTx, ...state.transactions].slice(0, 100); // Keep last 100

    if (state.filteredTransactions.length > 0) {
        applyTransactionFilters();
    }
}

// Initialize on-chain analytics when coins are loaded
const originalUpdateDashboard = updateDashboard;
updateDashboard = function () {
    originalUpdateDashboard();
    if (state.transactions.length === 0) {
        initializeOnChainAnalytics();
    }
};

// Export for debugging
window.CryptoVault = {
    state,
    fetchAllCoins,
    showCoinDetails,
    generateTransactions,
    exportTransactionsToCSV,
};
