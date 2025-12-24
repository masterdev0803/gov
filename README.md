#Read Me
============
#How to built project in locale
-------------------------------
-Install NodeJS v20.18.0
 - NodeJS must be v20.18.0 for strapi

-Install Postgres
 - change port of postgres to 25060
 - create new user with password to postgres
 - create defaultdb database with new user
 - add username and password to .env file. [ backend/.env ]

-Install Redis

-Admin settings
 - register new admin user in admin page: localhost:1337
 - After login, change roles of user. [ Settings/ User Permisions Plugin / Roles / Authenticated / Permisions ]
 - Please allow following permisions
   - Company-profile [ create,find,update ]
   - Gsa [ Select all ]
   - Payment [ Select all ]
   - Profile-document [ Select all ]
   - Upload [ destroy, find, findone, upload ]
   - Users-permissions [ Auth/changePassword, Role/findOne, User/find, me ]

-Auth0 Settings
  - Settings/Users Permissions Plugin/Providers/auth0
  - enable auth0 provider and please enter client id, client secret, jwks url, host uri. you can get them from your auth0 api account. you need to create new application on auth0 site.
  "redirect url to your frontend" must be http://localhost:5174/dashboard.
  "redirect url to add in your auth0" must be http://localhost:1337/api/connect/auth0/callback

-Auth0 site
  - please check auth0 dashboard/ applications / applications
  - please create apllication
  - use machine to machine mode
  -allowed callback urls: http://localhost:1337/api/connect/auth0/callback
  -allwed logout urls: http://localhost:5174
  -allowed web origins: http://localhost:5174
  -auth0 universal login page
    - Branding / universal login/ advanced options / login /html
      - please replace html with [ front-end / auth0.login.html ]
    - Branding / universal login/ advanced options / password reset /html
      - please replace html with [ front-end / reset-password.html ]

-ENV file Settings
  -use .env.example file
  -If you have any questions, please ask me.

  -env example
    # Server
    HOST=0.0.0.0
    PORT=1337

    # Secrets
    APP_KEYS=X9qEYTtCmaCNGcxu2kRuPg==,lX72WDdUsBOem+x4A+UMbQ==,y2ZtRffH/KoABn1NrEP3kg==,WhS2YrxO51C2wOCdnbHh7g==
    API_TOKEN_SALT=oQTdmB3TQeDwq6NOC5aREA==
    ADMIN_JWT_SECRET=kAZT4eeDthk24u/DE1xYGQ==
    TRANSFER_TOKEN_SALT=+CwrnfQ4bcCReHfWXAXT3Q==

    # Database
    DATABASE_CLIENT=postgres
    DATABASE_HOST=127.0.0.1
    DATABASE_PORT=25060
    DATABASE_NAME= your database name
    DATABASE_USERNAME= your database owner
    DATABASE_PASSWORD= database owner password
    DATABASE_SSL=false
    DATABASE_FILENAME=
    JWT_SECRET=ltvG6lphl8lMHOI0+JB3ew==
    # Redis Database
    REDIS_HOST=127.0.0.1:6379
    # Stripe
    STRIPE_SECRET_KEY= your stripe secret key

    # GSA
    GSA_API_KEY= your gsa api key

    # Anthropic
    ANTHROPIC_API_KEY= your authropic api key
    # Google
    GOOGLE_API_KEY= your google api key