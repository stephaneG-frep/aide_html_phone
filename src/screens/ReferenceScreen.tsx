import { FlatList, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Chip, SegmentButton } from '../components/Buttons';
import { EmptyState } from '../components/EmptyState';
import { styles } from '../theme/styles';
import { ReferenceMode } from '../types/app';

type ReferenceItem = {
  name: string;
  description: string;
  example: string;
  category: string;
};

type ReferenceScreenProps = {
  referenceMode: ReferenceMode;
  search: string;
  selectedCategory: string;
  categories: string[];
  referenceItems: ReferenceItem[];
  onChangeReferenceMode: (mode: ReferenceMode) => void;
  onChangeSearch: (value: string) => void;
  onSelectCategory: (value: string) => void;
  onInsertHtml: (example: string) => void;
  onCopyCss: (example: string) => void;
};

export function ReferenceScreen({
  referenceMode,
  search,
  selectedCategory,
  categories,
  referenceItems,
  onChangeReferenceMode,
  onChangeSearch,
  onSelectCategory,
  onInsertHtml,
  onCopyCss,
}: ReferenceScreenProps) {
  return (
    <View style={[styles.sectionCard, styles.fillCard]}>
      <FlatList
        data={referenceItems}
        keyExtractor={(item) => item.category + '-' + item.name}
        showsVerticalScrollIndicator
        persistentScrollbar
        style={styles.referenceScroll}
        contentContainerStyle={styles.referenceList}
        ListHeaderComponent={
          <View style={styles.referenceHeaderBlock}>
            <View style={styles.segmentedRow}>
              <SegmentButton label='HTML' active={referenceMode === 'html'} onPress={() => onChangeReferenceMode('html')} />
              <SegmentButton label='CSS' active={referenceMode === 'css'} onPress={() => onChangeReferenceMode('css')} />
            </View>
            <Text style={styles.sectionTitle}>Reference {referenceMode.toUpperCase()}</Text>
            <Text style={styles.sectionSubtitle}>
              {referenceMode === 'html'
                ? 'Balises, formulaires, boutons et structures pretes a inserer dans l editeur.'
                : 'Proprietes CSS classees par categorie avec exemples faciles a copier.'}
            </Text>
            <TextInput
              value={search}
              onChangeText={onChangeSearch}
              placeholder={referenceMode === 'html' ? 'Rechercher une balise...' : 'Rechercher une propriete...'}
              style={styles.searchInput}
              placeholderTextColor='#9a7a43'
            />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
              {categories.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  active={selectedCategory === category}
                  onPress={() => onSelectCategory(category)}
                />
              ))}
            </ScrollView>
          </View>
        }
        ListEmptyComponent={<EmptyState text='Aucun resultat pour ce filtre.' />}
        renderItem={({ item }) => (
          <View style={styles.referenceCard}>
            <View style={styles.referenceHeader}>
              <Text style={styles.referenceName}>{referenceMode === 'html' ? '<' + item.name + '>' : item.name}</Text>
              <Text style={styles.referenceCategory}>{item.category}</Text>
            </View>
            <Text style={styles.referenceDescription}>{item.description}</Text>
            <Text style={styles.referenceExample}>{item.example}</Text>
            <Pressable
              onPress={() => (referenceMode === 'html' ? onInsertHtml(item.example) : onCopyCss(item.example))}
              style={styles.inlineAction}
            >
              <Text style={styles.inlineActionText}>{referenceMode === 'html' ? 'Inserer dans l editeur' : 'Copier l exemple'}</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}
