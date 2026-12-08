import Svg, { Path } from 'react-native-svg';

export interface GoogleLogoProps {
  size: number;
  color: string;
}

export function GoogleLogo({ size, color }: GoogleLogoProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21.805 10.023H12.2v3.955h5.523c-.238 1.278-.955 2.36-2.035 3.084v2.562h3.29c1.925-1.773 3.035-4.384 3.035-7.484 0-.72-.065-1.412-.208-2.117Z"
        fill={color}
      />
      <Path
        d="M12.2 22c2.754 0 5.063-.912 6.751-2.476l-3.29-2.562c-.913.612-2.08.975-3.461.975-2.662 0-4.918-1.797-5.724-4.212H3.076v2.642C4.756 19.705 8.21 22 12.2 22Z"
        fill={color}
      />
      <Path
        d="M6.476 13.725a5.96 5.96 0 0 1-.312-1.925c0-.668.115-1.318.312-1.925V7.233H3.076A9.978 9.978 0 0 0 2 11.8c0 1.615.387 3.142 1.076 4.567l3.4-2.642Z"
        fill={color}
      />
      <Path
        d="M12.2 5.663c1.498 0 2.842.515 3.9 1.525l2.926-2.926C17.258 2.615 14.95 1.6 12.2 1.6 8.21 1.6 4.756 3.895 3.076 7.233l3.4 2.642c.806-2.415 3.062-4.212 5.724-4.212Z"
        fill={color}
      />
    </Svg>
  );
}
