import React, { memo } from 'react'
import { Text } from 'react-native'
import { get as getEmoji } from 'node-emoji'

const Emoji = memo(({ name }: { name: string }) => {
  const emoji = getEmoji(name)
  return <Text allowFontScaling={false}>{emoji}</Text>
})

export { Emoji }
