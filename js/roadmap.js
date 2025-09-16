// ロードマップページ専用のJavaScript

document.addEventListener('DOMContentLoaded', function() {
    // ロードマップ専用チャートの初期化
    initRoadmapCharts();
    
    // プログレスメーターのアニメーション
    initProgressMeters();
    
    // スクロールアニメーション
    initRoadmapScrollAnimations();
});

// ロードマップ専用チャートの初期化
function initRoadmapCharts() {
    // スキルレベル分布チャート
    initSkillLevelChart();
    
    // 障壁インパクトチャート
    initBarrierImpactChart();
}

// スキルレベル分布チャート
function initSkillLevelChart() {
    const ctx = document.getElementById('skillLevelChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['先進活用層', '実務活用層', '活用模索層'],
            datasets: [{
                data: [20, 60, 20],
                backgroundColor: [
                    '#667eea',
                    '#27ae60',
                    '#f39c12'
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
                        font: {
                            size: 14
                        }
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
            },
            cutout: '40%'
        }
    });
}

// 障壁インパクトチャート
function initBarrierImpactChart() {
    const ctx = document.getElementById('barrierImpactChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: [
                'セキュリティ不安',
                'データ投入範囲',
                'プロンプトスキル',
                '事例不足',
                '学習機会',
                '社内ルール'
            ],
            datasets: [{
                label: '現在の課題レベル',
                data: [85, 78, 65, 72, 68, 80],
                backgroundColor: 'rgba(231, 76, 60, 0.2)',
                borderColor: '#e74c3c',
                borderWidth: 3,
                pointBackgroundColor: '#e74c3c',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6
            }, {
                label: '改善目標',
                data: [30, 25, 80, 85, 90, 20],
                backgroundColor: 'rgba(46, 204, 113, 0.2)',
                borderColor: '#2ecc71',
                borderWidth: 3,
                pointBackgroundColor: '#2ecc71',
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
                    position: 'top',
                    labels: {
                        color: 'white',
                        font: {
                            size: 14
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.r + '%';
                        }
                    }
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20,
                        color: 'rgba(255, 255, 255, 0.7)',
                        callback: function(value) {
                            return value + '%';
                        }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.3)'
                    },
                    angleLines: {
                        color: 'rgba(255, 255, 255, 0.3)'
                    },
                    pointLabels: {
                        color: 'white',
                        font: {
                            size: 12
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

// プログレスメーターのアニメーション
function initProgressMeters() {
    const meters = document.querySelectorAll('.meter-fill');
    
    const meterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const meter = entry.target;
                const width = meter.style.width;
                meter.style.width = '0%';
                
                setTimeout(() => {
                    meter.style.width = width;
                }, 500);
            }
        });
    });
    
    meters.forEach(meter => {
        meterObserver.observe(meter);
    });
}

