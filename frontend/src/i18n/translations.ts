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
            logout: 'Wyloguj się',
            commonError: 'Wystąpił błąd',
            allMachines: 'Wszystkie MASZYNY',
            allOperators: "Wszyscy OPERATORZY",
            allWorksNo: 'Wszystkie WORKS NO',
            allPartNo: 'Wszystkie PART NO',
            enterText: 'Wpisz tekst',
            showReport: 'Pokaż Raport',
            noPermissions: 'Brak uprawnień'
        },

        loginScreen: {
            header: 'Logowanie',
            login: 'Wpisz login',
            password: 'Wpisz hasło',
            button: 'Zaloguj'
        },

        liveStatus: {
            header: 'Status Maszyn',
            lastUpdate: 'Ostatnia aktualizacja stanu maszyn'
        },
        production: {
            header: 'Produkcja',
            machine: 'Maszyna',
            date: 'Data',
            recipe: 'Receptura',
            qty: 'Ilość',
            workTime: 'Czas pracy',
            breakTime: 'Czas postoju', 
        },
        stoppage: {
            header: 'Postoje',
            machine: 'Maszyna',
            date: 'Data',
            breakTime: 'Czas postoju',
            stopReason: 'Opis postoju',
            reportPanel: {
                noData: 'Brak danych dla wybranych filtrów',
                totalTime: 'Łączny czas',
                quantity: 'Ilość',
                reason: 'Opis Postoju',
                machine: 'Maszyna',
                groupBy: 'Grupuj po'
            }
        },
        scrap: {
            header: 'Braki',
            machine: 'Maszyna',
            date: 'Data',
            numberOfProduced: 'Wyprodukowane',
            numberOfScrap: 'Braki',
            scrapReason: 'Opis braku',
            reportPanel: {
                noData: 'Brak danych dla wybranych filtrów',
                scrapQuantity: 'Ilość braków',
                producedQuantity: 'Ilość wyprodukowanych',
                reason: 'Opis Postoju',
                machine: 'Maszyna',
                percentPerTotal: '% z całości',
                percentPerOperator: '% braków dla operatora',
                percentPerMachine: '% braków dla maszyny',
                groupBy: 'Grupuj po'
            }
        },
        quality: {
            header: 'Jakość',
            machine: 'Maszyna',
            date: 'Data',
            qty: 'Ilość',
            weight: 'Waga', 
            diameter: 'Średnica',
            detailsButton: 'NIE OK',
            closeButton: 'Zamknij'
        },
        recipes: {
            header: 'Receptury',
            machine: 'Maszyna',
            date: 'Data Modyfikacji',
            name: 'Nazwa Receptury',
            details: 'Szczegóły',
            disabled: '[NIEAKTYWNA]',
            note: 'UWAGA: Nazwa Receptury musi być unikatowa dla maszyny, której dotyczy',
            recipeDetails: {
                updateButton: 'Zapisz zmiany',
                duplicateButton: 'Skopiuj recepturę',
                deleteButton: 'Dezaktywuj recepturę',
                closeButton: 'Zamknij',
                modifiedBy: 'ZMODYFIKOWANE PRZEZ',
                loadingDetails: 'Ładowanie danych receptury...',
                enterNameForNewRecipe: 'Wpisz nazwę nowej receptury'
            }
        },
        alarms: {
            header: 'Alarmy',
            machine: 'Maszyna',
            date: 'Data Wystąpienia',
            description: 'Opis Alarmu'
        },

        settings: {
            header: 'Ustawienia',
            userRoleLabel: 'UWAGA: Przypisując konto do wybranej roli nadpisujesz jego dotychczasowe przypisanie do jakiejkolwiek roli.',
            submitRoleLabel: 'Przycisk "Zatwierdź zmiany" pojawiający się na dole ekranu wpływa wyłącznie na wybraną rolę.',
            userTable: {
                name: 'Nazwisko',
                password: 'Hasło',
                changePasswordButton: 'Zmień hasło',
                changeUserDataButton: 'Edytuj dane',
                changeUserPwdLabel: 'Zmień hasło użytkownika',
                changeUserDataLabel: 'Zmień dane użytkownika'
            },
            roleTable: {
                description: 'Opis',
                numberOfUsers: 'Przypisani',
                changeName: 'Zmień opis',
                changeDscError: 'Wystąpił błąd przy zmianie opisu roli',
                toShort: 'Wprowadzony nowy opis dla roli jest za krótki'
            },
            newUserPanel: {
                fnamePlaceholder: 'Imię',
                snamePlaceholder: 'Nazwisko',
                passwordPlaceholder: 'Hasło',
                newUserButton: 'Stwórz nowe konto użytkownika'
            },
            passwordChange: {
                currentPasswordField: 'Wpisz swoje aktualne hasło',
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
            logout: 'Log out',
            commonError: 'Error has occured',
            allMachines: 'All MACHINES',
            allOperators: "All OPERATORS",
            allWorksNo: 'All WORKS NO',
            allPartNo: 'All PART NO',
            enterText: 'Enter text',
            showReport: 'Show Report',
            noPermissions: 'No permissions'
        },

        loginScreen: {
            header: 'Login',
            login: 'Enter login',
            password: 'Enter password',
            button: 'Log in'
        },

        liveStatus: {
            header: 'Live Status',
            lastUpdate: 'Last update of live status'
        },
        production: {
            header: 'Production',
            machine: 'Machine',
            date: 'Date',
            recipe: 'Recipe',
            qty: 'Quantity',
            workTime: 'Work Time',
            breakTime: 'Break Time', 
        },
        stoppage: {
            header: 'Stoppage',
            machine: 'Machine',
            date: 'Date',
            breakTime: 'Break Time',
            stopReason: 'Stop Reason',
            reportPanel: {
                noData: 'No data for selected filters',
                totalTime: 'Total time',
                quantity: 'Quantity',
                reason: 'Stop Reason',
                machine: 'Machine',
                groupBy: 'Group by'
            }
        },
        scrap: {
            header: 'Scrap',
            machine: 'Machine',
            date: 'Date',
            numberOfProduced: 'Produced',
            numberOfScrap: 'Scrap',
            scrapReason: 'Scrap reason',
            reportPanel: {
                noData: 'No data for selected filters',
                scrapQuantity: 'Scrap quantity',
                producedQuantity: 'Produced quantity',
                reason: 'Scrap reason',
                machine: 'Machine',
                percentPerTotal: '% per total',
                percentPerOperator: '% of scrap per operator',
                percentPerMachine: '% of scrap per machine',
                groupBy: 'Group by'
            }
        },
        quality: {
            header: 'Quality',
            machine: 'Machine',
            date: 'Date',
            qty: 'Quantity',
            weight: 'Weight', 
            diameter: 'Diameter',
            detailsButton: 'NOT OK',
            closeButton: 'Close'
        },
        recipes: {
            header: 'Recipes',
            machine: 'Machine',
            date: 'Modification Date',
            name: 'Recipe Name',
            details: 'Details',
            disabled: '[DISABLED]',
            note: 'NOTE: The Recipe name must be unique for the machine to which it applies',
            recipeDetails: {
                updateButton: 'Save changes',
                duplicateButton: 'Duplicate recipe',
                deleteButton: 'Disable recipe',
                closeButton: 'Close',
                modifiedBy: 'MODIFIED BY',
                loadingDetails: 'Loading recipe details...',
                enterNameForNewRecipe: 'Enter name for new recipe'
            }
        },
        alarms: {
            header: 'Alarms',
            machine: 'Machine',
            date: 'Occurrence Date',
            description: 'Alarm Description'
        },

        settings: {
            header: 'Settings',
            userRoleLabel: 'NOTE: By assigning an account to a selected role, you overwrite its existing assignment to any other roles.',
            submitRoleLabel: 'The "Submit Changes" button that appears at the bottom of the screen only affects the selected role.',
            userTable: {
                name: 'Name',
                password: 'Password',
                changePasswordButton: 'Change password',
                changeUserDataButton: 'Edit data',
                changeUserPwdLabel: 'Change password of',
                changeUserDataLabel: 'Change data of'
            },
            roleTable: {
                description: 'Description',
                numberOfUsers: 'Users',
                changeName: 'Change description',
                changeDscError: 'An error while changing description has occured',
                toShort: 'Entered description is too short'
            },
            newUserPanel: {
                fnamePlaceholder: 'Name',
                snamePlaceholder: 'Surname',
                passwordPlaceholder: 'Password',
                newUserButton: 'Create new user account'
            },
            passwordChange: {
                currentPasswordField: 'Enter your current password',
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

type DeepString<T> = T extends string 
    ? string : T extends readonly (infer U)[] 
        ? DeepString<U>[] : T extends Record<string, unknown>
            ? { [K in keyof T]: DeepString<T[K]> } : T;

export type Translations = DeepString<typeof translations.pl>;
