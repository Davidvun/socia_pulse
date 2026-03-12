import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing, Radius, PLATFORMS, PlatformKey } from '../theme';
import { Card, PlatformBadge, StatusBadge, FilterPills, EmptyState } from '../components/UI';
import { posts, Post } from '../data/mock';

export default function PostsScreen({ navigation }: { navigation: any }) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [platformFilter, setPlatformFilter] = useState('all');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  const statusOptions = [
    { id: 'all', label: 'All' },
    { id: 'published', label: 'Published' },
    { id: 'scheduled', label: 'Scheduled' },
    { id: 'draft', label: 'Drafts' },
  ];

  const platformOptions = [
    { id: 'all', label: 'All Platforms' },
    ...Object.entries(PLATFORMS).map(([k, v]) => ({ id: k, label: `${v.icon} ${v.name}` })),
  ];

  const filtered = posts.filter(p =>
    (statusFilter === 'all' || p.status === statusFilter) &&
    (platformFilter === 'all' || p.platform === platformFilter)
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Animated.View style={[{ flex: 1 }, { opacity: fadeAnim }]}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Posts</Text>
            <Text style={styles.subtitle}>{posts.length} total posts</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Create')}
            style={styles.createBtn}
          >
            <Text style={styles.createBtnText}>+ New</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Status filter */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
            <FilterPills
              options={statusOptions}
              selected={statusFilter}
              onSelect={setStatusFilter}
            />
          </ScrollView>

          {/* Platform filter */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
            {platformOptions.map(opt => {
              const isSelected = platformFilter === opt.id;
              const platformData = opt.id !== 'all' ? PLATFORMS[opt.id as PlatformKey] : null;
              const color = platformData
                ? opt.id === 'snapchat' ? '#b8a800' : platformData.color
                : Colors.accent;

              return (
                <TouchableOpacity
                  key={opt.id}
                  onPress={() => setPlatformFilter(opt.id)}
                  style={[
                    styles.platformPill,
                    isSelected && { backgroundColor: color + '22', borderColor: color + '66' },
                  ]}
                >
                  <Text style={[
                    styles.platformPillText,
                    isSelected && { color },
                  ]}>{opt.label}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Post list */}
          {filtered.length === 0 ? (
            <EmptyState icon="📭" title="No posts found" subtitle="Try adjusting your filters" />
          ) : (
            filtered.map((post) => <PostCard key={post.id} post={post} />)
          )}

          <View style={{ height: 32 }} />
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
}

function PostCard({ post }: { post: Post }) {
  const platform = PLATFORMS[post.platform];
  const color = post.platform === 'snapchat' ? '#b8a800' : platform.color;

  return (
    <Card style={[styles.postCard, { borderColor: color + '22' }]}>
      {/* Top row */}
      <View style={styles.postTop}>
        <View style={[styles.postThumb, { backgroundColor: color + '18' }]}>
          <Text style={{ fontSize: 30 }}>{post.thumbnail}</Text>
        </View>
        <View style={styles.postInfo}>
          <View style={styles.postBadges}>
            <PlatformBadge platform={post.platform} size="sm" />
            <View style={{ width: 6 }} />
            <StatusBadge status={post.status} />
          </View>
          <Text style={styles.postContent} numberOfLines={2}>{post.content}</Text>
          <Text style={styles.postTime}>{post.timeLabel}</Text>
        </View>
      </View>

      {/* Stats (only for published) */}
      {post.status === 'published' && (
        <View style={styles.postStats}>
          {[
            { icon: '❤️', val: post.likes, label: 'Likes' },
            { icon: '💬', val: post.comments, label: 'Comments' },
            { icon: '↗️', val: post.shares, label: 'Shares' },
            { icon: '👁', val: post.views, label: 'Views' },
          ].map((s) => (
            <View key={s.label} style={styles.postStatItem}>
              <Text style={{ fontSize: 13 }}>{s.icon}</Text>
              <Text style={styles.postStatVal}>
                {s.val >= 1000000 ? `${(s.val / 1000000).toFixed(1)}M`
                  : s.val >= 1000 ? `${(s.val / 1000).toFixed(1)}K`
                    : s.val}
              </Text>
              <Text style={styles.postStatLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Actions */}
      <View style={styles.postActions}>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionBtnText}>✏️  Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionBtnText}>📊  Insights</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.actionBtnDanger]}>
          <Text style={[styles.actionBtnText, { color: Colors.danger }]}>🗑  Delete</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  scrollContent: { padding: Spacing.md, paddingBottom: 100 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    paddingBottom: Spacing.sm,
  },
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
  createBtn: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Radius.full,
  },
  createBtnText: {
    fontFamily: 'Syne_700Bold',
    fontSize: 13,
    color: '#fff',
  },

  filterScroll: { marginBottom: Spacing.sm, paddingHorizontal: Spacing.md },

  platformPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.bgCard,
    marginRight: Spacing.sm,
  },
  platformPillText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: Colors.textMuted,
  },

  postCard: { marginBottom: Spacing.sm, padding: 14 },

  postTop: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  postThumb: {
    width: 56, height: 56,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postInfo: { flex: 1 },
  postBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  postContent: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
    marginBottom: 4,
  },
  postTime: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
  },

  postStats: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 12,
    marginBottom: 12,
  },
  postStatItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  postStatVal: {
    fontFamily: 'Syne_700Bold',
    fontSize: 13,
    color: Colors.textPrimary,
  },
  postStatLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 9,
    color: Colors.textMuted,
  },

  postActions: {
    flexDirection: 'row',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 10,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: Radius.sm,
    backgroundColor: Colors.bgElevated,
    alignItems: 'center',
  },
  actionBtnDanger: { backgroundColor: Colors.danger + '11' },
  actionBtnText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: Colors.textSecondary,
  },
});
