import React from 'react';
import { Pressable, Text, StyleSheet, Linking, Platform } from 'react-native';
import * as WebBrowser from 'expo-web-browser';

type Props = {
  href: string;
  children: React.ReactNode;
  style?: any;
};

export function ExternalLink({ href, children, style }: Props) {
  const handlePress = async () => {
    if (Platform.OS !== 'web') {
      await WebBrowser.openBrowserAsync(href);
    } else {
      Linking.openURL(href);
    }
  };

  return (
    <Pressable onPress={handlePress} style={style}>
      {typeof children === 'string' ? (
        <Text style={styles.link}>{children}</Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: {
    color: '#2563eb',
    textDecorationLine: 'underline',
  },
});
