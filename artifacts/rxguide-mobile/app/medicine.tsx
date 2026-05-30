import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function MedicineScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { medicine } = useApp();

  const topPad =
    Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const botPad =
    Platform.OS === "web" ? Math.max(insets.bottom, 34) : insets.bottom;

  const s = styles(colors, topPad, botPad);

  return (
    <View style={s.root}>
      <View style={s.header}>
        <Pressable
          testID="button-back-search"
          style={({ pressed }) => [s.backBtn, pressed && s.pressed]}
          onPress={() => router.back()}
        >
          <Feather name="chevron-left" size={24} color={colors.primaryForeground} />
        </Pressable>
        <View style={s.headerCenter}>
          <Text style={s.brandName} numberOfLines={1}>
            {medicine.brandName}
          </Text>
          <Text style={s.genericLine} numberOfLines={1}>
            {medicine.genericName} · {medicine.category}
          </Text>
        </View>
        <View style={s.drugBadge}>
          <Text style={s.drugBadgeText}>#{medicine.drugCode}</Text>
        </View>
      </View>

      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={s.infoGrid}>
          <View style={s.infoCard}>
            <Text style={s.infoLabel}>USED FOR</Text>
            <Text style={s.infoValue}>{medicine.usedFor}</Text>
          </View>
          <View style={s.infoCard}>
            <Text style={s.infoLabel}>STANDARD DOSE</Text>
            <Text style={s.infoValue}>{medicine.dosage}</Text>
          </View>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Side Effects</Text>
          <View style={s.tagRow}>
            {medicine.sideEffects.map((effect, i) => (
              <View key={i} style={s.tag}>
                <Text style={s.tagText}>{effect}</Text>
              </View>
            ))}
          </View>
          {medicine.seriousSideEffects.length > 0 && (
            <View style={s.seriousWrap}>
              <View style={s.seriousHeader}>
                <Feather name="alert-triangle" size={14} color={colors.errorText} />
                <Text style={s.seriousLabel}>SERIOUS:</Text>
              </View>
              <View style={s.tagRow}>
                {medicine.seriousSideEffects.map((effect, i) => (
                  <View key={i} style={s.seriousTag}>
                    <Text style={s.seriousTagText}>{effect}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>

        <View testID="card-medicine" style={s.savingsCard}>
          <View style={s.savingsTopRow}>
            <View>
              <Text style={s.savingsName}>{medicine.janAushadhi.name}</Text>
              <Text style={s.savingsCode}>{medicine.janAushadhi.code}</Text>
            </View>
            <View style={s.savingsBadge}>
              <Text style={s.savingsBadgeText}>
                Save {medicine.janAushadhi.saving}%
              </Text>
            </View>
          </View>
          <View style={s.priceRow}>
            <Text style={s.price}>
              ₹{medicine.janAushadhi.mrp.toFixed(2)}
              <Text style={s.priceUnit}>/tab</Text>
            </Text>
            <Text style={s.brandedPrice}>
              ₹{medicine.janAushadhi.brandedMrp.toFixed(2)}
            </Text>
          </View>
        </View>

        <View style={s.actions}>
          <Pressable
            testID="button-find-kendra"
            style={({ pressed }) => [s.primaryBtn, pressed && s.pressed]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              router.push("/kendra");
            }}
          >
            <Feather name="map-pin" size={18} color={colors.primaryForeground} />
            <Text style={s.primaryBtnText}>Find nearest Jan Aushadhi Kendra</Text>
          </Pressable>
          <Pressable
            testID="button-search-another"
            style={({ pressed }) => [s.outlineBtn, pressed && s.pressed]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.back();
            }}
          >
            <Feather name="search" size={18} color={colors.accent} />
            <Text style={s.outlineBtnText}>Search another medicine</Text>
          </Pressable>
        </View>

        <View style={s.disclaimer}>
          <Feather name="info" size={16} color={colors.accent} style={{ marginTop: 2 }} />
          <Text style={s.disclaimerText}>
            For general awareness only. Always follow your doctor's or
            pharmacist's advice before taking any medicine.
          </Text>
        </View>

        <View style={{ height: botPad + 16 }} />
      </ScrollView>
    </View>
  );
}

const styles = (
  colors: ReturnType<typeof useColors>,
  topPad: number,
  _botPad: number
) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    header: {
      backgroundColor: colors.primary,
      paddingTop: topPad + 12,
      paddingBottom: 18,
      paddingHorizontal: 16,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    backBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: "rgba(255,255,255,0.15)",
      alignItems: "center",
      justifyContent: "center",
    },
    headerCenter: { flex: 1 },
    brandName: {
      color: "#FFFFFF",
      fontSize: 17,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
    },
    genericLine: {
      color: colors.successAccent,
      fontSize: 12,
      fontFamily: "DMSans_400Regular",
      marginTop: 2,
    },
    drugBadge: {
      backgroundColor: colors.accent,
      borderRadius: 8,
      paddingHorizontal: 8,
      paddingVertical: 4,
    },
    drugBadgeText: {
      color: "#FFFFFF",
      fontSize: 11,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
    },
    pressed: { opacity: 0.7 },
    scroll: { flex: 1 },
    scrollContent: { padding: 16, gap: 14 },

    infoGrid: { flexDirection: "row", gap: 10 },
    infoCard: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      padding: 14,
      borderWidth: 1,
      borderColor: colors.border,
    },
    infoLabel: {
      color: colors.mutedForeground,
      fontSize: 10,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
      letterSpacing: 0.8,
      marginBottom: 6,
    },
    infoValue: {
      color: colors.foreground,
      fontSize: 13,
      fontFamily: "DMSans_500Medium",
      lineHeight: 18,
    },

    section: {
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      padding: 14,
      borderWidth: 1,
      borderColor: colors.border,
      gap: 10,
    },
    sectionTitle: {
      color: colors.foreground,
      fontSize: 15,
      fontWeight: "600" as const,
      fontFamily: "DMSans_600SemiBold",
    },
    tagRow: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
    tag: {
      backgroundColor: colors.tagBg,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    tagText: {
      color: colors.tagText,
      fontSize: 13,
      fontFamily: "DMSans_500Medium",
    },
    seriousWrap: { gap: 8 },
    seriousHeader: { flexDirection: "row", alignItems: "center", gap: 6 },
    seriousLabel: {
      color: colors.errorText,
      fontSize: 12,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
      letterSpacing: 0.5,
    },
    seriousTag: {
      backgroundColor: colors.errorBg,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    seriousTagText: {
      color: colors.errorText,
      fontSize: 13,
      fontFamily: "DMSans_500Medium",
    },

    savingsCard: {
      backgroundColor: colors.successBg,
      borderRadius: colors.radius,
      borderWidth: 1,
      borderColor: colors.successBorder,
      padding: 16,
      gap: 12,
    },
    savingsTopRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    savingsName: {
      color: colors.success,
      fontSize: 15,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
    },
    savingsCode: {
      color: colors.success,
      fontSize: 12,
      fontFamily: "DMSans_400Regular",
      opacity: 0.7,
      marginTop: 2,
    },
    savingsBadge: {
      backgroundColor: colors.accent,
      borderRadius: 20,
      paddingHorizontal: 12,
      paddingVertical: 5,
    },
    savingsBadgeText: {
      color: "#FFFFFF",
      fontSize: 13,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
    },
    priceRow: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: 12,
    },
    price: {
      color: colors.success,
      fontSize: 28,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
    },
    priceUnit: {
      fontSize: 15,
      fontWeight: "500" as const,
      fontFamily: "DMSans_500Medium",
    },
    brandedPrice: {
      color: colors.success,
      fontSize: 14,
      fontFamily: "DMSans_500Medium",
      opacity: 0.5,
      textDecorationLine: "line-through",
      marginBottom: 3,
    },

    actions: { gap: 10 },
    primaryBtn: {
      backgroundColor: colors.primary,
      borderRadius: colors.radius,
      paddingVertical: 15,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    },
    primaryBtnText: {
      color: colors.primaryForeground,
      fontSize: 15,
      fontWeight: "600" as const,
      fontFamily: "DMSans_600SemiBold",
    },
    outlineBtn: {
      borderRadius: colors.radius,
      borderWidth: 1.5,
      borderColor: colors.accent,
      paddingVertical: 15,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    },
    outlineBtnText: {
      color: colors.accent,
      fontSize: 15,
      fontWeight: "600" as const,
      fontFamily: "DMSans_600SemiBold",
    },

    disclaimer: {
      backgroundColor: colors.infoBg,
      borderRadius: colors.radius,
      borderWidth: 1,
      borderColor: colors.infoBorder,
      padding: 12,
      flexDirection: "row",
      gap: 10,
    },
    disclaimerText: {
      flex: 1,
      color: colors.infoText,
      fontSize: 12,
      fontFamily: "DMSans_400Regular",
      lineHeight: 18,
    },
  });
