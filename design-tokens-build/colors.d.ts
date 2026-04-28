/* This file is deprecated and will be removed in a future release. Use types.d.ts instead */
/* build: v1.13.3 */
import type {} from '@digdir/designsystemet-types';

// Augment types based on theme
declare module '@digdir/designsystemet-types' {
  export interface ColorDefinitions {
    accent: never;
    regjeringsbla: never;
    'support-color-1': never;
    'support-color-2': never;
    'support-color-3': never;
    neutral: never;
  }
  export interface SeverityColorDefinitions {
    info: never;
    success: never;
    warning: never;
    danger: never;
  }
}
