import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Star, Sparkles, Globe } from 'lucide-react';
import { 
  createNetworkConfig, 
  SuiClientProvider, 
  WalletProvider,
  useCurrentAccount,
  useSignAndExecuteTransaction,
  useSuiClient,
  ConnectButton,
  useCurrentWallet
} from '@mysten/dapp-kit';
import { getFullnodeUrl } from '@mysten/sui/client';
import { Transaction } from '@mysten/sui/transactions';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '@mysten/dapp-kit/dist/index.css';

// Network configuration
const { networkConfig } = createNetworkConfig({
  testnet: { url: getFullnodeUrl('testnet') },
});

const queryClient = new QueryClient();

const PACKAGE_ID = import.meta.env.VITE_PACKAGE_ID;
const TREASURY_ID = import.meta.env.VITE_TREASURY_ID;
const CLAIMS_ID = import.meta.env.VITE_CLAIMS_ID;
const PROGRESS_REGISTRY_ID = import.meta.env.VITE_PROGRESS_REGISTRY_ID;
const ADMIN_CAP_ID = import.meta.env.VITE_ADMIN_CAP_ID;

console.log('🔍 Contract addresses:', {
  PACKAGE_ID,
  TREASURY_ID, 
  CLAIMS_ID,
  PROGRESS_REGISTRY_ID,
  ADMIN_CAP_ID
});

// Language Support
const LANGUAGES = {
  en: { name: 'English', flag: '🇺🇸' },
  es: { name: 'Español', flag: '🇪🇸' },
  zh: { name: '中文', flag: '🇨🇳' },
  ru: { name: 'Русский', flag: '🇷🇺' },
  fr: { name: 'Français', flag: '🇫🇷' },
  pt: { name: 'Português', flag: '🇧🇷' } 
};

const TRANSLATIONS = {
  en: {
    dailyHoro: 'Daily Horo',
    chooseYourSign: 'Choose Your Sign',
    connected: 'Connected',
    connectWalletButton: 'Connect Wallet',
    claimTodaysHoro: 'Claim Today\'s $HORO ✨',
    claiming: 'Claiming...',
    alreadyClaimedToday: 'Already Claimed Today',
    weeklyProgress: 'Weekly Progress',
    about: 'About',
    tokenomics: 'Tokenomics',
    help: 'Help',
    reset: 'Reset',
    completed: 'Completed',
    missed: 'Missed',
    available: 'Available',
    future: 'Future',
    wallet: 'Wallet',
    gasBalance: 'Gas Balance',
    gasLow: 'Low Gas Balance',
    gasNeeded: 'Please add testnet SUI to your wallet',
    getFreeGas: 'Get Free Testnet SUI',
    sufficientGas: 'Sufficient gas for transactions',
    verifyingClaim: 'Verifying claim status...',
    nextClaimAvailable: 'Next claim available tomorrow',
    alreadyClaimedMessage: 'Come back tomorrow for another cosmic blessing!',
    testnetDisclaimer: 'This app runs on Sui Testnet',
    testnetExplainer: 'Testnet tokens have no real value - they\'re for testing only!',
    dailyReading: 'Daily Reading',
    claimedAmountToday: 'Earned {amount} $HORO today!',
    loadingHoroscope: 'Loading your cosmic forecast...',
    horoscopeError: 'Unable to connect to the cosmic servers. Please try again.',
    retryHoroscope: 'Retry',
    sunday: 'Sunday',
    monday: 'Monday',
    tuesday: 'Tuesday',
    wednesday: 'Wednesday',
    thursday: 'Thursday',
    friday: 'Friday',
    saturday: 'Saturday',
    aries: 'Aries',
    taurus: 'Taurus',
    gemini: 'Gemini',
    cancer: 'Cancer',
    leo: 'Leo',
    virgo: 'Virgo',
    libra: 'Libra',
    scorpio: 'Scorpio',
    sagittarius: 'Sagittarius',
    capricorn: 'Capricorn',
    aquarius: 'Aquarius',
    pisces: 'Pisces'
  },
  es: {
    dailyHoro: 'Horo Diario',
    chooseYourSign: 'Elige Tu Signo',
    connected: 'Conectado',
    connectWalletButton: 'Conectar Billetera',
    claimTodaysHoro: 'Reclamar $HORO de Hoy ✨',
    claiming: 'Reclamando...',
    alreadyClaimedToday: 'Ya Reclamado Hoy',
    weeklyProgress: 'Progreso Semanal',
    about: 'Acerca de',
    tokenomics: 'Tokenomics',
    help: 'Ayuda',
    reset: 'Reiniciar',
    completed: 'Completado',
    missed: 'Perdido',
    available: 'Disponible',
    future: 'Futuro',
    wallet: 'Billetera',
    gasBalance: 'Saldo de Gas',
    gasLow: 'Saldo de Gas Bajo',
    gasNeeded: 'Por favor añade SUI de testnet a tu billetera',
    getFreeGas: 'Obtener SUI de Testnet Gratis',
    sufficientGas: 'Gas suficiente para transacciones',
    verifyingClaim: 'Verificando estado de reclamación...',
    nextClaimAvailable: 'Próxima reclamación disponible mañana',
    alreadyClaimedMessage: '¡Vuelve mañana para otra bendición cósmica!',
    testnetDisclaimer: 'Esta aplicación funciona en Sui Testnet',
    testnetExplainer: 'Los tokens de testnet no tienen valor real - ¡son solo para pruebas!',
    dailyReading: 'Lectura Diaria',
    claimedAmountToday: '¡Ganados {amount} $HORO hoy!',
    loadingHoroscope: 'Cargando tu pronóstico cósmico...',
    horoscopeError: 'No se pudo conectar con los servidores cósmicos. Inténtalo de nuevo.',
    retryHoroscope: 'Reintentar',
    sunday: 'Domingo',
    monday: 'Lunes',
    tuesday: 'Martes',
    wednesday: 'Miércoles',
    thursday: 'Jueves',
    friday: 'Viernes',
    saturday: 'Sábado',
    aries: 'Aries',
    taurus: 'Tauro',
    gemini: 'Géminis',
    cancer: 'Cáncer',
    leo: 'Leo',
    virgo: 'Virgo',
    libra: 'Libra',
    scorpio: 'Escorpio',
    sagittarius: 'Sagitario',
    capricorn: 'Capricornio',
    aquarius: 'Acuario',
    pisces: 'Piscis'
  },
  zh: {
    dailyHoro: '每日占星',
    chooseYourSign: '选择你的星座',
    connected: '已连接',
    connectWalletButton: '连接钱包',
    claimTodaysHoro: '领取今日 $HORO ✨',
    claiming: '领取中...',
    alreadyClaimedToday: '今日已领取',
    weeklyProgress: '每周进度',
    about: '关于',
    tokenomics: '代币经济学',
    help: '帮助',
    reset: '重置',
    completed: '已完成',
    missed: '已错过',
    available: '可领取',
    future: '未来',
    wallet: '钱包',
    gasBalance: 'Gas余额',
    gasLow: 'Gas余额不足',
    gasNeeded: '请向钱包添加测试网 SUI',
    getFreeGas: '获取免费测试网 SUI',
    sufficientGas: '有足够的 Gas 进行交易',
    verifyingClaim: '验证领取状态...',
    nextClaimAvailable: '下次领取将于明天开放',
    alreadyClaimedMessage: '明天再来领取另一个宇宙祝福吧！',
    testnetDisclaimer: '此应用运行在 Sui 测试网',
    testnetExplainer: '测试网代币没有实际价值 - 仅用于测试！',
    dailyReading: '每日运势',
    claimedAmountToday: '今日获得 {amount} $HORO！',
    loadingHoroscope: '正在加载你的宇宙运势...',
    horoscopeError: '无法连接到宇宙服务器。请重试。',
    retryHoroscope: '重试',
    sunday: '星期日',
    monday: '星期一',
    tuesday: '星期二',
    wednesday: '星期三',
    thursday: '星期四',
    friday: '星期五',
    saturday: '星期六',
    aries: '白羊座',
    taurus: '金牛座',
    gemini: '双子座',
    cancer: '巨蟹座',
    leo: '狮子座',
    virgo: '处女座',
    libra: '天秤座',
    scorpio: '天蝎座',
    sagittarius: '射手座',
    capricorn: '摩羯座',
    aquarius: '水瓶座',
    pisces: '双鱼座'
  },
  ru: {
    dailyHoro: 'Ежедневный Гороскоп',
    chooseYourSign: 'Выберите Ваш Знак',
    connected: 'Подключено',
    connectWalletButton: 'Подключить Кошелек',
    claimTodaysHoro: 'Получить Сегодняшний $HORO ✨',
    claiming: 'Получение...',
    alreadyClaimedToday: 'Уже Получено Сегодня',
    weeklyProgress: 'Недельный Прогресс',
    about: 'О Проекте',
    tokenomics: 'Токеномика',
    help: 'Помощь',
    reset: 'Сброс',
    completed: 'Завершено',
    missed: 'Пропущено',
    available: 'Доступно',
    future: 'Будущее',
    wallet: 'Кошелек',
    gasBalance: 'Баланс Gas',
    gasLow: 'Низкий Баланс Gas',
    gasNeeded: 'Пожалуйста, добавьте тестнет SUI в ваш кошелек',
    getFreeGas: 'Получить Бесплатный Тестнет SUI',
    sufficientGas: 'Достаточно газа для транзакций',
    verifyingClaim: 'Проверка статуса получения...',
    nextClaimAvailable: 'Следующее получение доступно завтра',
    alreadyClaimedMessage: 'Вернитесь завтра за еще одним космическим благословением!',
    testnetDisclaimer: 'Это приложение работает на Sui Testnet',
    testnetExplainer: 'Тестнет токены не имеют реальной стоимости - они только для тестирования!',
    dailyReading: 'Ежедневный Гороскоп',
    claimedAmountToday: 'Заработано {amount} $HORO сегодня!',
    loadingHoroscope: 'Загрузка вашего космического прогноза...',
    horoscopeError: 'Не удалось подключиться к космическим серверам. Попробуйте снова.',
    retryHoroscope: 'Повторить',
    sunday: 'Воскресенье',
    monday: 'Понедельник',
    tuesday: 'Вторник',
    wednesday: 'Среда',
    thursday: 'Четверг',
    friday: 'Пятница',
    saturday: 'Суббота',
    aries: 'Овен',
    taurus: 'Телец',
    gemini: 'Близнецы',
    cancer: 'Рак',
    leo: 'Лев',
    virgo: 'Дева',
    libra: 'Весы',
    scorpio: 'Скорпион',
    sagittarius: 'Стрелец',
    capricorn: 'Козерог',
    aquarius: 'Водолей',
    pisces: 'Рыбы'
  },
  fr: {
    dailyHoro: 'Horo Quotidien',
    chooseYourSign: 'Choisissez Votre Signe',
    connected: 'Connecté',
    connectWalletButton: 'Connecter le Portefeuille',
    claimTodaysHoro: 'Réclamer le $HORO d\'Aujourd\'hui ✨',
    claiming: 'Réclamation...',
    alreadyClaimedToday: 'Déjà Réclamé Aujourd\'hui',
    weeklyProgress: 'Progrès Hebdomadaire',
    about: 'À Propos',
    tokenomics: 'Tokenomics',
    help: 'Aide',
    reset: 'Réinitialiser',
    completed: 'Terminé',
    missed: 'Manqué',
    available: 'Disponible',
    future: 'Futur',
    wallet: 'Portefeuille',
    gasBalance: 'Solde de Gas',
    gasLow: 'Solde de Gas Faible',
    gasNeeded: 'Veuillez ajouter du SUI testnet à votre portefeuille',
    getFreeGas: 'Obtenir du SUI Testnet Gratuit',
    sufficientGas: 'Gas suffisant pour les transactions',
    verifyingClaim: 'Vérification du statut de réclamation...',
    nextClaimAvailable: 'Prochaine réclamation disponible demain',
    alreadyClaimedMessage: 'Revenez demain pour une autre bénédiction cosmique !',
    testnetDisclaimer: 'Cette application fonctionne sur Sui Testnet',
    testnetExplainer: 'Les jetons testnet n\'ont aucune valeur réelle - ils sont uniquement pour les tests !',
    dailyReading: 'Lecture Quotidienne',
    claimedAmountToday: 'Gagné {amount} $HORO aujourd\'hui !',
    loadingHoroscope: 'Chargement de votre prévision cosmique...',
    horoscopeError: 'Impossible de se connecter aux serveurs cosmiques. Veuillez réessayer.',
    retryHoroscope: 'Réessayer',
    sunday: 'Dimanche',
    monday: 'Lundi',
    tuesday: 'Mardi',
    wednesday: 'Mercredi',
    thursday: 'Jeudi',
    friday: 'Vendredi',
    saturday: 'Samedi',
    aries: 'Bélier',
    taurus: 'Taureau',
    gemini: 'Gémeaux',
    cancer: 'Cancer',
    leo: 'Lion',
    virgo: 'Vierge',
    libra: 'Balance',
    scorpio: 'Scorpion',
    sagittarius: 'Sagittaire',
    capricorn: 'Capricorne',
    aquarius: 'Verseau',
    pisces: 'Poissons'
  },
  pt: {
    dailyHoro: 'Horo Diário',
    chooseYourSign: 'Escolha Seu Signo',
    connected: 'Conectado',
    connectWalletButton: 'Conectar Carteira',
    claimTodaysHoro: 'Reivindicar $HORO de Hoje ✨',
    claiming: 'Reivindicando...',
    alreadyClaimedToday: 'Já Reivindicado Hoje',
    weeklyProgress: 'Progresso Semanal',
    about: 'Sobre',
    tokenomics: 'Tokenomics',
    help: 'Ajuda',
    reset: 'Redefinir',
    completed: 'Concluído',
    missed: 'Perdido',
    available: 'Disponível',
    future: 'Futuro',
    wallet: 'Carteira',
    gasBalance: 'Saldo de Gas',
    gasLow: 'Saldo de Gas Baixo',
    gasNeeded: 'Por favor, adicione SUI de testnet à sua carteira',
    getFreeGas: 'Obter SUI de Testnet Grátis',
    sufficientGas: 'Gas suficiente para transações',
    verifyingClaim: 'Verificando status da reivindicação...',
    nextClaimAvailable: 'Próxima reivindicação disponível amanhã',
    alreadyClaimedMessage: 'Volte amanhã para outra bênção cósmica!',
    testnetDisclaimer: 'Este aplicativo roda no Sui Testnet',
    testnetExplainer: 'Tokens de testnet não têm valor real - são apenas para testes!',
    dailyReading: 'Leitura Diária',
    claimedAmountToday: 'Ganhou {amount} $HORO hoje!',
    loadingHoroscope: 'Carregando sua previsão cósmica...',
    horoscopeError: 'Não foi possível conectar aos servidores cósmicos. Tente novamente.',
    retryHoroscope: 'Tentar Novamente',
    sunday: 'Domingo',
    monday: 'Segunda-feira',
    tuesday: 'Terça-feira',
    wednesday: 'Quarta-feira',
    thursday: 'Quinta-feira',
    friday: 'Sexta-feira',
    saturday: 'Sábado',
    aries: 'Áries',
    taurus: 'Touro',
    gemini: 'Gêmeos',
    cancer: 'Câncer',
    leo: 'Leão',
    virgo: 'Virgem',
    libra: 'Libra',
    scorpio: 'Escorpião',
    sagittarius: 'Sagitário',
    capricorn: 'Capricórnio',
    aquarius: 'Aquário',
    pisces: 'Peixes'
  }
};

