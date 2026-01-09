import React from 'react';
import {Modal, Pressable, Text} from 'react-native';

import {useTheme} from '../../hooks/usetheme';
import {CustomButton} from '../custombutton/custombutton';
import {styles} from './styles';

type Props = {
  visible: boolean;
  title: string;
  message: string;
  primaryActionTitle: string;
  onPrimaryAction: () => void;
  onRequestClose?: () => void;
};

export function AppModal({
  visible,
  title,
  message,
  primaryActionTitle,
  onPrimaryAction,
  onRequestClose,
}: Props) {
  const {colors: themeColors} = useTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onRequestClose}>
      <Pressable style={styles.overlay} onPress={onRequestClose}>
        <Pressable
          style={[styles.card, {backgroundColor: themeColors.surface, borderColor: themeColors.border}]}
          onPress={() => undefined}>
          <Text style={[styles.title, {color: themeColors.text}]}>{title}</Text>
          <Text style={[styles.message, {color: themeColors.mutedText}]}>{message}</Text>
          <CustomButton title={primaryActionTitle} onPress={onPrimaryAction} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}
