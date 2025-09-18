// 神秘塔罗占卜系统 - 主要逻辑控制
class TarotReader {
    constructor() {
        this.currentSpread = null;
        this.drawnCards = [];
        this.isReading = false;
        this.init();
    }

    // 初始化应用
    init() {
        // 添加错误处理
        window.addEventListener('error', (e) => {
            console.error('应用错误:', e.error);
            this.showErrorMessage('发生了神秘的错误，请刷新页面重试');
        });

        this.bindEvents();
        this.createStarField();
        this.addMysticalEffects();
        this.optimizePerformance();
        this.addAccessibilityFeatures();
    }

    // 性能优化
    optimizePerformance() {
        // 使用requestAnimationFrame优化动画
        this.animationFrameId = null;

        // 节流滚动事件
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            if (scrollTimeout) clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                this.handleScroll();
            }, 16); // 60fps
        });

        // 预加载关键资源
        this.preloadResources();
    }

    // 添加无障碍功能
    addAccessibilityFeatures() {
        // 为卡牌添加键盘导航
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const modal = document.querySelector('.card-detail-modal');
                if (modal) {
                    document.body.removeChild(modal);
                }
            }
        });

        // 为按钮添加ARIA标签
        document.querySelectorAll('.spread-btn').forEach((btn, index) => {
            btn.setAttribute('aria-label', `选择${btn.textContent.trim()}牌阵`);
            btn.setAttribute('tabindex', '0');
        });

        // 添加焦点管理
        this.manageFocus();
    }

    // 焦点管理
    manageFocus() {
        const focusableElements = document.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        focusableElements.forEach(el => {
            el.addEventListener('focus', () => {
                el.style.outline = '2px solid var(--mystical-gold)';
            });

            el.addEventListener('blur', () => {
                el.style.outline = '';
            });
        });
    }

    // 预加载资源
    preloadResources() {
        // 这里可以预加载字体或其他资源
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = 'https://fonts.googleapis.com';
        document.head.appendChild(link);
    }

    // 处理滚动事件
    handleScroll() {
        const scrollY = window.scrollY;
        const stars = document.querySelectorAll('.star');

        // 视差滚动效果
        stars.forEach((star, index) => {
            const speed = 0.1 + (index % 3) * 0.05;
            star.style.transform = `translateY(${scrollY * speed}px)`;
        });
    }

    // 显示错误消息
    showErrorMessage(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #ff6b6b, #ee5a52);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            z-index: 10000;
            animation: slideDown 0.3s ease-out;
        `;

        document.body.appendChild(errorDiv);

        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.style.animation = 'slideUp 0.3s ease-out';
                setTimeout(() => {
                    document.body.removeChild(errorDiv);
                }, 300);
            }
        }, 5000);
    }

    // 响应式优化
    handleResize() {
        const isMobile = window.innerWidth <= 768;

        if (isMobile) {
            // 移动端优化
            document.querySelectorAll('.particle').forEach(p => p.remove());
            document.querySelectorAll('.shooting-star').forEach(s => s.remove());
        } else {
            // 桌面端恢复特效
            if (!document.querySelector('.magic-particles')) {
                this.createMagicParticles();
            }
        }
    }

    // 绑定事件监听器
    bindEvents() {
        // 牌阵选择按钮
        document.querySelectorAll('.spread-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const spreadType = e.currentTarget.dataset.spread;
                this.selectSpread(spreadType);
            });
        });

        // 开始占卜按钮
        const drawButton = document.getElementById('draw-cards');
        if (drawButton) {
            drawButton.addEventListener('click', () => this.startReading());
        }

        // 重新选择按钮
        const resetButton = document.getElementById('reset-spread');
        if (resetButton) {
            resetButton.addEventListener('click', () => this.resetSpread());
        }

        // 新占卜按钮
        const newReadingButton = document.getElementById('new-reading');
        if (newReadingButton) {
            newReadingButton.addEventListener('click', () => this.startNewReading());
        }
    }

    // 创建动态星空效果
    createStarField() {
        const starfield = document.querySelector('.starfield');
        if (!starfield) return;

        // 清空现有星星
        starfield.innerHTML = '';

        // 创建随机星星
        for (let i = 0; i < 50; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.cssText = `
                position: absolute;
                width: ${Math.random() * 3 + 1}px;
                height: ${Math.random() * 3 + 1}px;
                background: #E6E6FA;
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: twinkle ${Math.random() * 3 + 2}s infinite;
                opacity: ${Math.random() * 0.8 + 0.2};
            `;
            starfield.appendChild(star);
        }

        // 添加星星闪烁动画
        const style = document.createElement('style');
        style.textContent = `
            @keyframes twinkle {
                0%, 100% { opacity: 0.2; }
                50% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    // 添加神秘特效
    addMysticalEffects() {
        // 为主要元素添加进入动画
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        });

        document.querySelectorAll('.spread-btn, .mystical-title').forEach(el => {
            observer.observe(el);
        });

        // 创建星轨特效
        this.createStarTrails();

        // 创建魔法粒子
        this.createMagicParticles();

        // 添加紫藤缠绕效果
        this.createWisteriaVines();

        // 为牌阵区域添加光晕效果
        this.addMysticalAuras();
    }

    // 创建星轨特效
    createStarTrails() {
        const starTrail = document.createElement('div');
        starTrail.className = 'star-trail';
        document.body.appendChild(starTrail);

        // 创建流星效果
        setInterval(() => {
            if (document.querySelectorAll('.shooting-star').length < 5) {
                const shootingStar = document.createElement('div');
                shootingStar.className = 'shooting-star';
                shootingStar.style.left = Math.random() * -200 + 'px';
                shootingStar.style.top = Math.random() * window.innerHeight + 'px';
                shootingStar.style.animationDelay = Math.random() * 2 + 's';
                starTrail.appendChild(shootingStar);

                // 8秒后移除流星
                setTimeout(() => {
                    if (shootingStar.parentNode) {
                        shootingStar.parentNode.removeChild(shootingStar);
                    }
                }, 8000);
            }
        }, 3000);
    }

    // 创建魔法粒子
    createMagicParticles() {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'magic-particles';
        document.body.appendChild(particleContainer);

        setInterval(() => {
            if (document.querySelectorAll('.particle').length < 20) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * window.innerWidth + 'px';
                particle.style.animationDelay = Math.random() * 3 + 's';
                particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
                particleContainer.appendChild(particle);

                // 6秒后移除粒子
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 6000);
            }
        }, 1000);
    }

    // 创建紫藤缠绕效果
    createWisteriaVines() {
        const positions = [
            { top: '10%', left: '5%' },
            { top: '20%', right: '5%' },
            { bottom: '15%', left: '8%' },
            { bottom: '25%', right: '8%' }
        ];

        positions.forEach((pos, index) => {
            const vine = document.createElement('div');
            vine.className = 'wisteria-vine';
            vine.style.animationDelay = index * 3 + 's';

            Object.keys(pos).forEach(key => {
                vine.style[key] = pos[key];
            });

            document.body.appendChild(vine);
        });
    }

    // 添加神秘光晕效果
    addMysticalAuras() {
        // 为牌阵选择区域添加光晕
        const spreadSelector = document.querySelector('.spread-selector');
        if (spreadSelector) {
            const aura = document.createElement('div');
            aura.className = 'mystical-aura';
            spreadSelector.style.position = 'relative';
            spreadSelector.appendChild(aura);
        }

        // 为占卜区域添加水晶球效果
        const divinationArea = document.querySelector('.divination-area');
        if (divinationArea) {
            const crystalBall = document.createElement('div');
            crystalBall.className = 'crystal-ball-effect';
            crystalBall.style.top = '20px';
            crystalBall.style.right = '20px';
            divinationArea.style.position = 'relative';
            divinationArea.appendChild(crystalBall);
        }
    }

    // 选择牌阵
    selectSpread(spreadType) {
        this.currentSpread = spreadType;

        // 隐藏牌阵选择，显示占卜区域
        document.querySelector('.spread-selector').style.display = 'none';
        document.querySelector('.divination-area').style.display = 'block';

        // 显示对应的牌阵布局
        document.querySelectorAll('.spread').forEach(spread => {
            spread.style.display = 'none';
        });
        document.getElementById(`${spreadType}-spread`).style.display = 'block';

        // 为区域添加进入动画
        setTimeout(() => {
            document.querySelector('.divination-area').classList.add('fade-in-up');
        }, 100);

        // 播放神秘音效（可选）
        this.playMysticalSound();
    }

    // 开始占卜
    async startReading() {
        if (this.isReading) return;

        this.isReading = true;
        const drawButton = document.getElementById('draw-cards');
        drawButton.disabled = true;
        drawButton.textContent = '正在占卜...';

        try {
            // 抽取牌阵
            const spreadResult = drawSpread(this.currentSpread);
            this.drawnCards = spreadResult.cards;

            // 显示抽牌动画
            await this.animateCardDraw();

            // 显示解读
            this.showInterpretation(spreadResult);

        } catch (error) {
            console.error('占卜过程中发生错误:', error);
            alert('占卜过程中发生了神秘的错误，请重试');
        } finally {
            this.isReading = false;
            drawButton.disabled = false;
            drawButton.textContent = '开始占卜';
        }
    }

    // 抽牌动画
    async animateCardDraw() {
        const positions = document.querySelectorAll('.card-position');

        for (let i = 0; i < this.drawnCards.length; i++) {
            await new Promise(resolve => {
                setTimeout(() => {
                    const position = positions[i];
                    const card = this.drawnCards[i];

                    // 创建卡牌元素
                    const cardElement = this.createCardElement(card);

                    // 添加翻牌动画
                    cardElement.style.transform = 'rotateY(180deg)';
                    position.innerHTML = '';
                    position.appendChild(cardElement);

                    // 翻牌效果
                    setTimeout(() => {
                        cardElement.style.transform = card.position === 'reversed' ?
                            'rotateY(0deg) rotateZ(180deg)' : 'rotateY(0deg)';
                        cardElement.classList.add('card-revealed');
                    }, 300);

                    resolve();
                }, i * 800); // 每张牌间隔800ms
            });
        }
    }

    // 创建卡牌元素
    createCardElement(card) {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'tarot-card';

        const isReversed = card.position === 'reversed';
        const interpretation = isReversed ? card.reversed : card.upright;

        cardDiv.innerHTML = `
            <div class="card-front">
                <div class="card-name">${card.name}</div>
                <div class="card-symbol">${card.symbol}</div>
                <div class="card-suit">${card.suit || '大阿尔卡纳'}</div>
                ${isReversed ? '<div class="reversed-indicator">逆位</div>' : ''}
            </div>
            <div class="card-back">
                <div class="card-back-design">🐍</div>
                <div class="rune-text">ᚱᚢᚾᛖ</div>
            </div>
        `;

        // 添加卡牌点击事件
        cardDiv.addEventListener('click', () => {
            this.showCardDetail(card);
        });

        return cardDiv;
    }

    // 显示解读
    showInterpretation(spreadResult) {
        // 隐藏占卜区域，显示解读区域
        document.querySelector('.divination-area').style.display = 'none';
        document.querySelector('.interpretation-area').style.display = 'block';

        // 显示选中的卡牌
        this.displaySelectedCards();

        // 生成解读文本
        this.generateReading(spreadResult);

        // 添加进入动画
        setTimeout(() => {
            document.querySelector('.interpretation-area').classList.add('fade-in-up');
        }, 100);
    }

    // 显示选中的卡牌
    displaySelectedCards() {
        const container = document.querySelector('.selected-cards');
        container.innerHTML = '';

        this.drawnCards.forEach((card, index) => {
            const cardElement = this.createCardElement(card);
            cardElement.classList.add('selected-card');

            // 添加位置标签
            if (this.currentSpread === 'threecards') {
                const positionLabel = document.createElement('div');
                positionLabel.className = 'card-position-label';
                positionLabel.textContent = SPREADS[this.currentSpread].positionNames[index];
                cardElement.appendChild(positionLabel);
            } else if (this.currentSpread === 'celtic') {
                const positionLabel = document.createElement('div');
                positionLabel.className = 'card-position-label';
                positionLabel.textContent = SPREADS[this.currentSpread].positionNames[index];
                cardElement.appendChild(positionLabel);
            }

            container.appendChild(cardElement);
        });
    }

    // 生成解读文本
    generateReading(spreadResult) {
        const readingContainer = document.querySelector('.reading-text');
        let readingText = '';

        // 根据牌阵类型生成不同的解读
        switch (this.currentSpread) {
            case 'daily':
                readingText = this.generateDailyReading();
                break;
            case 'threecards':
                readingText = this.generateThreeCardsReading();
                break;
            case 'celtic':
                readingText = this.generateCelticReading();
                break;
        }

        readingContainer.innerHTML = readingText;
    }

    // 生成单日指引解读
    generateDailyReading() {
        const card = this.drawnCards[0];
        const isReversed = card.position === 'reversed';
        const interpretation = isReversed ? card.reversed : card.upright;

        return `
            <h3>🌙 今日指引 🌙</h3>
            <div class="card-interpretation">
                <h4>${card.name} ${isReversed ? '(逆位)' : '(正位)'}</h4>
                <p><strong>整体运势：</strong>${interpretation.meaning}</p>
                <p><strong>爱情运势：</strong>${interpretation.love}</p>
                <p><strong>事业运势：</strong>${interpretation.career}</p>
                <p><strong>财运运势：</strong>${interpretation.money}</p>
            </div>
            <div class="mystical-advice">
                <p>✨ 今日的星辰为你指引方向，${card.name}的能量将伴随你一整天。
                ${isReversed ? '逆位的提醒让你审视内心，寻找真正的答案。' : '正位的力量将为你带来积极的改变。'}</p>
            </div>
        `;
    }

    // 生成三牌阵解读
    generateThreeCardsReading() {
        const [past, present, future] = this.drawnCards;

        return `
            <h3>🔮 时间三重奏 🔮</h3>

            <div class="card-interpretation">
                <h4>过去 - ${past.name} ${past.position === 'reversed' ? '(逆位)' : '(正位)'}</h4>
                <p>${(past.position === 'reversed' ? past.reversed : past.upright).meaning}</p>
            </div>

            <div class="card-interpretation">
                <h4>现在 - ${present.name} ${present.position === 'reversed' ? '(逆位)' : '(正位)'}</h4>
                <p>${(present.position === 'reversed' ? present.reversed : present.upright).meaning}</p>
            </div>

            <div class="card-interpretation">
                <h4>未来 - ${future.name} ${future.position === 'reversed' ? '(逆位)' : '(正位)'}</h4>
                <p>${(future.position === 'reversed' ? future.reversed : future.upright).meaning}</p>
            </div>

            <div class="mystical-advice">
                <p>✨ 时间的洪流中，你的过去塑造了现在，而现在的选择将决定未来。
                三张牌揭示了你生命中的重要转折点，用智慧拥抱变化，用勇气迎接挑战。</p>
            </div>
        `;
    }

    // 生成凯尔特十字解读
    generateCelticReading() {
        const positionNames = SPREADS.celtic.positionNames;
        let readingHTML = '<h3>✨ 凯尔特十字阵解读 ✨</h3>';

        this.drawnCards.forEach((card, index) => {
            const isReversed = card.position === 'reversed';
            const interpretation = isReversed ? card.reversed : card.upright;

            readingHTML += `
                <div class="card-interpretation">
                    <h4>${positionNames[index]} - ${card.name} ${isReversed ? '(逆位)' : '(正位)'}</h4>
                    <p>${interpretation.meaning}</p>
                </div>
            `;
        });

        readingHTML += `
            <div class="mystical-advice">
                <p>✨ 凯尔特十字阵为你揭示了人生的全貌，从内心到外界，从过去到未来。
                每一张牌都是命运的碎片，拼接成你独特的人生拼图。用心感受每一个信息，
                它们将指引你走向更好的自己。</p>
            </div>
        `;

        return readingHTML;
    }

    // 显示卡牌详情
    showCardDetail(card) {
        const isReversed = card.position === 'reversed';
        const interpretation = isReversed ? card.reversed : card.upright;

        const modal = document.createElement('div');
        modal.className = 'card-detail-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>${card.name} ${isReversed ? '(逆位)' : '(正位)'}</h2>
                <div class="card-symbol-large">${card.symbol}</div>
                <p><strong>关键词：</strong>${card.keywords ? card.keywords.join(', ') : '神秘, 智慧, 指引'}</p>
                <div class="detail-interpretation">
                    <h3>总体含义</h3>
                    <p>${interpretation.meaning}</p>
                    <h3>爱情</h3>
                    <p>${interpretation.love}</p>
                    <h3>事业</h3>
                    <p>${interpretation.career}</p>
                    <h3>财运</h3>
                    <p>${interpretation.money}</p>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // 关闭模态框
        modal.querySelector('.close-modal').addEventListener('click', () => {
            document.body.removeChild(modal);
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }

    // 重置牌阵
    resetSpread() {
        document.querySelector('.divination-area').style.display = 'none';
        document.querySelector('.interpretation-area').style.display = 'none';
        document.querySelector('.spread-selector').style.display = 'block';

        this.currentSpread = null;
        this.drawnCards = [];
    }

    // 开始新的占卜
    startNewReading() {
        this.resetSpread();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // 播放神秘音效（可选）
    playMysticalSound() {
        // 这里可以添加音效，如果需要的话
        // const audio = new Audio('mystical-sound.mp3');
        // audio.play().catch(e => console.log('音效播放失败:', e));
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    const tarotReader = new TarotReader();

    // 添加窗口大小变化监听
    window.addEventListener('resize', () => {
        tarotReader.handleResize();
    });

    // 添加加载完成提示
    window.addEventListener('load', () => {
        console.log('🔮 神秘塔罗殿堂已准备就绪 🔮');

        // 显示欢迎提示
        const welcomeMessage = document.createElement('div');
        welcomeMessage.innerHTML = '✨ 欢迎来到神秘塔罗殿堂 ✨<br>让星辰指引你的命运之路';
        welcomeMessage.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, var(--primary-purple), var(--deep-purple));
            color: var(--light-purple);
            padding: 2rem;
            border-radius: 15px;
            text-align: center;
            border: 2px solid var(--mystical-gold);
            z-index: 10000;
            animation: welcomeFade 3s ease-out forwards;
            box-shadow: 0 0 30px var(--shadow-purple);
        `;

        document.body.appendChild(welcomeMessage);

        setTimeout(() => {
            if (welcomeMessage.parentNode) {
                document.body.removeChild(welcomeMessage);
            }
        }, 3000);
    });
});

// 添加额外的CSS样式
const additionalStyles = `
    .card-revealed {
        animation: cardReveal 0.6s ease-out;
    }

    @keyframes cardReveal {
        from {
            transform: scale(0.8);
            opacity: 0;
        }
        to {
            transform: scale(1);
            opacity: 1;
        }
    }

    @keyframes slideDown {
        from {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }

    @keyframes slideUp {
        from {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        to {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
    }

    @keyframes welcomeFade {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
        20% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        80% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }

    .selected-card {
        margin: 0.5rem;
        transform: scale(0.8);
        cursor: pointer;
        transition: transform 0.3s ease;
    }

    .selected-card:hover {
        transform: scale(0.85);
    }

    .card-position-label {
        position: absolute;
        bottom: -25px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 0.7rem;
        color: var(--mystical-gold);
        font-weight: bold;
        text-shadow: 0 0 5px currentColor;
    }

    .card-interpretation {
        background: rgba(75, 0, 130, 0.1);
        padding: 1.5rem;
        margin: 1rem 0;
        border-radius: 10px;
        border-left: 3px solid var(--mystical-gold);
        backdrop-filter: blur(5px);
        transition: transform 0.3s ease;
    }

    .card-interpretation:hover {
        transform: translateX(5px);
    }

    .card-interpretation h4 {
        color: var(--mystical-gold);
        margin-bottom: 0.5rem;
        font-size: 1.2rem;
    }

    .mystical-advice {
        background: linear-gradient(135deg, rgba(230, 230, 250, 0.1), rgba(75, 0, 130, 0.1));
        padding: 2rem;
        border-radius: 15px;
        border: 1px solid var(--mystical-gold);
        margin-top: 2rem;
        text-align: center;
        font-style: italic;
        position: relative;
        overflow: hidden;
    }

    .mystical-advice::before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: linear-gradient(45deg, transparent, rgba(255, 215, 0, 0.05), transparent);
        animation: mysticalShine 4s linear infinite;
    }

    @keyframes mysticalShine {
        0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
        100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
    }

    .card-detail-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        animation: modalFadeIn 0.3s ease-out;
    }

    @keyframes modalFadeIn {
        from {
            opacity: 0;
            backdrop-filter: blur(0px);
        }
        to {
            opacity: 1;
            backdrop-filter: blur(5px);
        }
    }

    .modal-content {
        background: linear-gradient(135deg, var(--primary-purple), var(--deep-purple));
        padding: 2rem;
        border-radius: 20px;
        max-width: 500px;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
        border: 2px solid var(--mystical-gold);
        animation: modalSlideIn 0.4s ease-out;
        box-shadow: 0 0 50px var(--shadow-purple);
    }

    @keyframes modalSlideIn {
        from {
            transform: scale(0.8) translateY(50px);
            opacity: 0;
        }
        to {
            transform: scale(1) translateY(0);
            opacity: 1;
        }
    }

    .close-modal {
        position: absolute;
        top: 10px;
        right: 15px;
        font-size: 2rem;
        cursor: pointer;
        color: var(--mystical-gold);
        transition: all 0.3s ease;
    }

    .close-modal:hover {
        transform: scale(1.2);
        text-shadow: 0 0 10px currentColor;
    }

    .card-symbol-large {
        font-size: 4rem;
        text-align: center;
        margin: 1rem 0;
        animation: symbolPulse 2s ease-in-out infinite;
    }

    @keyframes symbolPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }

    .detail-interpretation h3 {
        color: var(--mystical-gold);
        margin-top: 1rem;
        margin-bottom: 0.5rem;
        border-bottom: 1px solid rgba(255, 215, 0, 0.3);
        padding-bottom: 0.3rem;
    }

    .reversed-indicator {
        position: absolute;
        top: 5px;
        right: 5px;
        background: linear-gradient(135deg, #ff6b6b, #ee5a52);
        color: white;
        padding: 2px 6px;
        border-radius: 5px;
        font-size: 0.6rem;
        font-weight: bold;
        box-shadow: 0 2px 5px rgba(0,0,0,0.3);
    }

    .card-back-design {
        font-size: 3rem;
        animation: rotate 8s linear infinite;
        filter: drop-shadow(0 0 10px var(--mystical-gold));
    }

    .rune-text {
        font-size: 1.2rem;
        color: var(--mystical-gold);
        text-shadow: 0 0 10px currentColor;
        margin-top: 1rem;
        letter-spacing: 2px;
    }

    /* 加载状态优化 */
    .loading-spinner {
        border: 3px solid rgba(230, 230, 250, 0.3);
        border-top: 3px solid var(--mystical-gold);
        border-radius: 50%;
        width: 30px;
        height: 30px;
        animation: spin 1s linear infinite;
        margin: 0 auto;
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }

    /* 无障碍改进 */
    @media (prefers-reduced-motion: reduce) {
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }

    /* 高对比度模式支持 */
    @media (prefers-contrast: high) {
        :root {
            --primary-purple: #000080;
            --light-purple: #ffffff;
            --mystical-gold: #ffff00;
        }
    }
`;

// 添加样式到页面
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);