// ロードマップ専用スクロールアニメーション
function initRoadmapScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // 特別なアニメーション処理
                if (entry.target.classList.contains('level-card')) {
                    animateLevelCard(entry.target);
                }
                
                if (entry.target.classList.contains('barrier-card')) {
                    animateBarrierCard(entry.target);
                }
                
                if (entry.target.classList.contains('pillar')) {
                    animatePillar(entry.target);
                }
                
                if (entry.target.classList.contains('timeline-phase')) {
                    animateTimelinePhase(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // アニメーション対象の要素を監視
    const animateElements = document.querySelectorAll('.level-card, .barrier-card, .pillar, .timeline-phase, .roi-card, .factor-item');
    animateElements.forEach(element => {
        element.classList.add('animate-on-scroll');
        observer.observe(element);
    });
}

// レベルカードのアニメーション
function animateLevelCard(card) {
    const percentage = card.querySelector('.percentage');
    if (percentage) {
        percentage.style.transform = 'scale(0)';
        setTimeout(() => {
            percentage.style.transition = 'transform 0.5s ease';
            percentage.style.transform = 'scale(1)';
        }, 300);
    }
}

// 障壁カードのアニメーション
function animateBarrierCard(card) {
    const points = card.querySelectorAll('.barrier-points li');
    points.forEach((point, index) => {
        point.style.opacity = '0';
        point.style.transform = 'translateX(-20px)';
        setTimeout(() => {
            point.style.transition = 'all 0.3s ease';
            point.style.opacity = '1';
            point.style.transform = 'translateX(0)';
        }, index * 100 + 200);
    });
}

// 戦略柱のアニメーション
function animatePillar(pillar) {
    const actionItems = pillar.querySelectorAll('.action-item');
    actionItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        setTimeout(() => {
            item.style.transition = 'all 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 150 + 300);
    });
}

// タイムラインフェーズのアニメーション
function animateTimelinePhase(phase) {
    const phaseNumber = phase.querySelector('.phase-number');
    const metrics = phase.querySelectorAll('.metric');
    
    if (phaseNumber) {
        phaseNumber.style.transform = 'scale(0) rotate(180deg)';
        setTimeout(() => {
            phaseNumber.style.transition = 'transform 0.6s ease';
            phaseNumber.style.transform = 'scale(1) rotate(0deg)';
        }, 200);
    }
    
    metrics.forEach((metric, index) => {
        metric.style.opacity = '0';
        metric.style.transform = 'translateX(30px)';
        setTimeout(() => {
            metric.style.transition = 'all 0.4s ease';
            metric.style.opacity = '1';
            metric.style.transform = 'translateX(0)';
        }, index * 100 + 400);
    });
}

// カウントアップアニメーション
function animateCountUp(element, target, suffix = '') {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 20);
}

// ROI値のカウントアップアニメーション
function initROICounters() {
    const roiObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const roiValue = entry.target.querySelector('.roi-value');
                if (roiValue && !roiValue.classList.contains('animated')) {
                    roiValue.classList.add('animated');
                    const text = roiValue.textContent;
                    const match = text.match(/(\d+(?:\.\d+)?)/);
                    if (match) {
                        const number = parseFloat(match[1]);
                        const suffix = text.replace(match[1], '');
                        roiValue.textContent = '0' + suffix;
                        animateCountUp(roiValue, number, suffix);
                    }
                }
            }
        });
    });
    
    const roiCards = document.querySelectorAll('.roi-card');
    roiCards.forEach(card => {
        roiObserver.observe(card);
    });
}

// パララックス効果
function initParallaxEffect() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.pillar-icon, .phase-number');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed / 10);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ホバー効果の強化
function initEnhancedHoverEffects() {
    // レベルカードのホバー効果
    const levelCards = document.querySelectorAll('.level-card');
    levelCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotateY(5deg)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateY(0deg)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });
    
    // 戦略柱のホバー効果
    const pillars = document.querySelectorAll('.pillar');
    pillars.forEach(pillar => {
        pillar.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.pillar-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotateY(15deg)';
            }
        });
        
        pillar.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.pillar-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotateY(0deg)';
            }
        });
    });
}

// 初期化時に全ての拡張機能を有効化
window.addEventListener('load', function() {
    initROICounters();
    initParallaxEffect();
    initEnhancedHoverEffects();
});

// ページ遷移のスムーズ化
function initSmoothPageTransitions() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.navigation').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// アクティブナビゲーションの管理
function initActiveNavigation() {
    const sections = document.querySelectorAll('.section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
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

// 最終的な初期化
document.addEventListener('DOMContentLoaded', function() {
    initSmoothPageTransitions();
    initActiveNavigation();
});

// デバッグ用の関数
function logChartData() {
    console.log('Skill Level Distribution:', {
        advanced: '20%',
        practical: '60%',
        exploring: '20%'
    });
    
    console.log('Barrier Impact Levels:', {
        security: '85%',
        dataScope: '78%',
        promptSkill: '65%',
        examples: '72%',
        learningOpportunity: '68%',
        internalRules: '80%'
    });
}

// エクスポート機能（開発時のデバッグ用）
window.roadmapDebug = {
    logChartData: logChartData,
    animateLevelCard: animateLevelCard,
    animateBarrierCard: animateBarrierCard,
    animatePillar: animatePillar
};