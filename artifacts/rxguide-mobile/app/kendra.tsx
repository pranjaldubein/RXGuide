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

const KENDRAS = [
  {
    name: "Jan Aushadhi Kendra, Andheri West",
    dist: "0.8 km",
    status: "Open now",
    open: true,
    address: "Shop 4, SV Road, Andheri West",
  },
  {
    name: "PMBJP Store, Goregaon East",
    dist: "1.4 km",
    status: "Open now",
    open: true,
    address: "Oberoi Mall Road, Goregaon East",
  },
  {
    name: "Jan Aushadhi Kendra, Malad",
    dist: "2.1 km",
    status: "Closes at 9pm",
    open: false,
    address: "Link Road, Malad West",
  },
];

export default function KendraScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [pincode, setPincode] = useState("");

  const topPad =
    Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const botPad =
    Platform.OS === "web" ? Math.max(insets.bottom, 34) : insets.bottom;

  const s = styles(colors, topPad, botPad);

  return (
    <View style={s.root}>
      <View style={s.header}>
        <Pressable
          testID="button-back-kendra"
          style={({ pressed }) => [s.backBtn, pressed && s.pressed]}
          onPress={() => router.back()}
        >
          <Feather name="chevron-left" size={24} color={colors.primaryForeground} />
        </Pressable>
        <Text style={s.headerTitle}>Jan Aushadhi Kendras</Text>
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
              name="map-pin"
              size={16}
              color={colors.mutedForeground}
              style={{ marginRight: 8 }}
            />
            <TextInput
              testID="input-pincode"
              style={s.input}
              placeholder="Enter Pincode"
              placeholderTextColor={colors.mutedForeground}
              value={pincode}
              onChangeText={setPincode}
              keyboardType="numeric"
              maxLength={6}
              returnKeyType="search"
            />
          </View>
          <Pressable
            testID="button-search-pincode"
            style={({ pressed }) => [s.searchBtn, pressed && s.pressed]}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          >
            <Text style={s.searchBtnText}>Search</Text>
          </Pressable>
        </View>

        <View style={s.mapPlaceholder}>
          <Feather name="map" size={36} color={colors.mutedForeground} />
          <Text style={s.mapText}>Map view</Text>
          <Text style={s.mapSub}>Connect Google Maps API to see live locations</Text>
        </View>

        <View style={s.listHeader}>
          <Text style={s.listHeaderText}>Stores near you</Text>
          <Text style={s.listHeaderCount}>{KENDRAS.length} found</Text>
        </View>

        <View style={s.kendraList}>
          {KENDRAS.map((kendra, index) => (
            <KendraCard
              key={index}
              kendra={kendra}
              index={index}
              colors={colors}
            />
          ))}
        </View>

        <View style={{ height: botPad + 16 }} />
      </ScrollView>
    </View>
  );
}

interface KendraCardProps {
  kendra: (typeof KENDRAS)[0];
  index: number;
  colors: ReturnType<typeof useColors>;
}

function KendraCard({ kendra, index, colors }: KendraCardProps) {
  const s = cardStyles(colors);
  return (
    <View testID={`card-kendra-${index}`} style={s.card}>
      <View style={s.iconCircle}>
        <Feather name="shopping-bag" size={20} color={colors.primary} />
      </View>
      <View style={s.cardContent}>
        <Text style={s.name}>{kendra.name}</Text>
        <Text style={s.address}>{kendra.address}</Text>
        <View style={s.badgeRow}>
          <View style={s.distBadge}>
            <Feather name="navigation" size={10} color={colors.infoText} />
            <Text style={s.distText}>{kendra.dist}</Text>
          </View>
          <View
            style={[
              s.statusBadge,
              kendra.open ? s.statusOpen : s.statusClosed,
            ]}
          >
            <View
              style={[s.dot, kendra.open ? s.dotOpen : s.dotClosed]}
            />
            <Text
              style={[
                s.statusText,
                kendra.open ? s.statusTextOpen : s.statusTextClosed,
              ]}
            >
              {kendra.status}
            </Text>
          </View>
        </View>
      </View>
      <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
    </View>
  );
}

const cardStyles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 14,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    iconCircle: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.secondary,
      alignItems: "center",
      justifyContent: "center",
    },
    cardContent: { flex: 1, gap: 4 },
    name: {
      color: colors.foreground,
      fontSize: 14,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
      lineHeight: 19,
    },
    address: {
      color: colors.mutedForeground,
      fontSize: 12,
      fontFamily: "DMSans_400Regular",
    },
    badgeRow: { flexDirection: "row", gap: 8, marginTop: 4, flexWrap: "wrap" },
    distBadge: {
      backgroundColor: colors.tagBg,
      borderRadius: 20,
      paddingHorizontal: 8,
      paddingVertical: 3,
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    distText: {
      color: colors.infoText,
      fontSize: 11,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
    },
    statusBadge: {
      borderRadius: 20,
      paddingHorizontal: 8,
      paddingVertical: 3,
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    statusOpen: { backgroundColor: colors.successBg },
    statusClosed: { backgroundColor: colors.warningBg },
    dot: { width: 6, height: 6, borderRadius: 3 },
    dotOpen: { backgroundColor: colors.success },
    dotClosed: { backgroundColor: "#D97706" },
    statusText: {
      fontSize: 11,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
    },
    statusTextOpen: { color: colors.success },
    statusTextClosed: { color: colors.warningText },
  });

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
    headerTitle: {
      color: "#FFFFFF",
      fontSize: 18,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
    },
    pressed: { opacity: 0.7 },
    scroll: { flex: 1 },
    scrollContent: { padding: 16, gap: 14 },

    searchRow: { flexDirection: "row", gap: 8 },
    inputWrap: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      borderWidth: 1.5,
      borderColor: colors.primary,
      borderRadius: colors.radius,
      paddingHorizontal: 12,
      height: 48,
    },
    input: {
      flex: 1,
      fontSize: 15,
      color: colors.foreground,
      fontFamily: "DMSans_400Regular",
    },
    searchBtn: {
      backgroundColor: colors.primary,
      borderRadius: colors.radius,
      paddingHorizontal: 18,
      height: 48,
      alignItems: "center",
      justifyContent: "center",
    },
    searchBtnText: {
      color: colors.primaryForeground,
      fontSize: 15,
      fontWeight: "600" as const,
      fontFamily: "DMSans_600SemiBold",
    },

    mapPlaceholder: {
      backgroundColor: colors.secondary,
      borderRadius: colors.radius,
      borderWidth: 1,
      borderColor: colors.border,
      height: 180,
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    },
    mapText: {
      color: colors.mutedForeground,
      fontSize: 14,
      fontWeight: "600" as const,
      fontFamily: "DMSans_600SemiBold",
    },
    mapSub: {
      color: colors.mutedForeground,
      fontSize: 12,
      fontFamily: "DMSans_400Regular",
      textAlign: "center",
      paddingHorizontal: 24,
    },

    listHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    listHeaderText: {
      color: colors.foreground,
      fontSize: 15,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
    },
    listHeaderCount: {
      color: colors.mutedForeground,
      fontSize: 13,
      fontFamily: "DMSans_400Regular",
    },
    kendraList: { gap: 10 },
  });
