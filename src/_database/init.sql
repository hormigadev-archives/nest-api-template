create table if not exists user_status (
    id serial primary key,
    name varchar(100)
);

insert into user_status (id, name)
values
    (1, 'Activo'),
    (2, 'Inactivo'),
    (3, 'Bloqueado'),
    (4, 'Eliminado');

create table if not exists users (
    id serial primary key,
    email varchar(255) not null unique,
    name varchar(255),
    password text,
    status_id integer not null,
    created_at timestamp default CURRENT_TIMESTAMP,
    last_update timestamp default CURRENT_TIMESTAMP,
    foreign key (status_id) references user_status (id)
);

create table if not exists roles (
    id serial primary key,
    name varchar(100),
    permissions integer
);

create table if not exists user_roles (
    user_id integer not null,
    role_id integer not null,
    primary key (user_id, role_id),
    foreign key (user_id) references users (id),
    foreign key (role_id) references roles (id)    
);