"""
models.py

This project uses raw SQLite queries instead of SQLAlchemy ORM models.

The Employee table schema:

---------------------------------------
id          INTEGER PRIMARY KEY
name        TEXT
department  TEXT
salary      INTEGER
---------------------------------------

Future version:
- SQLAlchemy ORM Models
- Alembic Migrations
- Multiple Database Support

Author:
Daniyal Asif
"""