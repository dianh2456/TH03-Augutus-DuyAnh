import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  Modal,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C } from '../theme';

const categories = [
  'Học tập',
  'Cá nhân',
  'Công việc',
  'Khác'
];

const priorities = ['Cao', 'Vừa', 'Thấp'];

export default function TaskForm({
  visible,
  task,
  onClose,
  onSave,
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Học tập');
  const [priority, setPriority] = useState('Vừa');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (visible) {
      setTitle(task?.title || '');
      setDescription(task?.description || '');
      setCategory(task?.category || 'Học tập');
      setPriority(task?.priority || 'Vừa');
      setError('');
      setSaving(false);
    }
  }, [visible, task]);

  async function handleSave() {
    if (saving) return;

    if (!title.trim()) {
      setError('Vui lòng nhập tên công việc.');
      return;
    }

    setSaving(true);
    setError('');

    try {
      await onSave({
        title,
        description,
        category,
        priority,
      }, task?.id);

      onClose();
    } catch (err) {
      setError(err.message || 'Không thể lưu công việc.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={() => !saving && onClose()}
    >
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.header}>
              <View>
                <Text style={styles.brand}>AUGUTUS</Text>

                <Text style={styles.heading}>
                  {task ? 'Chỉnh sửa công việc' : 'Nhiệm vụ mới'}
                </Text>
              </View>

              <Pressable
                disabled={saving}
                onPress={onClose}
                style={styles.close}
              >
                <Ionicons name="close" size={25} color={C.gold} />
              </Pressable>
            </View>

            <View style={styles.banner}>
              <Ionicons
                name="diamond-outline"
                size={30}
                color={C.gold}
              />

              <Text style={styles.bannerText}>
                Mỗi nhiệm vụ là một bước tiến đến mục tiêu của bạn.
              </Text>
            </View>

            <Text style={styles.label}>Tên công việc *</Text>

            <TextInput
              value={title}
              onChangeText={value => {
                setTitle(value);
                setError('');
              }}
              placeholder="Nhập tên công việc..."
              placeholderTextColor="#777777"
              style={styles.input}
              maxLength={100}
              editable={!saving}
            />

            <Text style={styles.label}>Nội dung công việc</Text>

            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Nhập nội dung chi tiết..."
              placeholderTextColor="#777777"
              style={[styles.input, styles.textarea]}
              multiline
              textAlignVertical="top"
              maxLength={1000}
              editable={!saving}
            />

            <Text style={styles.label}>Danh mục</Text>

            <View style={styles.options}>
              {categories.map(item => (
                <Pressable
                  key={item}
                  disabled={saving}
                  onPress={() => setCategory(item)}
                  style={[
                    styles.option,
                    category === item && styles.active,
                  ]}
                >
                  <Text style={[
                    styles.optionText,
                    category === item && styles.activeText
                  ]}>
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.label}>Mức độ ưu tiên</Text>

            <View style={styles.options}>
              {priorities.map(item => (
                <Pressable
                  key={item}
                  disabled={saving}
                  onPress={() => setPriority(item)}
                  style={[
                    styles.option,
                    priority === item && styles.active,
                  ]}
                >
                  <Text style={[
                    styles.optionText,
                    priority === item && styles.activeText
                  ]}>
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            {!!error && (
              <View style={styles.error}>
                <Ionicons
                  name="alert-circle-outline"
                  size={23}
                  color={C.red}
                />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            <Pressable
              disabled={saving}
              onPress={handleSave}
              style={styles.save}
            >
              {saving ? (
                <ActivityIndicator color="#17130D" />
              ) : (
                <>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={24}
                    color="#17130D"
                  />

                  <Text style={styles.saveText}>
                    {task ? 'Lưu thay đổi' : 'Lưu công việc'}
                  </Text>
                </>
              )}
            </Pressable>

            <Pressable
              disabled={saving}
              onPress={onClose}
              style={styles.cancel}
            >
              <Text style={styles.cancelText}>Hủy bỏ</Text>
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.bg,
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  brand: {
    color: C.gold,
    fontSize: 12,
    letterSpacing: 4,
    fontWeight: '900',
  },
  heading: {
    color: C.text,
    fontSize: 26,
    fontWeight: '900',
    marginTop: 10,
  },
  close: {
    backgroundColor: C.card,
    borderRadius: 15,
    padding: 10,
  },
  banner: {
    backgroundColor: C.card2,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 18,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  bannerText: {
    flex: 1,
    color: C.gold,
    fontSize: 13,
    lineHeight: 21,
  },
  label: {
    color: C.goldLight,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 10,
    marginTop: 15,
  },
  input: {
    backgroundColor: C.card,
    color: C.text,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 15,
    padding: 16,
    fontSize: 16,
  },
  textarea: {
    minHeight: 125,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  option: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 12,
    paddingHorizontal: 17,
    paddingVertical: 13,
  },
  active: {
    backgroundColor: C.gold,
    borderColor: C.gold,
  },
  optionText: {
    color: C.gold,
    fontWeight: '700',
  },
  activeText: {
    color: '#17130D',
  },
  error: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#361D1D',
    borderRadius: 13,
    padding: 15,
    marginTop: 20,
  },
  errorText: {
    flex: 1,
    color: C.red,
    lineHeight: 21,
  },
  save: {
    backgroundColor: C.gold,
    borderRadius: 17,
    padding: 18,
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  saveText: {
    color: '#17130D',
    fontWeight: '900',
    fontSize: 17,
  },
  cancel: {
    alignItems: 'center',
    padding: 17,
  },
  cancelText: {
    color: C.gray,
    fontWeight: '700',
  },
});