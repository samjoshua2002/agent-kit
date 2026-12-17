# SQL injection prevention

```php
$pdo = new PDO($dsn, $user, $pass, [
  PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
  PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
  PDO::ATTR_EMULATE_PREPARES => false,   // real prepared statements
]);
$st = $pdo->prepare('SELECT * FROM team_members WHERE id = ? AND is_active = 1');
$st->execute([(int)$id]);
```

- Every value goes through `?` or `:name` placeholders. No exceptions, including `LIMIT` (bind as int) and `LIKE` (bind `'%'.$term.'%'` after escaping `% _ \`).
- Names that change (sort column, table) come from an **allow-list array**; build the SQL string only from the allow-listed entry.
- `IN (...)`: build `?,?,?` from the count, then bind.
- Database user in production has only SELECT/INSERT/UPDATE/DELETE on its own database (see `server-hardening/mysql-security.md`).
- Never show the SQL error to the visitor; the exception handler logs it and shows the 500 page.
- Test: submit `'`, `" OR 1=1 --`, and a very long string to every field; the page must behave normally.
