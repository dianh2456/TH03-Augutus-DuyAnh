import React, { useState, useRef } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import RoyalLogo from '../components/RoyalLogo';
import ProgressCard from '../components/ProgressCard';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import useTasks from '../hooks/useTasks';
import { C } from '../theme';

const filters = ['Tất cả', 'Đang làm', 'Đã xong'];

function formatDate(value) {
  return new Date(value).toLocaleDateString('vi-VN');
}

function normalize(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export default function HomeScreen() {
  const {
    tasks,
    stats,
    loading,
    error,
    initialize,
    save,
    remove,
    toggle,
  } = useTasks();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Tất cả');
  const [formVisible, setFormVisible] = useState(false);
  const [editing, setEditing] = useState(null);
  const [detail, setDetail] = useState(null);
  const [busy, setBusy] = useState(false);

  const busyRef = useRef(false);

  const filtered = tasks.filter(task => {
    const keyword = normalize(search.trim());

    const matchesSearch =
      normalize(task.title).includes(keyword) ||
      normalize(task.description).includes(keyword);

    const matchesFilter =
      filter === 'Tất cả' ||
      (filter === 'Đang làm' && task.completed === 0) ||
      (filter === 'Đã xong' && task.completed === 1);

    return matchesSearch && matchesFilter;
  });

  function openAdd() {
    setEditing(null);
    setFormVisible(true);
  }

  function openEdit(task) {
    setEditing(task);
    setFormVisible(true);
  }

  async function runAction(action) {
    if (busyRef.current) return;

    busyRef.current = true;
    setBusy(true);

    try {
      await action();
    } catch (err) {
      Alert.alert('Thông báo', err.message || 'Có lỗi xảy ra.');
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  async function handleSave(task, id) {
    await save(task, id);
    setSearch('');
    setFilter('Tất cả');

    Alert.alert(
      'Thành công',
      id != null
        ? 'Đã cập nhật công việc.'
        : 'Đã thêm công việc mới.'
    );
  }

  function handleDelete(task) {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc muốn xóa "' + task.title + '" không?',
      [
        { text: 'Hủy bỏ', style: 'cancel' },
        {
          text: 'Đồng ý',
          style: 'destructive',
          onPress: () => runAction(async () => {
            await remove(task.id);
            Alert.alert('Thành công', 'Đã xóa công việc.');
          }),
        },
      ]
    );
  }

  if (loading || error) {
    return (
      <View style={styles.center}>
        <RoyalLogo size={95} />
        <Text style={styles.brand}>AUGUTUS</Text>

        {loading ? (
          <>
            <ActivityIndicator
              size="large"
              color={C.gold}
              style={{ marginTop: 25 }}
            />

            <Text style={styles.muted}>
              Đang mở cơ sở dữ liệu SQLite...
            </Text>
          </>
        ) : (
          <>
            <Text style={styles.errorText}>{error}</Text>

            <Pressable
              style={styles.addButton}
              onPress={initialize}
            >
              <Text style={styles.addText}>Thử lại</Text>
            </Pressable>
          </>
        )}
      </View>
    );
  }

  const header = (
    <View>
      <View style={styles.header}>
        <RoyalLogo />

        <View style={{ flex: 1 }}>
          <Text style={styles.brand}>AUGUTUS</Text>
          <Text style={styles.tagline}>LÀM CHỦ THỜI GIAN</Text>
        </View>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>DA</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <Text style={styles.eyebrow}>KHÔNG GIAN CÁ NHÂN</Text>

      <Text style={styles.hello}>Chào Duy Anh!</Text>

      <Text style={styles.muted}>
        Hôm nay, {formatDate(new Date())}
      </Text>

      <ProgressCard stats={stats} />

      <View style={styles.stats}>
        {[
          ['layers-outline', stats.total, 'Tổng số', C.gold],
          ['time-outline', stats.pending, 'Đang làm', C.gold],
          ['checkmark-circle-outline', stats.completed, 'Đã xong', C.green],
        ].map(([icon, value, label, color]) => (
          <View key={label} style={styles.stat}>
            <Ionicons name={icon} size={23} color={color} />
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.searchBox}>
        <Ionicons
          name="search-outline"
          size={23}
          color={C.gold}
        />

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Tìm kiếm công việc..."
          placeholderTextColor="#888888"
          style={styles.searchInput}
        />

        {!!search && (
          <Pressable onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={23} color={C.gold} />
          </Pressable>
        )}
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Nhiệm vụ của tôi</Text>

        <Text style={styles.result}>
          {filtered.length} nhiệm vụ
        </Text>
      </View>

      <View style={styles.filters}>
        {filters.map(item => (
          <Pressable
            key={item}
            onPress={() => setFilter(item)}
            style={[
              styles.filter,
              filter === item && styles.activeFilter
            ]}
          >
            <Text style={[
              styles.filterText,
              filter === item && styles.activeFilterText
            ]}>
              {item}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.list}
        ListHeaderComponent={header}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            disabled={busy}
            onToggle={task => runAction(() => toggle(task.id))}
            onEdit={openEdit}
            onDelete={handleDelete}
            onDetail={setDetail}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="file-tray-outline"
              size={50}
              color={C.gold}
            />

            <Text style={styles.emptyTitle}>
              Không có công việc
            </Text>

            <Text style={styles.muted}>
              Thử tìm từ khóa khác hoặc thêm nhiệm vụ mới.
            </Text>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <View style={styles.databaseBadge}>
              <Ionicons
                name="server-outline"
                size={17}
                color={C.green}
              />

              <Text style={styles.databaseText}>
                SQLite · Lưu trữ trên thiết bị
              </Text>
            </View>

            <Text style={styles.footerBrand}>AUGUTUS</Text>

            <Text style={styles.footerText}>
              Nguyễn Lê Duy Anh · TH03
            </Text>

            <Text style={styles.footerText}>
              Quản lý công việc ngoại tuyến
            </Text>
          </View>
        }
      />

      <View style={styles.bottom}>
        <Pressable
          disabled={busy}
          onPress={openAdd}
          style={styles.addButton}
        >
          <Ionicons
            name="add-circle-outline"
            size={26}
            color="#17130D"
          />

          <Text style={styles.addText}>Thêm công việc</Text>
        </Pressable>

        <View style={styles.bottomCaption}>
          <Ionicons
            name="shield-checkmark-outline"
            size={14}
            color={C.muted}
          />

          <Text style={styles.bottomText}>
            Dữ liệu được lưu cục bộ bằng SQLite
          </Text>
        </View>
      </View>

      <TaskForm
        visible={formVisible}
        task={editing}
        onClose={() => setFormVisible(false)}
        onSave={handleSave}
      />

      <Modal
        visible={detail !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setDetail(null)}
      >
        <View style={styles.overlay}>
          {detail && (
            <View style={styles.modal}>
              <View style={styles.sectionRow}>
                <Text style={styles.sectionTitle}>
                  Chi tiết nhiệm vụ
                </Text>

                <Pressable onPress={() => setDetail(null)}>
                  <Ionicons
                    name="close"
                    size={26}
                    color={C.gold}
                  />
                </Pressable>
              </View>

              <ScrollView>
                <RoyalLogo size={65} />

                <Text style={styles.detailTitle}>
                  {detail.title}
                </Text>

                <Text style={styles.detailDescription}>
                  {detail.description || 'Chưa có nội dung.'}
                </Text>

                {[
                  ['Mã công việc', '#' + detail.id],
                  ['Danh mục', detail.category],
                  ['Ưu tiên', detail.priority],
                  [
                    'Trạng thái',
                    detail.completed ? 'Đã hoàn thành' : 'Đang làm'
                  ],
                  ['Ngày tạo', formatDate(detail.created_at)],
                  ['Cập nhật', formatDate(detail.updated_at)],
                ].map(([label, value]) => (
                  <View key={label} style={styles.detailRow}>
                    <Text style={styles.muted}>{label}</Text>
                    <Text style={styles.detailValue}>{value}</Text>
                  </View>
                ))}

                <Pressable
                  style={styles.addButton}
                  onPress={() => {
                    const task = detail;
                    setDetail(null);
                    openEdit(task);
                  }}
                >
                  <Text style={styles.addText}>
                    Chỉnh sửa công việc
                  </Text>
                </Pressable>
              </ScrollView>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },
  list: {
    padding: 18,
    paddingBottom: 25,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  brand: {
    color: C.goldLight,
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 3,
  },
  tagline: {
    color: C.muted,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 5,
  },
  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: C.gold,
    backgroundColor: C.card2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: C.gold,
    fontWeight: '900',
  },
  divider: {
    height: 1,
    backgroundColor: C.border,
    marginBottom: 22,
  },
  eyebrow: {
    color: C.muted,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '800',
  },
  hello: {
    color: C.text,
    fontSize: 31,
    fontWeight: '900',
    marginTop: 9,
    marginBottom: 6,
  },
  muted: {
    color: C.gray,
    fontSize: 13,
    lineHeight: 21,
  },
  stats: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 20,
  },
  stat: {
    flex: 1,
    padding: 13,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
    gap: 8,
  },
  statValue: {
    color: C.text,
    fontSize: 28,
    fontWeight: '900',
  },
  statLabel: {
    color: C.muted,
    fontSize: 11,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: C.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 15,
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    height: 55,
    fontSize: 15,
    color: C.text,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 14,
  },
  sectionTitle: {
    color: C.text,
    fontSize: 21,
    fontWeight: '900',
  },
  result: {
    color: C.gold,
    fontSize: 12,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  filter: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 30,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  activeFilter: {
    backgroundColor: C.gold,
    borderColor: C.gold,
  },
  filterText: {
    color: C.gold,
    fontSize: 12,
    fontWeight: '800',
  },
  activeFilterText: {
    color: '#17130D',
  },
  empty: {
    backgroundColor: C.card,
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    gap: 12,
  },
  emptyTitle: {
    color: C.text,
    fontSize: 18,
    fontWeight: '900',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 25,
  },
  databaseBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1A2920',
    padding: 11,
    borderRadius: 12,
  },
  databaseText: {
    color: C.green,
    fontSize: 11,
    fontWeight: '700',
  },
  footerBrand: {
    color: C.gold,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 4,
    marginTop: 22,
    marginBottom: 10,
  },
  footerText: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 19,
  },
  bottom: {
    padding: 16,
    paddingTop: 12,
    backgroundColor: C.bg,
    borderTopWidth: 1,
    borderColor: C.border,
  },
  addButton: {
    backgroundColor: C.gold,
    borderRadius: 17,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  addText: {
    color: '#17130D',
    fontSize: 17,
    fontWeight: '900',
  },
  bottomCaption: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    marginTop: 10,
  },
  bottomText: {
    color: C.muted,
    fontSize: 10,
  },
  center: {
    flex: 1,
    backgroundColor: C.bg,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
    padding: 25,
  },
  errorText: {
    color: C.red,
    textAlign: 'center',
    lineHeight: 23,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: C.card,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: C.border,
    padding: 20,
    maxHeight: '85%',
  },
  detailTitle: {
    color: C.goldLight,
    fontSize: 25,
    fontWeight: '900',
    marginVertical: 15,
  },
  detailDescription: {
    color: C.gray,
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: C.border,
  },
  detailValue: {
    flexShrink: 1,
    color: C.goldLight,
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'right',
  },
});