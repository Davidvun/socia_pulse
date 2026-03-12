import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  TextInput, Animated, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Radius, PLATFORMS, PlatformKey } from '../theme';
import { Card, FilterPills } from '../components/UI';
import { comments, Comment } from '../data/mock';

export default function CommentsScreen() {
  const [platformFilter, setPlatformFilter] = useState('all');
  const [replies, setReplies] = useState<Record<string, string>>({});
  const [replied, setReplied] = useState<Record<string, boolean>>({});
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  const platformOptions = [
    { id: 'all', label: 'All' },
    ...Object.entries(PLATFORMS).map(([k, v]) => ({ id: k, label: v.icon + ' ' + v.name })),
  ];

  const filtered = comments.filter(c =>
    platformFilter === 'all' || c.platform === platformFilter
  );

  const pendingCount = filtered.filter(c => !c.replied && !replied[c.id]).length;

  const handleSendReply = (id: string) => {
    if (replies[id]?.trim()) {
      setReplied(r => ({ ...r, [id]: true }));
      setReplies(r => ({ ...r, [id]: '' }));
    }
  };

  const sentimentConfig = {
    positive: { color: Colors.success, icon: '😊' },
    neutral: { color: Colors.info, icon: '😐' },
    negative: { color: Colors.danger, icon: '😠' },
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <Animated.View style={[{ flex: 1 }, { opacity: fadeAnim }]}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Comments</Text>
              <Text style={styles.subtitle}>{pendingCount} pending replies</Text>
            </View>
            {pendingCount > 0 && (
              <View style={styles.pendingBadge}>
                <Text style={styles.pendingBadgeText}>{pendingCount}</Text>
              </View>
            )}
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Platform filter */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
              <FilterPills
                options={platformOptions}
                selected={platformFilter}
                onSelect={setPlatformFilter}
              />
            </ScrollView>

            {/* Comment cards */}
            {filtered.map((comment) => {
              const p = PLATFORMS[comment.platform];
              const color = comment.platform === 'snapchat' ? '#b8a800' : p.color;
              const isReplied = replied[comment.id] || comment.replied;
              const sentiment = sentimentConfig[comment.sentiment];

              return (
                <Card
                  key={comment.id}
                  style={[
                    styles.commentCard,
                    !isReplied && { borderColor: Colors.accent + '33' },
                  ]}
                >
                  {/* User row */}
                  <View style={styles.userRow}>
                    <LinearGradient
                      colors={[comment.avatarColor + 'cc', comment.avatarColor + '44']}
                      style={styles.avatar}
                    >
                      <Text style={styles.avatarText}>{comment.avatarInitial}</Text>
                    </LinearGradient>

                    <View style={styles.userInfo}>
                      <View style={styles.userNameRow}>
                        <Text style={styles.userName}>{comment.username}</Text>
                        <View style={[styles.sentimentBadge, { backgroundColor: sentiment.color + '22' }]}>
                          <Text style={{ fontSize: 10 }}>{sentiment.icon}</Text>
                        </View>
                      </View>
                      <View style={styles.userMeta}>
                        <Text style={[styles.userHandle, { color }]}>{comment.handle}</Text>
                        <Text style={styles.dot}>·</Text>
                        <Text style={{ fontSize: 10 }}>{p.icon}</Text>
                        <Text style={styles.dot}>·</Text>
                        <Text style={styles.timeText}>{comment.timeLabel}</Text>
                      </View>
                    </View>

                    {isReplied && (
                      <View style={styles.repliedTag}>
                        <Text style={styles.repliedTagText}>✓ Replied</Text>
                      </View>
                    )}
                  </View>

                  {/* Post context */}
                  <Text style={styles.postContext}>on: {comment.postTitle}</Text>

                  {/* Comment text */}
                  <Text style={styles.commentText}>{comment.text}</Text>

                  {/* Likes */}
                  <Text style={styles.commentLikes}>❤️ {comment.likes} likes</Text>

                  {/* Reply input */}
                  {!isReplied ? (
                    <View style={styles.replyRow}>
                      <TextInput
                        style={styles.replyInput}
                        placeholder="Write a reply..."
                        placeholderTextColor={Colors.textMuted}
                        value={replies[comment.id] || ''}
                        onChangeText={(text) => setReplies(r => ({ ...r, [comment.id]: text }))}
                        multiline={false}
                        returnKeyType="send"
                        onSubmitEditing={() => handleSendReply(comment.id)}
                      />
                      <TouchableOpacity
                        onPress={() => handleSendReply(comment.id)}
                        style={[
                          styles.sendBtn,
                          replies[comment.id]?.trim() ? { opacity: 1 } : { opacity: 0.4 },
                        ]}
                      >
                        <Text style={styles.sendBtnText}>↑</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <View style={styles.repliedState}>
                      <Text style={styles.repliedStateText}>✓ You replied to this comment</Text>
                    </View>
                  )}
                </Card>
              );
            })}

            <View style={{ height: 32 }} />
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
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
  pendingBadge: {
    width: 32, height: 32,
    borderRadius: 16,
    backgroundColor: Colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pendingBadgeText: {
    fontFamily: 'Syne_700Bold',
    fontSize: 14,
    color: '#fff',
  },

  filterScroll: { marginBottom: Spacing.md, paddingHorizontal: Spacing.md },

  commentCard: { marginBottom: Spacing.sm, gap: 10, padding: 14 },

  userRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  avatar: {
    width: 40, height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'Syne_700Bold',
    fontSize: 16,
    color: '#fff',
  },
  userInfo: { flex: 1 },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 3,
  },
  userName: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
    color: Colors.textPrimary,
  },
  sentimentBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.full,
  },
  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  userHandle: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
  },
  dot: {
    color: Colors.textMuted,
    fontSize: 10,
  },
  timeText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: Colors.textMuted,
  },
  repliedTag: {
    backgroundColor: Colors.success + '22',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.success + '44',
  },
  repliedTagText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    color: Colors.success,
  },

  postContext: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
    fontStyle: 'italic',
    paddingLeft: 50,
  },
  commentText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
    paddingLeft: 50,
  },
  commentLikes: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
    paddingLeft: 50,
  },

  replyRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  replyInput: {
    flex: 1,
    backgroundColor: Colors.bgElevated,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.full,
    paddingHorizontal: 14,
    paddingVertical: 9,
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: Colors.textPrimary,
  },
  sendBtn: {
    width: 38, height: 38,
    borderRadius: 19,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  repliedState: {
    backgroundColor: Colors.success + '11',
    borderRadius: Radius.md,
    padding: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  repliedStateText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: Colors.success,
  },
});
