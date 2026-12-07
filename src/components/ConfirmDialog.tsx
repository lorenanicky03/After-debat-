import { Modal, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';

import { colors, fonts, radius } from '../theme';
import { GameButton } from './GameButton';

interface Props {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Fenêtre de confirmation (fonctionne aussi sur le web, contrairement à Alert). */
export function ConfirmDialog({ visible, title, message, confirmLabel, cancelLabel, onConfirm, onCancel }: Props) {
  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onCancel} statusBarTranslucent>
      {visible && (
        <Animated.View entering={FadeIn.duration(150)} style={styles.backdrop}>
          <Animated.View entering={ZoomIn.springify().damping(15)} style={styles.box} accessibilityViewIsModal>
            <Text style={styles.emoji}>🫣</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{message}</Text>
            <View style={styles.actions}>
              <GameButton label={cancelLabel} onPress={onCancel} color={colors.green} size="md" />
              <GameButton label={confirmLabel} onPress={onConfirm} variant="secondary" size="md" />
            </View>
          </Animated.View>
        </Animated.View>
      )}
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(5,5,8,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  box: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: colors.bgAlt,
    borderRadius: radius.xl,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 24,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 44,
    marginBottom: 8,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.white,
    textAlign: 'center',
  },
  message: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 22,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 22,
  },
  actions: {
    alignSelf: 'stretch',
    gap: 12,
  },
});
