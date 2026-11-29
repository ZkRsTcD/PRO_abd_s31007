export type Language = 'pl' | 'en';

export const translations = {
    pl: {
        sidebar: {
            livestatus: 'STATUS MASZYN',
            production: 'PRODUKCJA',
            stoppage: 'POSTOJE',
            scrap: 'BRAKI',
            quality: 'JAKOŚĆ',
            recipes: 'RECEPTURY',
            alarms: 'ALARMY',
            settings: 'USTAWIENIA'
        },
        common: {
            search: 'Szukaj',
            loadingDataBase: 'Trwa pobieranie danych z bazy...',
            conError: 'Błąd połączenia',
            noResults: 'Brak wyników',
            loading: 'Ładowanie...',

        },

        production: {

        },

        settings: {
            header: 'Ustawienia',
            userRoleLabel: 'UWAGA: Przypisując konto do wybranej roli nadpisujesz jego dotychczasowe przypisanie do jakiejkolwiek roli.',
            submitRoleLabel: 'Przycisk "Zatwierdź zmiany" pojawiający się na dole ekranu wpływa wyłącznie na wybraną rolę.',
            userTable: {
                name: 'Nazwisko',
                password: 'Hasło'
            },
            roleTable: {
                description: 'Opis',
                numberOfUsers: 'Przypisani'
            },
            newUserPanel: {
                fnamePlaceholder: 'Imię',
                snamePlaceholder: 'Nazwisko',
                passwordPlaceholder: 'Hasło',
                newUserButton: 'Stwórz nowe konto użytkownika'
            },
            passwordChange: {
                newPasswordField: 'Wpisz nowe hasło',
                newPasswordSecondField: 'Wpisz ponownie nowe hasło',
                submitPasswordChange: 'Zmień swoje hasło'
            },
            submitButton: 'Zatwierdź zmiany',
            loadingUsers: 'Trwa pobieranie danych o użytkownikach z bazy...',
            loadingRoles: 'Trwa pobieranie danych o rolach z bazy...',
            loadingMenu: 'Trwa pobieranie danych o menu z bazy...',
        },

    },
    en: {
        sidebar: {
            livestatus: 'LIVE STATUS',
            production: 'PRODUCTION',
            stoppage: 'STOPPAGE',
            scrap: 'SCRAP',
            quality: 'QUALITY',
            recipes: 'RECIPES',
            alarms: 'ALARMS',
            settings: 'SETTINGS'
        },
        common: {
            search: 'Search',
            loadingDataBase: 'Loading data from the database...',
            conError: 'Connection error',
            noResults: 'No results',
            loading: 'Loading...',
            
        },

        settings: {
            header: 'Settings',
            userRoleLabel: 'NOTE: By assigning an account to a selected role, you overwrite its existing assignment to any other roles.',
            submitRoleLabel: 'The "Submit Changes" button that appears at the bottom of the screen only affects the selected role.',
            userTable: {
                name: 'Name',
                password: 'Password'
            },
            roleTable: {
                description: 'Description',
                numberOfUsers: 'Users'
            },
            newUserPanel: {
                fnamePlaceholder: 'Name',
                snamePlaceholder: 'Surname',
                passwordPlaceholder: 'Password',
                newUserButton: 'Create new user account'
            },
            passwordChange: {
                newPasswordField: 'New password',
                newPasswordSecondField: 'Repeat new password',
                submitPasswordChange: 'Change your password'
            },
            submitButton: 'Submit Changes',
            loadingUsers: 'Trwa pobieranie danych o użytkownikach z bazy...',
            loadingRoles: 'Trwa pobieranie danych o rolach z bazy...',
            loadingMenu: 'Trwa pobieranie danych o menu z bazy...',
        },

    }
} as const;

export type Translations = typeof translations.pl;
