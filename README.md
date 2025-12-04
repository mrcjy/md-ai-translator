# Markdown Translator

A beautiful web application for AI-powered Markdown document translation with side-by-side comparison view.

## Features

✨ **Side-by-Side Translation View** - Original content on the left, translated content on the right

🎨 **Modern UI** - Built with Ant Design Vue and UnoCSS for a premium look and feel

🤖 **AI-Powered** - Uses OpenAI-compatible APIs for high-quality translation

⚙️ **Fully Customizable**

-   API Endpoint
-   API Key
-   Model Selection
-   System Prompt
-   Translation Prompt
-   Max Requests Per Second
-   Max Paragraphs Per Request

📥 **Easy File Handling** - Drag & drop or click to upload Markdown files

💾 **Download Results** - Export translated documents with one click

🔄 **Real-time Progress** - Visual progress bar during translation

## Tech Stack

-   **Vue 3** - Progressive JavaScript framework
-   **TypeScript** - Type-safe development
-   **Ant Design Vue** - Enterprise-class UI components
-   **UnoCSS** - Instant on-demand atomic CSS engine
-   **Pinia** - State management with persistence
-   **VueUse** - Collection of essential Vue composition utilities
-   **Markdown-it** - Markdown parser for rendering

## Getting Started

### Prerequisites

-   Node.js 16+
-   npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start dev server
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build

```bash
# Build for production
npm run build
```

## Usage

1. **Configure Settings**

    - Click the settings button (⚙️) in the bottom-right corner
    - Enter your API endpoint (e.g., `https://api.openai.com/v1/chat/completions`)
    - Add your API key
    - Select your preferred model (e.g., `gpt-3.5-turbo`, `gpt-4`)
    - Customize the system prompt if needed
    - Adjust performance settings (requests per second, paragraphs per request)

2. **Upload Document**

    - Drag and drop a `.md` file onto the upload area, or
    - Click to browse and select a file

3. **Translate**

    - Click "Start Translation" button
    - Watch the progress bar as translation proceeds
    - View real-time results in the right panel

4. **Download**
    - Once translation is complete, click "Download Translation"
    - The translated file will be saved with `_translated.md` suffix

## Configuration

All settings are stored in browser localStorage and persist across sessions:

-   **API Endpoint**: The URL of your OpenAI-compatible API
-   **API Key**: Your authentication key
-   **Model**: The AI model to use for translation
-   **System Prompt**: Instructions for the AI on how to translate
-   **Max Requests Per Second**: Rate limiting to avoid API throttling
-   **Max Paragraphs Per Request**: Batch size for translation chunks

## Default Settings

```typescript
{
  apiEndpoint: 'https://api.openai.com/v1/chat/completions',
  model: 'gpt-3.5-turbo',
  systemPrompt: 'You are a professional translator. Translate the following Markdown content to Chinese. Maintain the original Markdown format, structure, and links. Do not translate code blocks.',
  maxRequestsPerSecond: 2,
  maxParagraphsPerRequest: 10
}
```

## API Compatibility

This application works with any OpenAI-compatible API, including:

-   OpenAI GPT-3.5/GPT-4
-   Azure OpenAI
-   Local LLMs with OpenAI-compatible endpoints
-   Other third-party providers

## Project Structure

```
md-translate/
├── src/
│   ├── components/
│   │   ├── TranslatorView.vue    # Main translation interface
│   │   └── SettingsDrawer.vue    # Settings panel
│   ├── composables/
│   │   └── useTranslator.ts      # Translation logic & queue management
│   ├── stores/
│   │   └── settings.ts           # Pinia store for settings
│   ├── App.vue                   # Root component
│   ├── main.ts                   # Application entry
│   └── style.css                 # Global styles
├── uno.config.ts                 # UnoCSS configuration
├── vite.config.ts                # Vite configuration
└── package.json
```

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
