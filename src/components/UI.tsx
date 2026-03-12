import React, { useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  Animated, ViewStyle, TextStyle, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, Radius, PLATFORMS, PlatformKey } from '../theme';

// ─── CARD ────────────────────────────────────────────────────────────────────
interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  glowColor?: string;
}

export function Card({ children, style, onPress, glowColor }: CardProps) {
  const content = (
    <View style={[styles.card, glowColor ? { borderColor: glowColor + '44' } : {}, style]}>
      {children}
    </View>
  );
  if (onPress) {
    return <TouchableOpacity onPress={onPress} activeOpacity={0.85}>{content}</TouchableOpacity>;
  }
  return content;
}

// ─── PLATFORM BADGE ──────────────────────────────────────────────────────────
interface PlatformBadgeProps {
  platform: PlatformKey;
  size?: 'sm' | 'md';
}

export function PlatformBadge({ platform, size = 'md' }: PlatformBadgeProps) {
  const p = PLATFORMS[platform];
  const isSnap = platform === 'snapchat';
  const color = isSnap ? '#b8a800' : p.color;

  return (
    <View style={[styles.badge, { backgroundColor: color + '22', borderColor: color + '55' }]}>
      <Text style={[styles.badgeText, { color, fontSize: size === 'sm' ? 9 : 11 }]}>
        {p.icon}  {p.name.toUpperCase()}
      </Text>
    </View>
  );
}

// ─── STATUS BADGE ────────────────────────────────────────────────────────────
interface StatusBadgeProps {
  status: 'published' | 'scheduled' | 'draft';
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = {
    published: { color: Colors.success, label: 'LIVE' },
    scheduled: { color: Colors.warning, label: 'SCHEDULED' },
    draft: { color: Colors.textMuted, label: 'DRAFT' },
  }[status];

  return (
    <View style={[styles.statusBadge, { backgroundColor: config.color + '22', borderColor: config.color + '55' }]}>
      {status === 'published' && <PulsingDot color={config.color} />}
      <Text style={[styles.badgeText, { color: config.color }]}>{config.label}</Text>
    </View>
  );
}

// ─── PULSING DOT ─────────────────────────────────────────────────────────────
function PulsingDot({ color }: { color: string }) {
  const anim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 0.3, duration: 800, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={[styles.dot, { backgroundColor: color, opacity: anim }]} />
  );
}

// ─── STAT CHIP ───────────────────────────────────────────────────────────────
interface StatChipProps {
  icon: string;
  value: string | number;
  label?: string;
}

export function StatChip({ icon, value, label }: StatChipProps) {
  const formatted = typeof value === 'number'
    ? value >= 1000000 ? `${(value / 1000000).toFixed(1)}M`
      : value >= 1000 ? `${(value / 1000).toFixed(1)}K`
        : value.toString()
    : value;

  return (
    <View style={styles.statChip}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>{formatted}</Text>
      {label && <Text style={styles.statLabel}>{label}</Text>}
    </View>
  );
}

// ─── METRIC CARD ─────────────────────────────────────────────────────────────
interface MetricCardProps {
  label: string;
  value: string;
  growth?: string;
  icon: string;
  style?: ViewStyle;
}

export function MetricCard({ label, value, growth, icon, style }: MetricCardProps) {
  const isPositive = growth?.startsWith('+');

  return (
    <Card style={[styles.metricCard, style]}>
      <View style={styles.metricHeader}>
        <Text style={styles.metricIcon}>{icon}</Text>
        {growth && (
          <Text style={[styles.metricGrowth, { color: isPositive ? Colors.success : Colors.danger }]}>
            {growth}
          </Text>
        )}
      </View>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </Card>
  );
}

// ─── SECTION HEADER ──────────────────────────────────────────────────────────
interface SectionHeaderProps {
  title: string;
  action?: string;
  onAction?: () => void;
}

