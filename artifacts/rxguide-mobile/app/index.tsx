import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

const GUARDRAIL_WORDS = [
  "fever",
  "cold",
  "pain",
  "cough",
  "headache",
  "suggest",
  "recommend",
  "should i take",
];

export default function SearchScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [showGuardrail, setShowGuardrail] = useState(false);

  const topPad =
    Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const botPad =
    Platform.OS === "web" ? Math.max(insets.bottom, 34) : insets.bottom;

  const handleSearch = () => {
    if (!query.trim()) return;
    const lower = query.toLowerCase();
    const hit = GUARDRAIL_WORDS.some((w) => lower.includes(w));
    if (hit) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      setShowGuardrail(true);
    } else {
      setShowGuardrail(false);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      router.push("/medicine");
    }
  };

  const s = styles(colors, topPad, botPad);

  return (
    <View style={s.root}>
      <View style={s.header}>
        <View style={s.logoRow}>
          <View style={s.logoIcon}>
            <Feather name="activity" size={16} color={colors.primaryForeground} />
          </View>
          <Text style={s.logoText}>RxGuide</Text>
        </View>
        <Text style={s.tagline}>Jan Aushadhi Finder</Text>
      </View>

      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={s.searchRow}>
          <View style={s.inputWrap}>
            <Feather
              name="search"
              size={18}
              color={colors.mutedForeground}
              style={s.searchIcon}
            />
            <TextInput
              testID="input-search"
              style={s.input}
              placeholder="Search medicine name (e.g. Crocin…)"
              placeholderTextColor={colors.mutedForeground}
              value={query}
              onChangeText={(t) => {
                setQuery(t);
                if (showGuardrail) setShowGuardrail(false);
              }}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
              autoCorrect={false}
              autoCapitalize="none"
            />
          </View>
          <Pressable
            testID="button-search"
            style={({ pressed }) => [s.searchBtn, pressed && s.pressed]}
            onPress={handleSearch}
          >
            <Text style={s.searchBtnText}>Search</Text>
          </Pressable>
        </View>

        {showGuardrail && (
          <View style={s.guardrail}>
            <View style={s.guardrailIconRow}>
              <Feather name="alert-triangle" size={18} color="#D97706" />
              <Text style={s.guardrailTitle}>
                We can't recommend medicines for symptoms
              </Text>
            </View>
            <Text style={s.guardrailBody}>
              Please consult a doctor or visit your nearest Jan Aushadhi Kendra
              where a pharmacist can help.
            </Text>
            <Pressable
              testID="button-guardrail-kendra"
              style={({ pressed }) => [s.guardrailBtn, pressed && s.pressed]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push("/kendra");
              }}
            >
              <Feather name="map-pin" size={14} color={colors.primary} />
              <Text style={s.guardrailBtnText}>Find nearest Kendra</Text>
            </Pressable>
          </View>
        )}

        <Pressable
          testID="button-upload-prescription"
          style={({ pressed }) => [s.uploadCard, pressed && s.pressed]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push("/prescription");
          }}
        >
          <View style={s.uploadIconCircle}>
            <Feather name="upload" size={24} color={colors.accent} />
          </View>
          <Text style={s.uploadTitle}>Upload prescription</Text>
          <Text style={s.uploadSub}>
            Scan & detect medicines automatically
          </Text>
        </Pressable>

        <View style={s.dividerRow}>
          <View style={s.divider} />
          <Text style={s.dividerText}>or</Text>
          <View style={s.divider} />
        </View>

        <Pressable
          testID="button-find-kendra"
          style={({ pressed }) => [s.kendraBtn, pressed && s.pressed]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push("/kendra");
          }}
        >
          <Feather name="map-pin" size={18} color={colors.primary} />
          <Text style={s.kendraBtnText}>Find Jan Aushadhi Kendra near me</Text>
        </Pressable>

        <View style={{ height: botPad + 16 }} />
      </ScrollView>
    </View>
  );
}

