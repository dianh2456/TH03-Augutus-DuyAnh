import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';

export default function TaskCard({
  task,
  onToggle,
  onEdit,
  onDelete,
  onDetail,
  disabled,
}) {
  const completed = task.completed === 1;

  const priorityColor = completed
    ? C.green
    : task.priority === 'Cao'
      ? C.red
      : task.priority === 'Vừa'
        ? C.gold
        : C.green;

  return (
    <View style={styles.card}>
      <View
        style={[
          styles.accent,
          { backgroundColor: priorityColor }
        ]}
      />

      <Pressable
        disabled={disabled}
        onPress={() => onToggle(task)}
        accessibilityLabel="Đổi trạng thái công việc"
        style={styles.check}
      >
        <Ionicons
          name={completed ? 'checkmark-circle' : 'ellipse-outline'}
          size={29}
          color={completed ? C.green : C.gold}
        />
      </Pressable>

      <Pressable
        style={styles.content}
        onPress={() => onDetail(task)}
      >
        <Text
          style={[
            styles.title,
            completed && styles.completed
          ]}
        >
          {task.title}
        </Text>

        {!!task.description && (
          <Text style={styles.description} numberOfLines={2}>
            {task.description}
          </Text>
        )}

        <View style={styles.tags}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{task.category}</Text>
          </View>

          <Text style={[styles.priority, { color: priorityColor }]}>
            {completed
              ? 'Đã hoàn thành'
              : 'Ưu tiên ' + task.priority.toLowerCase()}
          </Text>
        </View>
      </Pressable>

      <View style={styles.actions}>
        <Pressable
          disabled={disabled}
          onPress={() => onEdit(task)}
          style={styles.iconButton}
          accessibilityLabel="Sửa công việc"
        >
          <Ionicons
            name="create-outline"
            size={21}
            color={C.gold}
          />
        </Pressable>

        <Pressable
          disabled={disabled}
          onPress={() => onDelete(task)}
          style={styles.iconButton}
          accessibilityLabel="Xóa công việc"
        >
          <Ionicons
            name="trash-outline"
            size={21}
            color={C.red}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    padding: 13,
    paddingLeft: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    overflow: 'hidden',
  },
  accent: {
    position: 'absolute',
    left: 0,
    top: 14,
    bottom: 14,
    width: 3,
    borderRadius: 3,
  },
  check: {
    paddingVertical: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    color: C.text,
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 23,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: C.gray,
  },
  description: {
    color: C.gray,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },
  tags: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 10,
  },
  tag: {
    backgroundColor: '#30291D',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
  },
  tagText: {
    color: C.gold,
    fontSize: 10,
    fontWeight: '700',
  },
  priority: {
    fontSize: 10,
    fontWeight: '700',
  },
  actions: {
    gap: 4,
  },
  iconButton: {
    padding: 7,
    backgroundColor: C.card2,
    borderRadius: 10,
  },
});