export function SectionHeader({ title, action, onAction }: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && (
        <TouchableOpacity onPress={onAction}>
          <Text style={styles.sectionAction}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ─── GRADIENT BUTTON ─────────────────────────────────────────────────────────
interface GradientButtonProps {
  label: string;
  onPress: () => void;
  colors?: string[];
  style?: ViewStyle;
  icon?: string;
  disabled?: boolean;
}

export function GradientButton({ label, onPress, colors, style, icon, disabled }: GradientButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled} activeOpacity={0.8} style={style}>
      <LinearGradient
        colors={(colors || ['#6C63FF', '#9B8FFF']) as [string, string]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.gradientBtn, disabled && { opacity: 0.5 }]}
      >
        {icon && <Text style={styles.gradientBtnIcon}>{icon}</Text>}
        <Text style={styles.gradientBtnText}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

// ─── PLATFORM ICON ───────────────────────────────────────────────────────────
interface PlatformIconProps {
  platform: PlatformKey;
  size?: number;
}

export function PlatformIcon({ platform, size = 48 }: PlatformIconProps) {
  const p = PLATFORMS[platform];
  return (
    <LinearGradient
      colors={[p.color + '44', p.color + '11'] as [string, string]}
      style={[styles.platformIcon, { width: size, height: size, borderRadius: size * 0.28, borderColor: p.color + '44' }]}
    >
      <Text style={{ fontSize: size * 0.48 }}>{p.icon}</Text>
    </LinearGradient>
  );
}

// ─── MINI SPARKLINE (SVG-free, using View bars) ──────────────────────────────
interface SparklineProps {
  data: number[];
  color: string;
  height?: number;
}

export function Sparkline({ data, color, height = 40 }: SparklineProps) {
  const max = Math.max(...data);
  const min = Math.min(...data);

  return (
    <View style={[styles.sparkline, { height }]}>
      {data.map((val, i) => {
        const normalizedHeight = max === min ? 0.5 : (val - min) / (max - min);
        return (
          <View key={i} style={styles.sparklineBar}>
            <View
              style={[
                styles.sparklineBarInner,
                {
                  height: `${Math.max(normalizedHeight * 100, 10)}%`,
                  backgroundColor: color,
                  opacity: 0.3 + normalizedHeight * 0.7,
                },
              ]}
            />
          </View>
        );
      })}
    </View>
  );
}

// ─── FILTER PILLS ────────────────────────────────────────────────────────────
interface FilterPillsProps {
  options: { id: string; label: string }[];
  selected: string;
  onSelect: (id: string) => void;
}

export function FilterPills({ options, selected, onSelect }: FilterPillsProps) {
  return (
    <View style={styles.filterRow}>
      {options.map((opt) => (
        <TouchableOpacity
          key={opt.id}
          onPress={() => onSelect(opt.id)}
          activeOpacity={0.8}
          style={[
            styles.filterPill,
            selected === opt.id && styles.filterPillActive,
          ]}
        >
          <Text style={[
            styles.filterPillText,
            selected === opt.id && styles.filterPillTextActive,
          ]}>{opt.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ─── EMPTY STATE ─────────────────────────────────────────────────────────────
export function EmptyState({ icon, title, subtitle }: { icon: string; title: string; subtitle: string }) {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>{icon}</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptySubtitle}>{subtitle}</Text>
    </View>
  );
}

// ─── STYLES ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 11,
    letterSpacing: 0.5,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  statChip: {
    alignItems: 'center',
    gap: 2,
  },
  statIcon: { fontSize: 14 },
  statValue: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 13,
    color: Colors.textPrimary,
  },
  statLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: Colors.textMuted,
  },
  metricCard: {
    flex: 1,
    minWidth: 100,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricIcon: { fontSize: 20 },
  metricGrowth: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 11,
  },
  metricValue: {
    fontFamily: 'Syne_700Bold',
    fontSize: 22,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  metricLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 11,
    color: Colors.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  sectionAction: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
    color: Colors.accent,
  },
  gradientBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: Radius.lg,
  },
  gradientBtnIcon: { fontSize: 18 },
  gradientBtnText: {
    fontFamily: 'Syne_700Bold',
    fontSize: 16,
    color: '#fff',
    letterSpacing: 0.3,
  },
  platformIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  sparkline: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
  },
  sparklineBar: {
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
  },
  sparklineBarInner: {
    borderRadius: 2,
    width: '100%',
  },
  filterRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.bgCard,
  },
  filterPillActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  filterPillText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: Colors.textSecondary,
  },
  filterPillTextActive: {
    color: '#fff',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyIcon: { fontSize: 48 },
  emptyTitle: {
    fontFamily: 'Syne_700Bold',
    fontSize: 18,
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
