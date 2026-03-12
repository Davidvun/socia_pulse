import React, { useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Animated, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Radius, PLATFORMS, PlatformKey } from '../theme';
import { Card, MetricCard, PlatformIcon, Sparkline, SectionHeader } from '../components/UI';
import { analyticsData, dashboardTotals, posts } from '../data/mock';

interface DashboardScreenProps {
  navigation: any;
}

export default function DashboardScreen({ navigation }: DashboardScreenProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

          {/* ── Header ── */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Good morning 👋</Text>
              <Text style={styles.title}>Dashboard</Text>
            </View>
            <TouchableOpacity style={styles.avatar}>
              <LinearGradient
                colors={['#6C63FF', '#9B8FFF']}
                style={styles.avatarGradient}
              >
                <Text style={styles.avatarText}>JD</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* ── Overview Hero ── */}
          <LinearGradient
            colors={['#6C63FF22', '#080812']}
            style={styles.heroCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.heroBorder}>
              <Text style={styles.heroLabel}>TOTAL AUDIENCE</Text>
              <Text style={styles.heroValue}>{dashboardTotals.totalFollowers}</Text>
              <View style={styles.heroGrowthRow}>
                <Text style={styles.heroGrowthText}>↑ {dashboardTotals.totalFollowersGrowth} this month</Text>
                <View style={styles.heroDot} />
                <Text style={styles.heroSubText}>across 4 platforms</Text>
              </View>
            </View>
          </LinearGradient>

          {/* ── Quick Metrics ── */}
          <View style={styles.metricsRow}>
            <MetricCard
              label="Total Views"
              value={dashboardTotals.totalViews}
              growth={dashboardTotals.totalViewsGrowth}
              icon="👁"
              style={{ flex: 1 }}
            />
            <View style={{ width: Spacing.sm }} />
            <MetricCard
              label="Avg Engagement"
              value={dashboardTotals.avgEngagement}
              growth={dashboardTotals.avgEngagementGrowth}
              icon="💫"
              style={{ flex: 1 }}
            />
          </View>

          {/* ── Platform Cards ── */}
          <SectionHeader
            title="Platforms"
            action="See Analytics"
            onAction={() => navigation.navigate('Analytics')}
          />
          {(Object.keys(PLATFORMS) as PlatformKey[]).map((key) => {
            const p = PLATFORMS[key];
            const a = analyticsData[key];
            const isSnap = key === 'snapchat';
            const color = isSnap ? '#b8a800' : p.color;

            return (
              <TouchableOpacity
                key={key}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('Analytics', { platform: key })}
                style={styles.platformCardWrapper}
              >
                <Card glowColor={p.color} style={styles.platformCard}>
                  <View style={styles.platformCardLeft}>
                    <PlatformIcon platform={key} size={46} />
                    <View style={styles.platformCardInfo}>
                      <Text style={styles.platformCardName}>{p.name}</Text>
                      <Text style={styles.platformCardFollowers}>{a.followers} followers</Text>
                    </View>
                  </View>
                  <View style={styles.platformCardRight}>
                    <Text style={[styles.platformCardGrowth, { color: Colors.success }]}>{a.growth}</Text>
                    <View style={styles.sparklineContainer}>
                      <Sparkline data={a.weeklyFollowers} color={color} height={36} />
                    </View>
                  </View>
                </Card>
              </TouchableOpacity>
            );
          })}

          {/* ── Recent Posts ── */}
          <SectionHeader
            title="Recent Posts"
            action="View All"
            onAction={() => navigation.navigate('Posts')}
          />
          {posts.filter(p => p.status === 'published').slice(0, 3).map((post) => {
            const platform = PLATFORMS[post.platform];
            return (
              <Card key={post.id} style={styles.recentPost}>
                <View style={styles.recentPostRow}>
                  <View style={styles.recentPostThumb}>
                    <Text style={{ fontSize: 28 }}>{post.thumbnail}</Text>
                  </View>
                  <View style={styles.recentPostInfo}>
                    <Text style={styles.recentPostContent} numberOfLines={2}>{post.content}</Text>
                    <View style={styles.recentPostMeta}>
                      <Text style={[styles.platformTag, { color: post.platform === 'snapchat' ? '#b8a800' : platform.color }]}>
                        {platform.icon} {platform.name}
                      </Text>
                      <Text style={styles.recentPostTime}>{post.timeLabel}</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.recentPostStats}>
                  {[
                    { icon: '❤️', val: post.likes },
                    { icon: '💬', val: post.comments },
                    { icon: '↗️', val: post.shares },
                    { icon: '👁', val: post.views },
                  ].map((s) => (
                    <View key={s.icon} style={styles.recentStatItem}>
                      <Text style={{ fontSize: 12 }}>{s.icon}</Text>
                      <Text style={styles.recentStatVal}>
                        {s.val >= 1000000 ? `${(s.val / 1000000).toFixed(1)}M`
                          : s.val >= 1000 ? `${(s.val / 1000).toFixed(1)}K`
                            : s.val}
                      </Text>
                    </View>
                  ))}
                </View>
              </Card>
            );
          })}

          <View style={{ height: 32 }} />
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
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
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  title: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 28,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  avatar: { borderRadius: 22, overflow: 'hidden' },
  avatarGradient: {
    width: 44, height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'Syne_700Bold',
    fontSize: 14,
    color: '#fff',
  },

  heroCard: {
    borderRadius: Radius.xl,
    marginBottom: Spacing.md,
    padding: 1,
  },
  heroBorder: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.xl - 1,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.accent + '33',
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
    marginBottom: 8,
  },
  heroGrowthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heroGrowthText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 13,
    color: Colors.success,
  },
  heroDot: {
    width: 3, height: 3,
    borderRadius: 2,
    backgroundColor: Colors.textMuted,
  },
  heroSubText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: Colors.textMuted,
  },

  metricsRow: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
  },

  platformCardWrapper: { marginBottom: Spacing.sm },
  platformCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  platformCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  platformCardInfo: { gap: 2 },
  platformCardName: {
    fontFamily: 'Syne_700Bold',
    fontSize: 15,
    color: Colors.textPrimary,
  },
  platformCardFollowers: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: Colors.textMuted,
  },
  platformCardRight: {
    alignItems: 'flex-end',
    gap: 6,
  },
  platformCardGrowth: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 13,
  },
  sparklineContainer: { width: 72 },

  recentPost: { marginBottom: Spacing.sm },
  recentPostRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  recentPostThumb: {
    width: 52, height: 52,
    borderRadius: Radius.md,
    backgroundColor: Colors.bgElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentPostInfo: { flex: 1 },
  recentPostContent: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
    marginBottom: 6,
  },
  recentPostMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  platformTag: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 11,
  },
  recentPostTime: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
  },
  recentPostStats: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 10,
    gap: 4,
  },
  recentStatItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  recentStatVal: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: Colors.textPrimary,
  },
});
