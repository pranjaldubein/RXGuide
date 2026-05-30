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
  View,
} from "react-native";
import Animated, {
  FadeInDown,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { MOCK_MEDICINE } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const MOCK_MEDICINES = [
  { brand: "Crocin 500mg", generic: "Paracetamol", category: "Analgesic", confidence: 97 },
  { brand: "Metformin 500mg", generic: "Metformin", category: "Antidiabetic", confidence: 94 },
  { brand: "Omeprazole 20mg", generic: "Omeprazole", category: "Antacid", confidence: 91 },
];

export default function PrescriptionScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [extracted, setExtracted] = useState(false);

  const topPad =
    Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const botPad =
    Platform.OS === "web" ? Math.max(insets.bottom, 34) : insets.bottom;

  const s = styles(colors, topPad, botPad);

  return (
    <View style={s.root}>
      <View style={s.header}>
        <Pressable
          testID="button-back-upload"
          style={({ pressed }) => [s.backBtn, pressed && s.pressed]}
          onPress={() => router.back()}
        >
          <Feather name="chevron-left" size={24} color={colors.primaryForeground} />
        </Pressable>
        <Text style={s.headerTitle}>Upload Prescription</Text>
      </View>

      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={s.uploadZone}>
          <View style={s.uploadIconCircle}>
            <Feather name="file-text" size={32} color={colors.accent} />
          </View>
          <Text style={s.uploadTitle}>Tap to upload or take a photo</Text>
          <Text style={s.uploadSub}>Supports JPG, PNG, PDF</Text>
        </View>

        {!extracted ? (
          <Pressable
            testID="button-simulate-ocr"
            style={({ pressed }) => [s.ocrBtn, pressed && s.pressed]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              setExtracted(true);
            }}
          >
            <Feather name="zap" size={18} color={colors.accentForeground} />
            <Text style={s.ocrBtnText}>Simulate OCR extraction</Text>
          </Pressable>
        ) : (
          <Animated.View entering={FadeInDown.duration(400)} style={s.resultsWrap}>
            <View style={s.resultsHeader}>
              <View style={s.confidenceBadge}>
                <Feather name="check-circle" size={12} color={colors.success} />
                <Text style={s.confidenceText}>OCR Confidence: High</Text>
              </View>
              <Text style={s.detectedCount}>
                {MOCK_MEDICINES.length} medicines detected
              </Text>
            </View>

            <View style={s.medicineList}>
              {MOCK_MEDICINES.map((med, index) => (
                <MedicineRow
                  key={index}
                  med={med}
                  index={index}
                  colors={colors}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    router.push("/medicine");
                  }}
                />
              ))}
            </View>
          </Animated.View>
        )}

        <View style={{ height: botPad + 16 }} />
      </ScrollView>
    </View>
  );
}

interface MedicineRowProps {
  med: (typeof MOCK_MEDICINES)[0];
  index: number;
  colors: ReturnType<typeof useColors>;
  onPress: () => void;
}

function MedicineRow({ med, index, colors, onPress }: MedicineRowProps) {
  const s = rowStyles(colors);
  return (
    <Animated.View entering={FadeInDown.delay(index * 80).duration(300)}>
      <Pressable
        testID={`card-medicine-${index}`}
        style={({ pressed }) => [s.row, pressed && s.pressed]}
        onPress={onPress}
      >
        <View style={s.leftAccent} />
        <View style={s.rowContent}>
          <Text style={s.brandName}>{med.brand}</Text>
          <Text style={s.genericName}>{med.generic}</Text>
        </View>
        <View style={s.rowRight}>
          <Text style={s.confidenceNum}>{med.confidence}%</Text>
          <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
        </View>
      </Pressable>
    </Animated.View>
  );
}

const rowStyles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    row: {
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      borderWidth: 1,
      borderColor: colors.border,
      flexDirection: "row",
      alignItems: "center",
      overflow: "hidden",
    },
    pressed: { opacity: 0.7 },
    leftAccent: {
      width: 4,
      backgroundColor: colors.primary,
      alignSelf: "stretch",
    },
    rowContent: { flex: 1, paddingVertical: 14, paddingLeft: 14, paddingRight: 8 },
    brandName: {
      color: colors.foreground,
      fontSize: 15,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
      marginBottom: 2,
    },
    genericName: {
      color: colors.mutedForeground,
      fontSize: 13,
      fontFamily: "DMSans_400Regular",
    },
    rowRight: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingRight: 14,
    },
    confidenceNum: {
      color: colors.success,
      fontSize: 12,
      fontWeight: "700" as const,
      fontFamily: "DMSans_700Bold",
    },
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

    uploadZone: {
      backgroundColor: colors.secondary,
      borderRadius: colors.radius,
      borderWidth: 2,
      borderStyle: "dashed",
      borderColor: colors.dashedBorder,
      minHeight: 180,
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
      paddingVertical: 32,
    },
    uploadIconCircle: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: colors.infoBg,
      alignItems: "center",
      justifyContent: "center",
    },
    uploadTitle: {
      color: colors.foreground,
      fontSize: 15,
      fontWeight: "600" as const,
      fontFamily: "DMSans_600SemiBold",
    },
    uploadSub: {
      color: colors.mutedForeground,
      fontSize: 12,
      fontFamily: "DMSans_400Regular",
    },

    ocrBtn: {
      backgroundColor: colors.accent,
      borderRadius: colors.radius,
      paddingVertical: 15,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    },
    ocrBtnText: {
      color: colors.accentForeground,
      fontSize: 15,
      fontWeight: "600" as const,
      fontFamily: "DMSans_600SemiBold",
    },

    resultsWrap: { gap: 12 },
    resultsHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      flexWrap: "wrap",
    },
    confidenceBadge: {
      backgroundColor: colors.successBg,
      borderRadius: 20,
      paddingHorizontal: 10,
      paddingVertical: 5,
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
    },
    confidenceText: {
      color: colors.success,
      fontSize: 12,
      fontWeight: "600" as const,
      fontFamily: "DMSans_600SemiBold",
    },
    detectedCount: {
      color: colors.mutedForeground,
      fontSize: 13,
      fontFamily: "DMSans_500Medium",
    },
    medicineList: { gap: 10 },
  });
