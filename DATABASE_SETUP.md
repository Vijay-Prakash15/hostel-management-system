# Database Setup Instructions

## Database Changes Summary

**Good News:** No database schema changes are needed! The backend changes I made only improved error handling and validation - they don't require any database structure modifications.

However, the backend now validates that `block_id` exists before allowing user registration. So you need to ensure that blocks exist in your database.

## Database Setup Commands

### Option 1: Using the Setup Script (Recommended)

I've created a setup script that will automatically create default blocks if they don't exist:

```bash
cd /home/vijay/Desktop/Hostel-Grievance-Redressal/backend
node setup-db.js
```

This script will:
- Check if blocks exist in the database
- Create default blocks (Block A, Block B, Block C) if none exist
- Display all available blocks

### Option 2: Manual SQL Commands

If you prefer to set up blocks manually, connect to your PostgreSQL database and run:

```bash
# Connect to PostgreSQL
psql -U hostel_user -d hostel_db

# Then run these SQL commands:
INSERT INTO block (block_name) VALUES ('Block A') ON CONFLICT DO NOTHING;
INSERT INTO block (block_name) VALUES ('Block B') ON CONFLICT DO NOTHING;
INSERT INTO block (block_name) VALUES ('Block C') ON CONFLICT DO NOTHING;

# Verify blocks were created
SELECT * FROM block;
```

### Option 3: Using psql directly

```bash
psql -U hostel_user -d hostel_db -c "INSERT INTO block (block_name) VALUES ('Block A'), ('Block B'), ('Block C') ON CONFLICT DO NOTHING;"
```

## Database Schema

The database schema remains unchanged. Here's what exists:

- **users** - User accounts (students and wardens)
- **block** - Hostel blocks
- **student** - Student-specific information
- **warden** - Warden-specific information
- **complaint** - Complaints submitted by students

## Important Notes

1. **Block IDs are required** - Users must have a valid `block_id` when registering
2. **No schema changes** - All existing data will work with the updated backend
3. **Backward compatible** - The changes are fully backward compatible

## Verification

After setting up blocks, you can verify by running:

```bash
cd /home/vijay/Desktop/Hostel-Grievance-Redressal/backend
node setup-db.js
```

This will show you all available blocks in your database.

