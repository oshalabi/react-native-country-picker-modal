# React Native Country Picker Modal

A React Native country picker modal updated for Expo SDK 55 and React Native 0.83.x.

This is a migrated version of the popular [react-native-country-picker-modal](https://github.com/xcarpentier/react-native-country-picker-modal) library, updated to work with the latest versions of Expo and React Native.

Maintained by Osama Halabi. Originally created by [Xavier Carpentier](https://github.com/xcarpentier).

## Features

- 🎨 Uses React Native Expo (SDK 55)
- ⚛️ Compatible with React Native 0.83.x
- 🏳️ Support for both emoji and regular flags
- 📱 Native feeling with search and alphabetical index bar
- 🔎 Fast and efficient search with fuzzy search
- 🌐 Supports multiple languages
- 🎭 Dark theme and light theme
- 🔧 No build step required - use components directly from source

## Implementation Notes

This implementation imports and uses the components directly from the source files (`src` directory) without requiring a build step or a compiled `lib` directory. This makes the code more maintainable and easier to understand.

## Installation

```sh
npm install '@o.halabi/react-native-country-picker-modal'
```

## Usage

```tsx
import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import CountryPicker, {
  Country,
  CountryCode,
  TranslationLanguageCodeMap,
} from '@o.halabi/react-native-country-picker-modal';

export default function App() {
  const [countryCode, setCountryCode] = useState<CountryCode>('US');
  const [country, setCountry] = useState<Country>();
  const [visible, setVisible] = useState(false);

  const getCountryName = (name: TranslationLanguageCodeMap | string) => {
    if (typeof name === 'string') return name;
    return name.common;
  };

  const onSelect = (country: Country) => {
    setCountryCode(country.cca2);
    setCountry(country);
    setVisible(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setVisible(true)}>
        <Text style={styles.buttonText}>
          {country ? getCountryName(country.name) : 'Select Country'}
        </Text>
      </TouchableOpacity>

      <CountryPicker
        countryCode={countryCode}
        withFilter
        withFlag
        withEmoji={true}
        onSelect={onSelect}
        visible={visible}
        onClose={() => setVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
```

## Flag rendering

`withEmoji` defaults to `true`, so the picker normally renders Unicode country flag emoji. The exact artwork for emoji flags comes from the platform emoji font, not from this package. That means Android, iOS, Windows, and browsers may show different flag artwork until their emoji fonts are updated.

On Windows web, country flag emoji are often missing or rendered inconsistently. The picker automatically falls back to image flags on Windows web while preserving emoji flags on Android, iOS, and non-Windows web platforms.

If you need package-controlled flag images everywhere, set:

```tsx
<CountryPicker withFlag withEmoji={false} />
```

For recently changed national flags, `withEmoji={true}` may still show old platform emoji artwork until the device or browser updates its emoji font. Use image flags when you need artwork independent of platform emoji support.

## Props

| Key                        | Type                                         | Default           | Description                                                                                 |
| -------------------------- | -------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------- |
| countryCode                | CountryCode                                  | \*required        | The ISO 3166-1 alpha-2 code of the current selected country                               |
| translation                | TranslationLanguageCode                      | 'common'          | The translation language to use for country names                                         |
| region                     | Region                                       | null              | Limit results to a specific region                                                        |
| subregion                  | Subregion                                    | null              | Limit results to a specific subregion                                                     |
| countryCodes               | CountryCode[]                                | null              | List of custom country codes to render                                                    |
| excludeCountries           | CountryCode[]                                | null              | List of countries to exclude                                                              |
| includeCountries           | CountryCode[]                                | null              | List of countries to include (all others will be excluded)                                |
| preferredCountries         | CountryCode[]                                | null              | List of countries at the top of the list                                                  |
| theme                      | Object                                       | null              | Theme for customizing the appearance                                                      |
| onSelect                   | (country: Country) => void                   | \*required        | Callback when a country is selected                                                       |
| onClose                    | () => void                                   | \*required        | Callback when the modal is closed                                                         |
| visible                    | boolean                                      | false             | Show/hide the modal                                                                       |
| withFilter                 | boolean                                      | true              | Enable search bar                                                                         |
| withFlag                   | boolean                                      | true              | Show flags for each country                                                               |
| withEmoji                  | boolean                                      | true              | Use emoji flags for each country                                                          |
| withAlphaFilter            | boolean                                      | false             | Show alphabet filter bar                                                                  |
| withCallingCode            | boolean                                      | false             | Show calling code for each country                                                        |
| withCurrency               | boolean                                      | false             | Show currency for each country                                                            |
| withModal                  | boolean                                      | true              | Use a modal instead of a bottom sheet                                                     |
| disableNativeModal         | boolean                                      | false             | Disables the native modal and uses a custom one                                           |
| flatListProps              | FlatListProps<Country>                       | null              | Additional props for the country list                                                     |
| filterProps                | CountryFilterProps                           | null              | Additional props for the search bar                                                       |
| modalProps                 | ModalProps                                   | null              | Additional props for the modal                                                            |
| containerButtonStyle       | StyleProp<ViewStyle>                         | null              | Style for the container button                                                            |

## Dark theme example

<p align="center">
    <img alt="react-native-country-picker-modal-dark" src="https://user-images.githubusercontent.com/2692166/40585272-094f817a-61b0-11e8-9668-abff0aeddb0e.png" width=150>
</p>

A simple example to display a `CountryPicker` component with a dark theme.

```tsx
import CountryPicker, { DARK_THEME } from '@o.halabi/react-native-country-picker-modal'

const MyDarkView = () => <CountryPicker theme={DARK_THEME} />
```

## Development

```sh
npm install
npm run typecheck
npm run expo:check
npm run pack:dry-run
```

Before publishing, confirm that `npm whoami` shows the npm account that owns the `@o.halabi` scope, then run:

```sh
npm publish --access public
```

## Dependencies

- @callstack/react-theme-provider: https://www.npmjs.com/package/@callstack/react-theme-provider
- fuse.js: https://www.npmjs.com/package/fuse.js
- node-emoji: https://www.npmjs.com/package/node-emoji
- react-async-hook: https://www.npmjs.com/package/react-async-hook

## FAQ

### Is it supported and tested both on android and iOS?

Yes. The package is checked against Expo SDK 55, React Native 0.83.x, Android, iOS, and web bundling.

### Is the data that is populated inside the list saved offline once I install your package?

Yes. Country data is included in the package under `src/assets/data`.

## Tiers lib using this lib

- [react-native-phone-verification](https://github.com/joinspontaneous/react-native-phone-verification)

[> Your project?](https://github.com/xcarpentier/react-native-linkedin/issues/new)

## See also

- [react-native-linkedin](https://github.com/xcarpentier/react-native-linkedin)

## Contribution

- Osama Halabi maintains this Expo SDK 55 / React Native 0.83 compatible fork.
- [Xavier Carpentier](https://github.com/xcarpentier) is the original author of `react-native-country-picker-modal`.

> made with ♥

## Licence

[MIT](./LICENSE)
