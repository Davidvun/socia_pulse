import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Radius, PLATFORMS, PlatformKey } from '../theme';
import { Card, Sparkline, SectionHeader, MetricCard } from '../components/UI';
import { analyticsData, posts } from '../data/mock';

interface AnalyticsScreenProps {
  navigation: any;
  route: { params?: { platform?: PlatformKey } };
}

export default function AnalyticsScreen({ route }: AnalyticsScreenProps) {
  const initialPlatform = route?.params?.platform || 'tiktok';
  const [activePlatform, setActivePlatform] = useState<PlatformKey>(initialPlatform as PlatformKey);
  const [activeMetric, setActiveMetric] = useState<'followers' | 'views' | 'engagement'>('followers');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  const animatePlatformChange = () => {
    fadeAnim.setValue(0);
    slideAnim.setValue(20);
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
    ]).start();
  };

  useEffect(() => { animatePlatformChange(); }, [activePlatform]);

  const p = PLATFORMS[activePlatform];
  const a = analyticsData[activePlatform];
  const color = activePlatform === 'snapchat' ? '#b8a800' : p.color;

  const metricData = {
    followers: { data: a.weeklyFollowers, label: 'Weekly Follower Growth', unit: '' },
    views: { data: a.weeklyViews, label: 'Weekly Views', unit: '' },
    engagement: { data: a.weeklyEngagement, label: 'Engagement Rate (%)', unit: '%' },
  }[activeMetric];

  const topPost = posts.find(post => post.platform === activePlatform && post.status === 'published');

  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Analytics</Text>
        <Text style={styles.subtitle}>Last 30 days</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Platform tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.platformScroll}>
          {(Object.keys(PLATFORMS) as PlatformKey[]).map((key) => {
            const pl = PLATFORMS[key];
            const c = key === 'snapchat' ? '#b8a800' : pl.color;
            const isActive = activePlatform === key;
            return (
              <TouchableOpacity
                key={key}
                onPress={() => setActivePlatform(key)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={isActive ? [c + '33', c + '11'] : ['transparent', 'transparent']}
                  style={[
                    styles.platformTab,
                    { borderColor: isActive ? c + '88' : Colors.border },
                  ]}
                >
                  <Text style={{ fontSize: 24 }}>{pl.icon}</Text>
                  <Text style={[styles.platformTabName, { color: isActive ? c : Colors.textMuted }]}>
                    {pl.name}
                  </Text>
                  {isActive && <View style={[styles.platformTabDot, { backgroundColor: c }]} />}
                </LinearGradient>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

          {/* Hero Follower Card */}
          <LinearGradient
            colors={[color + '33', color + '0a', '#080812']}
            style={styles.heroGradient}
          >
            <View style={styles.heroContent}>
              <View>
                <Text style={styles.heroLabel}>{p.name} FOLLOWERS</Text>
                <Text style={[styles.heroValue]}>{a.followers}</Text>
                <Text style={[styles.heroGrowth, { color: Colors.success }]}>↑ {a.growth} this month</Text>
              </View>
              <View style={styles.heroEngagement}>
                <Text style={[styles.heroEngValue, { color }]}>{a.engagement}</Text>
                <Text style={styles.heroEngLabel}>Engagement Rate</Text>
              </View>
            </View>
          </LinearGradient>

          {/* Metric selector */}
          <View style={styles.metricSelector}>
            {(['followers', 'views', 'engagement'] as const).map((m) => (
              <TouchableOpacity
                key={m}
                onPress={() => setActiveMetric(m)}
                style={[
                  styles.metricBtn,
                  activeMetric === m && { backgroundColor: color + '22', borderColor: color + '66' },
                ]}
              >
                <Text style={[
                  styles.metricBtnText,
                  activeMetric === m && { color },
                ]}>
                  {m.charAt(0).toUpperCase() + m.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Chart */}
          <Card style={styles.chartCard}>
            <Text style={styles.chartLabel}>{metricData.label}</Text>
            <View style={styles.chartArea}>
              <Sparkline data={metricData.data} color={color} height={80} />
            </View>
            <View style={styles.chartDays}>
              {DAYS.map((d) => (
                <Text key={d} style={styles.chartDay}>{d}</Text>
              ))}
            </View>
          </Card>

          {/* Stats grid */}
          <View style={styles.statsGrid}>
            <MetricCard label="Total Reach" value={a.reach} icon="🌐" style={{ flex: 1 }} />
            <View style={{ width: Spacing.sm }} />
            <MetricCard label="Total Views" value={a.views} icon="👁" style={{ flex: 1 }} />
          </View>
          <View style={[styles.statsGrid, { marginBottom: Spacing.md }]}>
            <MetricCard label="Posts Published" value={String(a.posts)} icon="📄" style={{ flex: 1 }} />
            <View style={{ width: Spacing.sm }} />
            <MetricCard label="Engagement" value={a.engagement} icon="💫" style={{ flex: 1 }} />
          </View>

          {/* Best times */}
          <SectionHeader title="Optimal Posting Times" />
          <Card style={styles.timingCard}>
            <View style={styles.timingRow}>
              <View style={[styles.timingItem, { borderColor: color + '44', backgroundColor: color + '11' }]}>
                <Text style={{ fontSize: 28, marginBottom: 6 }}>⏰</Text>
                <Text style={[styles.timingValue, { color }]}>{a.bestTime}</Text>
                <Text style={styles.timingLabel}>Best Hours</Text>
              </View>
              <View style={[styles.timingItem, { borderColor: color + '44', backgroundColor: color + '11' }]}>
                <Text style={{ fontSize: 28, marginBottom: 6 }}>📅</Text>
                <Text style={[styles.timingValue, { color }]}>{a.bestDay}</Text>
                <Text style={styles.timingLabel}>Best Day</Text>
              </View>
            </View>
            <View style={styles.timingTip}>
              <Text style={styles.timingTipIcon}>💡</Text>
              <Text style={styles.timingTipText}>
                Post on {a.bestDay} between {a.bestTime} for maximum reach on {p.name}.
              </Text>
            </View>
          </Card>

          {/* Top post */}
          {topPost && (
            <>
              <SectionHeader title="Top Performing Post" />
              <Card style={[styles.topPostCard, { borderColor: color + '44' }]}>
                <View style={styles.topPostRow}>
                  <View style={[styles.topPostThumb, { backgroundColor: color + '22' }]}>
                    <Text style={{ fontSize: 32 }}>{topPost.thumbnail}</Text>
                  </View>
                  <View style={styles.topPostInfo}>
                    <View style={[styles.topBadge, { backgroundColor: color + '22', borderColor: color + '44' }]}>
                      <Text style={[styles.topBadgeText, { color }]}>⭐ TOP POST</Text>
                    </View>
                    <Text style={styles.topPostContent} numberOfLines={2}>
                      {topPost.content}
                    </Text>
                  </View>
                </View>
                <View style={styles.topPostStats}>
                  {[
                    { icon: '❤️', v: topPost.likes, l: 'Likes' },
                    { icon: '💬', v: topPost.comments, l: 'Comments' },
                    { icon: '↗️', v: topPost.shares, l: 'Shares' },
                    { icon: '👁', v: topPost.views, l: 'Views' },
                  ].map(s => (
                    <View key={s.l} style={styles.topPostStat}>
                      <Text style={{ fontSize: 14 }}>{s.icon}</Text>
                      <Text style={styles.topPostStatVal}>
                        {s.v >= 1000000 ? `${(s.v / 1000000).toFixed(1)}M`
                          : s.v >= 1000 ? `${(s.v / 1000).toFixed(1)}K` : s.v}
                      </Text>
                      <Text style={styles.topPostStatLabel}>{s.l}</Text>
                    </View>
                  ))}
                </View>
              </Card>
            </>
          )}

          <View style={{ height: 32 }} />
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 100 },

  header: {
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

  platformScroll: { paddingHorizontal: Spacing.md, marginBottom: Spacing.md },
  platformTab: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: Radius.lg,
    borderWidth: 1,
    marginRight: Spacing.sm,
    gap: 4,
    minWidth: 84,
  },
  platformTabName: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 11,
  },
  platformTabDot: {
    width: 4, height: 4,
    borderRadius: 2,
    marginTop: 2,
  },

  heroGradient: {
    marginHorizontal: Spacing.md,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  heroContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  heroLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    color: Colors.textMuted,
    letterSpacing: 2,
    marginBottom: 6,
  },
  heroValue: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 42,
    color: Colors.textPrimary,
    letterSpacing: -1,
    marginBottom: 4,
  },
  heroGrowth: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
  },
  heroEngagement: { alignItems: 'flex-end' },
  heroEngValue: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 28,
    letterSpacing: -0.5,
  },
  heroEngLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },

  metricSelector: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  metricBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.bgCard,
    alignItems: 'center',
  },
  metricBtnText: {
    fontFamily: 'DMSans_600SemiBold',
    fontSize: 12,
    color: Colors.textMuted,
  },

  chartCard: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  chartLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 11,
    color: Colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  chartArea: { height: 80, marginBottom: 8 },
  chartDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  chartDay: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: Colors.textMuted,
  },

  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },

  timingCard: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    gap: 14,
  },
  timingRow: { flexDirection: 'row', gap: Spacing.sm },
  timingItem: {
    flex: 1,
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: 16,
    alignItems: 'center',
  },
  timingValue: {
    fontFamily: 'Syne_700Bold',
    fontSize: 15,
    marginBottom: 4,
  },
  timingLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
  },
  timingTip: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: Colors.bgElevated,
    borderRadius: Radius.md,
    padding: 12,
    alignItems: 'flex-start',
  },
  timingTipIcon: { fontSize: 14 },
  timingTipText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
    flex: 1,
    lineHeight: 18,
  },

  topPostCard: { marginHorizontal: Spacing.md },
  topPostRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  topPostThumb: {
    width: 56, height: 56,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topPostInfo: { flex: 1, gap: 6 },
  topBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  topBadgeText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    letterSpacing: 0.5,
  },
  topPostContent: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  topPostStats: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 12,
    gap: 4,
  },
  topPostStat: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  topPostStatVal: {
    fontFamily: 'Syne_700Bold',
    fontSize: 13,
    color: Colors.textPrimary,
  },
  topPostStatLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 9,
    color: Colors.textMuted,
  },
});
