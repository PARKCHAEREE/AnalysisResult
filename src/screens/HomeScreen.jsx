import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import PrimaryButton from '../components/PrimaryButton';
import { colors, spacing, typography } from '../theme';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Image
          source={{ uri: 'https://placehold.co/960x540/png' }}
          style={styles.heroImage}
        />
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <Text style={styles.kicker}>Parallax Studio</Text>
          <Text style={styles.title}>Craft a playful UI journey.</Text>
          <Text style={styles.subtitle}>
            Build expressive mobile experiences with modular UI blocks.
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Next step</Text>
        <Text style={styles.cardBody}>
          Hook up your first real screen and wire a mock API response.
        </Text>
        <PrimaryButton label="Explore layouts" onPress={() => {}} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    height: 360,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(20, 24, 36, 0.55)',
  },
  heroContent: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.xl,
  },
  kicker: {
    color: colors.accent,
    fontFamily: typography.title,
    fontSize: 14,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  title: {
    color: colors.surface,
    fontFamily: typography.display,
    fontSize: 32,
    marginBottom: spacing.md,
  },
  subtitle: {
    color: colors.surfaceMuted,
    fontFamily: typography.body,
    fontSize: 16,
    lineHeight: 22,
  },
  card: {
    marginTop: -spacing.xl,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: 20,
    shadowColor: colors.shadow,
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 6,
  },
  cardTitle: {
    color: colors.textPrimary,
    fontFamily: typography.display,
    fontSize: 20,
    marginBottom: spacing.sm,
  },
  cardBody: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
});
