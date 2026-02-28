import { CheatsheetLayout, CheatsheetItem } from "./CheatsheetLayout";
import { useI18n } from "../../i18n";

export function MysqlCheatsheet() {
  const { t } = useI18n();
  const items: CheatsheetItem[] = [
    { title: "CREATE DATABASE", description: t("cheatsheetMysql.createDatabase"), code: "CREATE DATABASE dbname;", category: t("cheatsheetMysql.cat.db") },
    { title: "USE", description: t("cheatsheetMysql.use"), code: "USE dbname;", category: t("cheatsheetMysql.cat.db") },
    { title: "SHOW DATABASES", description: t("cheatsheetMysql.showDatabases"), code: "SHOW DATABASES;", category: t("cheatsheetMysql.cat.db") },
    { title: "DROP DATABASE", description: t("cheatsheetMysql.dropDatabase"), code: "DROP DATABASE dbname;", category: t("cheatsheetMysql.cat.db") },
    { title: "CREATE TABLE", description: t("cheatsheetMysql.createTable"), code: "CREATE TABLE users (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  name VARCHAR(100),\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);", category: t("cheatsheetMysql.cat.table") },
    { title: "SHOW TABLES", description: t("cheatsheetMysql.showTables"), code: "SHOW TABLES;", category: t("cheatsheetMysql.cat.table") },
    { title: "DESCRIBE", description: t("cheatsheetMysql.describe"), code: "DESCRIBE table_name;", category: t("cheatsheetMysql.cat.table") },
    { title: "ALTER TABLE", description: t("cheatsheetMysql.alterTable"), code: "ALTER TABLE users ADD COLUMN email VARCHAR(100);\nALTER TABLE users DROP COLUMN email;", category: t("cheatsheetMysql.cat.table") },
    { title: "DROP TABLE", description: t("cheatsheetMysql.dropTable"), code: "DROP TABLE table_name;", category: t("cheatsheetMysql.cat.table") },
    { title: "TRUNCATE", description: t("cheatsheetMysql.truncate"), code: "TRUNCATE TABLE table_name;", category: t("cheatsheetMysql.cat.table") },
    { title: "SELECT", description: t("cheatsheetMysql.select"), code: "SELECT * FROM users;\nSELECT id, name FROM users WHERE id > 10;", category: t("cheatsheetMysql.cat.query") },
    { title: "INSERT", description: t("cheatsheetMysql.insert"), code: "INSERT INTO users (name, email) VALUES ('Tom', 'tom@example.com');", category: t("cheatsheetMysql.cat.query") },
    { title: "UPDATE", description: t("cheatsheetMysql.update"), code: "UPDATE users SET name='New' WHERE id=1;", category: t("cheatsheetMysql.cat.query") },
    { title: "DELETE", description: t("cheatsheetMysql.delete"), code: "DELETE FROM users WHERE id=1;", category: t("cheatsheetMysql.cat.query") },
    { title: "JOIN", description: t("cheatsheetMysql.join"), code: "SELECT * FROM a JOIN b ON a.id = b.a_id;\nSELECT * FROM a LEFT JOIN b ON a.id = b.a_id;", category: t("cheatsheetMysql.cat.query") },
    { title: "GROUP BY", description: t("cheatsheetMysql.groupBy"), code: "SELECT status, COUNT(*) FROM orders GROUP BY status;", category: t("cheatsheetMysql.cat.query") },
    { title: "ORDER BY", description: t("cheatsheetMysql.orderBy"), code: "SELECT * FROM users ORDER BY created_at DESC;", category: t("cheatsheetMysql.cat.query") },
    { title: "LIMIT", description: t("cheatsheetMysql.limit"), code: "SELECT * FROM users LIMIT 10 OFFSET 20;", category: t("cheatsheetMysql.cat.query") },
    { title: "CREATE INDEX", description: t("cheatsheetMysql.createIndex"), code: "CREATE INDEX idx_name ON users(name);", category: t("cheatsheetMysql.cat.index") },
    { title: "CREATE UNIQUE INDEX", description: t("cheatsheetMysql.createUniqueIndex"), code: "CREATE UNIQUE INDEX idx_email ON users(email);", category: t("cheatsheetMysql.cat.index") },
    { title: "SHOW INDEX", description: t("cheatsheetMysql.showIndex"), code: "SHOW INDEX FROM users;", category: t("cheatsheetMysql.cat.index") },
    { title: "DROP INDEX", description: t("cheatsheetMysql.dropIndex"), code: "ALTER TABLE users DROP INDEX idx_name;", category: t("cheatsheetMysql.cat.index") },
    { title: "GRANT", description: t("cheatsheetMysql.grant"), code: "GRANT SELECT, INSERT ON dbname.* TO 'user'@'localhost';", category: t("cheatsheetMysql.cat.user") },
    { title: "REVOKE", description: t("cheatsheetMysql.revoke"), code: "REVOKE INSERT ON dbname.* FROM 'user'@'localhost';", category: t("cheatsheetMysql.cat.user") },
    { title: "CREATE USER", description: t("cheatsheetMysql.createUser"), code: "CREATE USER 'user'@'localhost' IDENTIFIED BY 'password';", category: t("cheatsheetMysql.cat.user") },
  ];
  return <CheatsheetLayout title={t("cheatsheetMysql.title")} items={items} />;
}
