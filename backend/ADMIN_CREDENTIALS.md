# Admin Login Credentials

## Default Admin Account

**Email:** `admin@dotech.qa`  
**Password:** `Admin@123`

## Important Notes

1. **Change Password:** Please change this password immediately after first login
2. **Role:** Super Admin (full access to all features)
3. **Database:** User is stored in the `Users` table with `SuperAdmin` role

## How to Use

1. Run the `CreateAdminUser.sql` script on your database
2. Navigate to the admin panel login page
3. Enter the credentials above
4. You'll be logged in with full admin privileges

## Security Recommendations

- Change the default password immediately
- Use strong passwords (min 8 characters, uppercase, lowercase, numbers, symbols)
- Enable two-factor authentication if available
- Regularly review user access and permissions
- Monitor login attempts and suspicious activity

## Additional Users

To create more admin users, you can:
1. Use the admin panel's "System Users" section
2. Run similar SQL scripts with different credentials
3. Use the API endpoint: `POST /api/Auth/register`
