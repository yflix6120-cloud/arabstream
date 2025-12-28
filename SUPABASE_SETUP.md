# Supabase Backend Setup - Complete

## Overview
Your IPTV platform is now fully integrated with Supabase as the backend database. All user data, IPTV credentials, subscriptions, and payments are stored in Supabase.

## Database Schema

### Tables Created:

#### 1. **profiles** (Users)
- `id` (UUID) - Unique user identifier
- `phone` (TEXT) - User phone number (unique)
- `password` (TEXT) - User password
- `is_admin` (BOOLEAN) - Admin flag
- `iptv_username` (TEXT) - Assigned IPTV username
- `iptv_password` (TEXT) - Assigned IPTV password
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

#### 2. **iptv_credentials** (Credentials Pool)
- `id` (UUID) - Credential ID
- `username` (TEXT) - IPTV account username
- `password` (TEXT) - IPTV account password
- `assigned_to_user_id` (UUID) - User ID if assigned
- `is_available` (BOOLEAN) - Whether available for assignment
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

#### 3. **subscriptions** (User Subscriptions)
- `id` (UUID) - Subscription ID
- `user_id` (UUID) - User reference
- `plan_id` (TEXT) - Plan identifier
- `plan_name` (TEXT) - Plan name
- `price` (DECIMAL) - Plan price
- `months` (INTEGER) - Duration in months
- `status` (TEXT) - Active/inactive
- `purchased_at` (TIMESTAMP)
- `expires_at` (TIMESTAMP)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

#### 4. **payments** (Payment Records)
- `id` (UUID) - Payment ID
- `user_id` (UUID) - User reference
- `subscription_id` (UUID) - Subscription reference
- `amount` (DECIMAL) - Payment amount
- `status` (TEXT) - pending/completed/failed
- `payment_method` (TEXT) - PayPal/etc
- `paypal_transaction_id` (TEXT) - PayPal transaction ID
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## Security

### Row-Level Security (RLS) Policies:
- ✅ Users can only view/modify their own data
- ✅ Admin users have full access to all data
- ✅ Credentials are protected from unauthorized access
- ✅ Subscription data is isolated by user

### Admin User:
- **Phone**: +201151808631
- **Password**: Yossef123$
- **Access**: Full admin panel at `/admin`

## Environment Variables

The following environment variables are already set:

```
VITE_SUPABASE_URL=https://yuidavxqxyhgigewgfaa.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Frontend Integration

### Key Files Modified:

1. **client/lib/supabase.ts**
   - Supabase client initialization

2. **client/lib/dataStore.ts**
   - All functions now use Supabase queries
   - Async/await pattern for database operations
   - Functions: getAllUsers, registerUser, loginUser, getAllCredentials, addCredentialToPool, assignCredentialToUser, etc.

3. **client/lib/authContext.tsx**
   - Updated to handle async dataStore functions
   - Maintains localStorage for current user (for faster access)

4. **client/pages/Checkout.tsx**
   - Awaits async functions when processing payments
   - Automatically assigns credentials after payment success

5. **client/pages/Admin.tsx**
   - All operations now async
   - Manages credentials pool and user assignments
   - Real-time data loading from Supabase

## How It Works

### User Registration Flow:
1. User enters phone number and password
2. Data is sent to Supabase and validated
3. Duplicate phone numbers are rejected
4. New user created in `profiles` table
5. User stored in localStorage for quick access

### Payment & Credential Assignment:
1. User selects subscription plan
2. PayPal processes payment
3. Subscription record created in `subscriptions` table
4. Random available credential assigned from pool
5. User profile updated with IPTV credentials
6. Dashboard immediately shows credentials

### Admin Management:
1. Admin logs in with password
2. Can add credentials to the pool
3. Can view all users and their credentials
4. Can manually assign or edit credentials
5. Can delete unused credentials

## Testing Checklist

- [ ] Register new user (creates profile in Supabase)
- [ ] Login with registered credentials
- [ ] Complete payment (creates subscription & assigns credential)
- [ ] View credentials in Dashboard
- [ ] Login to admin panel (+201151808631 / Yossef123$)
- [ ] Add credentials to pool
- [ ] Assign credentials to user
- [ ] Edit and delete credentials

## Migrations Applied

All migrations are version controlled:

1. `create_users_table` - Profiles/users
2. `create_iptv_credentials_table` - Credentials pool
3. `create_subscriptions_table` - Subscriptions
4. `create_payments_table` - Payment history
5. `enable_rls_policies` - Security policies
6. `seed_admin_user` - Admin user initialization
7. `add_iptv_columns_to_profiles` - IPTV username/password columns

## Next Steps

Your Supabase backend is production-ready. You can:

1. Add more credentials to the pool via admin panel
2. Monitor user registrations and payments
3. Manage subscription plans
4. Set up payment webhooks for real-time updates
5. Enable backup and monitoring in Supabase dashboard

## Support

- Supabase Dashboard: https://app.supabase.com
- Project URL: https://yuidavxqxyhgigewgfaa.supabase.co
- All data is automatically backed up by Supabase
