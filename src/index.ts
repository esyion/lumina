export { default as Lumina } from './Lumina';
export type { SequenceKey, SequenceConfig } from './sequence';
export { SEQUENCES } from './sequence';

// 自动注册 Web Component
import LuminaElement from './Lumina';

// 导出以便手动注册
export { LuminaElement };
