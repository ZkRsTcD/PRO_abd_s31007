# SCADA Interface

System wspomagający produkcję filtrów. Frontend: React + TypeScript (Vite), backend: Python (FastAPI), baza: Microsoft SQL Server.

Frontend i backend działają w Dockerze. Baza danych póki co działa na komputerze, poza Dockerem.


Uruchomienie systemu:

* "docker compose up --build" w terminalu w folderze gdzie znajduje się plik docker-compose.yml
* Przygotowanie bazy danych (MSSQL): 

  * Host: localhost, Port: 1433, Użytkownik: sa, Hasło: (hasło z pliku .env)
  * Odtwórz bazę danych SCADAInterfaceDatabase z pliku SCADAInterfaceDatabase.bak. Baza aktualnie do pobrania pod tym linkiem: https://drive.google.com/file/d/1Y073Oz34uLJEV6tyTzvwfLZLEGPrvWIr/view?usp=sharing
* Prototyp działa póki co pod adresem http://localhost:5173 (backend działa na http://localhost:8080)
