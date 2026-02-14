# Email Writer Assistant

## Overview

  Email Writer Assistant is a Chrome extension that helps users compose and reply to emails directly inside Gmail using AI.  
  It integrates seamlessly with Gmail and uses a locally running AI model via Ollama to generate human-like email responses.

## Features

  - AI-generated email replies inside Gmail
  - One-click reply generation
  - Local AI processing using Ollama
  - Chrome extension with popup UI
  - Clean and minimal user experience

## How It Works (Flow)

  1. User opens Gmail
  2. The extension injects an AI Reply button into the Gmail compose/reply UI
  3. User clicks the AI button
  4. Email content is extracted from Gmail
  5. Data is sent to a local backend API
  6. Backend uses Ollama to generate an email reply
  7. The generated reply is inserted back into Gmail

## Project Structure

```text
    email-writer-extension/
    │
    ├── icons/              # Extension icons
    ├── popup.html          # Extension popup UI
    ├── popup.css           # Popup styling
    ├── content.js          # Gmail DOM injection & logic
    ├── manifest.json       # Chrome extension configuration
    └── README.md
```


### 5️⃣ Tech Stack (clear separation)

    ```md
    ## Tech Stack
    
    ### Frontend
    - HTML
    - CSS
    - JavaScript
    - Chrome Extensions API (Manifest v3)
    
    ### Backend
    - Java (Spring Boot)
    - REST API
    - Ollama (Local LLM runtime)
    
    ### AI
    - Ollama (local language model)


## Privacy & Security

  - No email data is sent to third-party servers
  - AI processing runs locally using Ollama
  - User data remains on the local machine
  

## Author

  Akshat Jain  
  Computer Science Engineer | AI & Web Developer
