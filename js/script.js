// DOMが読み込まれた後に実行
document.addEventListener('DOMContentLoaded', function() {
    // スムーススクロールの実装
    initSmoothScroll();
    
    // スクロールアニメーションの初期化
    initScrollAnimations();
    
    // チャートの初期化
    initCharts();
    
    // プログレスバーのアニメーション
    initProgressBars();
});

// スムーススクロールの実装
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// スクロールアニメーションの初期化
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // アニメーション対象の要素を監視
    const animateElements = document.querySelectorAll('.metric-card, .stats-card, .tools-card, .timeline-item');
    animateElements.forEach(element => {
        element.classList.add('animate-on-scroll');
        observer.observe(element);
    });
}

// プログレスバーのアニメーション
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const progressObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                progressBar.style.width = '0%';
                
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 200);
            }
        });
    });
    
    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

// チャートの初期化
function initCharts() {
    // Chart.jsのグローバル設定
    Chart.defaults.font.family = 'Noto Sans JP';
    Chart.defaults.color = '#2c3e50';
    
    // 利用頻度チャート
    initUsageFrequencyChart();
    
    // 人気ツールチャート
    initPopularToolsChart();
    
    // 満足度チャート
    initSatisfactionChart();
    
    // 機能別利用率チャート
    initFeaturesChart();
    
    // 現在の用途チャート
    initCurrentUsageChart();
    
    // 将来計画チャート
    initFuturePlansChart();
    
    // 課題チャート
    initChallengesChart();
}

// 利用頻度チャート
function initUsageFrequencyChart() {
    const ctx = document.getElementById('usageFrequencyChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['毎日', '週数回', '月数回', '未利用'],
            datasets: [{
                data: [61.9, 22.2, 11.1, 4.8],
                backgroundColor: [
                    '#667eea',
                    '#764ba2',
                    '#f093fb',
                    '#f5f7fa'
                ],
                borderWidth: 0,
                hoverBorderWidth: 3,
                hoverBorderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                duration: 2000
            }
        }
    });
}

// 人気ツールチャート
function initPopularToolsChart() {
    const ctx = document.getElementById('popularToolsChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['ChatGPT有料版', 'Gemini', 'ChatGPT無料版', 'Copilot'],
            datasets: [{
                label: '利用率 (%)',
                data: [65.1, 41.3, 19.0, 17.5],
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(118, 75, 162, 0.8)',
                    'rgba(240, 147, 251, 0.8)',
                    'rgba(245, 247, 250, 0.8)'
                ],
                borderColor: [
                    '#667eea',
                    '#764ba2',
                    '#f093fb',
                    '#f5f7fa'
                ],
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return '利用率: ' + context.parsed.y + '%';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 70,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutBounce'
            }
        }
    });
}

// 満足度チャート
function initSatisfactionChart() {
    const ctx = document.getElementById('satisfactionByFrequencyChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['毎日利用者', '非毎日利用者'],
            datasets: [{
                label: '満足率 (%)',
                data: [87.2, 54.2],
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(231, 76, 60, 0.8)'
                ],
                borderColor: [
                    '#667eea',
                    '#e74c3c'
                ],
                borderWidth: 2,
                borderRadius: 10,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return '満足率: ' + context.parsed.y + '%';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutQuart'
            }
        }
    });
}

// 機能別利用率チャート
function initFeaturesChart() {
    const ctx = document.getElementById('featuresChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['通常チャット', 'Deep Research', 'カスタムGPT', '画像生成', 'Canvas', 'エージェント'],
            datasets: [{
                label: '利用率 (%)',
                data: [87.3, 47.6, 28.6, 23.8, 19.0, 9.5],
                backgroundColor: 'rgba(102, 126, 234, 0.6)',
                borderColor: '#667eea',
                borderWidth: 2,
                borderRadius: 5,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return '利用率: ' + context.parsed.x + '%';
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutCubic'
            }
        }
    });
}

