## Guestbook Project

This project is a guestbook app where users can leave reviews stored in a PostgreSQL database on Supabase. The backend is built with Node.js and Express, and the frontend uses plain JavaScript, HTML, and CSS.

#Requirements

All main requirements are met. Users can see all guest reviews fetched from the database and submit new ones via a form. The page is responsive on both desktop and mobile, with a blurred background image and a simple navigation menu.

#Challenges

Some challenges appeared along the way. Deploying the client on Render required careful configuration of the publish directory to point to the build folder. CORS issues needed to be handled between client and server. Updating URLs from localhost to deployed ones was important for fetch requests. Also, ensuring the UI updates automatically after submitting a new review took some attention.

#Future improvements

Future improvements could include better error handling on the frontend, adding star rating visuals, improving UI/UX with animations, and adding pagination for many reviews.

# Last two commit -"fix"
At the last update, I replaced the localhost URLs in main.js with the deployed Render server URL. This change, I thought was necessary to make the app work correctly on mobile devices and other external clients, since, after testing on multiple devices, only works on the local machine. After testing again, was worst, even on my local machine- review list from database dissapeared. So, I changed it back to previous version. 

--I could use some advise for this problem. I really don't know what I am doing wrong. It could be mobile settings related, but not sure.--

                                                                # Many Thanks!

#Sources

🔎 https://www.alexkates.dev/blog/how-i-built-a-guestbook-page-using-supabase-and-nextjs

🔎https://nextjsstarter.com/blog/nextjs-api-routes-get-and-post-request-examples/

🔎https://www.geeksforgeeks.org/javascript/how-to-use-the-javascript-fetch-api-to-get-data/
