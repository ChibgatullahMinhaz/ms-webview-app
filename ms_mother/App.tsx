
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
export default function App() {
  return (
    <SafeAreaView style={styles.container} >
      <View style={styles.container}>
        <WebView
          source={{ uri: 'https://ms-live-mother.web.app' }}
          style={styles.webview}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          scalesPageToFit={true}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  text: {
    fontSize: 25,
    fontWeight: '500',
  },
});