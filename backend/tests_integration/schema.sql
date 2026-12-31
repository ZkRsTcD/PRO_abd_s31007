CREATE TABLE AlarmRaport (
    id int  NOT NULL,
    Machine_id smallint  NOT NULL,
    timestart datetime  NOT NULL,
    User_id int  NOT NULL,
    Alarms_id smallint  NOT NULL,
    CONSTRAINT AlarmRaport_pk PRIMARY KEY  (id)
);

CREATE TABLE Alarms (
    id smallint  NOT NULL,
    reason varchar(50)  NOT NULL,
    CONSTRAINT Alarms_pk PRIMARY KEY  (id)
);

CREATE TABLE Machine (
    id smallint  NOT NULL,
    machine_code varchar(5)  NOT NULL,
    CONSTRAINT Machine_pk PRIMARY KEY  (id)
);

CREATE TABLE MachineWorkCycle (
    id bigint  NOT NULL,
    Machine_id smallint  NOT NULL,
    timestart datetime  NOT NULL,
    timework smallint  NOT NULL,
    timewait smallint  NOT NULL,
    User_id int  NOT NULL,
    worksorder varchar(40)  NOT NULL,
    partnum varchar(40)  NOT NULL,
    Recipe_id int  NOT NULL,
    quantity smallint  NOT NULL,
    Stops_id smallint  NULL,
    CONSTRAINT MachineWorkCycle_pk PRIMARY KEY  (id)
);

CREATE TABLE Menu (
    id int  NOT NULL,
    title varchar(30)  NOT NULL,
    page_address varchar(200)  NOT NULL,
    CONSTRAINT Menu_pk PRIMARY KEY  (id)
);

CREATE TABLE Menu_Role (
    Menu_id int  NOT NULL,
    Role_id int  NOT NULL,
    CONSTRAINT Menu_Role_pk PRIMARY KEY  (Role_id,Menu_id)
);

CREATE TABLE QualityInspection (
    id bigint  NOT NULL,
    MachineWorkCycles_id bigint  NOT NULL,
    timestart datetime  NOT NULL,
    User_id int  NOT NULL,
    weight int  NOT NULL,
    diameter int  NOT NULL,
    c_length bit  NOT NULL,
    c_diamet bit  NOT NULL,
    n_brittle bit  NOT NULL,
    n_fibrous bit  NOT NULL,
    g_cut bit  NOT NULL,
    CONSTRAINT QualityInspection_pk PRIMARY KEY  (id)
);

CREATE TABLE Recipe (
    id int IDENTITY(1,1) NOT NULL,
    Source tinyint  NOT NULL,
    Machine_id smallint  NOT NULL,
    timestart datetime  NOT NULL,
    User_id int  NOT NULL,
    name varchar(30)  NOT NULL,
    moves int  NOT NULL,
    distance int  NOT NULL,
    airFlow int  NOT NULL,
    airTemp int  NOT NULL,
    screwSpeed int  NOT NULL,
    rollerPress int  NOT NULL,
    water int  NOT NULL,
    carrSpeed int  NOT NULL,
    rotatSpeed int  NOT NULL,
    tempZone1 int  NOT NULL,
    tempZone2 int  NOT NULL,
    tempZone3 int  NOT NULL,
    tempZone4 int  NOT NULL,
    tempDie int  NOT NULL,
    stbExtrSpeed int  NOT NULL,
    stbScrwSpeed int  NOT NULL,
    stbAirFlow int  NOT NULL,
    stbAirTemp int  NOT NULL,
    carrRetDelBott int  NOT NULL,
    carrRetDelTop int  NOT NULL,
    carrAccDcc int  NOT NULL,
    diameterEmpt decimal(8,1)  NOT NULL,
    diameterLoad int  NOT NULL,
    cuttBladeSpeed int  NOT NULL,
    cuttRotatSpeed int  NOT NULL,
    cuttFinishTime int  NOT NULL,
    cabAirTempSett int  NOT NULL,
    cabAirTempAlm int  NOT NULL,
    optCarbon tinyint  NOT NULL,
    optCoreless tinyint  NOT NULL,
    isActive bit NOT NULL DEFAULT 1,
    CONSTRAINT Recipe_pk PRIMARY KEY  (id)
);

CREATE TABLE Role (
    id int  NOT NULL,
    name varchar(30)  NOT NULL,
    CONSTRAINT Role_pk PRIMARY KEY  (id)
);

CREATE TABLE Scrap (
    id smallint  NOT NULL,
    reason varchar(50)  NOT NULL,
    CONSTRAINT Scrap_pk PRIMARY KEY  (id)
);

CREATE TABLE ScrapRaport (
    id int  NOT NULL,
    MachineWorkCycles_id bigint  NOT NULL,
    timestart datetime  NOT NULL,
    User_id int  NOT NULL,
    quantity smallint  NOT NULL,
    Scrap_id smallint  NOT NULL,
    CONSTRAINT ScrapRaport_pk PRIMARY KEY  (id)
);

CREATE TABLE SetupInspection (
    QualityControl_id bigint  NOT NULL,
    supervisor int  NOT NULL,
    CONSTRAINT SetupInspection_pk PRIMARY KEY  (QualityControl_id)
);