const styles = (
  colors: ReturnType<typeof useColors>,
  topPad: number,
  botPad: number
) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    header: {
      backgroundColor: colors.primary,
      paddingTop: topPad + 16,
      paddingBottom: 20,
      paddingHorizontal: 20,
    },
    logoRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 },
    logoIcon: {
      width: 28,
      height: 28,
      borderRadius: 8,
      backgroundColor: "rgba(255,255,255,0.2)",
      alignItems: "center",
      justifyContent: "center",
    },
    logoText: {
      color: "#FFFFFF",
      fontSize: 22,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
      letterSpacing: -0.5,
    },
    tagline: {
      color: "rgba(255,255,255,0.7)",
      fontSize: 13,
      fontFamily: "DMSans_400Regular",
    },
    scroll: { flex: 1 },
    scrollContent: { padding: 16, gap: 12 },
    searchRow: { flexDirection: "row", gap: 8, alignItems: "center" },
    inputWrap: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      borderWidth: 1.5,
      borderColor: colors.primary,
      borderRadius: colors.radius,
      paddingHorizontal: 12,
      height: 50,
    },
    searchIcon: { marginRight: 8 },
    input: {
      flex: 1,
      fontSize: 15,
      color: colors.foreground,
      fontFamily: "DMSans_400Regular",
    },
    searchBtn: {
      backgroundColor: colors.primary,
      borderRadius: colors.radius,
      paddingHorizontal: 16,
      height: 50,
      alignItems: "center",
      justifyContent: "center",
    },
    searchBtnText: {
      color: colors.primaryForeground,
      fontSize: 15,
      fontWeight: "600" as const,
      fontFamily: "DMSans_600SemiBold",
    },
    pressed: { opacity: 0.7 },

    guardrail: {
      backgroundColor: "#FFFBEB",
      borderRadius: colors.radius,
      borderWidth: 1,
      borderColor: "#FCD34D",
      padding: 14,
      gap: 8,
    },
    guardrailIconRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    guardrailTitle: {
      color: "#92400E",
      fontWeight: "600" as const,
      fontSize: 14,
      fontFamily: "DMSans_600SemiBold",
      flex: 1,
    },
    guardrailBody: {
      color: "#92400E",
      fontSize: 13,
      fontFamily: "DMSans_400Regular",
      lineHeight: 19,
    },
    guardrailBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      alignSelf: "flex-start",
      marginTop: 4,
    },
    guardrailBtnText: {
      color: colors.primary,
      fontSize: 14,
      fontWeight: "600" as const,
      fontFamily: "DMSans_600SemiBold",
    },

    uploadCard: {
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      borderWidth: 2,
      borderStyle: "dashed",
      borderColor: colors.dashedBorder,
      paddingVertical: 28,
      paddingHorizontal: 20,
      alignItems: "center",
      gap: 8,
      marginTop: 4,
    },
    uploadIconCircle: {
      width: 52,
      height: 52,
      borderRadius: 26,
      backgroundColor: colors.infoBg,
      alignItems: "center",
      justifyContent: "center",
    },
    uploadTitle: {
      color: colors.foreground,
      fontSize: 16,
      fontWeight: "600" as const,
      fontFamily: "DMSans_600SemiBold",
    },
    uploadSub: {
      color: colors.mutedForeground,
      fontSize: 13,
      fontFamily: "DMSans_400Regular",
    },

    dividerRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      marginVertical: 4,
    },
    divider: { flex: 1, height: 1, backgroundColor: colors.border },
    dividerText: {
      color: colors.mutedForeground,
      fontSize: 13,
      fontFamily: "DMSans_400Regular",
    },

    kendraBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      borderWidth: 1.5,
      borderColor: colors.primary,
      borderRadius: colors.radius,
      paddingVertical: 14,
    },
    kendraBtnText: {
      color: colors.primary,
      fontSize: 15,
      fontWeight: "600" as const,
      fontFamily: "DMSans_600SemiBold",
    },
  });
