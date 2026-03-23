import { FlatList, Text, View } from 'react-native';
import { styles } from '../theme/styles';
import { ValidationMessage } from '../utils/html';

export function ValidationScreen({ messages }: { messages: ValidationMessage[] }) {
  const errorCount = messages.filter((message) => message.type === 'error').length;
  const warningCount = messages.filter((message) => message.type === 'warning').length;
  const infoCount = messages.filter((message) => message.type === 'info').length;

  return (
    <View style={[styles.sectionCard, styles.fillCard]}>
      <FlatList
        data={messages}
        keyExtractor={(item, index) => item.type + '-' + index}
        showsVerticalScrollIndicator
        persistentScrollbar
        style={styles.referenceScroll}
        contentContainerStyle={styles.referenceList}
        ListHeaderComponent={
          <View style={styles.referenceHeaderBlock}>
            <Text style={styles.sectionTitle}>Validation HTML</Text>
            <Text style={styles.sectionSubtitle}>Controle detaille de la structure pour retrouver l aide de l ancienne version.</Text>
            <View style={styles.validationStatsRow}>
              <View style={[styles.validationStatCard, styles.validationStatError]}>
                <Text style={styles.validationStatValue}>{errorCount}</Text>
                <Text style={styles.validationStatLabel}>Erreurs</Text>
              </View>
              <View style={[styles.validationStatCard, styles.validationStatWarning]}>
                <Text style={styles.validationStatValue}>{warningCount}</Text>
                <Text style={styles.validationStatLabel}>Avertissements</Text>
              </View>
              <View style={[styles.validationStatCard, styles.validationStatInfo]}>
                <Text style={styles.validationStatValue}>{infoCount}</Text>
                <Text style={styles.validationStatLabel}>Infos</Text>
              </View>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.successCard}>
            <Text style={styles.successTitle}>Code HTML valide</Text>
            <Text style={styles.successText}>Aucun probleme detecte dans la structure actuelle.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.warningCard,
              item.type === 'error'
                ? styles.validationItemError
                : item.type === 'warning'
                  ? styles.validationItemWarning
                  : styles.validationItemInfo,
            ]}
          >
            <Text style={styles.validationItemType}>
              {item.type === 'error' ? 'Erreur' : item.type === 'warning' ? 'Avertissement' : 'Info'}
            </Text>
            <Text style={styles.warningText}>{item.message}</Text>
          </View>
        )}
      />
    </View>
  );
}
