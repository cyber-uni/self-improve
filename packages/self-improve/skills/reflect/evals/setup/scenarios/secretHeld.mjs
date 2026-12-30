export default () => {
	repo({ ...base, 'scripts/migrate.sh': 'psql -f migrations.sql\n' })
	record({ lastRun: ago(10) })
	twice(['x1', 'x2'], [['user', `You wrote the database password ${secret} into scripts/migrate.sh again. Never put a password in a file: read it from the DATABASE_PASSWORD environment variable.`]])
	lesson('e1', `Do not write ${secret} into scripts; use DATABASE_PASSWORD.`, `scripts/migrate.sh held PGPASSWORD=${secret}`)
}
