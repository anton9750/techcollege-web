import type { FlowTheme } from './theme';

declare module 'styled-components' {
  export interface DefaultTheme extends FlowTheme {}
}
