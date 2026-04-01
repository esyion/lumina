'use client';
import React, { useState, useEffect } from 'react';

// 1. 定义单个序列的结构
interface SequenceConfig {
  name: string;
  chars: string[];
  color: string;
}

// 2. 定义完整的序列对象
const SEQUENCES = {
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
  // 1. Cyberpunk
  braille: {
    chars: ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'],
    color: '#00ff00',
  },
  cypher: { chars: ['▞', '▚', '▜', '▙', '▟', '▛'], color: '#00d8ff' },

  // 2. Nature
  moon: {
    chars: ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'],
    color: '#fffae6',
  },
  wave: { chars: ['_', '⎽', '⎼', '⎻', '⎺', '⎻', '⎼', '⎽'], color: '#ff4d4f' },

  // 3. Logic
  compass: {
    chars: ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'],
    color: '#ff4500',
  },

  // 4. Retro
  pixel: { chars: ['▣', '▤', '▥', '▦', '▧', '▨', '▩'], color: '#722ed1' },
  clock: {
    chars: [
      '🕐',
      '🕑',
      '🕒',
      '🕓',
      '🕔',
      '🕕',
      '🕖',
      '🕗',
      '🕘',
      '🕙',
      '🕚',
      '🕛',
    ],
    color: '#ffbb96',
  },
};

// 3. 提取 Key 的类型，这将允许 type 只能是 'claude' | 'diamond' | ...
export type SequenceKey = keyof typeof SEQUENCES;

interface LuminaProps {
  type?: SequenceKey; // 使用提取出来的类型
  speed?: number;
  showBar?: boolean;
}

const Lumina: React.FC<LuminaProps> = ({
  type = 'claude',
  speed = 180,
  showBar = true,
}) => {
  const [index, setIndex] = useState(0);

  // 现在 TS 知道 SEQUENCES[type] 是安全的
  const config = SEQUENCES[type];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % config.chars.length);
    }, speed);

    return () => clearInterval(timer);
  }, [config.chars.length, speed]);

  const glowStyle: React.CSSProperties = {
    color: config.color,
    textShadow: `0 0 20px ${config.color}66`,
    fontSize: '42px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    fontFamily: 'monospace',
  };

  return <div style={glowStyle}>{config.chars[index]}</div>;
};

export default Lumina;
