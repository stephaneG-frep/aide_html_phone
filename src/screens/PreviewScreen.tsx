import { Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { styles } from '../theme/styles';

export function PreviewScreen({ previewHtml }: { previewHtml: string }) {
  return (
    <View style={[styles.sectionCard, styles.previewCard]}>
      <View style={styles.previewHeaderCard}>
        <Text style={styles.sectionTitle}>Apercu en direct</Text>
        <Text style={styles.sectionSubtitle}>Resultat de votre code HTML/CSS avec mise a jour immediate.</Text>
        <View style={styles.previewMetaRow}>
          <View style={styles.previewMetaPill}>
            <Text style={styles.previewMetaLabel}>Moteur</Text>
            <Text style={styles.previewMetaValue}>WebView</Text>
          </View>
          <View style={styles.previewMetaPill}>
            <Text style={styles.previewMetaLabel}>Rendu</Text>
            <Text style={styles.previewMetaValue}>Live</Text>
          </View>
        </View>
      </View>
      <View style={styles.previewDeviceFrame}>
        <View style={styles.previewBrowserBar}>
          <View style={styles.previewDotsRow}>
            <View style={[styles.previewDot, styles.previewDotRed]} />
            <View style={[styles.previewDot, styles.previewDotYellow]} />
            <View style={[styles.previewDot, styles.previewDotGreen]} />
          </View>
          <Text style={styles.previewBrowserTitle}>index.html</Text>
        </View>
        <View style={styles.previewFrame}>
          <WebView originWhitelist={['*']} source={{ html: previewHtml }} style={styles.webview} />
        </View>
      </View>
    </View>
  );
}