// Modal translations
const MODAL_TRANSLATIONS = {
  en: {
    aboutHoro: 'About Horo',
    whatIsHoro: 'What is Horo?',
    whatIsHoroText: 'Horo is a magical daily horoscope app that rewards you with $HORO tokens for checking your cosmic forecast. Each day brings new wisdom from the stars and cryptocurrency rewards for staying connected to the universe.',
    whereIsHoro: 'Where does Horo live?',
    whereIsHoroText: 'Horo lives on the Sui blockchain, a fast and secure network that ensures your daily claims are protected by smart contracts.',
    whenIsHoro: 'When can I claim?',
    whenIsHoroText: 'You can claim your daily $HORO tokens once every 24 hours. The cosmic energy resets each day, bringing fresh rewards and new horoscope insights.',
    whyHoro: 'Why Horo?',
    whyHoroText: 'Because the universe rewards those who seek wisdom. Horo combines ancient astrological wisdom with modern blockchain technology to create a truly magical experience.',
    whatsNext: 'What\'s next?',
    whatsNextText: 'Keep claiming daily to build your cosmic streak and earn more $HORO tokens. The longer your streak, the greater your rewards!',
    contractAddress: 'Smart Contract Address',
    tokenomics: 'Tokenomics',
    totalSupplyTitle: 'Total Supply',
    totalSupply: '10,000,000,000,000 $HORO',
    fixedSupply: 'Fixed Supply - No Inflation',
    allocationBreakdown: 'Allocation Breakdown',
    dailyClaims: 'Daily Claims (100%)',
    helpTitle: 'Help & Support',
    switchToTestnet: 'Switch to Sui Testnet',
    switchToTestnetText: 'This app runs on Sui Testnet. Please switch your wallet to testnet mode.',
    needTestnetSui: 'Need Testnet SUI?',
    needTestnetSuiText: 'You need testnet SUI for gas fees. Use the faucet button to get free testnet SUI.',
    troubleshooting: 'Troubleshooting',
    troubleshootingText: 'If you\'re having issues, try refreshing the page or reconnecting your wallet.'
  },
  es: {
    aboutHoro: 'Acerca de Horo',
    whatIsHoro: '¿Qué es Horo?',
    whatIsHoroText: 'Horo es una aplicación mágica de horóscopo diario que te recompensa con tokens $HORO por verificar tu pronóstico cósmico. Cada día trae nueva sabiduría de las estrellas y recompensas en criptomonedas por mantenerse conectado con el universo.',
    whereIsHoro: '¿Dónde vive Horo?',
    whereIsHoroText: 'Horo vive en la blockchain de Sui, una red rápida y segura que garantiza que tus reclamaciones diarias estén protegidas por contratos inteligentes.',
    whenIsHoro: '¿Cuándo puedo reclamar?',
    whenIsHoroText: 'Puedes reclamar tus tokens $HORO diarios una vez cada 24 horas. La energía cósmica se reinicia cada día, trayendo recompensas frescas y nuevos conocimientos de horóscopo.',
    whyHoro: '¿Por qué Horo?',
    whyHoroText: 'Porque el universo recompensa a quienes buscan sabiduría. Horo combina la sabiduría astrológica antigua con la tecnología blockchain moderna para crear una experiencia verdaderamente mágica.',
    whatsNext: '¿Qué sigue?',
    whatsNextText: 'Sigue reclamando diariamente para construir tu racha cósmica y ganar más tokens $HORO. ¡Cuanto más larga sea tu racha, mayores serán tus recompensas!',
    contractAddress: 'Dirección del Contrato Inteligente',
    tokenomics: 'Tokenomics',
    totalSupplyTitle: 'Suministro Total',
    totalSupply: '10,000,000,000,000 $HORO',
    fixedSupply: 'Suministro Fijo - Sin Inflación',
    allocationBreakdown: 'Desglose de Asignación',
    dailyClaims: 'Reclamaciones Diarias (100%)',
    helpTitle: 'Ayuda y Soporte',
    switchToTestnet: 'Cambiar a Sui Testnet',
    switchToTestnetText: 'Esta aplicación funciona en Sui Testnet. Por favor, cambia tu billetera al modo testnet.',
    needTestnetSui: '¿Necesitas SUI de Testnet?',
    needTestnetSuiText: 'Necesitas SUI de testnet para las tarifas de gas. Usa el botón del faucet para obtener SUI de testnet gratis.',
    troubleshooting: 'Solución de Problemas',
    troubleshootingText: 'Si tienes problemas, intenta actualizar la página o reconectar tu billetera.'
  },
  zh: {
    aboutHoro: '关于 Horo',
    whatIsHoro: '什么是 Horo？',
    whatIsHoroText: 'Horo 是一个神奇的每日占星应用，通过查看你的宇宙运势来奖励你 $HORO 代币。每一天都会带来来自星星的新智慧，以及保持与宇宙连接的加密货币奖励。',
    whereIsHoro: 'Horo 在哪里运行？',
    whereIsHoroText: 'Horo 运行在 Sui 区块链上，这是一个快速且安全的网络，确保你的每日领取受到智能合约的保护。',
    whenIsHoro: '我什么时候可以领取？',
    whenIsHoroText: '你可以每 24 小时领取一次每日 $HORO 代币。宇宙能量每天重置，带来新的奖励和新的占星洞察。',
    whyHoro: '为什么选择 Horo？',
    whyHoroText: '因为宇宙会奖励那些寻求智慧的人。Horo 将古老的占星智慧与现代区块链技术相结合，创造真正神奇的体验。',
    whatsNext: '接下来是什么？',
    whatsNextText: '继续每日领取以建立你的宇宙连胜并赚取更多 $HORO 代币。你的连胜越长，奖励就越大！',
    contractAddress: '智能合约地址',
    tokenomics: '代币经济学',
    totalSupplyTitle: '总供应量',
    totalSupply: '10,000,000,000,000 $HORO',
    fixedSupply: '固定供应量 - 无通货膨胀',
    allocationBreakdown: '分配明细',
    dailyClaims: '每日领取 (100%)',
    helpTitle: '帮助与支持',
    switchToTestnet: '切换到 Sui 测试网',
    switchToTestnetText: '此应用运行在 Sui 测试网上。请将你的钱包切换到测试网模式。',
    needTestnetSui: '需要测试网 SUI？',
    needTestnetSuiText: '你需要测试网 SUI 来支付 Gas 费用。使用水龙头按钮获取免费的测试网 SUI。',
    troubleshooting: '故障排除',
    troubleshootingText: '如果你遇到问题，请尝试刷新页面或重新连接你的钱包。'
  },
  ru: {
    aboutHoro: 'О Horo',
    whatIsHoro: 'Что такое Horo?',
    whatIsHoroText: 'Horo - это волшебное ежедневное приложение-гороскоп, которое награждает вас токенами $HORO за проверку вашего космического прогноза. Каждый день приносит новую мудрость от звезд и криптовалютные награды за поддержание связи с вселенной.',
    whereIsHoro: 'Где работает Horo?',
    whereIsHoroText: 'Horo работает на блокчейне Sui, быстрой и безопасной сети, которая гарантирует, что ваши ежедневные получения защищены смарт-контрактами.',
    whenIsHoro: 'Когда я могу получить?',
    whenIsHoroText: 'Вы можете получать свои ежедневные токены $HORO раз в 24 часа. Космическая энергия сбрасывается каждый день, принося свежие награды и новые гороскопические прозрения.',
    whyHoro: 'Почему Horo?',
    whyHoroText: 'Потому что вселенная награждает тех, кто ищет мудрость. Horo сочетает древнюю астрологическую мудрость с современными технологиями блокчейна, чтобы создать поистине магический опыт.',
    whatsNext: 'Что дальше?',
    whatsNextText: 'Продолжайте получать ежедневно, чтобы построить свою космическую серию и заработать больше токенов $HORO. Чем длиннее ваша серия, тем больше ваши награды!',
    contractAddress: 'Адрес Смарт-Контракта',
    tokenomics: 'Токеномика',
    totalSupplyTitle: 'Общее Предложение',
    totalSupply: '10,000,000,000,000 $HORO',
    fixedSupply: 'Фиксированное Предложение - Без Инфляции',
    allocationBreakdown: 'Распределение Выделения',
    dailyClaims: 'Ежедневные Получения (100%)',
    helpTitle: 'Помощь и Поддержка',
    switchToTestnet: 'Переключиться на Sui Testnet',
    switchToTestnetText: 'Это приложение работает на Sui Testnet. Пожалуйста, переключите ваш кошелек в режим testnet.',
    needTestnetSui: 'Нужен Тестнет SUI?',
    needTestnetSuiText: 'Вам нужен тестнет SUI для оплаты комиссий за газ. Используйте кнопку крана, чтобы получить бесплатный тестнет SUI.',
    troubleshooting: 'Решение Проблем',
    troubleshootingText: 'Если у вас возникли проблемы, попробуйте обновить страницу или переподключить ваш кошелек.'
  },
  fr: {
    aboutHoro: 'À Propos de Horo',
    whatIsHoro: 'Qu\'est-ce que Horo?',
    whatIsHoroText: 'Horo est une application magique d\'horoscope quotidien qui vous récompense avec des jetons $HORO pour vérifier votre prévision cosmique. Chaque jour apporte une nouvelle sagesse des étoiles et des récompenses en cryptomonnaie pour rester connecté à l\'univers.',
    whereIsHoro: 'Où vit Horo?',
    whereIsHoroText: 'Horo vit sur la blockchain Sui, un réseau rapide et sécurisé qui garantit que vos réclamations quotidiennes sont protégées par des contrats intelligents.',
    whenIsHoro: 'Quand puis-je réclamer?',
    whenIsHoroText: 'Vous pouvez réclamer vos jetons $HORO quotidiens une fois toutes les 24 heures. L\'énergie cosmique se réinitialise chaque jour, apportant des récompenses fraîches et de nouveaux aperçus astrologiques.',
    whyHoro: 'Pourquoi Horo?',
    whyHoroText: 'Parce que l\'univers récompense ceux qui cherchent la sagesse. Horo combine la sagesse astrologique ancienne avec la technologie blockchain moderne pour créer une expérience vraiment magique.',
    whatsNext: 'Qu\'est-ce qui suit?',
    whatsNextText: 'Continuez à réclamer quotidiennement pour construire votre série cosmique et gagner plus de jetons $HORO. Plus votre série est longue, plus vos récompenses sont grandes!',
    contractAddress: 'Adresse du Contrat Intelligent',
    tokenomics: 'Tokenomics',
    totalSupplyTitle: 'Offre Totale',
    totalSupply: '10,000,000,000,000 $HORO',
    fixedSupply: 'Offre Fixe - Aucune Inflation',
    allocationBreakdown: 'Répartition de l\'Allocation',
    dailyClaims: 'Réclamations Quotidiennes (100%)',
    helpTitle: 'Aide et Support',
    switchToTestnet: 'Passer à Sui Testnet',
    switchToTestnetText: 'Cette application fonctionne sur Sui Testnet. Veuillez basculer votre portefeuille en mode testnet.',
    needTestnetSui: 'Besoin de SUI Testnet?',
    needTestnetSuiText: 'Vous avez besoin de SUI testnet pour les frais de gaz. Utilisez le bouton du robinet pour obtenir du SUI testnet gratuit.',
    troubleshooting: 'Dépannage',
    troubleshootingText: 'Si vous rencontrez des problèmes, essayez de rafraîchir la page ou de reconnecter votre portefeuille.'
  },
  pt: {
    aboutHoro: 'Sobre Horo',
    whatIsHoro: 'O que é Horo?',
    whatIsHoroText: 'Horo é um aplicativo mágico de horóscopo diário que recompensa você com tokens $HORO por verificar sua previsão cósmica. Cada dia traz nova sabedoria das estrelas e recompensas em criptomoedas por permanecer conectado ao universo.',
    whereIsHoro: 'Onde o Horo vive?',
    whereIsHoroText: 'Horo vive na blockchain Sui, uma rede rápida e segura que garante que suas reivindicações diárias estejam protegidas por contratos inteligentes.',
    whenIsHoro: 'Quando posso reivindicar?',
    whenIsHoroText: 'Você pode reivindicar seus tokens $HORO diários uma vez a cada 24 horas. A energia cósmica é resetada a cada dia, trazendo recompensas frescas e novos insights de horóscopo.',
    whyHoro: 'Por que Horo?',
    whyHoroText: 'Porque o universo recompensa aqueles que buscam sabedoria. Horo combina a sabedoria astrológica antiga com a tecnologia blockchain moderna para criar uma experiência verdadeiramente mágica.',
    whatsNext: 'O que vem a seguir?',
    whatsNextText: 'Continue reivindicando diariamente para construir sua sequência cósmica e ganhar mais tokens $HORO. Quanto mais longa sua sequência, maiores suas recompensas!',
    contractAddress: 'Endereço do Contrato Inteligente',
    tokenomics: 'Tokenomics',
    totalSupplyTitle: 'Fornecimento Total',
    totalSupply: '10,000,000,000,000 $HORO',
    fixedSupply: 'Fornecimento Fixo - Sem Inflação',
    allocationBreakdown: 'Detalhamento de Alocação',
    dailyClaims: 'Reivindicações Diárias (100%)',
    helpTitle: 'Ajuda e Suporte',
    switchToTestnet: 'Mudar para Sui Testnet',
    switchToTestnetText: 'Este aplicativo roda no Sui Testnet. Por favor, mude sua carteira para o modo testnet.',
    needTestnetSui: 'Precisa de SUI Testnet?',
    needTestnetSuiText: 'Você precisa de SUI testnet para taxas de gas. Use o botão da torneira para obter SUI testnet gratuito.',
    troubleshooting: 'Solução de Problemas',
    troubleshootingText: 'Se você estiver tendo problemas, tente atualizar a página ou reconectar sua carteira.'
  }
};

