import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  buttonBase: {
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
    overflow: 'hidden',
    minHeight: 52,
    width: '100%',
    paddingVertical: 14,
    paddingHorizontal: 14,
    position: 'relative',
  },
  backgroundFill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 14,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  disabled: {
    opacity: 0.6,
  },
});