CREATE TABLE Stops (
    id smallint  NOT NULL,
    reason varchar(50)  NOT NULL,
    CONSTRAINT Stops_pk PRIMARY KEY  (id)
);

CREATE TABLE "User" (
    id int IDENTITY(1,1) NOT NULL,
    fname varchar(20)  NOT NULL,
    sname varchar(40)  NOT NULL,
    login varchar(20)  NULL,
    password_hash text  NULL,
    role_id int  NOT NULL,
    CONSTRAINT User_pk PRIMARY KEY  (id)
);

CREATE TABLE Visualization (
    id smallint  NOT NULL,
    machine_code varchar(5)  NOT NULL,
    iOn bit  NOT NULL,
    iTemp bit  NOT NULL,
    iQi bit  NOT NULL,
    IData bit  NOT NULL,
    i1Cycle bit  NOT NULL,
    iAlarm bit  NOT NULL,
    iWork bit  NOT NULL,
    stopTime varchar(20)  NOT NULL,
    qtyLeft int  NOT NULL,
    progress smallint  NOT NULL,
    timeLeft varchar(20)  NOT NULL,
    cycleTime varchar(20)  NOT NULL,
    worksOrder varchar(40)  NOT NULL,
    partNumber varchar(40)  NOT NULL,
    recipe varchar(50)  NOT NULL,
    operator varchar(50)  NOT NULL,
    efficiency int  NOT NULL,
    iClean bit  NOT NULL,
    iAss bit  NOT NULL,
    UpdatedAt datetime NOT NULL DEFAULT GETDATE(),
    CONSTRAINT Visualization_pk PRIMARY KEY  (id)
);

ALTER TABLE AlarmRaport ADD CONSTRAINT AlarmRaport_Alarms
    FOREIGN KEY (Alarms_id)
    REFERENCES Alarms (id);

ALTER TABLE AlarmRaport ADD CONSTRAINT AlarmRaport_Machine
    FOREIGN KEY (Machine_id)
    REFERENCES Machine (id);

ALTER TABLE AlarmRaport ADD CONSTRAINT AlarmRaport_User
    FOREIGN KEY (User_id)
    REFERENCES "User" (id);

ALTER TABLE SetupInspection ADD CONSTRAINT MachineConfig_QualityControl
    FOREIGN KEY (QualityControl_id)
    REFERENCES QualityInspection (id);

ALTER TABLE MachineWorkCycle ADD CONSTRAINT MachineWorkCycle_Recipes
    FOREIGN KEY (Recipe_id)
    REFERENCES Recipe (id);

ALTER TABLE MachineWorkCycle ADD CONSTRAINT MachineWorkCycle_Stops
    FOREIGN KEY (Stops_id)
    REFERENCES Stops (id);

ALTER TABLE MachineWorkCycle ADD CONSTRAINT MachineWorkCycle_User
    FOREIGN KEY (User_id)
    REFERENCES "User" (id);

ALTER TABLE MachineWorkCycle ADD CONSTRAINT MachineWorkCycles_Machine
    FOREIGN KEY (Machine_id)
    REFERENCES Machine (id);

ALTER TABLE Menu_Role ADD CONSTRAINT Menu_Role_Menu
    FOREIGN KEY (Menu_id)
    REFERENCES Menu (id);

ALTER TABLE Menu_Role ADD CONSTRAINT Menu_Role_Role
    FOREIGN KEY (Role_id)
    REFERENCES Role (id);

ALTER TABLE QualityInspection ADD CONSTRAINT QualityControl_MachineWorkCycles
    FOREIGN KEY (MachineWorkCycles_id)
    REFERENCES MachineWorkCycle (id);

ALTER TABLE QualityInspection ADD CONSTRAINT QualityInspection_User
    FOREIGN KEY (User_id)
    REFERENCES "User" (id);

ALTER TABLE Recipe ADD CONSTRAINT Recipes_Machine
    FOREIGN KEY (Machine_id)
    REFERENCES Machine (id);

ALTER TABLE Recipe ADD CONSTRAINT Recipes_User
    FOREIGN KEY (User_id)
    REFERENCES "User" (id);

ALTER TABLE ScrapRaport ADD CONSTRAINT ScrapRaport_MachineWorkCycles
    FOREIGN KEY (MachineWorkCycles_id)
    REFERENCES MachineWorkCycle (id);

ALTER TABLE ScrapRaport ADD CONSTRAINT ScrapRaport_Scrap
    FOREIGN KEY (Scrap_id)
    REFERENCES Scrap (id);

ALTER TABLE ScrapRaport ADD CONSTRAINT ScrapRaport_User
    FOREIGN KEY (User_id)
    REFERENCES "User" (id);

ALTER TABLE SetupInspection ADD CONSTRAINT SetupInspection_User
    FOREIGN KEY (supervisor)
    REFERENCES "User" (id);

ALTER TABLE "User" ADD CONSTRAINT User_Role
    FOREIGN KEY (role_id)
    REFERENCES Role (id);
