import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  TextInput, Animated, KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Radius, PLATFORMS, PlatformKey } from '../theme';
import { Card, GradientButton } from '../components/UI';

export default function CreateScreen() {
  const [content, setContent] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<PlatformKey[]>(['instagram']);
  const [scheduleType, setScheduleType] = useState<'now' | 'schedule' | 'draft'>('now');
  const [mediaType, setMediaType] = useState<'image' | 'video' | 'story' | 'reel' | 'short'>('image');
  const [scheduleDate, setScheduleDate] = useState('');
  const [posted, setPosted] = useState(false);
  const [postError, setPostError] = useState('');

  const successAnim = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const togglePlatform = (k: PlatformKey) => {
    setSelectedPlatforms(prev =>
      prev.includes(k) ? prev.filter(p => p !== k) : [...prev, k]
    );
  };

  const handlePublish = () => {
    setPostError('');
    if (!content.trim()) {
      setPostError('Please write a caption for your post.');
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 6, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();
      return;
    }
    if (selectedPlatforms.length === 0) {
      setPostError('Select at least one platform to publish to.');
      return;
    }

    setPosted(true);
    successAnim.setValue(0);
    Animated.spring(successAnim, { toValue: 1, useNativeDriver: true, tension: 80, friction: 8 }).start();

    setTimeout(() => {
      setPosted(false);
      setContent('');
      setSelectedPlatforms(['instagram']);
      setScheduleType('now');
    }, 3500);
  };

  const mediaTypes = [
    { id: 'image', icon: '🖼️', label: 'Image' },
    { id: 'video', icon: '🎬', label: 'Video' },
    { id: 'story', icon: '⭕', label: 'Story' },
    { id: 'reel', icon: '🎵', label: 'Reel' },
    { id: 'short', icon: '▶', label: 'Short' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Create Post</Text>
            <Text style={styles.subtitle}>Publish to multiple platforms at once</Text>
          </View>

          {/* Success overlay */}
          {posted && (
            <Animated.View style={[styles.successCard, { transform: [{ scale: successAnim }], opacity: successAnim }]}>
              <Text style={{ fontSize: 44 }}>🎉</Text>
              <Text style={styles.successTitle}>
                {scheduleType === 'now' ? 'Posted Successfully!' : scheduleType === 'schedule' ? 'Post Scheduled!' : 'Draft Saved!'}
              </Text>
              <Text style={styles.successSubtitle}>
                {selectedPlatforms.map(p => PLATFORMS[p].icon + ' ' + PLATFORMS[p].name).join('  ')}
              </Text>
            </Animated.View>
          )}

          {/* Media type */}
          <Card style={styles.section}>
            <Text style={styles.sectionLabel}>CONTENT TYPE</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.mediaRow}>
                {mediaTypes.map((t) => (
                  <TouchableOpacity
                    key={t.id}
                    onPress={() => setMediaType(t.id as any)}
                    style={[
                      styles.mediaBtn,
                      mediaType === t.id && styles.mediaBtnActive,
                    ]}
                  >
                    <Text style={{ fontSize: 24 }}>{t.icon}</Text>
                    <Text style={[styles.mediaBtnText, mediaType === t.id && { color: '#fff' }]}>
                      {t.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </Card>

          {/* Upload area */}
          <TouchableOpacity style={styles.uploadArea} activeOpacity={0.7}>
            <Text style={{ fontSize: 40, marginBottom: 10 }}>📁</Text>
            <Text style={styles.uploadTitle}>Tap to upload {mediaType}</Text>
            <Text style={styles.uploadSubtitle}>MP4, MOV, JPG, PNG up to 500MB</Text>
          </TouchableOpacity>

          {/* Caption */}
          <Animated.View style={{ transform: [{ translateX: shakeAnim }] }}>
            <Card style={styles.section}>
              <Text style={styles.sectionLabel}>CAPTION</Text>
              <TextInput
                style={styles.captionInput}
                placeholder="Write your caption... use # for hashtags, @ for mentions"
                placeholderTextColor={Colors.textMuted}
                value={content}
                onChangeText={(text) => { setContent(text); setPostError(''); }}
                multiline
                numberOfLines={5}
                textAlignVertical="top"
              />
              <View style={styles.captionMeta}>
                <View style={styles.captionTags}>
                  {['#trending', '#viral', '#fyp'].map(tag => (
                    <TouchableOpacity
                      key={tag}
                      onPress={() => setContent(c => c + ' ' + tag)}
                      style={styles.suggestionTag}
                    >
                      <Text style={styles.suggestionTagText}>{tag}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
                <Text style={[styles.charCount, content.length > 2000 && { color: Colors.danger }]}>
                  {content.length}/2200
                </Text>
              </View>
            </Card>
          </Animated.View>

          {/* Platform select */}
          <Card style={styles.section}>
            <Text style={styles.sectionLabel}>PUBLISH TO</Text>
            {(Object.keys(PLATFORMS) as PlatformKey[]).map((k) => {
              const pl = PLATFORMS[k];
              const isSelected = selectedPlatforms.includes(k);
              const c = k === 'snapchat' ? '#b8a800' : pl.color;

              return (
                <TouchableOpacity
                  key={k}
                  onPress={() => togglePlatform(k)}
                  activeOpacity={0.8}
                  style={[
                    styles.platformRow,
                    isSelected && { backgroundColor: c + '11', borderColor: c + '44' },
                  ]}
                >
                  <Text style={{ fontSize: 26 }}>{pl.icon}</Text>
                  <View style={styles.platformRowInfo}>
                    <Text style={styles.platformRowName}>{pl.name}</Text>
                    <Text style={styles.platformRowHandle}>@youraccount</Text>
                  </View>
                  <View style={[styles.checkbox, isSelected && { backgroundColor: c, borderColor: c }]}>
                    {isSelected && <Text style={styles.checkMark}>✓</Text>}
                  </View>
                </TouchableOpacity>
              );
            })}
          </Card>

          {/* Schedule */}
          <Card style={styles.section}>
            <Text style={styles.sectionLabel}>TIMING</Text>
            <View style={styles.scheduleRow}>
              {[
                { id: 'now', icon: '🚀', label: 'Post Now' },
                { id: 'schedule', icon: '📅', label: 'Schedule' },
                { id: 'draft', icon: '💾', label: 'Draft' },
              ].map((s) => (
                <TouchableOpacity
                  key={s.id}
                  onPress={() => setScheduleType(s.id as any)}
                  style={[
                    styles.scheduleBtn,
                    scheduleType === s.id && styles.scheduleBtnActive,
                  ]}
                >
                  <Text style={{ fontSize: 20 }}>{s.icon}</Text>
                  <Text style={[styles.scheduleBtnText, scheduleType === s.id && { color: '#fff' }]}>
                    {s.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {scheduleType === 'schedule' && (
              <View style={styles.dateInputContainer}>
                <Text style={styles.dateInputLabel}>SELECT DATE & TIME</Text>
                <TextInput
                  style={styles.dateInput}
                  placeholder="YYYY-MM-DD HH:MM"
                  placeholderTextColor={Colors.textMuted}
                  value={scheduleDate}
                  onChangeText={setScheduleDate}
                />
              </View>
            )}
          </Card>

          {/* Error */}
          {postError ? (
            <View style={styles.errorCard}>
              <Text style={styles.errorText}>⚠️  {postError}</Text>
            </View>
          ) : null}

          {/* Publish button */}
          <GradientButton
            label={
              scheduleType === 'now' ? '🚀  Publish Now'
                : scheduleType === 'schedule' ? '📅  Schedule Post'
                  : '💾  Save Draft'
            }
            onPress={handlePublish}
            colors={['#6C63FF', '#9B8FFF']}
            style={styles.publishBtn}
          />

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  scrollContent: { padding: Spacing.md, paddingBottom: 100 },

  header: { marginBottom: Spacing.md },
  title: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 28,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 2,
  },

  successCard: {
    backgroundColor: Colors.success + '11',
    borderWidth: 1,
    borderColor: Colors.success + '44',
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: 8,
    marginBottom: Spacing.md,
  },
  successTitle: {
    fontFamily: 'Syne_700Bold',
    fontSize: 20,
    color: Colors.success,
  },
  successSubtitle: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: Colors.textMuted,
  },

  section: { marginBottom: Spacing.md, gap: 14 },
  sectionLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    color: Colors.textMuted,
    letterSpacing: 2,
  },

  mediaRow: { flexDirection: 'row', gap: Spacing.sm },
  mediaBtn: {
    alignItems: 'center',
    padding: 12,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.bgElevated,
    minWidth: 70,
    gap: 4,
  },
  mediaBtnActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  mediaBtnText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: Colors.textMuted,
  },

  uploadArea: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.borderLight,
    borderRadius: Radius.xl,
    padding: 32,
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    marginBottom: Spacing.md,
  },
  uploadTitle: {
    fontFamily: 'Syne_600SemiBold',
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  uploadSubtitle: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: Colors.textMuted,
  },

  captionInput: {
    backgroundColor: Colors.bgElevated,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: 14,
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: Colors.textPrimary,
    minHeight: 110,
    lineHeight: 22,
  },
  captionMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  captionTags: { flexDirection: 'row', gap: 6 },
  suggestionTag: {
    backgroundColor: Colors.accent + '22',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.accent + '44',
  },
  suggestionTagText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: Colors.accent,
  },
  charCount: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
  },

  platformRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  platformRowInfo: { flex: 1 },
  platformRowName: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
    color: Colors.textPrimary,
  },
  platformRowHandle: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 1,
  },
  checkbox: {
    width: 24, height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },

  scheduleRow: { flexDirection: 'row', gap: Spacing.sm },
  scheduleBtn: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.bgElevated,
    gap: 4,
  },
  scheduleBtnActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  scheduleBtnText: {
    fontFamily: 'DMSans_600SemiBold',
    fontSize: 11,
    color: Colors.textMuted,
  },
  dateInputContainer: { gap: 8 },
  dateInputLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    color: Colors.textMuted,
    letterSpacing: 1.5,
  },
  dateInput: {
    backgroundColor: Colors.bgElevated,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: 12,
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: Colors.textPrimary,
  },

  errorCard: {
    backgroundColor: Colors.danger + '11',
    borderWidth: 1,
    borderColor: Colors.danger + '44',
    borderRadius: Radius.md,
    padding: 12,
    marginBottom: Spacing.md,
  },
  errorText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
    color: Colors.danger,
  },

  publishBtn: { marginBottom: Spacing.md },
});
