import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: 16,
    paddingVertical: 12,
  },
  accessory: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  accessoryText: {
    fontSize: 13,
    fontWeight: '700',
  },
  error: {
    fontSize: 12,
    fontWeight: '600',
  },
});
