declare module 'react-native-vector-icons/Ionicons' {
  import * as React from 'react';
  import type {TextProps} from 'react-native';

  export type IconProps = TextProps & {
    name: string;
    size?: number;
    color?: string;
  };

  export default class Ionicons extends React.Component<IconProps> {}
}