// 現在の用途チャート
function initCurrentUsageChart() {
    const ctx = document.getElementById('currentUsageChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: [
                '調査・情報収集',
                'メール作成',
                'ブレインストーミング',
                '要約・校正',
                '翻訳',
                '議事録作成',
                '提案・企画',
                '報告書作成'
            ],
            datasets: [{
                label: '利用率 (%)',
                data: [82.5, 52.4, 47.6, 46.0, 39.7, 34.9, 27.0, 25.4],
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: '#667eea',
                borderWidth: 3,
                pointBackgroundColor: '#667eea',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed.r + '%';
                        }
                    }
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 90,
                    ticks: {
                        stepSize: 15,
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            animation: {
                duration: 2500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// 将来計画チャート
function initFuturePlansChart() {
    const ctx = document.getElementById('futurePlansChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: [
                '日常業務自動化',
                '報告書作成',
                'ブレスト',
                '要約・校正',
                '提案書作成',
                '企画書作成',
                'プレゼン作成',
                '調査・分析'
            ],
            datasets: [{
                label: '希望率 (%)',
                data: [50.8, 46.0, 42.9, 38.1, 38.1, 36.5, 34.9, 34.9],
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(118, 75, 162, 0.8)',
                    'rgba(240, 147, 251, 0.8)',
                    'rgba(245, 247, 250, 0.8)',
                    'rgba(159, 122, 234, 0.8)',
                    'rgba(190, 144, 212, 0.8)',
                    'rgba(220, 166, 188, 0.8)',
                    'rgba(250, 188, 164, 0.8)'
                ],
                borderColor: '#667eea',
                borderWidth: 1,
                borderRadius: 6,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return '希望率: ' + context.parsed.y + '%';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 60,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45,
                        minRotation: 45
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutBounce'
            }
        }
    });
}

// 課題チャート
function initChallengesChart() {
    const ctx = document.getElementById('challengesChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [
                'セキュリティ・著作権',
                'データ投入範囲不安',
                'Office連携困難',
                '検証コスト',
                '期待外れ',
                'その他'
            ],
            datasets: [{
                data: [38.1, 36.5, 30.2, 22.2, 19.0, 15.0],
                backgroundColor: [
                    '#e74c3c',
                    '#f39c12',
                    '#9b59b6',
                    '#3498db',
                    '#1abc9c',
                    '#95a5a6'
                ],
                borderWidth: 0,
                hoverBorderWidth: 3,
                hoverBorderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        boxWidth: 12
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                duration: 2000
            }
        }
    });
}

// ナビゲーションのアクティブ状態を管理
function initActiveNavigation() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -50% 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// ページロード時のアニメーション
window.addEventListener('load', function() {
    // ヘッダーのアニメーション
    const header = document.querySelector('.header');
    if (header) {
        header.style.opacity = '0';
        header.style.transform = 'translateY(-50px)';
        
        setTimeout(() => {
            header.style.transition = 'all 0.8s ease';
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 100);
    }
    
    // ナビゲーションのアニメーション
    const navigation = document.querySelector('.navigation');
    if (navigation) {
        navigation.style.opacity = '0';
        navigation.style.transform = 'translateY(-30px)';
        
        setTimeout(() => {
            navigation.style.transition = 'all 0.6s ease';
            navigation.style.opacity = '1';
            navigation.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // メトリクスカードの順次アニメーション
    const metricCards = document.querySelectorAll('.metric-card');
    metricCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 600 + (index * 100));
    });
});

// ウィンドウリサイズ時のチャート再描画
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        Chart.helpers.each(Chart.instances, function(instance) {
            instance.resize();
        });
    }, 300);
});

// データエクスポート機能（将来の拡張用）
function exportChartData(chartId, format = 'png') {
    const chart = Chart.getChart(chartId);
    if (chart) {
        const url = chart.toBase64Image();
        const link = document.createElement('a');
        link.download = `${chartId}_chart.${format}`;
        link.href = url;
        link.click();
    }
}

// 印刷用の最適化
window.addEventListener('beforeprint', function() {
    Chart.helpers.each(Chart.instances, function(instance) {
        instance.resize();
    });
});

// ダークモード対応（将来の拡張用）
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    
    // チャートの色を更新
    Chart.helpers.each(Chart.instances, function(instance) {
        if (document.body.classList.contains('dark-mode')) {
            instance.options.plugins.legend.labels.color = '#ffffff';
            instance.options.scales.x.ticks.color = '#ffffff';
            instance.options.scales.y.ticks.color = '#ffffff';
        } else {
            instance.options.plugins.legend.labels.color = '#2c3e50';
            instance.options.scales.x.ticks.color = '#2c3e50';
            instance.options.scales.y.ticks.color = '#2c3e50';
        }
        instance.update();
    });
}