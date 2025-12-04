# Sample Markdown Document

## Introduction

This is a sample Markdown document to test the translation functionality. It contains various Markdown elements to ensure proper formatting is maintained during translation.

## Features

### Lists

Here's an unordered list:

-   First item
-   Second item
-   Third item with **bold text**
-   Fourth item with _italic text_

And an ordered list:

1. Step one
2. Step two
3. Step three

### Code Blocks

Inline code: `const greeting = "Hello, World!"`

Code block:

```javascript
function translateDocument(content) {
    const chunks = content.split("\n\n");
    return chunks.map((chunk) => translate(chunk));
}
```

### Blockquotes

> This is a blockquote. It should be preserved in the translation with proper formatting.
>
> Multiple paragraphs are supported.

### Links and Images

Here's a [link to Google](https://www.google.com).

### Tables

| Feature     | Status  | Priority |
| ----------- | ------- | -------- |
| Translation | ✅ Done | High     |
| UI Design   | ✅ Done | High     |
| Export      | ✅ Done | Medium   |

## Conclusion

This document demonstrates various Markdown features that should be properly handled during the translation process. The translator should maintain all formatting while translating the text content.
