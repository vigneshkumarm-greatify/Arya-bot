# Fix for Infinite Recursion in RLS Policies

## Problem Summary

The application was experiencing an "infinite recursion detected in policy for relation 'portal_users'" error when trying to fetch documents through the `/api/documents` endpoint.

## Root Cause

The RLS (Row Level Security) policy for the `portal_users` table was referencing itself, creating a circular dependency:

```sql
CREATE POLICY "Users can view users in their organization" ON portal_users
    FOR SELECT USING (organization_id IN (
        SELECT organization_id FROM portal_users  -- This creates infinite recursion!
        WHERE auth_user_id = auth.uid()
    ));
```

When any other table's RLS policy (like `sources`) tried to check the user's organization by querying `portal_users`, it would trigger the portal_users SELECT policy, which would then try to query portal_users again, creating an infinite loop.

## Solution

The fix involves two key changes:

### 1. Create a SECURITY DEFINER Function

Create a helper function that bypasses RLS to get the user's organization ID:

```sql
CREATE OR REPLACE FUNCTION get_user_organization_id(user_id UUID)
RETURNS UUID
LANGUAGE sql
SECURITY DEFINER
AS $$
    SELECT organization_id 
    FROM portal_users 
    WHERE auth_user_id = user_id
    LIMIT 1;
$$;
```

The `SECURITY DEFINER` attribute means this function runs with the privileges of the user who created it (typically the database owner), bypassing RLS checks.

### 2. Update All RLS Policies

Replace all policies that reference portal_users with the new function:

```sql
-- Before (causes recursion):
CREATE POLICY "Users can view sources for their organization" ON sources
    FOR SELECT USING (organization_id IN (
        SELECT organization_id FROM portal_users 
        WHERE auth_user_id = auth.uid()
    ));

-- After (no recursion):
CREATE POLICY "Users can view sources for their organization" ON sources
    FOR SELECT USING (organization_id = get_user_organization_id(auth.uid()));
```

## Implementation Steps

1. **Quick Test Fix** (to verify the solution works):
   ```bash
   # Run the quick fix SQL in Supabase
   psql < packages/backend/sql/quick-fix-recursion.sql
   ```

2. **Complete Fix** (updates all policies):
   ```bash
   # Run the complete fix SQL in Supabase
   psql < packages/backend/sql/fix-portal-users-recursion.sql
   ```

## Testing

After applying the fix, test the documents endpoint:

```bash
# Test the documents API
curl -X GET http://localhost:8002/api/documents \
  -H "Authorization: Bearer YOUR_TOKEN"
```

The endpoint should now return documents without the recursion error.

## Prevention

To prevent this issue in the future:

1. **Avoid Self-Referencing Policies**: Never have a table's RLS policy query the same table
2. **Use Helper Functions**: For common lookups like organization membership, create SECURITY DEFINER functions
3. **Test RLS Policies**: Always test policies with actual API calls, not just SQL queries

## Alternative Solutions

If the SECURITY DEFINER function approach doesn't work in your environment, consider:

1. **Storing organization_id in JWT**: Include the organization_id in the JWT token claims
2. **Using a separate membership table**: Create a dedicated table for user-organization mappings with simpler policies
3. **Using Supabase Auth Metadata**: Store organization_id in the auth.users metadata