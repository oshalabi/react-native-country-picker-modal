import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import CountryPicker, {
  type Country,
  type CountryCode,
  type TranslationLanguageCodeMap,
} from '@realtril/react-native-country-picker-modal';

function getCountryName(name: TranslationLanguageCodeMap | string) {
  return typeof name === 'string' ? name : name.common;
}

export default function HomeScreen() {
  const [countryCode, setCountryCode] = useState<CountryCode>('US');
  const [country, setCountry] = useState<Country>();
  const [visible, setVisible] = useState(false);

  const handleSelect = (nextCountry: Country) => {
    setCountryCode(nextCountry.cca2);
    setCountry(nextCountry);
    setVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Country Picker Test</Text>
      <Text style={styles.subtitle}>
        {country
          ? `${getCountryName(country.name)} (+${country.callingCode?.[0] ?? ''})`
          : 'No country selected'}
      </Text>

      <Pressable style={styles.button} onPress={() => setVisible(true)}>
        <Text style={styles.buttonText}>Open picker</Text>
      </Pressable>

      <CountryPicker
        countryCode={countryCode}
        withFilter
        withFlag
        withCountryNameButton
        withCallingCode
        withCallingCodeButton
        withEmoji
        visible={visible}
        onSelect={handleSelect}
        onClose={() => setVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 17,
    color: '#374151',
  },
  button: {
    minWidth: 180,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#2563eb',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
