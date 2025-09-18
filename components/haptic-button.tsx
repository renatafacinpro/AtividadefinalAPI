
import { Pressable, type PressableProps } from 'react-native';
import * as Haptics from 'expo-haptics';

export function HapticButton({ children, ...props }: PressableProps & { children: React.ReactNode }) {
  return (
    <Pressable
      onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
      {...props}
    >
      {children}
    </Pressable>
  );
}
