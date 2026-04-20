# tofler_task

Backend :

Backend folder has company_data.py which have the searching logic 
To start the backend:
1. Make a virtual enviroment using the command - python -m venv myVenv
2. Activate the virtual environment - myVenv/Scripts/activate
3. Intall the required packages - pip install flask flask_cors
4. start the ddevelopment server - python company_data.py

Frontend:

Frontend folder has all the required things for this project
1. Open the frontend folder in any IDE and open terminal
2. Write the command in root folder - npm install
3. After installation - start the development server - npm run dev

Nginx Configuration :

Writing steps how the nginx will work on the server:

1. Install the nginx
2. Copy the ngnix.conf to sites-available directory
3. Test the config file
4. Start the nginx server


Prompts I used for this project:

1. Suppose i have 1000 data as json form which have id and company name -- when user search anything in search bar , the query will be sent to the backend with /company?query=company_name -- but problem is that if i implement this api on - onchange function - then for every character it will hit the api - so what can i do ??
2. Okay , what about this - suppose user wrote the first character , load all the results with that character on client-side then filter out the exact result - this way the api call will be called only once ?
3. Vite complete setup guide
4. Nginx basic setup file for vite and basic flask app
