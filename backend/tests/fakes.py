class FakeCursor:
    def __init__(self, rows=None, columns=None, fail_on=None):
        self.executed = []
        self._rows = rows or []
        self.description = [(name,) for name in (columns or [])]
        self._fail_on = fail_on

    def execute(self, sql, params=None):
        sql = " ".join(sql.split())
        if self._fail_on and self._fail_on in sql:
            raise RuntimeError("awaria bazy")
        self.executed.append((sql, list(params or [])))
        return self

    def fetchone(self):  
        return self._rows[0] if self._rows else None
    
    def fetchall(self):  
        return self._rows
    
    def close(self):     
        pass


class FakeConnection:
    def __init__(self, cursor):
        self._cursor = cursor
        self.committed = self.rolled_back = self.closed = False
        
    def cursor(self):   
        return self._cursor
    
    def commit(self):   
        self.committed = True

    def rollback(self): 
        self.rolled_back = True

    def close(self):    
        self.closed = True
