# 🚀 Fixed Hostinger hPanel Deployment Guide (No 403 Errors)

## ✅ Pre-Deployment Setup (Local)

### Step 1: Install Dependencies and Build
```bash
# Install all dependencies
npm install

# Build for Hostinger (this creates the 'out' directory)
npm run build:hostinger
```

This will:
- ✅ Install all required dependencies
- ✅ Build the project for static export
- ✅ Create the `out/` directory with all necessary files
- ✅ Copy configuration files to the output directory

## 📁 Files Created in out/ directory

After running `npm run build:hostinger`, you'll have:
- ✅ `index.html` - Main entry point
- ✅ `_next/` - Next.js static files
- ✅ `package.json` - Dependencies
- ✅ `server.js` - Node.js server (for backup)
- ✅ `next.config.js` - Next.js configuration
- ✅ `tailwind.config.js` - Tailwind CSS configuration
- ✅ `postcss.config.js` - PostCSS configuration
- ✅ `tsconfig.json` - TypeScript configuration
- ✅ `.htaccess` - Apache configuration (fixes 403 errors)

## ⚡ Hostinger hPanel Deployment Steps

### Step 1: Access Hostinger hPanel
1. **Log in** to your Hostinger account at [hostinger.com](https://hostinger.com)
2. **Click on "Hosting"** in the left sidebar
3. **Find your hosting plan** and click **"Manage"**
4. **Click on "hPanel"** to access the control panel

### Step 2: Navigate to File Manager
1. **In hPanel, scroll down** to find "Files" section
2. **Click on "File Manager"**
3. **Navigate to public_html** directory (this is your website root)
4. **Clear existing files** if any (optional - backup first if needed)

### Step 3: Upload Your Files
1. **Click "Upload"** button in File Manager
2. **Select ALL files and folders** from your `out/` directory:
   - `index.html`
   - `_next/` (entire folder)
   - `package.json`
   - `server.js`
   - `next.config.js`
   - `tailwind.config.js`
   - `postcss.config.js`
   - `tsconfig.json`
   - `.htaccess`
3. **Wait for upload** to complete
4. **Verify all files** are in public_html directory

### Step 4: Configure .htaccess (IMPORTANT - Fixes 403 Error)
1. **In File Manager**, find the `.htaccess` file
2. **Right-click** on `.htaccess` and select **"Edit"**
3. **Verify the content** matches the following:

```apache
# Hostinger hPanel Configuration
# Enable rewrite engine
RewriteEngine On

# Handle client-side routing for Next.js
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.html [L]

# Security headers
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set Referrer-Policy "origin-when-cross-origin"
    Header always set X-Frame-Options "SAMEORIGIN"
</IfModule>

# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>

# Prevent access to sensitive files
<FilesMatch "\.(env|log|json|lock)$">
    Order allow,deny
    Deny from all
</FilesMatch>
```

4. **Click "Save"** to apply the configuration

### Step 5: Enable Node.js (Optional - for dynamic features)
1. **Go back to hPanel** main page
2. **Scroll down** to find "Advanced" section
3. **Click on "Node.js"**
4. **Enable Node.js** for your domain:
   - Toggle the switch to "ON"
   - Select **Node.js version 18.x** or higher
   - Set **Startup file** to: `server.js`
   - Click **"Save"**

### Step 6: Configure Environment Variables (Optional)
1. **In the Node.js section**, find "Environment Variables"
2. **Click "Add Environment Variable"**
3. **Add first variable:**
   - Variable Name: `NODE_ENV`
   - Variable Value: `production`
   - Click **"Add"**
4. **Add second variable:**
   - Variable Name: `PORT`
   - Variable Value: `3000`
   - Click **"Add"**

### Step 7: Install Dependencies (Optional - if using Node.js)
1. **In Node.js section**, find "NPM Install"
2. **Click on "NPM Install"**
3. **In the command line**, type: `npm install`
4. **Click "Run"** or press Enter
5. **Wait for installation** to complete

### Step 8: Configure Domain Settings
1. **Go back to hPanel** main page
2. **Click on "Domains"** in the left sidebar
3. **Find your domain** in the list
4. **Click "Manage"** next to your domain
5. **Set document root** to your application folder (usually public_html)
6. **Enable SSL certificate** if not already enabled

### Step 9: Test Your Website
1. **Open a new browser tab**
2. **Visit your domain** (e.g., yourdomain.com)
3. **Check if homepage loads** correctly
4. **Test navigation** to different pages
5. **Test floating buttons:**
   - WhatsApp button (bottom-right corner)
   - Phone button (bottom-left corner)
   - Scroll-to-top button (right side, middle)

## ✅ Verification Checklist

### Website Functionality
- [ ] **Homepage loads** without errors
- [ ] **All pages accessible** (About, Services, Contact, etc.)
- [ ] **Navigation menu works** correctly
- [ ] **Mobile responsive** design
- [ ] **Floating buttons functional:**
  - [ ] WhatsApp button opens WhatsApp
  - [ ] Phone button initiates call
  - [ ] Scroll-to-top button works

### Technical Checks
- [ ] **No 403 errors** (fixed with .htaccess)
- [ ] **No error messages** in browser console
- [ ] **SSL certificate** is active (https://)
- [ ] **Page load times** are reasonable
- [ ] **All images and assets** load correctly

## 🔧 Troubleshooting 403 Errors

### If You Still Get 403 Errors:
1. **Check .htaccess file** exists in public_html
2. **Verify .htaccess content** matches the provided configuration
3. **Check file permissions** (644 for files, 755 for folders)
4. **Clear browser cache** and refresh
5. **Contact Hostinger support** if issues persist

### If Website Doesn't Load:
1. **Check if index.html** exists in public_html
2. **Verify _next folder** uploaded completely
3. **Check browser console** for errors (F12)
4. **Test with different browser** or incognito mode

### If Buttons Don't Work:
1. **Update phone number** in the code
2. **Check browser console** for JavaScript errors
3. **Verify all files** uploaded correctly
4. **Clear browser cache** and refresh

## 📞 Post-Deployment Configuration

### Update Contact Information
After successful deployment, update these in your code:
1. **Phone number** in floating buttons (replace +1234567890)
2. **WhatsApp message** text
3. **Contact form** email address

### Performance Optimization
1. **Enable Gzip compression** in hPanel
2. **Set up caching** for static assets
3. **Monitor page load times**
4. **Optimize images** if needed

## 🎯 Final Success Checklist

- [ ] **All files uploaded** to public_html
- [ ] **.htaccess configured** correctly (fixes 403 errors)
- [ ] **index.html exists** in public_html
- [ ] **_next folder uploaded** completely
- [ ] **Domain configured** properly
- [ ] **SSL certificate** enabled
- [ ] **Website loads** correctly
- [ ] **All pages working** as expected
- [ ] **Floating buttons** functional
- [ ] **Mobile responsive** design
- [ ] **Contact forms** working
- [ ] **No error messages** in console
- [ ] **No 403 errors** (fixed!)

## 🎉 Success!

Your healthcare management platform is now live with:
- ✅ Beautiful responsive design
- ✅ Floating action buttons (WhatsApp, Phone, Scroll-to-top)
- ✅ All service pages working
- ✅ Parallax effects and animations
- ✅ Mobile-friendly interface
- ✅ SEO optimized
- ✅ Security headers configured
- ✅ SSL certificate active
- ✅ **No 403 errors** (fixed with proper .htaccess)

**Your website is ready to serve patients! 🚀**

## 📞 Support

If you encounter issues:
1. **Check Hostinger knowledge base** at help.hostinger.com
2. **Contact Hostinger support** via live chat or ticket
3. **Review application logs** in hPanel
4. **Check error messages** in browser console (F12)

---

**Deployment completed successfully! Your healthcare platform is now live at your domain with no 403 errors! 🎉**
