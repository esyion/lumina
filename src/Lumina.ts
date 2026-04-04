// 序列配置
interface SequenceConfig {
  name: string;
  chars: string[];
  color: string;
}

const SEQUENCES: Record<string, SequenceConfig> = {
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
};

export type SequenceKey = keyof typeof SEQUENCES;

class LuminaElement extends HTMLElement {
  private _index = 0;
  private _timer: ReturnType<typeof setInterval> | null = null;
  private _div: HTMLDivElement | null = null;

  static get observedAttributes() {
    return ['type', 'speed', 'chars', 'color'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.startAnimation();
  }

  disconnectedCallback() {
    if (this._timer) {
      clearInterval(this._timer);
    }
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
    if (oldValue !== newValue) {
      if (name === 'speed' && this._timer) {
        this.startAnimation();
      }
      if (name === 'type' || name === 'chars' || name === 'color') {
        this.render();
        this.startAnimation();
      }
    }
  }

  get type(): SequenceKey {
    return (this.getAttribute('type') as SequenceKey) || 'claude';
  }

  set type(value: SequenceKey) {
    this.setAttribute('type', value);
  }

  get speed(): number {
    const speed = this.getAttribute('speed');
    return speed !== null ? parseInt(speed, 10) : 180;
  }

  set speed(value: number) {
    this.setAttribute('speed', String(value));
  }

  get chars(): string[] | null {
    const charsAttr = this.getAttribute('chars');
    if (charsAttr) {
      try {
        const parsed = JSON.parse(charsAttr);
        if (Array.isArray(parsed) && parsed.every(item => typeof item === 'string')) {
          return parsed;
        }
      } catch {
        // JSON 解析失败，返回 null
      }
    }
    return null;
  }

  set chars(value: string[] | null) {
    if (value === null) {
      this.removeAttribute('chars');
    } else {
      this.setAttribute('chars', JSON.stringify(value));
    }
  }

  get color(): string | null {
    return this.getAttribute('color');
  }

  set color(value: string | null) {
    if (value === null) {
      this.removeAttribute('color');
    } else {
      this.setAttribute('color', value);
    }
  }

  private getChars(): string[] {
    const customChars = this.chars;
    if (customChars) {
      return customChars;
    }
    const config = SEQUENCES[this.type] || SEQUENCES['claude'];
    return config.chars;
  }

  private getConfig(): SequenceConfig {
    return SEQUENCES[this.type] || SEQUENCES['claude'];
  }

  private getColor(): string {
    const customColor = this.color;
    if (customColor) {
      return customColor;
    }
    const config = this.getConfig();
    return config.color;
  }

  private render() {
    const chars = this.getChars();
    const color = this.getColor();
    const currentChar = chars[this._index] || chars[0];

    this.shadowRoot!.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }
        .container {
          color: ${color};
          text-shadow: 0 0 20px ${color}66;
          font-size: 42px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          font-family: monospace;
        }
      </style>
      <div class="container">${currentChar}</div>
    `;
    this._div = this.shadowRoot!.querySelector('.container');
  }

  private startAnimation() {
    if (this._timer) {
      clearInterval(this._timer);
    }

    const chars = this.getChars();

    this._timer = setInterval(() => {
      this._index = (this._index + 1) % chars.length;
      if (this._div) {
        this._div.textContent = chars[this._index];
      }
    }, this.speed);
  }
}

// 注册 Web Component
if (typeof customElements !== 'undefined' && !customElements.get('lumina-loading')) {
  customElements.define('lumina-loading', LuminaElement);
}

export default LuminaElement;
