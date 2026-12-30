import sqlglot


class _Cursor: 
    def __init__(self, cursor):
        self._cursor = cursor

    def execute(self, sql, *params):
        flat = list(params[0]) if len(params) == 1 and isinstance(params[0], (list, tuple)) else list(params)
        self._cursor.execute(sqlglot.transpile(sql, read="tsql", write="sqlite")[0], flat)
        return self

    @property
    def description(self):
        return self._cursor.description

    def fetchone(self):  
        return self._cursor.fetchone()
    
    def fetchall(self):  
        return self._cursor.fetchall()
    
    def close(self):     
        pass

class SqliteConnection:
    def __init__(self, db):
        self._db = db

    def cursor(self):    
        return _Cursor(self._db.cursor())
    
    def commit(self):    
        self._db.commit()

    def rollback(self):  
        self._db.rollback()

    def close(self):     
        pass

    