# SkillGap Backend

This is the backend for the SkillGap application, built with FastAPI and MongoDB.

## Prerequisites

- Python 3.8+
- MongoDB installed and running locally on default port (27017)

## Setup

1.  **Create a virtual environment:**

    ```bash
    python -m venv venv
    ```

2.  **Activate the virtual environment:**

    -   Windows:
        ```bash
        venv\Scripts\activate
        ```
    -   macOS/Linux:
        ```bash
        source venv/bin/activate
        ```

3.  **Install dependencies:**

    ```bash
    pip install -r requirements.txt
    ```

4.  **Environment Variables:**

    The application uses default settings suitable for local development.
    You can customize them by creating a `.env` file in the `backend` directory (see `app/config.py` for available options).

## Running the Application

You can run the application using the provided run script:

```bash
python run.py
```

Or directly with uvicorn:

```bash
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`.
The interactive API docs will be at `http://localhost:8000/docs`.

## Project Structure

-   `app/`: Main application package
    -   `main.py`: Application entry point
    -   `config.py`: Configuration settings
    -   `database.py`: MongoDB connection logic
    -   `models/`: Database models
    -   `routers/`: API route handlers
    -   `schemas/`: Pydantic schemas for request/response validation
-   `run.py`: Script to run the application
-   `requirements.txt`: Python dependencies