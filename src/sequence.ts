
export interface SequenceConfig {
    name: string;
    chars: string[];
    color: string;
}

export const SEQUENCES: Record<string, SequenceConfig> = {
    claude: {
        name: 'CLAUDE 轨迹',
        chars: ['❋', '✱', '✲', '✻', '✼', '❋', '✻', '✱', '✲'],
        color: '#fadb14',
    },
    diamond: {
        name: '菱形脉冲',
        chars: ['◇', '◆', '◈', '◆', '◇', '◆', '◈', '◆'],
        color: '#40a9ff',
    },
    circle: {
        name: '柔光圆环',
        chars: ['·', '∙', '∘', '○', '◌', '◍', '◎', '●', '◐', '◑', '◒', '◓'],
        color: '#b37feb',
    },
    step: {
        name: '阶梯节奏',
        chars: ['░', '▒', '▓', '█', '▓', '▒', '░'],
        color: '#73d13d',
    },
    flower: {
        name: '开花绽放',
        chars: ['❀', '❁', '✿', '❃', '❋', '✾', '❀'],
        color: '#ffadd2',
    },
    star: {
        name: '星辰回环',
        chars: ['✦', '✧', '✩', '✪', '✫', '✬', '✭', '✮', '✯'],
        color: '#ffffff',
    },
    snow: {
        name: '雪花晶格',
        chars: ['·', '❄', '❅', '❆', '❄', '❅', '❆'],
        color: '#e6f7ff',
    },
    spiral: {
        name: '螺旋回声',
        chars: ['◉', '◎', '○', '◌', '◍', '●', '◐', '◑'],
        color: '#fadb14',
    },
    braille: {
        name: '布莱叶码',
        chars: ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'],
        color: '#00ff00',
    },
    cypher: {
        name: '密码矩阵',
        chars: ['▞', '▚', '▜', '▙', '▟', '▛'],
        color: '#00d8ff',
    },
    moon: {
        name: '月相变化',
        chars: ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'],
        color: '#fffae6',
    },
    wave: {
        name: '波浪起伏',
        chars: ['_', '⎽', '⎼', '⎻', '⎺', '⎻', '⎼', '⎽'],
        color: '#ff4d4f',
    },
    compass: {
        name: '方向罗盘',
        chars: ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'],
        color: '#ff4500',
    },
    pixel: {
        name: '像素方块',
        chars: ['▣', '▤', '▥', '▦', '▧', '▨', '▩'],
        color: '#722ed1',
    },
    clock: {
        name: '时钟指针',
        chars: ['🕐', '🕑', '🕒', '🕓', '🕔', '🕕', '🕖', '🕗', '🕘', '🕙', '🕚', '🕛'],
        color: '#ffbb96',
    },
    // 音乐风格
    equalizer: {
        name: '音频均衡',
        chars: ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█', '▇', '▆', '▅', '▄'],
        color: '#00bcd4',
    },
    waveform: {
        name: '波形振荡',
        chars: ['∿', '◠', '◡', '∿', '◠', '◡'],
        color: '#ff5722',
    },
    // 游戏风格
    dice: {
        name: '骰子滚动',
        chars: ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅', '⚀', '⚁'],
        color: '#607d8b',
    },
    // 动态几何
    bounce: {
        name: '弹跳球',
        chars: ['⠁', '⠃', '⠇', '⡇', '⣇', '⣧', '⣷', '⣿', '⣷', '⣧', '⣇', '⡇'],
        color: '#ff6b6b',
    },
    radar: {
        name: '雷达扫描',
        chars: ['◐', '◑', '◒', '◓', '◐', '◑', '◒', '◓'],
        color: '#00d4aa',
    },
    // 数字符号
    dots: {
        name: '点阵呼吸',
        chars: ['·', '⋯', '⋯⋯', '····', '⋯⋯⋯', '······', '⋯⋯⋯⋯', '········'],
        color: '#4d96ff',
    },
    // 液体流体
    liquid: {
        name: '液体晃动',
        chars: ['∽', '∾', '∿', '∽', '∾', '∿', '≀', '∽'],
        color: '#118ab2',
    },
    ripple: {
        name: '水纹扩散',
        chars: ['○', '◎', '◉', '●', '○', '◎', '◉', '●'],
        color: '#073b4c',
    },
    bubble: {
        name: '气泡浮起',
        chars: ['∘', '○', '◌', '◍', '◎', '●', '○', '∘'],
        color: '#48cae4',
    },
    // 光谱渐变
    gradient: {
        name: '渐变条',
        chars: ['▏', '▎', '▍', '▌', '▋', '▊', '▉', '█', '▉', '▊', '▋', '▌'],
        color: '#ee82ee',
    },
    spectrum: {
        name: '光谱扫描',
        chars: ['░▒▓', '▒▓█', '▓█░', '█░▒', '░▒▓', '▒▓█'],
        color: '#ff69b4',
    },
    // 中国传统
    bagua: {
        name: '八卦',
        chars: ['☰', '☱', '☲', '☳', '☴', '☵', '☶', '☷'],
        color: '#8d6e63',
    },
    // 几何角落
    corners: {
        name: '角落旋转',
        chars: ['⌜', '⌝', '⌟', '⌞', '⌜', '⌝', '⌟', '⌞'],
        color: '#80cbc4',
    },
    // 扑克纸牌
    cards: {
        name: '纸牌',
        chars: ['🂡', '🂢', '🂣', '🂤', '🂥', '🂦', '🂧', '🂨'],
        color: '#c62828',
    },
    // 装饰符号
    ornament: {
        name: '装饰符',
        chars: ['❦', '❧', '❀', '✿', '❁', '❂', '❃', '❇', '❈'],
        color: '#e91e63',
    },
    // 危险警告
    radiation: {
        name: '辐射警告',
        chars: ['☢', '☣', '☠', '⚛', '☮', '☢', '☣', '☠'],
        color: '#76ff03',
    },
};

export type SequenceKey = keyof typeof SEQUENCES;