const zodiacSigns = [
  { name: 'aries', symbol: '♈', dates: 'Mar 21 - Apr 19', element: 'Fire' },
  { name: 'taurus', symbol: '♉', dates: 'Apr 20 - May 20', element: 'Earth' },
  { name: 'gemini', symbol: '♊', dates: 'May 21 - Jun 20', element: 'Air' },
  { name: 'cancer', symbol: '♋', dates: 'Jun 21 - Jul 22', element: 'Water' },
  { name: 'leo', symbol: '♌', dates: 'Jul 23 - Aug 22', element: 'Fire' },
  { name: 'virgo', symbol: '♍', dates: 'Aug 23 - Sep 22', element: 'Earth' },
  { name: 'libra', symbol: '♎', dates: 'Sep 23 - Oct 22', element: 'Air' },
  { name: 'scorpio', symbol: '♏', dates: 'Oct 23 - Nov 21', element: 'Water' },
  { name: 'sagittarius', symbol: '♐', dates: 'Nov 22 - Dec 21', element: 'Fire' },
  { name: 'capricorn', symbol: '♑', dates: 'Dec 22 - Jan 19', element: 'Earth' },
  { name: 'aquarius', symbol: '♒', dates: 'Jan 20 - Feb 18', element: 'Air' },
  { name: 'pisces', symbol: '♓', dates: 'Feb 19 - Mar 20', element: 'Water' }
];

// Enhanced constellation patterns for different zodiac signs
const CONSTELLATION_OPACITY = 0.4;

// Home constellation pattern
const HOME_CONSTELLATIONS = [
  {
    name: 'Ursa Major',
    stars: [
      { x: 15, y: 20 }, { x: 20, y: 18 }, { x: 25, y: 16 }, { x: 30, y: 18 },
      { x: 35, y: 15 }, { x: 28, y: 25 }, { x: 22, y: 27 }
    ],
    connections: [[0,1], [1,2], [2,3], [3,4], [2,5], [5,6]]
  },
  {
    name: 'Orion',
    stars: [
      { x: 75, y: 40 }, { x: 78, y: 35 }, { x: 82, y: 45 }, { x: 77, y: 50 },
      { x: 80, y: 55 }, { x: 85, y: 48 }, { x: 88, y: 52 }
    ],
    connections: [[0,1], [1,2], [2,5], [5,6], [3,4], [0,3], [2,4]]
  },
  {
    name: 'Cassiopeia',
    stars: [
      { x: 60, y: 15 }, { x: 65, y: 12 }, { x: 70, y: 18 }, { x: 75, y: 14 }, { x: 80, y: 20 }
    ],
    connections: [[0,1], [1,2], [2,3], [3,4]]
  }
];

// Zodiac-specific constellation patterns
const ZODIAC_CONSTELLATIONS = {
  aries: [
    {
      name: 'Aries',
      stars: [
        { x: 25, y: 30 }, { x: 35, y: 25 }, { x: 45, y: 35 }, { x: 30, y: 40 }
      ],
      connections: [[0,1], [1,2], [0,3]]
    },
    {
      name: 'Perseus',
      stars: [
        { x: 70, y: 20 }, { x: 75, y: 15 }, { x: 80, y: 25 }, { x: 85, y: 20 }
      ],
      connections: [[0,1], [1,2], [2,3]]
    }
  ],
  taurus: [
    {
      name: 'Taurus',
      stars: [
        { x: 20, y: 40 }, { x: 30, y: 35 }, { x: 40, y: 45 }, { x: 25, y: 50 }, { x: 35, y: 55 }
      ],
      connections: [[0,1], [1,2], [0,3], [3,4]]
    },
    {
      name: 'Pleiades',
      stars: [
        { x: 75, y: 30 }, { x: 78, y: 28 }, { x: 80, y: 32 }, { x: 77, y: 35 }, { x: 82, y: 30 }
      ],
      connections: [[0,1], [1,2], [2,3], [3,4]]
    }
  ],
  gemini: [
    {
      name: 'Gemini',
      stars: [
        { x: 25, y: 25 }, { x: 35, y: 20 }, { x: 45, y: 25 }, { x: 25, y: 45 }, { x: 35, y: 40 }, { x: 45, y: 45 }
      ],
      connections: [[0,1], [1,2], [3,4], [4,5], [0,3], [2,5]]
    }
  ],
  cancer: [
    {
      name: 'Cancer',
      stars: [
        { x: 30, y: 35 }, { x: 40, y: 30 }, { x: 50, y: 40 }, { x: 35, y: 45 }
      ],
      connections: [[0,1], [1,2], [2,3], [3,0]]
    },
    {
      name: 'Praesepe',
      stars: [
        { x: 70, y: 25 }, { x: 75, y: 22 }, { x: 80, y: 28 }
      ],
      connections: [[0,1], [1,2]]
    }
  ],
  leo: [
    {
      name: 'Leo',
      stars: [
        { x: 20, y: 30 }, { x: 35, y: 25 }, { x: 50, y: 30 }, { x: 40, y: 40 }, { x: 30, y: 50 }, { x: 45, y: 55 }
      ],
      connections: [[0,1], [1,2], [1,3], [3,4], [3,5]]
    }
  ],
  virgo: [
    {
      name: 'Virgo',
      stars: [
        { x: 25, y: 20 }, { x: 30, y: 30 }, { x: 40, y: 35 }, { x: 35, y: 45 }, { x: 45, y: 50 }, { x: 50, y: 40 }
      ],
      connections: [[0,1], [1,2], [2,3], [3,4], [2,5]]
    }
  ],
  libra: [
    {
      name: 'Libra',
      stars: [
        { x: 30, y: 30 }, { x: 40, y: 25 }, { x: 50, y: 30 }, { x: 30, y: 45 }, { x: 50, y: 45 }
      ],
      connections: [[0,1], [1,2], [3,4], [0,3], [2,4]]
    }
  ],
  scorpio: [
    {
      name: 'Scorpius',
      stars: [
        { x: 25, y: 35 }, { x: 35, y: 30 }, { x: 45, y: 35 }, { x: 55, y: 40 }, { x: 60, y: 50 }, { x: 65, y: 60 }
      ],
      connections: [[0,1], [1,2], [2,3], [3,4], [4,5]]
    }
  ],
  sagittarius: [
    {
      name: 'Sagittarius',
      stars: [
        { x: 20, y: 40 }, { x: 30, y: 30 }, { x: 40, y: 35 }, { x: 50, y: 25 }, { x: 35, y: 50 }, { x: 45, y: 55 }
      ],
      connections: [[0,1], [1,2], [2,3], [1,4], [4,5]]
    }
  ],
  capricorn: [
    {
      name: 'Capricornus',
      stars: [
        { x: 25, y: 35 }, { x: 35, y: 40 }, { x: 45, y: 35 }, { x: 40, y: 25 }, { x: 50, y: 45 }
      ],
      connections: [[0,1], [1,2], [1,3], [2,4]]
    }
  ],
  aquarius: [
    {
      name: 'Aquarius',
      stars: [
        { x: 20, y: 30 }, { x: 30, y: 35 }, { x: 40, y: 30 }, { x: 50, y: 35 }, { x: 35, y: 45 }, { x: 45, y: 50 }
      ],
      connections: [[0,1], [1,2], [2,3], [1,4], [4,5]]
    }
  ],
  pisces: [
    {
      name: 'Pisces',
      stars: [
        { x: 20, y: 35 }, { x: 30, y: 30 }, { x: 40, y: 40 }, { x: 50, y: 35 }, { x: 60, y: 30 }, { x: 70, y: 40 }
      ],
      connections: [[0,1], [1,2], [3,4], [4,5], [2,3]]
    }
  ]
};

