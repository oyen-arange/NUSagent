import { RGBA, TextAttributes } from "@opentui/core"
import { useTerminalDimensions } from "@opentui/solid"
import { useTheme } from "../context/theme"
import { brandColor } from "../logo"

const brand = RGBA.fromHex(brandColor)

export function Logo() {
  const theme = useTheme()
  const dimensions = useTerminalDimensions()

  const sparkle = (size: number) => (
    <text fg={brand} attributes={TextAttributes.BOLD} selectable={false}>
      {"✻".repeat(size)}
    </text>
  )

  return (
    <box flexDirection="column" alignItems="center">
      {dimensions().height < 12 ? null : dimensions().width < 22 ? (
        <box flexDirection="row" gap={1} alignItems="center">
          {sparkle(1)}
          <text fg={theme.text.base} attributes={TextAttributes.BOLD} selectable={false}>
            NUS
          </text>
        </box>
      ) : dimensions().width < 44 ? (
        <box flexDirection="row" gap={1} alignItems="center">
          {sparkle(1)}
          <text fg={theme.text.base} attributes={TextAttributes.BOLD} selectable={false}>
            NUSagent
          </text>
        </box>
      ) : (
        <box flexDirection="column" alignItems="center" gap={1}>
          {sparkle(3)}
          <text attributes={TextAttributes.BOLD} selectable={false}>
            <span style={{ fg: theme.text.muted }}>Welcome to </span>
            <span style={{ fg: theme.text.base }}>NUSagent</span>
          </text>
        </box>
      )}
    </box>
  )
}
