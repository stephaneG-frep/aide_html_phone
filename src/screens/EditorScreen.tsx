import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SegmentButton } from '../components/Buttons';
import { styles } from '../theme/styles';
import { EditorMode } from '../types/app';

type EditorScreenProps = {
  editorMode: EditorMode;
  htmlCode: string;
  cssCode: string;
  onChangeEditorMode: (mode: EditorMode) => void;
  onChangeHtml: (value: string) => void;
  onChangeCss: (value: string) => void;
  onInsertSnippet: (snippet: string) => void;
};

type SelectionRange = {
  start: number;
  end: number;
};

const htmlSnippetLabels = ['Section', 'Bouton', 'Carte', 'Form', 'Image'];
const cssSnippetLabels = ['body', '.card', '.row', 'button', 'hero'];

function getHtmlSnippet(label: string): string {
  switch (label) {
    case 'Section':
      return '<section>\n  <h2>Titre</h2>\n  <p>Contenu</p>\n</section>';
    case 'Bouton':
      return '<button type="button">Action</button>';
    case 'Carte':
      return '<div class="card">\n  <h3>Carte</h3>\n  <p>Description</p>\n</div>';
    case 'Form':
      return '<form>\n  <label for="nom">Nom</label>\n  <input id="nom" type="text">\n</form>';
    default:
      return '<img src="image.jpg" alt="Description">';
  }
}

function getCssSnippet(label: string): string {
  switch (label) {
    case 'body':
      return 'body {\n  margin: 0;\n  padding: 16px;\n}';
    case '.card':
      return '.card {\n  padding: 16px;\n  border-radius: 16px;\n  background: #fff3d9;\n}';
    case '.row':
      return '.row {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}';
    case 'button':
      return 'button {\n  padding: 12px 16px;\n  border: 0;\n  border-radius: 999px;\n}';
    default:
      return '.hero {\n  padding: 32px 20px;\n  background: linear-gradient(135deg, #ffd66b, #f1b248);\n}';
  }
}

export function EditorScreen({
  editorMode,
  htmlCode,
  cssCode,
  onChangeEditorMode,
  onChangeHtml,
  onChangeCss,
  onInsertSnippet,
}: EditorScreenProps) {
  const [selection, setSelection] = useState<SelectionRange>({ start: 0, end: 0 });
  const currentValue = editorMode === 'html' ? htmlCode : cssCode;
  const snippetLabels = editorMode === 'html' ? htmlSnippetLabels : cssSnippetLabels;
  const editorQuickActions = useMemo(
    () =>
      editorMode === 'html'
        ? [
            { label: '4 espaces', value: '    ' },
            { label: 'Ligne', value: '\n' },
            { label: '<div>', value: '<div>\n  \n</div>' },
            { label: 'class', value: ' class=""' },
            { label: '<!-- -->', value: '<!-- commentaire -->' },
          ]
        : [
            { label: '4 espaces', value: '    ' },
            { label: 'Ligne', value: '\n' },
            { label: '{ }', value: ' {\n  \n}' },
            { label: ';', value: ';' },
            { label: '/* */', value: '/* commentaire */' },
          ],
    [editorMode],
  );

  const applyValue = (nextValue: string) => {
    if (editorMode === 'html') {
      onChangeHtml(nextValue);
    } else {
      onChangeCss(nextValue);
    }
  };

  const handleInsertAtCursor = (insertedValue: string) => {
    const start = selection.start;
    const end = selection.end;
    const nextValue = currentValue.slice(0, start) + insertedValue + currentValue.slice(end);
    applyValue(nextValue);
    const nextCursor = start + insertedValue.length;
    setSelection({ start: nextCursor, end: nextCursor });
  };

  return (
    <View style={styles.sectionCard}>
      <View style={styles.segmentedRow}>
        <SegmentButton label='HTML' active={editorMode === 'html'} onPress={() => onChangeEditorMode('html')} />
        <SegmentButton label='CSS' active={editorMode === 'css'} onPress={() => onChangeEditorMode('css')} />
      </View>
      <Text style={styles.sectionTitle}>{editorMode === 'html' ? 'Editeur HTML' : 'Editeur CSS'}</Text>
      <Text style={styles.sectionSubtitle}>
        {editorMode === 'html'
          ? 'Ecrivez votre structure HTML. Apercu direct et insertion rapide au curseur sur mobile.'
          : 'Ajoutez les styles CSS avec des raccourcis pratiques pour aller plus vite sur telephone.'}
      </Text>
      <View style={styles.editorStatsRow}>
        <View style={styles.editorStatPill}>
          <Text style={styles.editorStatLabel}>Longueur</Text>
          <Text style={styles.editorStatValue}>{currentValue.length} car.</Text>
        </View>
        <View style={styles.editorStatPill}>
          <Text style={styles.editorStatLabel}>Lignes</Text>
          <Text style={styles.editorStatValue}>{currentValue.split('\n').length}</Text>
        </View>
      </View>
      <View style={styles.snippetBlock}>
        <Text style={styles.snippetTitle}>Edition rapide</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.snippetRow}>
          {editorQuickActions.map((action) => (
            <Pressable key={action.label} onPress={() => handleInsertAtCursor(action.value)} style={styles.editorActionChip}>
              <Text style={styles.editorActionChipText}>{action.label}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
      <View style={styles.snippetBlock}>
        <Text style={styles.snippetTitle}>Insertions rapides</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.snippetRow}>
          {snippetLabels.map((label) => (
            <Pressable
              key={label}
              onPress={() => onInsertSnippet(editorMode === 'html' ? getHtmlSnippet(label) : getCssSnippet(label))}
              style={styles.snippetChip}
            >
              <Text style={styles.snippetChipText}>{label}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
      <View style={styles.editorHintCard}>
        <Text style={styles.editorHintTitle}>{editorMode === 'html' ? 'Apercu en temps reel' : 'Styles appliques en direct'}</Text>
        <Text style={styles.editorHintText}>
          {editorMode === 'html'
            ? 'Le bouton 4 espaces remplace le Tab de la version web et insere le texte a la position du curseur.'
            : 'Utilisez 4 espaces, accolades et commentaires sans quitter le clavier mobile.'}
        </Text>
      </View>
      <TextInput
        multiline
        autoCapitalize='none'
        autoCorrect={false}
        spellCheck={false}
        textAlignVertical='top'
        value={currentValue}
        onChangeText={applyValue}
        onSelectionChange={(event) => setSelection(event.nativeEvent.selection)}
        selection={selection}
        style={styles.codeInput}
        placeholder={editorMode === 'html' ? 'Ecrivez votre code HTML...' : 'Ajoutez vos styles CSS...'}
      />
    </View>
  );
}
