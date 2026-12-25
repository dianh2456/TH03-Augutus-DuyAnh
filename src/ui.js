import React from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export function Page({ label, title, children }) {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#f4f6fb' }}>
        <KeyboardAvoidingView
          style={s.page}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Text style={s.tag}>{label}</Text>
          <Text style={s.title}>{title}</Text>
          {children}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
export function Button({ text, onPress, disabled = false, color = '#3248b6' }) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        paddingHorizontal: 16,
        paddingVertical: 13,
        borderRadius: 14,
        backgroundColor: color,
        opacity: disabled || pressed ? 0.55 : 1,
      })}
    >
      <Text
        style={{
          color: 'white',
          fontWeight: '700',
          fontSize: 16,
          textAlign: 'center',
        }}
      >
        {text}
      </Text>
    </Pressable>
  );
}
export function Field({ placeholder, style, ...props }) {
  return (
    <TextInput
      accessibilityLabel={placeholder}
      placeholder={placeholder}
      placeholderTextColor="#66718a"
      style={[s.field, style]}
      {...props}
    />
  );
}
export const s = StyleSheet.create({
  page: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
    gap: 12,
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  tag: {
    color: '#17675d',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  title: { fontSize: 29, fontWeight: '800', color: '#182140' },
  heading: { fontSize: 19, fontWeight: '700', color: '#182140' },
  body: { fontSize: 16, lineHeight: 24, color: '#45516b' },
  card: {
    backgroundColor: 'white',
    padding: 17,
    borderRadius: 18,
    gap: 9,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dde3f0',
  },
  row: { flexDirection: 'row', gap: 9, flexWrap: 'wrap', alignItems: 'center' },
  field: {
    fontSize: 17,
    color: '#182140',
    backgroundColor: 'white',
    padding: 13,
    borderWidth: 1,
    borderColor: '#bac6df',
    borderRadius: 13,
  },
  error: { color: '#a12c40', fontSize: 16 },
});
