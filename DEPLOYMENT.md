# cPanel deployment: jinruiyugroup.com

## 1. Check the hosting account

- Select PHP 8.3 or newer in cPanel MultiPHP Manager. Confirm the SSH CLI also
  uses PHP 8.3+: `php -v`.
- Confirm Composer 2 is available: `composer --version`.
- Create a MySQL database and user in cPanel's MySQL Database Wizard. Grant the
  user access to that database. Use the exact database name, user, and host
  shown by cPanel; the host is often `localhost`.
- Set the domain document root to the application's `public` directory. Keep
  the rest of the Laravel project outside `public_html` and outside the public
  document root.

## 2. Upload/build

Upload the project source to a private directory such as
`~/apps/jinruiyugroup` (not `public_html`). Do not upload `.env`, `public/hot`,
`node_modules`, or local test files.

Build frontend assets on a trusted machine with Node/npm, or on cPanel if it
provides Node.js:

```sh
npm ci
npm run build
```

Upload the generated `public/build` directory too. It is git-ignored, so it
will not be present in a plain Git checkout. Keep `public/hot` out of the
production document root; that file points Laravel at the local Vite server.

## 3. Configure the production environment

Create `.env` in the private project directory. Set these values and fill in
the database values from cPanel:

```dotenv
APP_NAME="Jin Ruiyu Group"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://jinruiyugroup.com
DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=CPANEL_DATABASE_NAME
DB_USERNAME=CPANEL_DATABASE_USER
DB_PASSWORD=CPANEL_DATABASE_PASSWORD
CACHE_STORE=database
SESSION_DRIVER=database
FILESYSTEM_DISK=public
INERTIA_SSR_ENABLED=false
```

Keep `.env` private. Configure SMTP if the site must send account emails—do not
leave `MAIL_MAILER=log` for that use.

## 4. Finish setup over SSH

```sh
cd ~/apps/jinruiyugroup
composer install --no-dev --optimize-autoloader --no-interaction
composer check-platform-reqs
```

For a brand-new install only, if `APP_KEY` is empty, run
`php artisan key:generate` after Composer installs the app. Never regenerate
the key on an existing live site.

Then run:

```sh
php artisan migrate --force
php artisan storage:link
php artisan optimize:clear
php artisan optimize
```

Make `storage` and `bootstrap/cache` writable by the PHP/web-server user. Do
not run `migrate:fresh` or `db:seed` on production: migrations create the schema,
and the current `DatabaseSeeder` inserts a test account. Import production
products/categories only from a reviewed database backup, or add them through
the dashboard.

## 5. Point the domain and verify

- In cPanel Zone Editor, point the apex domain to the hosting IP and configure
  `www` as required by the host. Preserve existing MX, SPF, and DKIM records
  so email is not interrupted.
- Enable the host's AutoSSL/Let's Encrypt certificate and use
  `APP_URL=https://jinruiyugroup.com`.
- Test the homepage, `/up`, login, product/category pages, image/PDF uploads,
  and quote submission.
- After the first successful deployment, grant the owner account super-admin
  access:

    ```sh
    php artisan user:make-super-admin owner@example.com
    ```

Back up the database and `storage/app/public` before upgrades. On later
deployments, preserve `.env` and `APP_KEY`, rebuild/upload `public/build` when
frontend files change, then run migrations and `php artisan optimize`.