const generateStars = () => {
  const stars = [];
  for (let i = 0; i < 50; i++) {
    const starStyle = {
      position: 'absolute',
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      width: '2px',
      height: '2px',
      background: 'white',
      borderRadius: '50%',
      opacity: '0',
      transform: 'scale(0)',
      transition: 'all 1s ease',
      boxShadow: '0 0 6px rgba(255, 255, 255, 0.8)',
      animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite ${Math.random() * 3}s`
    };
    
    stars.push(<div key={i} style={starStyle} />);
  }
  return stars;
};

// Enhanced Constellation Background Component with Optimized Star System and Constellation Transitions
const ConstellationBackground = ({ selectedSign = null, isTransitioning = false }) => {
  const [constellations, setConstellations] = useState(HOME_CONSTELLATIONS);
  const [constellationOpacity, setConstellationOpacity] = useState(1);
  const [isConstellationTransitioning, setIsConstellationTransitioning] = useState(false);
  const starsRef = useRef(null);

  const stars = useMemo(() => {
    console.log('🌟 Regenerating stars due to navigation change');
    return generateStars();
  }, [selectedSign?.name]);

  useEffect(() => {
    if (isConstellationTransitioning) return;

    const newConstellations = selectedSign && ZODIAC_CONSTELLATIONS[selectedSign.name] 
      ? ZODIAC_CONSTELLATIONS[selectedSign.name] 
      : HOME_CONSTELLATIONS;

    if (newConstellations !== constellations) {
      setIsConstellationTransitioning(true);
      
      setConstellationOpacity(0);
      
      setTimeout(() => {
        setConstellations(newConstellations);
        setTimeout(() => {
          setConstellationOpacity(1);
          setTimeout(() => {
            setIsConstellationTransitioning(false);
          }, 800);
        }, 100);
      }, 800);
    }
  }, [selectedSign]);

  useEffect(() => {
    if (starsRef.current) {
      const starElements = starsRef.current.children;
      Array.from(starElements).forEach((star, index) => {
        star.style.opacity = '0';
        star.style.transform = 'scale(0)';
        
        setTimeout(() => {
          star.style.opacity = '1';
          star.style.transform = 'scale(1)';
        }, index * 50);
      });
    }
  }, [stars]);

  return (
    <div style={{ 
      position: 'absolute', 
      top: 0, 
      left: 0, 
      width: '100%', 
      height: '100%', 
      pointerEvents: 'none', 
      zIndex: 0,
      transition: isTransitioning ? 'opacity 0.8s ease-in-out' : 'none'
    }}>
      {/* OPTIMIZED STAR SYSTEM - Stars only regenerate on navigation */}
      <div 
        ref={starsRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none'
        }}
      >
        {stars}
      </div>

      {/* Constellation SVG with transition effect */}
      <svg style={{ 
        width: '100%', 
        height: '100%',
        opacity: constellationOpacity,
        transition: 'opacity 0.8s ease-in-out'
      }}>
        <defs>
          <filter id="starGlow">
            <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="lineGlow">
            <feGaussianBlur stdDeviation="0.5" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {constellations.map((constellation, constIndex) => (
          <g key={`${constellation.name}-${constIndex}`} opacity={CONSTELLATION_OPACITY}>
            {/* Draw constellation lines */}
            {constellation.connections.map((connection, lineIndex) => {
              const start = constellation.stars[connection[0]];
              const end = constellation.stars[connection[1]];
              return (
                <line
                  key={`line-${lineIndex}`}
                  x1={`${start.x}%`}
                  y1={`${start.y}%`}
                  x2={`${end.x}%`}
                  y2={`${end.y}%`}
                  stroke="rgba(147, 197, 253, 0.8)"
                  strokeWidth="1"
                  filter="url(#lineGlow)"
                >
                  <animate
                    attributeName="opacity"
                    values="0.4;0.8;0.4"
                    dur="4s"
                    repeatCount="indefinite"
                  />
                </line>
              );
            })}
            
            {/* Draw constellation stars */}
            {constellation.stars.map((star, starIndex) => (
              <circle
                key={`const-star-${starIndex}`}
                cx={`${star.x}%`}
                cy={`${star.y}%`}
                r="1.5"
                fill="rgba(255, 255, 255, 0.9)"
                filter="url(#starGlow)"
              >
                <animate
                  attributeName="opacity"
                  values="0.6;1;0.6"
                  dur={`${3 + Math.random() * 2}s`}
                  repeatCount="indefinite"
                />
              </circle>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
};

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white flex items-center justify-center px-4">
          <div className="max-w-md w-full text-center">
            <div className="bg-red-900/30 rounded-xl p-6 border border-red-500/30">
              <h2 className="text-2xl font-bold text-red-400 mb-4">Oops! Something went wrong</h2>
              <p className="text-gray-300 mb-6">The cosmic connection seems unstable. Please refresh to try again.</p>
              <button onClick={() => window.location.reload()} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
                Refresh Page
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// Loading Spinner Component
const LoadingSpinner = ({ size = "h-5 w-5" }) => (
  <div className={`animate-spin rounded-full ${size} border-2 border-white border-t-transparent`}></div>
);

function parseULEB128(bytes, offset) {
  let value = 0;
  let shift = 0;
  while (true) {
    const byte = bytes[offset];
    value |= (byte & 0x7f) << shift;
    offset++;
    shift += 7;
    if ((byte & 0x80) === 0) break;
  }
  return {value, offset};
}

function parseU8(bytes, offset) {
  return {value: bytes[offset], offset: offset + 1};
}

function parseU64(bytes, offset) {
  let value = 0n;
  for (let i = 0; i < 8; i++) {
    value |= BigInt(bytes[offset + i]) << BigInt(i * 8);
  }
  return {value: Number(value), offset: offset + 8};
}

function parseVectorU8(bytes, offset) {
  const {value: len, offset: newOffset} = parseULEB128(bytes, offset);
  const data = bytes.slice(newOffset, newOffset + len);
  return {value: data, offset: newOffset + len};
}

function parseDailyClaimInfo(bytes, offset) {
  const {value: day_of_week, offset: o1} = parseU8(bytes, offset);
  const {value: amount_claimed, offset: o2} = parseU64(bytes, o1);
  const {value: timestamp, offset: o3} = parseU64(bytes, o2);
  const {value: zodiac_sign, offset: o4} = parseVectorU8(bytes, o3);
  const {value: claim_day, offset: o5} = parseU64(bytes, o4);
  const {value: streak_at_claim, offset: o6} = parseU64(bytes, o5);
  return {
    value: {
      day_of_week,
      amount_claimed,
      timestamp,
      zodiac_sign,
      claim_day,
      streak_at_claim
    },
    offset: o6
  };
}

const parseBCSBytes = (bytes) => {
  if (!Array.isArray(bytes) || bytes.length === 0) return [];
  
  let offset = 0;
  const {value: length, offset: newOffset} = parseULEB128(bytes, offset);
  offset = newOffset;
  const infos = [];
  for (let i = 0; i < length; i++) {
    const {value, offset: o} = parseDailyClaimInfo(bytes, offset);
    infos.push(value);
    offset = o;
  }
  return infos;
};

// SUI Blockchain Time Management
const useSuiTime = () => {
  const [suiTimeData, setSuiTimeData] = useState({
    timestamp: null,
    dayOfWeek: null,
    currentDay: null,
    weekNumber: null,
    year: null,
    isLoaded: false,
    error: null
  });

  const getSuiTime = async (suiClient) => {
    try {
      console.log('🕒 Fetching SUI blockchain time...');
      
      if (!suiClient) {
        throw new Error('SUI client not available');
      }
      
      const clockObject = await suiClient.getObject({
        id: '0x6',
        options: { showContent: true }
      });
      
      console.log('🕒 Clock object:', clockObject);
      
      if (clockObject.data?.content?.fields?.timestamp_ms) {
        const timestampMs = parseInt(clockObject.data.content.fields.timestamp_ms);
        const timestampSeconds = Math.floor(timestampMs / 1000);
        
        const daysSinceEpoch = Math.floor(timestampSeconds / 86400);
        const dayOfWeek = (daysSinceEpoch + 4) % 7;
        
        const daysSinceSunday = (daysSinceEpoch + 4) % 7;
        const sundayOfCurrentWeek = daysSinceEpoch - daysSinceSunday;
        const weekNumber = Math.floor(sundayOfCurrentWeek / 7);
        
        const yearsSince2024 = Math.floor((daysSinceEpoch - 19723) / 365);
        const year = 2024 + yearsSince2024;
        
        console.log('🕒 SUI time calculated:', {
          timestampMs,
          timestampSeconds,
          daysSinceEpoch,
          dayOfWeek,
          weekNumber,
          year,
          humanReadable: new Date(timestampMs).toISOString()
        });
        
        const timeData = {
          timestamp: timestampMs,
          dayOfWeek,
          currentDay: daysSinceEpoch,
          weekNumber,
          year,
          isLoaded: true,
          error: null
        };
        
        setSuiTimeData(timeData);
        return timeData;
      } else {
        throw new Error('Unable to read timestamp from SUI Clock object');
      }
    } catch (error) {
      console.error('❌ Failed to get SUI time:', error);
      
      const utcNow = new Date();
      const utcTimestamp = utcNow.getTime();
      const utcSeconds = Math.floor(utcTimestamp / 1000);
      const utcDaysSinceEpoch = Math.floor(utcSeconds / 86400);
      const utcDayOfWeek = (utcDaysSinceEpoch + 4) % 7;
      
      const daysSinceSunday = (utcDaysSinceEpoch + 4) % 7;
      const sundayOfCurrentWeek = utcDaysSinceEpoch - daysSinceSunday;
      const weekNumber = Math.floor(sundayOfCurrentWeek / 7);
      
      const yearsSince2024 = Math.floor((utcDaysSinceEpoch - 19723) / 365);
      const year = 2024 + yearsSince2024;
      
      const fallbackData = {
        timestamp: utcTimestamp,
        dayOfWeek: utcDayOfWeek,
        currentDay: utcDaysSinceEpoch,
        weekNumber,
        year,
        isLoaded: true,
        error: error.message
      };
      
      setSuiTimeData(fallbackData);
      return fallbackData;
    }
  };

  return { suiTimeData, getSuiTime };
};

// Gas Manager Component
const GasManager = ({ currentAccount, suiClient, t }) => {
  const [gasBalance, setGasBalance] = useState(null);
  const [isRequestingGas, setIsRequestingGas] = useState(false);
  const [gasStatus, setGasStatus] = useState('checking');

  const MIN_GAS_BALANCE = 50_000_000;

  const checkGasBalance = async () => {
    if (!currentAccount?.address) return;
    
    try {
      const balance = await suiClient.getBalance({
        owner: currentAccount?.address,
        coinType: '0x2::sui::SUI'
      });
      
      const totalBalance = parseInt(balance.totalBalance);
      setGasBalance(totalBalance);
      setGasStatus(totalBalance >= MIN_GAS_BALANCE ? 'sufficient' : 'low');
    } catch (error) {
      console.error('Failed to check gas balance:', error);
      setGasStatus('low');
    }
  };

  const requestTestnetGas = async () => {
    if (!currentAccount?.address || isRequestingGas) return;
    
    setIsRequestingGas(true);
    
    try {
      const faucetUrl = `https://faucet.testnet.sui.io/`;
      window.open(faucetUrl, '_blank');
      
      alert(`🚰 Testnet Faucet opened in new tab!\n\nYour address: ${currentAccount?.address}\n\n1. Paste your address in the faucet\n2. Click "Request SUI"\n3. Come back here and try again\n\n(This takes ~30 seconds)`);
      
      setTimeout(() => {
        checkGasBalance();
        setIsRequestingGas(false);
      }, 5000);
      
    } catch (error) {
      console.error('Failed to open faucet:', error);
      alert('Failed to open faucet');
      setIsRequestingGas(false);
    }
  };

  const formatSuiAmount = (amount) => {
    if (!amount) return '0';
    return (amount / 1_000_000_000).toFixed(4);
  };

  React.useEffect(() => {
    if (currentAccount?.address) {
      checkGasBalance();
    } else {
      setGasBalance(null);
      setGasStatus('checking');
    }
  }, [currentAccount?.address]);

  if (!currentAccount) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.875rem' }}>
        <span style={{ color: '#9ca3af' }}>{t('gasBalance')}:</span>
        <span style={{ color: gasStatus === 'sufficient' ? '#34d399' : '#fbbf24' }}>
          {gasBalance !== null ? `${formatSuiAmount(gasBalance)} SUI` : 'Loading...'}
        </span>
      </div>

      {gasStatus === 'low' && (
        <div style={{ backgroundColor: 'rgba(180, 83, 9, 0.3)', borderRadius: '0.5rem', padding: '0.75rem', border: '1px solid rgba(180, 83, 9, 0.3)' }}>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <p style={{ color: '#fcd34d', fontWeight: '600', fontSize: '0.875rem' }}>{t('gasLow')}</p>
            <p style={{ color: '#fde68a', fontSize: '0.75rem' }}>{t('gasNeeded')}</p>
            <button
              onClick={requestTestnetGas}
              disabled={isRequestingGas}
              style={{ 
                backgroundColor: '#d97706', 
                color: 'white', 
                padding: '0.5rem 1rem', 
                borderRadius: '0.5rem', 
                fontSize: '0.875rem', 
                fontWeight: '600', 
                transition: 'all 0.3s ease', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                margin: '0 auto',
                border: 'none',
                cursor: isRequestingGas ? 'default' : 'pointer',
                opacity: isRequestingGas ? 0.5 : 1
              }}
              onMouseEnter={(e) => !isRequestingGas && (e.target.style.backgroundColor = '#b45309')}
              onMouseLeave={(e) => !isRequestingGas && (e.target.style.backgroundColor = '#d97706')}
            >
              {isRequestingGas ? (
                <>
                  <LoadingSpinner size="h-4 w-4" />
                  <span>Opening faucet...</span>
                </>
              ) : (
                <span>{t('getFreeGas')}</span>
              )}
            </button>
          </div>
        </div>
      )}

      {gasStatus === 'sufficient' && (
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#34d399', fontSize: '0.75rem' }}>{t('sufficientGas')}</p>
        </div>
      )}
    </div>
  );
};

