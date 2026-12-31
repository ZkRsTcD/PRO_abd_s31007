-- Mały zestaw danych, którego wyniki można policzyć ręcznie. {HASH} podstawia conftest.py.
INSERT INTO Role VALUES (1, 'Brak dostepu'), (2, 'Administrator'), (3, 'Inzynier'), (4, 'Operator');

INSERT INTO Menu VALUES
    (1, 'LIVE STATUS', '/live-status'), (2, 'PRODUCTION', '/production'), (3, 'RECIPES', '/recipes'),
    (4, 'SETTINGS', '/settings'), (5, 'ALARMS', '/alarms'), (6, 'QUALITY', '/quality'),
    (7, 'STOPPAGE', '/stoppage'), (8, 'SCRAP', '/scrap');

INSERT INTO Menu_Role (Menu_id, Role_id) VALUES
    (1,2), (2,2), (3,2), (4,2), (5,2), (6,2), (7,2), (8,2),
    (1,3), (2,3), (3,3), (5,3), (6,3), (7,3), (8,3),
    (1,4);

SET IDENTITY_INSERT [User] ON;
INSERT INTO [User] (id, fname, sname, login, password_hash, role_id) VALUES
    (1, N'Anna',  N'Admin',    'admin',     '{HASH}', 2),
    (2, N'Ewa',   N'Inżynier', 'inzynier',  '{HASH}', 3),
    (3, N'Piotr', N'ProduktInż', 'produktinz',  '{HASH}', 4),
    (4, N'Nowy',  N'Pracownik','bezdostepu','{HASH}', 1);
SET IDENTITY_INSERT [User] OFF;

INSERT INTO Machine VALUES (1, 'M01'), (2, 'M02');
INSERT INTO Stops VALUES (1, N'Brak surowca'), (2, N'Awaria');
INSERT INTO Scrap VALUES (1, N'Pęknięcie'), (2, N'Wymiar');
INSERT INTO Alarms VALUES (1, N'Przegrzanie'), (2, N'Zator');

SET IDENTITY_INSERT Recipe ON;
INSERT INTO Recipe (id, Source, Machine_id, timestart, User_id, name, moves, distance, airFlow, airTemp, screwSpeed, rollerPress, water, carrSpeed, rotatSpeed, tempZone1, tempZone2, tempZone3, tempZone4, tempDie, stbExtrSpeed, stbScrwSpeed, stbAirFlow, stbAirTemp, carrRetDelBott, carrRetDelTop, carrAccDcc, diameterEmpt, diameterLoad, cuttBladeSpeed, cuttRotatSpeed, cuttFinishTime, cabAirTempSett, cabAirTempAlm, optCarbon, optCoreless, isActive) VALUES
    (1, 1, 1, '2026-11-01T07:00:00', 2, 'R-100', 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1),
    (2, 1, 2, '2026-11-02T07:00:00', 2, 'R-200', 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1);
SET IDENTITY_INSERT Recipe OFF;

INSERT INTO MachineWorkCycle
    (id, Machine_id, timestart, timework, timewait, User_id, worksorder, partnum, Recipe_id, quantity, Stops_id) VALUES
    (1, 1, '2026-11-01T08:00:00', 60,   0, 2, 'W1', 'P1', 1, 100, NULL),
    (2, 1, '2026-11-01T09:00:00', 60, 300, 2, 'W1', 'P1', 1, 100, 1),
    (3, 1, '2026-11-01T23:59:00', 60, 120, 3, 'W1', 'P1', 1, 100, 2),
    (4, 2, '2026-11-02T00:00:00', 60, 600, 3, 'W2', 'P2', 2,  50, 1),
    (5, 2, '2026-11-02T10:00:00', 60,   0, 3, 'W2', 'P2', 2,  50, NULL);

INSERT INTO ScrapRaport (id, MachineWorkCycles_id, timestart, User_id, quantity, Scrap_id) VALUES
    (1, 1, '2026-11-01T08:30:00', 2, 6, 1),
    (2, 1, '2026-11-01T08:40:00', 2, 4, 2),
    (3, 4, '2026-11-02T00:30:00', 3, 5, 1);

INSERT INTO QualityInspection
    (id, MachineWorkCycles_id, timestart, User_id, weight, diameter, c_length, c_diamet, n_brittle, n_fibrous, g_cut) VALUES
    (1, 1, '2026-11-01T08:10:00', 2, 500, 24, 1, 1, 1, 1, 1),
    (2, 4, '2026-11-02T00:10:00', 3, 480, 23, 1, 0, 1, 1, 1);
INSERT INTO SetupInspection VALUES (1, 1);

INSERT INTO AlarmRaport (id, Machine_id, timestart, User_id, Alarms_id) VALUES
    (1, 1, '2026-11-01T08:05:00', 2, 1),
    (2, 2, '2026-11-02T10:05:00', 3, 2);

INSERT INTO Visualization
    (id, machine_code, iOn, iTemp, iQi, iData, i1Cycle, iAlarm, iWork, stopTime, qtyLeft, progress,
     timeLeft, cycleTime, worksOrder, partNumber, recipe, operator, efficiency, iClean, iAss) VALUES
    (1, 'M01', 1,1,1,1,0,0,1, '00:00', 500, 50, '01:00', '00:60', 'W1', 'P1', 'R-100', N'Piotr Operator', 90, 0, 0),
    (2, 'M02', 1,1,1,1,0,1,0, '05:00', 100, 80, '00:20', '00:60', 'W2', 'P2', 'R-200', N'Piotr Operator', 70, 0, 0);
