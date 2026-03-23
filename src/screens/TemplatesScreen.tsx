import { FlatList, Pressable, Text, View } from 'react-native';
import { htmlTemplates } from '../data/templates';
import { styles } from '../theme/styles';

export function TemplatesScreen({ onUseTemplate }: { onUseTemplate: (code: string) => void }) {
  return (
    <View style={[styles.sectionCard, styles.fillCard]}>
      <FlatList
        data={htmlTemplates}
        keyExtractor={(item) => item.name}
        showsVerticalScrollIndicator
        persistentScrollbar
        style={styles.referenceScroll}
        contentContainerStyle={styles.referenceList}
        ListHeaderComponent={
          <View style={styles.referenceHeaderBlock}>
            <Text style={styles.sectionTitle}>Modeles de depart</Text>
            <Text style={styles.sectionSubtitle}>Chargez une base HTML complete puis adaptez-la dans l editeur.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.templateCard}>
            <Text style={styles.templateName}>{item.name}</Text>
            <Text style={styles.templateDescription}>{item.description}</Text>
            <Text numberOfLines={8} style={styles.templatePreview}>{item.code}</Text>
            <Pressable onPress={() => onUseTemplate(item.code)} style={styles.primaryInlineAction}>
              <Text style={styles.primaryInlineActionText}>Utiliser ce modele</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}
