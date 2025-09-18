
import { type BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { HapticButton } from './haptic-button';

export function TabBarIcon({ style, ...rest }: { name: React.ComponentProps<typeof Ionicons>['name'], color: string, style?: any }) {
  return <Ionicons size={28} style={[{ marginBottom: -3 }, style]} {...rest} />;
}

export function TabBarButton(props: BottomTabBarButtonProps) {
  return <HapticButton {...props} />;
}
