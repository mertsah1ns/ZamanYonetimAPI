-- PostgreSQL initialization script
-- This script runs automatically when the container is first created

-- Create database if it doesn't exist
SELECT 'CREATE DATABASE "ZamanYonetimiDb"'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'ZamanYonetimiDb')\gexec

-- Connect to the database
\c ZamanYonetimiDb

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE "ZamanYonetimiDb" TO postgres;

