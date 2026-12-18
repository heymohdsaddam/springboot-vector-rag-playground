# Spring AI RAG & Vector Embeddings Practice

A simple Java and Spring Boot project to practice turning text into numbers (embeddings), searching by meaning, and answering questions from your own documents using Google Gemini and Docker.

## Tools Used
* **Language:** Java 21 or newer
* **Framework:** Spring Boot & Spring AI
* **Database:** PostgreSQL with `pgvector` (running in Docker)
* **AI Model:** Google Gemini API
* **Build Tool:** Maven

## What I Am Practicing
- [ ] **Loading Files:** Reading PDF and text files into the app.
- [ ] **Splitting Text:** Breaking big files into smaller pieces so the AI can read them easily.
- [ ] **Creating Embeddings:** Turning text pieces into number lists (vectors) that store their meaning.
- [ ] **Smart Search:** Finding the best matching text pieces based on meaning instead of exact words.
- [ ] **Answering Questions (RAG):** Sending the matching text to Gemini so it answers questions accurately without guessing.

## Project Structure
```text
spring-ai-rag-lab/
├── docker-compose.yml          # Starts PostgreSQL with pgvector
├── pom.xml                     # Project dependencies
├── README.md                   # Project documentation
└── src/
    └── main/
        ├── java/com/example/raglab/
        │   ├── config/         # AI and VectorStore setup
        │   ├── ingestion/      # File reading and text splitting
        │   ├── retrieval/      # Similarity search logic
        │   └── rag/            # REST API controllers
        └── resources/
            ├── application.yml # Database and Gemini API config
            └── docs/           # Sample files for testing
```

## How to Run This Project

### 1. What You Need First
* **Java 21** or newer installed
* **Docker** installed and running
* A free API key from [Google AI Studio](https://google.com)

### 2. Start the Database
Open your terminal in the project folder and start the database container:
```bash
docker-compose up -d
```

### 3. Add Your Gemini API Key
Set your API key as an environment variable in your terminal:

**Mac / Linux:**
```bash
export GEMINI_API_KEY=your_api_key_here
```

**Windows (Command Prompt):**
```cmd
set GEMINI_API_KEY=your_api_key_here
```

**Windows (PowerShell):**
```powershell
\$env:GEMINI_API_KEY="your_api_key_here"
```

### 4. Start the App
Run the Spring Boot application:
```bash
./mvnw spring-boot:run
```

## Example Endpoints
* `POST /api/ingest` — Upload a file to save its text and meaning into the database.
* `GET /api/search?q=...` — Search your saved files by meaning.
* `GET /api/ask?q=...` — Ask a question and get an answer based on your uploaded files.
