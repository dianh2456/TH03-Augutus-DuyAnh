import React from 'react';
import { View, Text } from 'react-native';
import { s, Button } from '../ui';
export default function TaskRow({ task, toggle, edit, remove, disabled }) {
  return (
    <View style={s.card}>
      <Text style={s.tag}>{task.completed ? '✓ ĐÃ XONG' : 'ĐANG LÀM'}</Text>
      <Text
        style={[
          s.heading,
          task.completed ? { textDecorationLine: 'line-through' } : null,
        ]}
      >
        {task.title}
      </Text>
      <View style={s.row}>
        <Button
          text={task.completed ? 'Làm lại' : 'Xong'}
          color="#17675d"
          onPress={toggle}
          disabled={disabled}
        />
        <Button text="Sửa" onPress={edit} disabled={disabled} />
        <Button
          text="Xóa"
          color="#aa3145"
          onPress={remove}
          disabled={disabled}
        />
      </View>
    </View>
  );
}
