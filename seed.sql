create table review (
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name text,
    message text
);

INSERT INTO review (name, message) VALUES ('Iona', 'Wonderful stay, very cozy room!');
INSERT INTO review (name, message) VALUES ('Carl', 'Friendly staff and amazing breakfast!');
INSERT INTO review (name, message) VALUES ('Mara', 'Rooms were clean and quiet. Loved it!');
INSERT INTO review (name, message) VALUES ('James', 'Great location, will definitely come back!');

