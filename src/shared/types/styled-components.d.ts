import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      surfaceBackground: string;
      surfaceBackgroundSecondary: string;
      surfaceBackgroundAuxiliary: string;
      surfaceBackgroundSupporting: string;
      surfaceContrast: string;
      surfaceStatic: string;
      surfaceBrand: string;
      surfaceBrandSecondary: string;
      surfaceBrandLight: string;
      surfaceLight: string;
      surfaceInput: string;
      surfaceError: string;
      surfaceSuccess: string;
      surfaceBackdrop: string;
      surfaceBorder: string;
      surfaceDisabled: string;
      surfaceEdge: string;
      surfaceSkeleton: string;
      surfaceHighlight: string;
      surfaceOnboardingBackground: string;
      surfaceSegment: string;
      surfaceSegmentBackground: string;
      surfaceChatBubble: string;

      textMain: string;
      textSecondary: string;
      textStatic: string;
      textButton: string;
      textBrand: string;
      textError: string;
      textSuccess: string;
    };
    shadows: {
      main: string;
      primary: string;
      secondary: string;
      brand: string;
    };
  }
}
