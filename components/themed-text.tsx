import { Text, TextStyle, TextProps } from 'react-native';

export interface ThemedTextProps extends Omit<TextProps, 'type'> {
  type?: 'default' | 'defaultSemiBold' | 'title' | 'subtitle' | 'link';
  style?: TextStyle | TextStyle[];
  children: React.ReactNode;
}

export function ThemedText({ type = 'default', style, children, ...props }: ThemedTextProps) {
  const typeStyles: Record<string, TextStyle> = {
    default: {
      color: '#fff',
    },
    defaultSemiBold: {
      color: '#fff',
      fontWeight: '600',
    },
    title: {
      color: '#fff',
      fontSize: 24,
      fontWeight: 'bold',
    },
    subtitle: {
      color: '#fff',
      fontSize: 18,
      fontWeight: '600',
    },
    link: {
      color: '#A1CEDC',
      fontSize: 16,
      textDecorationLine: 'underline',
    },
  };

  return (
    <Text
      {...props}
      style={[typeStyles[type], style]}
    >
      {children}
    </Text>
  );
}
