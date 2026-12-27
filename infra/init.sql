CREATE EXTENSION IF NOT EXISTS postgis;
SELECT 'CREATE DATABASE connection_platform_test OWNER connection_local'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'connection_platform_test')
\gexec
\connect connection_platform_test
CREATE EXTENSION IF NOT EXISTS postgis;
