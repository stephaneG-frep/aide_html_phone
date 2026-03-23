import { useEffect, useMemo, useState } from 'react';
import { Alert, ScrollView, Share, StatusBar, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';
import { ActionButton, NavButton } from './src/components/Buttons';
import { AppHeader } from './src/components/AppHeader';
import { cssCategories, cssProperties } from './src/data/cssReference';
import { htmlCategories, htmlTags } from './src/data/htmlReference';
import { EditorScreen } from './src/screens/EditorScreen';
import { PreviewScreen } from './src/screens/PreviewScreen';
import { ReferenceScreen } from './src/screens/ReferenceScreen';
import { TemplatesScreen } from './src/screens/TemplatesScreen';
import { ValidationScreen } from './src/screens/ValidationScreen';
import { styles } from './src/theme/styles';
import { EditorMode, ReferenceMode, Screen } from './src/types/app';
import { buildExportDocument, buildPreviewDocument, defaultCss, defaultHtml, formatHtml, getValidationMessages } from './src/utils/html';

const STORAGE_HTML = 'aide-html-phone/html';
const STORAGE_CSS = 'aide-html-phone/css';
const STORAGE_READY = 'aide-html-phone/ready';

export default function App() {
  const [screen, setScreen] = useState<Screen>('editor');
  const [editorMode, setEditorMode] = useState<EditorMode>('html');
  const [referenceMode, setReferenceMode] = useState<ReferenceMode>('html');
  const [htmlCode, setHtmlCode] = useState(defaultHtml);
  const [cssCode, setCssCode] = useState(defaultCss);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadSavedValues() {
      try {
        const [savedHtml, savedCss] = await Promise.all([
          AsyncStorage.getItem(STORAGE_HTML),
          AsyncStorage.getItem(STORAGE_CSS),
        ]);

        if (!active) {
          return;
        }

        if (savedHtml) {
          setHtmlCode(savedHtml);
        }
        if (savedCss) {
          setCssCode(savedCss);
        }
      } catch {
        Alert.alert('Sauvegarde', 'Impossible de charger la sauvegarde locale.');
      } finally {
        if (active) {
          setStorageReady(true);
        }
      }
    }

    loadSavedValues();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!storageReady) {
      return;
    }

    AsyncStorage.setItem(STORAGE_HTML, htmlCode).catch(() => {
      Alert.alert('Sauvegarde', 'Impossible d enregistrer le HTML.');
    });
  }, [htmlCode, storageReady]);

  useEffect(() => {
    if (!storageReady) {
      return;
    }

    AsyncStorage.setItem(STORAGE_CSS, cssCode).catch(() => {
      Alert.alert('Sauvegarde', 'Impossible d enregistrer le CSS.');
    });
  }, [cssCode, storageReady]);

  useEffect(() => {
    if (storageReady) {
      AsyncStorage.setItem(STORAGE_READY, 'true').catch(() => undefined);
    }
  }, [storageReady]);

  useEffect(() => {
    setSelectedCategory('Tous');
  }, [referenceMode]);

  const previewHtml = useMemo(() => buildPreviewDocument(htmlCode, cssCode), [htmlCode, cssCode]);
  const validationMessages = useMemo(() => getValidationMessages(htmlCode, cssCode), [htmlCode, cssCode]);

  const categories = referenceMode === 'html' ? htmlCategories : cssCategories;
  const referenceItems = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const source = referenceMode === 'html' ? htmlTags : cssProperties;

    return source.filter((item) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.description.toLowerCase().includes(normalizedSearch);
      const matchesCategory = selectedCategory === 'Tous' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [referenceMode, search, selectedCategory]);

  const handleCopyCurrent = async () => {
    const value = editorMode === 'html' ? htmlCode : cssCode;
    await Clipboard.setStringAsync(value);
    Alert.alert('Copie', `${editorMode.toUpperCase()} copie dans le presse-papiers.`);
  };

  const handleInsertHtml = (code: string) => {
    const bodyCloseIndex = htmlCode.lastIndexOf('</body>');
    const newCode =
      bodyCloseIndex !== -1
        ? `${htmlCode.slice(0, bodyCloseIndex)}\n    ${code}\n${htmlCode.slice(bodyCloseIndex)}`
        : `${htmlCode}\n${code}`;

    setHtmlCode(newCode);
    setEditorMode('html');
    setScreen('editor');
    Alert.alert('Reference HTML', 'Exemple insere dans l editeur HTML.');
  };

  const handleInsertEditorSnippet = (snippet: string) => {
    if (editorMode === 'html') {
      handleInsertHtml(snippet);
      return;
    }

    const newCss = cssCode.trim().length === 0 ? snippet : `${cssCode}\n\n${snippet}`;
    setCssCode(newCss);
    Alert.alert('Editeur CSS', 'Bloc CSS ajoute dans l editeur.');
  };

  const handleCopyReference = async (example: string) => {
    await Clipboard.setStringAsync(example);
    Alert.alert('Reference CSS', 'Exemple copie.');
  };

  const handleFormatHtml = () => {
    try {
      setHtmlCode(formatHtml(htmlCode));
      Alert.alert('HTML', 'Le code a ete reformate.');
    } catch {
      Alert.alert('HTML', 'Le formatage a echoue.');
    }
  };

  const handleReset = () => {
    Alert.alert('Reinitialiser', 'Voulez-vous effacer le HTML et le CSS sauvegardes ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Reinitialiser',
        style: 'destructive',
        onPress: async () => {
          setHtmlCode(defaultHtml);
          setCssCode(defaultCss);
          await Promise.all([
            AsyncStorage.removeItem(STORAGE_HTML),
            AsyncStorage.removeItem(STORAGE_CSS),
            AsyncStorage.removeItem(STORAGE_READY),
          ]);
        },
      },
    ]);
  };

  const handleUseTemplate = (code: string) => {
    setHtmlCode(code);
    setEditorMode('html');
    setScreen('editor');
    Alert.alert('Modele', 'Le modele a ete charge dans l editeur.');
  };

  const handleShareHtml = async () => {
    await Share.share({
      title: 'index.html',
      message: buildExportDocument(htmlCode, cssCode),
    });
  };

  const renderToolbar = () => (
    <View style={styles.toolbarCard}>
      <View style={styles.toolbarTitleRow}>
        <Text style={styles.toolbarTitle}>Actions rapides</Text>
        <View style={styles.storageBadge}>
          <Text style={styles.storageBadgeText}>{storageReady ? 'Sauvegarde auto activee' : 'Chargement...'}</Text>
        </View>
      </View>
      <Text style={styles.toolbarCaption}>Copiez, reformatez ou exportez votre travail sans quitter l ecran en cours.</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.toolbar}>
        <ActionButton label={`Copier ${editorMode.toUpperCase()}`} onPress={handleCopyCurrent} />
        <ActionButton label='Formater HTML' onPress={handleFormatHtml} />
        <ActionButton label='Exporter HTML' onPress={handleShareHtml} />
        <ActionButton label='Reinitialiser' onPress={handleReset} destructive />
      </ScrollView>
    </View>
  );

  const renderScrollableScreen = (content: React.ReactNode) => (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {renderToolbar()}
      {content}
    </ScrollView>
  );

  const renderFixedScreen = (content: React.ReactNode) => (
    <View style={styles.screenContent}>
      <View style={styles.contentHeader}>{renderToolbar()}</View>
      <View style={styles.contentBody}>{content}</View>
    </View>
  );

  const renderScreen = () => {
    switch (screen) {
      case 'editor':
        return renderScrollableScreen(
          <EditorScreen
            editorMode={editorMode}
            htmlCode={htmlCode}
            cssCode={cssCode}
            onChangeEditorMode={setEditorMode}
            onChangeHtml={setHtmlCode}
            onChangeCss={setCssCode}
            onInsertSnippet={handleInsertEditorSnippet}
          />,
        );
      case 'preview':
        return renderScrollableScreen(<PreviewScreen previewHtml={previewHtml} />);
      case 'reference':
        return renderFixedScreen(
          <ReferenceScreen
            referenceMode={referenceMode}
            search={search}
            selectedCategory={selectedCategory}
            categories={categories}
            referenceItems={referenceItems}
            onChangeReferenceMode={setReferenceMode}
            onChangeSearch={setSearch}
            onSelectCategory={setSelectedCategory}
            onInsertHtml={handleInsertHtml}
            onCopyCss={handleCopyReference}
          />,
        );
      case 'templates':
        return renderFixedScreen(<TemplatesScreen onUseTemplate={handleUseTemplate} />);
      case 'validation':
        return renderFixedScreen(<ValidationScreen messages={validationMessages} />);
    }
  };

  return (
    <View style={styles.appShell}>
      <StatusBar barStyle='dark-content' backgroundColor='#f6e4b6' />
      <AppHeader />
      <View style={styles.appMain}>
        {renderScreen()}
        <View style={styles.bottomNav}>
          <NavButton label='Editer' active={screen === 'editor'} onPress={() => setScreen('editor')} />
          <NavButton label='Voir' active={screen === 'preview'} onPress={() => setScreen('preview')} />
          <NavButton label='Aide' active={screen === 'reference'} onPress={() => setScreen('reference')} />
          <NavButton label='Modeles' active={screen === 'templates'} onPress={() => setScreen('templates')} />
          <NavButton label='Check' active={screen === 'validation'} onPress={() => setScreen('validation')} />
        </View>
      </View>
    </View>
  );
}
