import { Text, View } from 'react-native';
import { styles } from '../theme/styles';

export function AppHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>aide au html</Text>
      <Text style={styles.headerSubtitle}>editeur html/css mobile</Text>
    </View>
  );
}
