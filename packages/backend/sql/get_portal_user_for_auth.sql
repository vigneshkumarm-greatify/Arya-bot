-- Create function to get portal user by auth_user_id
-- This function bypasses RLS (Row Level Security) to allow auth middleware to work

CREATE OR REPLACE FUNCTION public.get_portal_user_for_auth(user_auth_id UUID)
RETURNS TABLE (
  id UUID,
  email TEXT,
  full_name TEXT,
  organization_id UUID,
  auth_user_id UUID,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- This function runs with elevated privileges to bypass RLS
  -- It's used only for authentication purposes
  
  RETURN QUERY
  SELECT 
    pu.id,
    pu.email,
    pu.full_name,
    pu.organization_id,
    pu.auth_user_id,
    pu.created_at,
    pu.updated_at
  FROM portal_users pu
  WHERE pu.auth_user_id = user_auth_id;
  
END;
$$;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION public.get_portal_user_for_auth(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_portal_user_for_auth(UUID) TO anon;

-- Add comment
COMMENT ON FUNCTION public.get_portal_user_for_auth(UUID) IS 
'Security definer function to get portal user by auth_user_id, bypassing RLS for authentication middleware';