# Offline AI Chat

**Version:** 1.0
**Date:** 09 Février 2026
**Auteur:** [Votre Nom] - Développeur Full-Stack, Kenitra, Maroc
**Inspiration:** GPT4All (chatbot AI local et privé)

## 1. Présentation Générale

### 1.1 Contexte
Application mobile offline permettant des conversations avec des modèles LLM (Large Language Models) exécutés directement sur l'appareil. Pas de cloud, pas de tracking, 100% privé.

### 1.2 Objectifs Principaux
- Fournir un assistant AI conversationnel local et rapide
- Supporter le téléchargement/switching de multiples modèles LLM
- Interface intuitive pour développeurs et utilisateurs techniques
- Performance optimisée sur smartphones mid-range
- Support multilingue (Français, Anglais, Arabe)

### 1.3 Problématique Résolue
- Accès à l'IA sans connexion internet (zones rurales Maroc)
- Confidentialité maximale (aucune donnée envoyée)
- Alternative gratuite aux services cloud payants

## 2. Public Cible

### 2.1 Profils Utilisateurs
| Persona            | Âge   | Besoins                             | Contexte                       |
|--------------------|-------|-------------------------------------|--------------------------------|
| Ali (Étudiant Dev) | 22    | Aide code offline, explications techniques | Software Engineering, DevOps/AI|
| Sara (Consultante) | 35    | Conversations sensibles privées     | Privacy consciente             |
| Technicien Terrain | 28-45 | Q&R techniques sans internet        | Maintenance, zones isolées     |

### 2.2 Contraintes Dispositifs
- **iOS:** iPhone 11+ (iOS 14+)
- **Android:** Mid-range 2022+ (Android 10+)
- **RAM minimum:** 4GB
- **Stockage:** 2GB disponible pour modèles

## 3. Spécifications Fonctionnelles

### 3.1 Fonctionnalités Prioritaires (MoSCoW)
| ID  | Fonctionnalité     | Priorité | Description                               |
|-----|--------------------|----------|-------------------------------------------|
| F01 | Interface Chat     | Must     | Conversation avec streaming des réponses    |
| F02 | Gestion Modèles    | Must     | Download, switch, delete modèles LLM      |
| F03 | Historique Chats   | Must     | Sauvegarde et reprise conversations       |
| F04 | Paramètres LLM     | Should   | Température, max tokens, système prompt   |
| F05 | Recherche Chats    | Should   | Recherche dans historique                 |
| F06 | Thème Dark/Light   | Must     | Mode automatique + manuel                 |
| F07 | Multilingue        | Must     | FR/EN/AR + auto-detect                    |
| F08 | Export Chat        | Could    | PDF/Markdown de conversation              |

### 3.2 Modèles LLM Supportés (MVP)
1. Llama 3.2 1B (Q4_K_M) - 650MB - Conversation générale
2. Phi-3 Mini 3.8B (Q4) - 2.3GB - Code/technique
3. Gemma 2 2B (Q4) - 1.4GB - Multilingue

### 3.3 Parcours Utilisateur
1. Splash Screen (3s) → Home
2. Home : [Nouveau Chat] [Historique] [Modèles] [Params]
3. Nouveau Chat → Sélection Modèle → Chat Interface
4. Chat : Input → Send → Streaming → Scroll auto
5. Swipe left → Delete Chat

## 4. Spécifications Techniques

### 4.1 Stack Technologique
- **Frontend:** Expo SDK 51 + React Native 0.75 + TypeScript
- **UI:** NativeWind (Tailwind) + Reanimated 3 + Gesture Handler 2
- **AI Core:** react-native-transformers (ONNX Runtime)
- **Stockage:**
  - Expo FileSystem (modèles)
  - AsyncStorage (préférences)
  - SQLite (historique chats)
- **Build:** Expo EAS Build (APK/IPA)
- **Tests:** Jest + Detox E2E

### 4.2 Architecture
```
📱 App (Expo)
├── 🧠 AI Engine (ONNX)
├── 💾 Local Storage
├── 🎨 UI Layer (NativeWind)
└── ⚙️ Settings Manager
```

### 4.3 Contraintes Performance
- **Temps premier token:** <3 secondes (mid-range)
- **Temps réponse complète:** <10 secondes (512 tokens)
- **Taille APK initiale:** <50MB
- **Modèles:** <3GB max par modèle

## 5. Design & UX

### 5.1 Charte Graphique
- **Couleurs:**
  - Primary: `#1E40AF` (Bleu pro)
  - Secondary: `#10B981` (Vert succès)
  - Background: `#0F172A` / `#F8FAFC`
  - Text: `#1E293B` / `#64748B`
- **Typographie:**
  - iOS: SF Pro
  - Android: Roboto
  - Taille: 16px base (1rem)

### 5.2 Écrans Principaux
1. HomeScreen: Grid 2x2 (Chat, History, Models, Settings)
2. ChatScreen: Messages + Input fixe bottom
3. ModelsScreen: Liste + Progress download
4. HistoryScreen: Liste chats + Recherche
5. SettingsScreen: Sections accordéon

## 6. Planning de Développement

### 6.1 Phases (4-6 Semaines Solo Dev)
| Semaine | Phase               | Livrables                     |
|---------|---------------------|-------------------------------|
| 1       | Setup + UI Base     | Home + Chat UI fonctionnel    |
| 2       | AI Core             | 1 modèle fonctionnel          |
| 3       | Multi-modèles       | Download + switch             |
| 4       | Historique + Settings | Stockage + params             |
| 5       | Polish + Tests      | E2E + perf tests              |
| 6       | Build + Docs        | APK/IPA + README              |

### 6.2 Méthodologie
- **Git Flow:** `feature/*` → `develop` → `main`
- **CI/CD:** GitHub Actions (lint + tests)
- **Daily commits + Weekly démos**

## 7. Livrables

### 7.1 Produits Finis
- [ ] Code source: GitHub repo public
- [ ] APK de test: Android mid-range
- [ ] IPA de test: iOS (via TestFlight)
- [ ] Documentation: README + Wiki
- [ ] Modèles compatibles: Liste vérifiée
- [ ] Vidéo démo: 2min LinkedIn

### 7.2 Documentation
1. README.md: Installation + usage
2. MODELS.md: Modèles recommandés
3. SETUP.md: Environnement dev
4. TROUBLESHOOTING.md: Debugging

## 8. Budget & Coûts
- **Coûts développement:** 0€ (Open Source)
- **Coûts Expo:**
  - EAS Build: Gratuit (hobby)
  - Expo Go: Gratuit
- **Stockage modèles:**
  - HuggingFace: Gratuit
  - App: Local device only

## 9. Maintenance & Évolutions

### 9.1 Version 1.1 (3 mois)
- Voice input/output
- RAG local (upload PDF)
- Thèmes personnalisés
- Backup crypté