// Custom Connect Button Component
const CustomConnectButton = ({ t }) => {
  const currentAccount = useCurrentAccount();
  
  if (currentAccount) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.2)', border: '1px solid rgba(34, 197, 94, 0.3)', color: '#86efac', fontWeight: '600', padding: '0.5rem 1rem', borderRadius: '0.5rem', backdropFilter: 'blur(2px)' }}>
          {t('connected')}: {currentAccount.address.slice(0, 6)}...{currentAccount.address.slice(-4)}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
      <div className="connect-wallet-magical">
        <ConnectButton 
          connectText={t('connectWalletButton')}
        />
      </div>
    </div>
  );
};

// Language Selector Component
const LanguageSelector = ({ currentLanguage, onLanguageChange, textColor = "text-yellow-200" }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{ color: textColor === "text-yellow-200" ? '#fef08a' : '#9ca3af', transition: 'color 0.3s ease', fontSize: '0.875rem', fontWeight: '500', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', background: 'none', border: 'none' }}
        onMouseEnter={(e) => e.target.style.color = 'white'}
        onMouseLeave={(e) => e.target.style.color = textColor === "text-yellow-200" ? '#fef08a' : '#9ca3af'}
      >
        <Globe style={{ height: '1rem', width: '1rem' }} />
        <span>{LANGUAGES[currentLanguage]?.flag}</span>
        <span>{LANGUAGES[currentLanguage]?.name}</span>
      </button>
      
      {isOpen && (
        <div 
          style={{ position: 'absolute', bottom: '100%', marginBottom: '0.5rem', left: 0, backgroundColor: 'rgba(0, 0, 0, 0.8)', backdropFilter: 'blur(2px)', borderRadius: '0.5rem', border: '1px solid #4b5563', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)', minWidth: 'max-content', zIndex: 50 }}
          onMouseLeave={() => setIsOpen(false)}
        >
          {Object.entries(LANGUAGES).map(([code, language]) => (
            <button
              key={code}
              onClick={() => {
                onLanguageChange(code);
                setIsOpen(false);
              }}
              style={{ width: '100%', padding: '0.5rem 1rem', textAlign: 'left', transition: 'background-color 0.3s ease', color: 'white', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer' }}
              onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              <span>{language.flag}</span>
              <span>{language.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

function HoroApp() {
  const currentAccount = useCurrentAccount();
  const { mutate: signAndExecuteTransaction } = useSignAndExecuteTransaction();
  const suiClient = useSuiClient();
  const { currentWallet, connectionStatus } = useCurrentWallet();
  const { suiTimeData, getSuiTime } = useSuiTime();
  
  const [selectedSign, setSelectedSign] = useState(null);
  const [showHoroscope, setShowHoroscope] = useState(false);
  const [weeklyProgressByDay, setWeeklyProgressByDay] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showTokenomics, setShowTokenomics] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [autoSigningProgress, setAutoSigningProgress] = useState(false);
  const [language, setLanguage] = useState('en');
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  const [blockchainClaimStatus, setBlockchainClaimStatus] = useState('checking');
  const [isVerifyingClaim, setIsVerifyingClaim] = useState(false);
  const [todaysClaimAmount, setTodaysClaimAmount] = useState(0);

  const [horoscopeData, setHoroscopeData] = useState(null);
  const [horoscopeLoading, setHoroscopeLoading] = useState(false);
  const [horoscopeError, setHoroscopeError] = useState(null);

  const wheelRef = useRef(null);
  const titleRef = useRef(null);

  const t = (key, replacements = {}) => {
    let translation = TRANSLATIONS[language]?.[key] || TRANSLATIONS.en?.[key] || key;
    Object.keys(replacements).forEach(placeholder => {
      translation = translation.replace(`{${placeholder}}`, replacements[placeholder]);
    });
    return translation;
  };

  const mt = (key) => {
    return MODAL_TRANSLATIONS[language]?.[key] || MODAL_TRANSLATIONS.en?.[key] || key;
  };

  const fetchHoroscope = async (signName) => {
    if (horoscopeLoading) return;
    
    setHoroscopeLoading(true);
    setHoroscopeError(null);
    setHoroscopeData(null);
    
    try {
      console.log('🔮 Fetching horoscope for:', signName);
      
      const capitalizedSign = signName.charAt(0).toUpperCase() + signName.slice(1).toLowerCase();
      
      const apiUrl = `/api/v1/get-horoscope/daily?sign=${capitalizedSign}&day=TODAY`;
      
      const response = await fetch(apiUrl, {
        method: 'GET',
      });
      
      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log('🔮 Horoscope API response:', data);
      
      setHoroscopeData(data);
    } catch (error) {
      console.error('❌ Failed to fetch horoscope:', error);
      setHoroscopeError(error.message);
    } finally {
      setHoroscopeLoading(false);
    }
  };

  const getCurrentHoroscope = () => {
    if (horoscopeLoading) {
      return t('loadingHoroscope');
    }
    
    if (horoscopeError) {
      return t('horoscopeError');
    }
    
    if (!horoscopeData) {
      return 'Select a zodiac sign to see your horoscope.';
    }
    
    if (horoscopeData?.data?.horoscope_data) {
      return horoscopeData.data.horoscope_data;
    }
    
    console.log('🔮 Unexpected horoscope response structure:', horoscopeData);
    return 'Horoscope data received but in unexpected format. Check console for details.';
  };

  const retryHoroscope = () => {
    if (selectedSign && !horoscopeLoading) {
      fetchHoroscope(selectedSign.name);
    }
  };

  const getCurrentDayOfWeek = () => {
    if (suiTimeData.isLoaded && suiTimeData.dayOfWeek !== null) {
      return suiTimeData.dayOfWeek;
    }
    
    const utcDate = new Date();
    const utcTimestamp = utcDate.getTime();
    const utcSeconds = Math.floor(utcTimestamp / 1000);
    const utcDaysSinceEpoch = Math.floor(utcSeconds / 86400);
    const utcDayOfWeek = (utcDaysSinceEpoch + 4) % 7;
    
    return utcDayOfWeek;
  };

  const getDateForDayOfWeek = (dayOfWeek) => {
    if (!suiTimeData.isLoaded || suiTimeData.timestamp === null || suiTimeData.dayOfWeek === null) {
      const today = new Date();
      const utcToday = new Date(today.getTime() + (today.getTimezoneOffset() * 60000));
      const currentDayOfWeek = (Math.floor(utcToday.getTime() / (1000 * 86400)) + 4) % 7;
      const diff = dayOfWeek - currentDayOfWeek;
      const targetDate = new Date(utcToday);
      targetDate.setDate(utcToday.getDate() + diff);
      return targetDate.toISOString().split('T')[0];
    }
    
    const suiDate = new Date(suiTimeData.timestamp);
    const currentSuiDayOfWeek = suiTimeData.dayOfWeek;
    const diff = dayOfWeek - currentSuiDayOfWeek;
    const targetDate = new Date(suiDate);
    targetDate.setDate(suiDate.getDate() + diff);
    return targetDate.toISOString().split('T')[0];
  };

  const getDayName = (dayIndex) => {
    const dayKeys = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return t(dayKeys[dayIndex]);
  };

  const calculateDailyReward = (dayCount) => {
    const baseReward = 10;
    const streakBonus = Math.floor(dayCount / 3) * 5;
    return baseReward + streakBonus;
  };

  const getDailyStreak = () => {
    return Object.keys(weeklyProgressByDay).length;
  };

  const isTodayCompleted = () => {
    const currentDayOfWeek = getCurrentDayOfWeek();
    const hasProgressToday = weeklyProgressByDay[currentDayOfWeek];
    return blockchainClaimStatus === 'claimed' || !!hasProgressToday;
  };

  const checkBlockchainClaimStatus = async (silent = false) => {
    if (!currentAccount?.address) {
      setBlockchainClaimStatus('checking');
      return;
    }

    if (!silent) {
      setIsVerifyingClaim(true);
    }
    
    try {
      const currentSuiTime = await getSuiTime(suiClient);
      
      console.log('🔍 Checking blockchain claim status for:', currentAccount?.address);
      console.log('🔍 Using SUI day of week:', currentSuiTime.dayOfWeek);
      
      const result = await suiClient.devInspectTransactionBlock({
        transactionBlock: (() => {
          const txb = new Transaction();
          txb.moveCall({
            target: `${PACKAGE_ID}::horo::has_claimed_today`,
            arguments: [
              txb.object(CLAIMS_ID),
              txb.object('0x6'),
              txb.pure.address(currentAccount?.address)
            ]
          });
          return txb;
        })(),
        sender: currentAccount?.address,
      });

      console.log('🔍 Has claimed today result:', result);
      
      if (result.results && result.results[0] && result.results[0].returnValues && result.results[0].returnValues[0]) {
        const returnValue = result.results[0].returnValues[0];
        let hasClaimed = false;
        
        if (Array.isArray(returnValue) && returnValue.length >= 2) {
          const dataArray = returnValue[0];
          if (Array.isArray(dataArray) && dataArray.length > 0) {
            hasClaimed = dataArray[0] === 1;
          }
        }
        
        console.log('🔍 Has claimed today (parsed):', hasClaimed);
        console.log('🔍 Based on SUI time, today is day:', currentSuiTime.dayOfWeek);
        setBlockchainClaimStatus(hasClaimed ? 'claimed' : 'not_claimed');
      } else {
        setBlockchainClaimStatus('not_claimed');
      }
    } catch (error) {
      console.error('❌ Failed to check has_claimed_today:', error);
      setBlockchainClaimStatus('not_claimed');
    }
    
    if (!silent) {
      setIsVerifyingClaim(false);
    }
  };

  const loadWeeklyProgress = async () => {
    if (!currentAccount?.address) {
      setWeeklyProgressByDay({});
      return;
    }
    
    setIsLoading(true);
    try {
      const currentSuiTime = await getSuiTime(suiClient);
      
      console.log('📊 Loading weekly progress from blockchain for:', currentAccount?.address);
      console.log('📊 SUI day of week:', currentSuiTime.dayOfWeek);
      console.log('📊 SUI current day:', currentSuiTime.currentDay);
      
      const result = await suiClient.devInspectTransactionBlock({
        transactionBlock: (() => {
          const txb = new Transaction();
          txb.moveCall({
            target: `${PACKAGE_ID}::horo::get_weekly_progress`,
            arguments: [
              txb.object(PROGRESS_REGISTRY_ID),
              txb.pure.address(currentAccount?.address),
              txb.object('0x6'),
            ]
          });
          return txb;
        })(),
        sender: currentAccount?.address,
      });
      
      console.log('📊 Blockchain progress query result:', result);
      
      const weeklyData = parseWeeklyProgressResult(result);
      setWeeklyProgressByDay(weeklyData);
      
      console.log('📊 Parsed weekly progress by day:', weeklyData);
      
    } catch (error) {
      console.error('❌ Failed to load weekly progress from blockchain:', error);
      setWeeklyProgressByDay({});
    }
    setIsLoading(false);
  };

  const parseWeeklyProgressResult = (result) => {
    try {
      console.log('🔍 Parsing blockchain result:', result);
      
      if (result.results && result.results[0] && result.results[0].returnValues && result.results[0].returnValues[0]) {
        const returnValue = result.results[0].returnValues[0];
        console.log('🔍 Raw progress return value:', returnValue);
        
        if (Array.isArray(returnValue) && returnValue.length >= 2) {
          const bcsBytes = returnValue[0];
          const typeString = returnValue[1];
          
          console.log('🔍 BCS Bytes:', bcsBytes);
          console.log('🔍 Type String:', typeString);
          
          const dailyClaimInfos = parseBCSBytes(bcsBytes);
          console.log('🔍 Parsed DailyClaimInfos:', dailyClaimInfos);
          
          if (dailyClaimInfos && Array.isArray(dailyClaimInfos)) {
            const progressByDay = {};
            
            dailyClaimInfos.forEach(claimInfo => {
              if (claimInfo && typeof claimInfo.day_of_week === 'number') {
                progressByDay[claimInfo.day_of_week] = {
                  dayOfWeek: claimInfo.day_of_week,
                  dailyReward: Math.floor(claimInfo.amount_claimed / 1_000_000),
                  timestamp: claimInfo.timestamp,
                  zodiacSign: claimInfo.zodiac_sign,
                  claimDay: claimInfo.claim_day,
                  streakAtClaim: claimInfo.streak_at_claim
                };
              }
            });
            
            console.log('🔍 Final progress by day:', progressByDay);
            return progressByDay;
          }
        }
      }
      
      return {};
    } catch (error) {
      console.error('❌ Error parsing weekly progress:', error);
      return {};
    }
  };

  const claimTodaysHoro = async (sign) => {
    const hasAlreadyClaimed = isTodayCompleted();
    
    if (hasAlreadyClaimed) {
      alert('💫 You\'ve already claimed your daily $HORO! ✨\n\nCome back tomorrow for another cosmic blessing~');
      return;
    }
    
    setAutoSigningProgress(true);
    
    try {
      const currentSuiTime = await getSuiTime(suiClient);
      console.log('🕒 Using SUI time for claim:', currentSuiTime);
      
      const currentStreak = getDailyStreak();
      const dailyReward = calculateDailyReward(currentStreak + 1);
      const amount = dailyReward * 1_000_000;
      
      console.log('🚀 Preparing to claim', dailyReward, '$HORO tokens...');
      
      const treasuryObject = await suiClient.getObject({
        id: TREASURY_ID,
        options: { showContent: true, showType: true }
      });
      
      const claimsObject = await suiClient.getObject({
        id: CLAIMS_ID,
        options: { showContent: true, showType: true }
      });

      const progressObject = await suiClient.getObject({
        id: PROGRESS_REGISTRY_ID,
        options: { showContent: true, showType: true }
      });
      
      if (!claimsObject.data?.type?.includes('DailyClaims')) {
        throw new Error(`Invalid claims object - expected DailyClaims, got: ${claimsObject.data?.type}`);
      }
      
      if (!treasuryObject.data?.type?.includes('Treasury')) {
        throw new Error(`Invalid treasury object - expected Treasury, got: ${treasuryObject.data?.type}`);
      }

      if (!progressObject.data?.type?.includes('UserProgressRegistry')) {
        throw new Error(`Invalid progress registry object - expected UserProgressRegistry, got: ${progressObject.data?.type}`);
      }
      
      console.log('✅ Contract objects validated successfully');
      
      const zodiacSignBytes = Array.from(new TextEncoder().encode(sign.name));
      console.log('🔤 Zodiac sign bytes:', zodiacSignBytes);
      
      const txb = new Transaction();
      
      try {
        txb.moveCall({
          target: `${PACKAGE_ID}::horo::claim_daily_reward`,
          arguments: [
            txb.object(TREASURY_ID),
            txb.object(CLAIMS_ID),
            txb.object(PROGRESS_REGISTRY_ID),
            txb.object('0x6'), // Sui clock obj
            txb.pure.u64(amount),
            txb.pure.vector('u8', zodiacSignBytes)
          ]
        });
        
        console.log('📋 Transaction built successfully');
      } catch (buildError) {
        console.error('❌ Transaction build error:', buildError);
        throw new Error(`Failed to build transaction: ${buildError.message}`);
      }
      
      console.log('✍️ Requesting wallet signature and execution...');
      
      try {
        const txResult = await signAndExecuteTransaction(
          {
            transaction: txb,
          },
          {
            onSuccess: async (result) => {
              console.log('🎉 Transaction succeeded:', result);
              
              setBlockchainClaimStatus('claimed');

              await new Promise(resolve => setTimeout(resolve, 2000));
              
              await loadWeeklyProgress();
              
              alert(`🎉 Daily Check-in Complete!\n\n+${dailyReward} $HORO earned today!\nStreak: ${currentStreak + 1} days\n\nTransaction: ${result.digest || 'completed'}`);
              
              console.log('✅ Daily check-in completed successfully');
            },
            onError: (error) => {
              console.error('❌ Transaction failed:', error);
              throw error;
            }
          }
        );
        
        if (txResult) {
          console.log('✅ Direct transaction result:', txResult);
          
          const digest = txResult.digest || txResult.transactionDigest || 'completed';
          
          setBlockchainClaimStatus('claimed');
          
          await loadWeeklyProgress();
          
          alert(`🎉 Daily Check-in Complete!\n\n+${dailyReward} $HORO earned today!\nStreak: ${currentStreak + 1} days\n\nTransaction: ${digest}`);
        }
        
      } catch (signError) {
        console.error('❌ Transaction error:', signError);
        
        if (signError.message && (signError.message.includes('undefined') || signError.message.includes('digest'))) {
          console.log('🔄 Possible timing issue detected, will check status after wallet interaction...');
          
          setTimeout(async () => {
            try {
              await checkBlockchainClaimStatus(true);
              await loadWeeklyProgress();
              
              if (blockchainClaimStatus === 'claimed') {
                alert(`🎉 Transaction completed successfully!\n\n+${dailyReward} $HORO earned today!`);
              }
            } catch (recheckError) {
              console.error('Error rechecking status:', recheckError);
            }
          }, 3000);
          
          return;
        }
        
        throw signError;
      }
    } catch (error) {
      console.error('Daily check-in failed:', error);
      const errorMessage = error.message || error.toString() || '';
      
      console.log('🔍 Full error object:', error);
      
      if (errorMessage.includes('undefined') || errorMessage.includes('digest') || errorMessage.includes('Cannot read properties')) {
        console.log('🔄 Suppressing timing-related error dialog, transaction may still succeed');
        return;
      }
      
      if (errorMessage.includes('EAlreadyClaimedToday') || 
          errorMessage.includes('Abort(1)') || 
          errorMessage.includes('), 1)') ||
          errorMessage.includes('MoveAbort') && errorMessage.includes(', 1)') ||
          (errorMessage.includes('Dry run failed') && (errorMessage.includes('1)') || errorMessage.includes('), 1)')))) {
        setBlockchainClaimStatus('claimed');
        alert(`💫 You've already claimed your daily $HORO! ✨\n\nCome back tomorrow for another cosmic blessing~`);
      } else if (errorMessage.includes('EGlobalPeriodLimitExceeded') || errorMessage.includes('Abort(4)')) {
        alert('🌟 The cosmic energy is at maximum capacity right now!\n\nPlease try again in a few hours when the stars realign~ ✨');
      } else if (errorMessage.includes('Insufficient gas')) {
        alert('Need testnet SUI for gas. Please use the "Get Free Testnet SUI" button to get free gas!');
      } else if (errorMessage.includes('User rejected') || errorMessage.includes('user rejected') || errorMessage.includes('cancelled')) {
        alert('Transaction was cancelled. No $HORO tokens were awarded.');
      } else {
        alert(`🔮 The cosmic connection seems unstable right now.\n\nError: ${errorMessage.slice(0, 100)}...\n\nPlease try again in a moment!`);
      }
    }
    
    setAutoSigningProgress(false);
  };

  const selectSign = async (sign) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    
    setTimeout(async () => {
      setSelectedSign(sign);
      setShowHoroscope(true);
      localStorage.setItem('selectedZodiacSign', sign.name);
      
      await fetchHoroscope(sign.name);
      
      if (currentAccount) {
        checkBlockchainClaimStatus();
        loadWeeklyProgress();
      }
      
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 400);
  };

  const resetToWheel = () => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    
    setTimeout(() => {
      setShowHoroscope(false);
      setSelectedSign(null);
      setHoroscopeData(null);
      setHoroscopeError(null);
      
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 400);
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('horoLanguage');
    if (savedLanguage && LANGUAGES[savedLanguage]) {
      setLanguage(savedLanguage);
    }
    
    const savedSign = localStorage.getItem('selectedZodiacSign');
    if (savedSign) {
      const sign = zodiacSigns.find(s => s.name === savedSign);
      if (sign) {
        setSelectedSign(sign);
        setShowHoroscope(true);
        fetchHoroscope(sign.name);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('horoLanguage', language);
  }, [language]);

  useEffect(() => {
    let statusCheckInterval;
    
    if (currentAccount?.address && selectedSign) {
      statusCheckInterval = setInterval(async () => {
        try {
          await checkBlockchainClaimStatus(true);
          await loadWeeklyProgress();
        } catch (error) {
          console.error('Error in periodic status check:', error);
        }
      }, 5000);

    } else {
      setBlockchainClaimStatus('checking');
      setTodaysClaimAmount(0);
      setWeeklyProgressByDay({});
    }

    return () => {
      if (statusCheckInterval) {
        clearInterval(statusCheckInterval);
      }
    };
  }, [currentAccount?.address, selectedSign]);

  useEffect(() => {
    if (currentAccount?.address && selectedSign) {
      getSuiTime(suiClient).then((currentSuiTime) => {
        console.log('🕒 SUI time initialized:', currentSuiTime);
        checkBlockchainClaimStatus();
        loadWeeklyProgress();
      }).catch((error) => {
        console.error('❌ Failed to initialize SUI time:', error);
        checkBlockchainClaimStatus();
        loadWeeklyProgress();
      });
    }
  }, [currentAccount?.address]);

  useEffect(() => {
    if (currentAccount) {
      const currentDayOfWeek = getCurrentDayOfWeek();
      const todaysProgress = weeklyProgressByDay[currentDayOfWeek];
      
      if (blockchainClaimStatus === 'claimed' || todaysProgress) {
        if (todaysProgress && todaysProgress.dailyReward) {
          setTodaysClaimAmount(todaysProgress.dailyReward);
        } else {
          const currentStreak = getDailyStreak();
          const estimatedAmount = calculateDailyReward(currentStreak + 1);
          setTodaysClaimAmount(estimatedAmount);
        }
      } else {
        setTodaysClaimAmount(0);
      }
    }
  }, [blockchainClaimStatus, weeklyProgressByDay, suiTimeData]);

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
  };

  const formatCurrentDate = () => {
    const now = new Date();
    const localeMap = {
      'en': 'en-US',
      'es': 'es-ES',
      'zh': 'zh-CN',
      'ru': 'ru-RU',
      'fr': 'fr-FR'
    };
    
    const locale = localeMap[language] || 'en-US';
    
    try {
      return new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }).format(now);
    } catch (error) {
      return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }).format(now);
    }
  };

  const appStyle = {
    minHeight: '100vh',
    background: 'radial-gradient(ellipse at center, #1a0f3a 0%, #0a0a0a 100%)',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: 'Arial, sans-serif',
    color: 'white'
  };

  const cosmicGradientStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      radial-gradient(circle at 20% 20%, rgba(120, 80, 255, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(255, 80, 150, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 50% 50%, rgba(80, 150, 255, 0.2) 0%, transparent 70%)
    `
  };

  return (
    <>
      <div style={appStyle}>
        <style>
          {`
            /* Hide scrollbars while keeping scroll functionality */
            html, body {
              scrollbar-width: none; /* Firefox */
              -ms-overflow-style: none; /* Internet Explorer 10+ */
            }
            
            html::-webkit-scrollbar, body::-webkit-scrollbar {
              display: none; /* WebKit browsers (Chrome, Safari, Edge) */
            }
            
            @keyframes twinkle {
              0%, 100% { opacity: 0.3; transform: scale(1); }
              50% { opacity: 1; transform: scale(1.5); }
            }
            
            @keyframes pulse {
              0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
              50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
            }
            
            .zodiac-sign:hover {
              transform: translate(calc(var(--x) - 50%), calc(var(--y) - 50%)) scale(1.2) !important;
            }
            
            .choose-button:hover {
              transform: translateY(-2px);
              box-shadow: 0 12px 35px rgba(255, 107, 157, 0.6);
            }
            
            .back-button:hover {
              transform: translateY(-2px);
              box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
            }
            
            .connect-wallet-magical .wallet-adapter-button {
              background: linear-gradient(45deg, #667eea, #764ba2) !important;
              border: none !important;
              padding: 12px 25px !important;
              border-radius: 20px !important;
              color: white !important;
              font-weight: bold !important;
              transition: all 0.3s ease !important;
            }
            
            .connect-wallet-magical .wallet-adapter-button:hover {
              transform: translateY(-2px) !important;
              box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4) !important;
            }
          `}
        </style>
        
        <ConstellationBackground selectedSign={selectedSign} isTransitioning={isTransitioning} />
        
        <div style={cosmicGradientStyle}></div>
        
        {!showHoroscope ? (
          // Zodiac Wheel Selection
          <div style={{ 
            textAlign: 'center', 
            zIndex: 1, 
            position: 'relative', 
            minHeight: '100vh', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            padding: '20px',
            opacity: isTransitioning ? 0 : 1,
            transition: 'opacity 0.4s ease-in-out'
          }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '3rem', textShadow: '0 0 20px rgba(255, 255, 255, 0.5)', background: 'linear-gradient(45deg, #ffffff, #b8a9ff, #ffffff)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: '1.2' }} ref={titleRef}>
              What do the stars<br />
              have in store for you?
            </h1>

            <div style={{ position: 'relative', marginBottom: '2rem' }}>
              <div style={{ position: 'relative', width: '300px', height: '300px', margin: '0 auto', border: '2px solid rgba(180, 150, 255, 0.6)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(180, 150, 255, 0.1) 0%, rgba(120, 80, 255, 0.05) 100%)', boxShadow: '0 0 50px rgba(180, 150, 255, 0.4), inset 0 0 50px rgba(180, 150, 255, 0.1)' }}>
                {zodiacSigns.map((sign, index) => {
                  const angle = (index * 30) - 90;
                  const radius = 120;
                  const x = Math.cos(angle * Math.PI / 180) * radius;
                  const y = Math.sin(angle * Math.PI / 180) * radius;
                  
                  return (
                    <div
                      key={sign.name}
                      className="zodiac-sign"
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        cursor: isTransitioning ? 'default' : 'pointer',
                        transition: 'all 0.3s ease',
                        textAlign: 'center',
                        transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
                        '--x': `${x}px`,
                        '--y': `${y}px`,
                        opacity: isTransitioning ? 0.5 : 1,
                        pointerEvents: isTransitioning ? 'none' : 'auto'
                      }}
                      onClick={() => !isTransitioning && selectSign(sign)}
                    >
                      <div style={{ fontSize: '1.8rem', marginBottom: '4px', textShadow: '0 0 10px rgba(255, 255, 255, 0.8)' }}>
                        {sign.symbol}
                      </div>
                      <div style={{ fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        {t(sign.name)}
                      </div>
                    </div>
                  );
                })}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '40px', height: '40px', borderRadius: '50%', background: 'radial-gradient(circle, #ffffff 0%, #b8a9ff 100%)', boxShadow: '0 0 30px rgba(255, 255, 255, 0.8)', animation: 'pulse 2s ease-in-out infinite' }}></div>
              </div>
              
              <div className="choose-button" style={{ background: 'linear-gradient(45deg, #ff6b9d, #ff8a80, #ffa726)', padding: '12px 30px', borderRadius: '25px', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', transition: 'all 0.3s ease', display: 'inline-block', boxShadow: '0 8px 25px rgba(255, 107, 157, 0.4)', border: 'none', color: 'white', marginTop: '20px' }}>
                {t('chooseYourSign')}
              </div>
            </div>

            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', justifyContent: 'center' }}>
                <Sparkles style={{ height: '24px', width: '24px', color: '#fde047', animation: 'pulse 1s infinite' }} />
                <Sparkles style={{ height: '32px', width: '32px', color: '#fef08a', animation: 'pulse 1s infinite 0.3s' }} />
                <Sparkles style={{ height: '24px', width: '24px', color: '#fde047', animation: 'pulse 1s infinite 0.6s' }} />
              </div>
              
              <div style={{ display: 'flex', gap: '1.5rem', color: '#fef08a', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
                <button onClick={() => setShowAbout(true)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500' }}>
                  {t('about')}
                </button>
                <button onClick={() => setShowTokenomics(true)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500' }}>
                  {t('tokenomics')}
                </button>
                <button onClick={() => setShowHelp(true)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500' }}>
                  {t('help')}
                </button>
                <LanguageSelector 
                  currentLanguage={language} 
                  onLanguageChange={handleLanguageChange}
                />
              </div>
            </div>
          </div>
        ) : (
          // Horoscope View
          <div style={{ 
            zIndex: 1, 
            position: 'relative', 
            minHeight: '100vh', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'center', 
            padding: '20px',
            opacity: isTransitioning ? 0 : 1,
            transition: 'opacity 0.4s ease-in-out'
          }}>
            <div style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <Star style={{ height: '48px', width: '48px', color: '#fbbf24', marginRight: '12px' }} />
                  <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #fbbf24, #f97316)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    {t('dailyHoro')}
                  </h1>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <CustomConnectButton t={t} />
              </div>

              {/* Horoscope Card */}
              <div style={{ background: 'rgba(30, 20, 60, 0.9)', border: '2px solid rgba(180, 150, 255, 0.6)', borderRadius: '20px', padding: '2rem', boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(10px)', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem', gap: '1rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '4rem', textShadow: '0 0 20px rgba(255, 255, 255, 0.8)' }}>{selectedSign.symbol}</div>
                    <div>
                      <h2 style={{ margin: 0, fontSize: '2rem', background: 'linear-gradient(45deg, #ffffff, #b8a9ff)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        {t(selectedSign.name)}
                      </h2>
                      <p style={{ margin: '0.25rem 0', color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>
                        {selectedSign.dates}
                      </p>
                      <p style={{ margin: '0.25rem 0', color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>
                        {selectedSign.element} Sign
                      </p>
                    </div>
                  </div>
                  <div style={{ fontSize: '1.5rem', color: 'rgba(255, 255, 255, 0.8)' }}>
                    {formatCurrentDate()}
                  </div>
                </div>
                
                <div style={{ textAlign: 'left', marginBottom: '2rem' }}>
                  <h3 style={{ color: '#b8a9ff', marginBottom: '1rem', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {t('dailyReading')}
                    {horoscopeLoading && (
                      <LoadingSpinner size="h-4 w-4" />
                    )}
                  </h3>
                  <p style={{ 
                    lineHeight: '1.6', 
                    fontSize: '1.1rem', 
                    color: horoscopeLoading ? 'rgba(255, 255, 255, 0.6)' : 'rgba(255, 255, 255, 0.9)',
                    fontStyle: horoscopeLoading ? 'italic' : 'normal',
                    minHeight: '3rem'
                  }}>
                    {getCurrentHoroscope()}
                  </p>
                  {horoscopeError && (
                    <div style={{ 
                      marginTop: '1rem', 
                      padding: '1rem', 
                      backgroundColor: 'rgba(239, 68, 68, 0.2)', 
                      border: '1px solid rgba(239, 68, 68, 0.3)', 
                      borderRadius: '0.5rem', 
                      fontSize: '0.875rem', 
                      color: '#fca5a5',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem',
                      alignItems: 'center'
                    }}>
                      <p style={{ margin: 0 }}>Failed to load horoscope from API</p>
                      <button
                        onClick={retryHoroscope}
                        disabled={horoscopeLoading}
                        style={{
                          backgroundColor: horoscopeLoading ? '#991b1b' : '#dc2626',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '0.25rem',
                          fontSize: '0.75rem',
                          cursor: horoscopeLoading ? 'default' : 'pointer',
                          fontWeight: '600',
                          opacity: horoscopeLoading ? 0.5 : 1
                        }}
                      >
                        {t('retryHoroscope')}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Wallet connection prompt */}
              {!currentAccount && (
                <div style={{ background: 'rgba(59, 130, 246, 0.3)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '12px', padding: '2rem', textAlign: 'center', marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>💎</div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#93c5fd', marginBottom: '1rem' }}>Connect Your Wallet</h3>
                  <p style={{ color: '#93c5fd', marginBottom: '1rem' }}>
                    Please connect your Sui wallet to claim $HORO tokens and track your cosmic progress.
                  </p>
                  <div style={{ marginBottom: '1rem' }}>
                    <CustomConnectButton t={t} />
                  </div>
                  <div style={{ fontSize: '0.875rem', color: '#60a5fa' }}>
                    <h4>{t('testnetDisclaimer')}</h4>
                    <p style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>{t('testnetExplainer')}</p>
                  </div>
                </div>
              )}

              {/* Progress indicator */}
              {currentAccount && (
                <div style={{ background: 'rgba(31, 41, 55, 1)', borderRadius: '12px', padding: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{t('weeklyProgress')}</h2>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fbbf24' }}>{getCurrentDayOfWeek() + 1}/7</p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', marginTop: '0.5rem' }}>
                    {[...Array(7)].map((_, i) => {
                      const isToday = i === getCurrentDayOfWeek();
                      const isPastDay = i < getCurrentDayOfWeek();
                      const dayProgress = weeklyProgressByDay[i];
                      const isTodayCompletedFlag = isToday && (blockchainClaimStatus === 'claimed' || !!dayProgress);
                      
                      let bgColor, label, topText, topTextColor;
                      
                      if (dayProgress) {
                        bgColor = '#10b981';
                        label = '✓';
                        topText = `+${dayProgress.dailyReward}`;
                        topTextColor = '#34d399';
                      } else if (isTodayCompletedFlag) {
                        bgColor = '#10b981';
                        label = '✓';
                        topText = todaysClaimAmount > 0 ? `+${todaysClaimAmount}` : '+10';
                        topTextColor = '#34d399';
                      } else if (isPastDay) {
                        bgColor = '#ef4444';
                        label = '✗';
                        topText = '+0';
                        topTextColor = '#f87171';
                      } else if (isToday && blockchainClaimStatus === 'not_claimed') {
                        bgColor = '#eab308';
                        label = '!';
                        topText = 'Today';
                        topTextColor = '#34d399';
                      } else if (isToday) {
                        bgColor = '#ca8a04';
                        label = '?';
                        topText = 'Today';
                        topTextColor = '#fbbf24';
                      } else {
                        bgColor = '#6b7280';
                        label = '';
                        topText = '⭐';
                        topTextColor = '#fef08a';
                      }
                      
                      return (
                        <div key={i} style={{ flex: 1, position: 'relative', padding: '0.5rem 0' }}>
                          {topText && (
                            <div style={{ position: 'absolute', top: '-1rem', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: topTextColor, whiteSpace: 'nowrap', fontWeight: '600' }}>
                              {topText}
                            </div>
                          )}
                          
                          <div style={{ height: '1rem', borderRadius: '0.5rem', backgroundColor: bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {label && (
                              <span style={{ color: 'white', fontSize: '0.75rem', fontWeight: 'bold' }}>{label}</span>
                            )}
                          </div>
                          
                          <div style={{ position: 'absolute', bottom: '-1rem', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', whiteSpace: 'nowrap', color: isToday ? '#34d399' : '#9ca3af', fontWeight: isToday ? '600' : 'normal' }}>
                            {getDayName(i).slice(0, 3)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* Progress Legend */}
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', fontSize: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <div style={{ width: '0.75rem', height: '0.75rem', backgroundColor: '#10b981', borderRadius: '50%' }}></div>
                      <span style={{ color: '#34d399' }}>{t('completed')}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <div style={{ width: '0.75rem', height: '0.75rem', backgroundColor: '#ef4444', borderRadius: '50%' }}></div>
                      <span style={{ color: '#f87171' }}>{t('missed')}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <div style={{ width: '0.75rem', height: '0.75rem', backgroundColor: '#eab308', borderRadius: '50%' }}></div>
                      <span style={{ color: '#fbbf24' }}>{t('available')}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <div style={{ width: '0.75rem', height: '0.75rem', backgroundColor: '#6b7280', borderRadius: '50%' }}></div>
                      <span style={{ color: '#9ca3af' }}>{t('future')}</span>
                    </div>
                  </div>
                  
                  {/* Claim status UI */}
                  <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {(() => {
                      const hasAlreadyClaimed = isTodayCompleted();
                      const isCheckingStatus = isVerifyingClaim && blockchainClaimStatus === 'checking';
                      const isCurrentlyClaiming = autoSigningProgress;
                      
                      if (hasAlreadyClaimed) {
                        return (
                          <>
                            <button
                              disabled={true}
                              style={{ backgroundColor: '#6b7280', color: '#d1d5db', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', justifyContent: 'center', cursor: 'not-allowed', border: 'none' }}
                            >
                              <span>✅ {todaysClaimAmount > 0 ? t('claimedAmountToday', { amount: todaysClaimAmount }) : 'Already Claimed Today'}</span>
                            </button>
                            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                              <p style={{ color: '#34d399', fontSize: '0.875rem' }}>{t('alreadyClaimedMessage')}</p>
                              <p style={{ color: '#9ca3af', fontSize: '0.75rem' }}>{t('nextClaimAvailable')}</p>
                            </div>
                          </>
                        );
                      } else if (isCheckingStatus) {
                        return (
                          <>
                            <button
                              disabled={true}
                              style={{ backgroundColor: '#6b7280', color: '#d1d5db', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', justifyContent: 'center', border: 'none' }}
                            >
                              <LoadingSpinner size="h-4 w-4" />
                              <span>{t('verifyingClaim')}</span>
                            </button>
                            <p style={{ fontSize: '0.75rem', color: '#9ca3af', textAlign: 'center' }}>
                              Checking blockchain status...
                            </p>
                          </>
                        );
                      } else {
                        return (
                          <>
                            <button
                              onClick={() => claimTodaysHoro(selectedSign)}
                              disabled={isCurrentlyClaiming}
                              style={{ 
                                backgroundColor: isCurrentlyClaiming ? '#059669' : '#10b981', 
                                color: 'white', 
                                padding: '0.5rem 1rem', 
                                borderRadius: '0.5rem', 
                                fontSize: '0.875rem', 
                                transition: 'all 0.3s ease', 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: '0.5rem', 
                                width: '100%', 
                                justifyContent: 'center', 
                                border: 'none', 
                                cursor: isCurrentlyClaiming ? 'default' : 'pointer', 
                                opacity: isCurrentlyClaiming ? 0.5 : 1 
                              }}
                              onMouseEnter={(e) => !isCurrentlyClaiming && (e.target.style.backgroundColor = '#059669')}
                              onMouseLeave={(e) => !isCurrentlyClaiming && (e.target.style.backgroundColor = '#10b981')}
                            >
                              {isCurrentlyClaiming ? (
                                <>
                                  <LoadingSpinner size="h-4 w-4" />
                                  <span>{t('claiming')}</span>
                                </>
                              ) : (
                                <span>{t('claimTodaysHoro')}</span>
                              )}
                            </button>
                            <p style={{ fontSize: '0.75rem', color: '#9ca3af', textAlign: 'center' }}>
                              Click to claim your daily $HORO tokens (real blockchain transaction)
                            </p>
                          </>
                        );
                      }
                    })()}
                  </div>
                  
                  {currentAccount?.address && (
                    <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <p style={{ color: '#9ca3af', fontSize: '0.75rem' }}>
                        {t('wallet')}: {currentAccount?.address.slice(0, 8)}...{currentAccount?.address.slice(-6)}
                      </p>
                      <GasManager currentAccount={currentAccount} suiClient={suiClient} t={t} />
                    </div>
                  )}
                </div>
              )}

              <button 
                className="back-button" 
                style={{ 
                  background: 'linear-gradient(45deg, #667eea, #764ba2)', 
                  border: 'none', 
                  padding: '12px 25px', 
                  borderRadius: '20px', 
                  color: 'white', 
                  fontWeight: 'bold', 
                  cursor: isTransitioning ? 'default' : 'pointer', 
                  transition: 'all 0.3s ease', 
                  fontSize: '1rem', 
                  width: '100%', 
                  marginTop: '1.5rem',
                  opacity: isTransitioning ? 0.5 : 1,
                  pointerEvents: isTransitioning ? 'none' : 'auto'
                }} 
                onClick={() => !isTransitioning && resetToWheel()}
                disabled={isTransitioning}
              >
                ✨ Choose Another Sign ✨
              </button>

              <div style={{ textAlign: 'center', marginTop: '3rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', color: '#9ca3af', flexWrap: 'wrap', alignItems: 'center' }}>
                  <button onClick={() => setShowAbout(true)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500' }}>
                    {t('about')}
                  </button>
                  <button onClick={() => setShowTokenomics(true)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500' }}>
                    {t('tokenomics')}
                  </button>
                  <button onClick={() => setShowHelp(true)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500' }}>
                    {t('help')}
                  </button>
                  <LanguageSelector 
                    currentLanguage={language} 
                    onLanguageChange={handleLanguageChange}
                    textColor="text-gray-400"
                  />
                  <button onClick={() => { localStorage.clear(); window.location.reload(); }} style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500' }}>
                    {t('reset')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals - About */}
      {showAbout && (
        <div 
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', zIndex: 99999 }}
          onClick={() => setShowAbout(false)}
        >
          <div 
            style={{ backgroundColor: '#111827', borderRadius: '12px', maxWidth: '32rem', width: '100%', maxHeight: '80vh', overflowY: 'auto', border: '1px solid #4b5563' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ position: 'sticky', top: 0, backgroundColor: '#111827', padding: '1.5rem', borderBottom: '1px solid #4b5563', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>{mt('aboutHoro')}</h2>
              <button onClick={() => setShowAbout(false)} style={{ color: '#9ca3af', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>
                ×
              </button>
            </div>
            
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', color: '#f3f4f6' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#fbbf24', marginBottom: '0.75rem' }}>{mt('whyHoro')}</h3>
                <p style={{ lineHeight: '1.625' }}>{mt('whyHoroText')}</p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#fbbf24', marginBottom: '0.75rem' }}>{mt('whatsNext')}</h3>
                <p style={{ lineHeight: '1.625' }}>{mt('whatsNextText')}</p>
              </div>

              <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.3)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
                <h4 style={{ fontWeight: '600', color: '#93c5fd', marginBottom: '0.5rem' }}>{mt('contractAddress')}</h4>
                <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: '#bfdbfe', wordBreak: 'break-all', backgroundColor: 'rgba(0, 0, 0, 0.3)', padding: '0.5rem', borderRadius: '0.25rem' }}>
                  {PACKAGE_ID}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals - Tokenomics */}
      {showTokenomics && (
        <div 
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', zIndex: 99999 }}
          onClick={() => setShowTokenomics(false)}
        >
          <div 
            style={{ backgroundColor: '#111827', borderRadius: '12px', maxWidth: '32rem', width: '100%', maxHeight: '80vh', overflowY: 'auto', border: '1px solid #4b5563' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ position: 'sticky', top: 0, backgroundColor: '#111827', padding: '1.5rem', borderBottom: '1px solid #4b5563', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>{mt('tokenomics')}</h2>
              <button onClick={() => setShowTokenomics(false)} style={{ color: '#9ca3af', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>
                ×
              </button>
            </div>
            
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', color: '#f3f4f6' }}>
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#fbbf24', marginBottom: '0.5rem' }}>{mt('totalSupplyTitle')}</h3>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>{mt('totalSupply')}</h4>
                <p style={{ color: '#34d399', fontWeight: '600' }}>{mt('fixedSupply')}</p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#fbbf24', marginBottom: '1rem' }}>{mt('allocationBreakdown')}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ backgroundColor: 'rgba(147, 51, 234, 0.3)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid rgba(147, 51, 234, 0.3)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: '600', color: '#c084fc' }}>{mt('dailyClaims')}</div>
                        <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>10T tokens</div>
                      </div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#c084fc' }}>100%</div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.3)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
                <h4 style={{ fontWeight: '600', color: '#93c5fd', marginBottom: '0.5rem' }}>{mt('contractAddress')}</h4>
                <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: '#bfdbfe', wordBreak: 'break-all', backgroundColor: 'rgba(0, 0, 0, 0.3)', padding: '0.5rem', borderRadius: '0.25rem' }}>
                  {PACKAGE_ID}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals - Help */}
      {showHelp && (
        <div 
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', zIndex: 99999 }}
          onClick={() => setShowHelp(false)}
        >
          <div 
            style={{ backgroundColor: '#111827', borderRadius: '12px', maxWidth: '32rem', width: '100%', maxHeight: '80vh', overflowY: 'auto', border: '1px solid #4b5563' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ position: 'sticky', top: 0, backgroundColor: '#111827', padding: '1.5rem', borderBottom: '1px solid #4b5563', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>{mt('helpTitle')}</h2>
              <button onClick={() => setShowHelp(false)} style={{ color: '#9ca3af', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>
                ×
              </button>
            </div>
            
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', color: '#f3f4f6' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#60a5fa', marginBottom: '0.75rem' }}>{mt('switchToTestnet')}</h3>
                <p style={{ lineHeight: '1.625', whiteSpace: 'pre-line' }}>{mt('switchToTestnetText')}</p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#34d399', marginBottom: '0.75rem' }}>{mt('needTestnetSui')}</h3>
                <p style={{ lineHeight: '1.625', whiteSpace: 'pre-line' }}>{mt('needTestnetSuiText')}</p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#fbbf24', marginBottom: '0.75rem' }}>{mt('troubleshooting')}</h3>
                <p style={{ lineHeight: '1.625', whiteSpace: 'pre-line' }}>{mt('troubleshootingText')}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Wrapper component with WalletProvider
export default function HoroAppWithWallet() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <SuiClientProvider networks={networkConfig} defaultNetwork="testnet">
          <WalletProvider>
            <HoroApp />
          </WalletProvider>
        </SuiClientProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}