import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, Pressable, Image, Modal,
  TextInput, Alert, Dimensions, FlatList, useColorScheme,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, spacing, fontSize, borderRadius } from '../../lib/theme';
import { useAppStore } from '../../lib/store';
import { t } from '../../lib/i18n';

const STORAGE_KEY = 'pregnancy_app_scans';
const SCREEN_WIDTH = Dimensions.get('window').width;
const GRID_GAP = spacing.sm;
const COLUMNS = 3;
const TILE_SIZE = (SCREEN_WIDTH - spacing.md * 2 - GRID_GAP * (COLUMNS - 1)) / COLUMNS;

interface ScanPhoto {
  id: string;
  uri: string;
  date: string;
  note: string;
  week: number;
}

export function ScanGallery({ currentWeek }: { currentWeek: number }) {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const { language } = useAppStore();
  const [scans, setScans] = useState<ScanPhoto[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [pendingUri, setPendingUri] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [viewScan, setViewScan] = useState<ScanPhoto | null>(null);

  useEffect(() => {
    loadScans();
  }, []);

  const loadScans = async () => {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: ScanPhoto[] = JSON.parse(raw);
      setScans(parsed.sort((a, b) => b.date.localeCompare(a.date)));
    }
  };

  const saveScans = async (updated: ScanPhoto[]) => {
    const sorted = updated.sort((a, b) => b.date.localeCompare(a.date));
    setScans(sorted);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(sorted));
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please allow photo access to add scans.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsEditing: true,
    });

    if (!result.canceled && result.assets[0]) {
      setPendingUri(result.assets[0].uri);
      setNote('');
      setShowAdd(true);
    }
  };

  const confirmAdd = async () => {
    if (!pendingUri) return;
    const newScan: ScanPhoto = {
      id: Date.now().toString(),
      uri: pendingUri,
      date: new Date().toISOString().split('T')[0],
      note: note.trim(),
      week: currentWeek,
    };
    await saveScans([...scans, newScan]);
    setShowAdd(false);
    setPendingUri(null);
    setNote('');
  };

  const deleteScan = (scan: ScanPhoto) => {
    Alert.alert(t('gallery.deleteConfirm', language), '', [
      { text: t('gallery.cancel', language), style: 'cancel' },
      {
        text: t('gallery.delete', language),
        style: 'destructive',
        onPress: async () => {
          await saveScans(scans.filter(s => s.id !== scan.id));
          setViewScan(null);
        },
      },
    ]);
  };

  const renderTile = useCallback(({ item }: { item: ScanPhoto }) => (
    <Pressable onPress={() => setViewScan(item)}>
      <View style={styles.tile}>
        <Image source={{ uri: item.uri }} style={styles.tileImage} />
        <View style={[styles.tileBadge, { backgroundColor: theme.accent }]}>
          <Text style={styles.tileBadgeText}>
            {t('gallery.week', language)} {item.week}
          </Text>
        </View>
      </View>
    </Pressable>
  ), [language, theme.accent]);

  return (
    <View style={[styles.container, { borderColor: theme.border }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>
          {t('gallery.title', language)}
        </Text>
        <Pressable onPress={pickImage} style={[styles.addBtn, { backgroundColor: theme.lavenderSoft }]}>
          <Text style={[styles.addBtnText, { color: theme.accent }]}>+</Text>
        </Pressable>
      </View>

      {scans.length === 0 ? (
        <Pressable onPress={pickImage}>
          <View style={[styles.emptyState, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={styles.emptyIcon}>📷</Text>
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              {t('gallery.empty', language)}
            </Text>
          </View>
        </Pressable>
      ) : (
        <FlatList
          data={scans}
          renderItem={renderTile}
          keyExtractor={item => item.id}
          numColumns={COLUMNS}
          scrollEnabled={false}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.grid}
        />
      )}

      {/* Add note modal */}
      <Modal visible={showAdd} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: theme.card }]}>
            {pendingUri && (
              <Image source={{ uri: pendingUri }} style={styles.previewImage} />
            )}
            <Text style={[styles.modalLabel, { color: theme.text }]}>
              {t('gallery.addNote', language)}
            </Text>
            <TextInput
              style={[styles.noteInput, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
              placeholder={t('gallery.noteHint', language)}
              placeholderTextColor={theme.textSecondary}
              value={note}
              onChangeText={setNote}
              maxLength={60}
            />
            <View style={styles.modalActions}>
              <Pressable
                onPress={() => { setShowAdd(false); setPendingUri(null); }}
                style={[styles.modalBtn, { backgroundColor: theme.background }]}
              >
                <Text style={{ color: theme.textSecondary, fontWeight: '600' }}>
                  {t('gallery.cancel', language)}
                </Text>
              </Pressable>
              <Pressable
                onPress={confirmAdd}
                style={[styles.modalBtn, { backgroundColor: theme.accent }]}
              >
                <Text style={{ color: '#fff', fontWeight: '600' }}>
                  {t('gallery.save', language)}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Full-size viewer modal */}
      <Modal visible={!!viewScan} transparent animationType="fade">
        <Pressable style={styles.viewerOverlay} onPress={() => setViewScan(null)}>
          <View style={styles.viewerContent}>
            {viewScan && (
              <>
                <Image source={{ uri: viewScan.uri }} style={styles.viewerImage} resizeMode="contain" />
                <View style={[styles.viewerInfo, { backgroundColor: theme.card }]}>
                  <Text style={[styles.viewerDate, { color: theme.textSecondary }]}>
                    {viewScan.date} — {t('gallery.week', language)} {viewScan.week}
                  </Text>
                  {viewScan.note ? (
                    <Text style={[styles.viewerNote, { color: theme.text }]}>{viewScan.note}</Text>
                  ) : null}
                  <Pressable onPress={() => deleteScan(viewScan)} style={styles.deleteBtn}>
                    <Text style={styles.deleteBtnText}>{t('gallery.delete', language)}</Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.lg,
    marginHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSize.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnText: {
    fontSize: 24,
    fontWeight: '300',
    lineHeight: 28,
  },

  emptyState: {
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    gap: spacing.sm,
  },
  emptyIcon: { fontSize: 32 },
  emptyText: { fontSize: fontSize.sm, textAlign: 'center', lineHeight: 20 },

  grid: { gap: GRID_GAP },
  row: { gap: GRID_GAP },
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  tileImage: {
    width: '100%',
    height: '100%',
  },
  tileBadge: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  tileBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    width: '100%',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    gap: spacing.md,
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: borderRadius.md,
  },
  modalLabel: {
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  noteInput: {
    borderWidth: 1,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: fontSize.md,
  },
  modalActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  modalBtn: {
    flex: 1,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },

  viewerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewerContent: {
    width: '100%',
    alignItems: 'center',
    padding: spacing.md,
  },
  viewerImage: {
    width: SCREEN_WIDTH - spacing.lg * 2,
    height: SCREEN_WIDTH - spacing.lg * 2,
    borderRadius: borderRadius.md,
  },
  viewerInfo: {
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    width: '100%',
    alignItems: 'center',
    gap: spacing.xs,
  },
  viewerDate: { fontSize: fontSize.sm },
  viewerNote: { fontSize: fontSize.md, fontWeight: '500' },
  deleteBtn: {
    marginTop: spacing.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  deleteBtnText: {
    color: '#D44',
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
});
