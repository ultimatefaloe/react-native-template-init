import React from "react"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TextStyle, ViewStyle } from "react-native"
import { ThemedStyle } from "@/theme/types"
import { useAppTheme } from "@/theme/context"

export default function LoginScreen() {
  const { themed } = useAppTheme()
  return (
    <Screen preset="fixed" contentContainerStyle={themed([$container])}>
      <Text style={themed([$text])}>Login Screen</Text>
    </Screen>
  )
}

const $container: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  padding: spacing.lg,
})

const $text: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.text,
})
