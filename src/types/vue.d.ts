import {} from 'vue';
declare module 'vue' {
  export interface CSSProperties {
    'anchor-name'?: string;
    'position-anchor'?: string;
    'position-try-options'?: string;
    'position-try-fallbacks'?: string;
  }
}
