"use strict"; 

function BlogR() {
    return (
        <div className="blog">
                    <h1>My Blog</h1>
        
            <div className="section">
                <h3>Proposed Database Table: Concerts</h3>
                <ul>
                    <li>
                        concert_id  
                        (Field Type: INTEGER, PRIMARY KEY, AUTO_INCREMENT, NOT NULL)
                    </li>
                    <li>
                        concert_title  
                        (Field Type: VARCHAR(150), UNIQUE, NOT NULL)
                    </li>
                    <li>
                        image_url  
                        (Field Type: VARCHAR(255), NOT NULL)
                    </li>
                    <li>
                        ticket_price  
                        (Field Type: DECIMAL(8, 2) NULLABLE)
                    </li>
                    <li>
                        user_rating
                        (Field Type: INTEGER, NULLABLE)
                    </li>
                    <li>
                        event_day
                        (Field Type: DATE, NULLABLE)
                    </li>
                    <li>
                        city_name
                        (Field Type: VARCHAR(80), NOT NULL)
                    </li>
                    <li>
                        attendance
                        (Field Type: VARCHAR(20), NOT NULL)
                    </li>
                    <li>
                        review
                        (Field Type: VARCHAR(500), NULLABLE)
                    </li>
                    <li>
                        web_user_id  
                        (Field Type: INTEGER, NOT NULL, FOREIGN KEY REFERENCES Web_User(web_user_id))
                    </li>
                </ul>
            </div>
            
            <div className="section">
                <h3>Server Page</h3>
                <p><a href="recipe-map" class="server">Link to Server Page</a></p>
            </div>

            <div className="section">
                <h3>My Database Experience</h3>
                <p>I've previously used Postgresql for personal projects. I tend to use relational databases than compared to something like MongoDB. I've also used MySQL as well. At my internship, I work with something called SAP HANA Cloud which uses SQL on the backend but organizes certain information differently.</p>
            </div>

            <div className="section">
                <h3>My Web Development Experience</h3>
                <p>It's been 4 years since I've been developing webapps. I created personal apps in my free time or in hackathons. Last summer I joined a non-profit Develop for Good that supports other organizations and young developers. Currently I intern at SAP building an internal full-stack application. Previously I've used Spring for backend but have since moved onto Node.js. For frontend, I love using React.js and sometimes Tailwind for styling.</p>
            </div>

            <div className="section">
                <h3>HW 1 Home Page</h3>
                <p>The module was fairly straightforward. Of course the HTML part was not difficult but rather the CSS became the biggest annoyance. Trying to track why there is a certain gap or how I want my page to look like was frustrating. I spent all-around 2 days revising it. I want to have a clean UI with a font similar to what Apple and Google uses. I came up with the idea for Recipeboxd, mimicing Letterboxd that lets you log and rate the movies you watched. Recipeboxd only allows you to submit recipes you have personally made, and you can rate other people's dishes that they have made; so in that regard it makes Recipeboxd different from Letterboxd.</p>
            </div>

            <div className="section">
                <h3>HW 2 Databases</h3>
                <p>The module was easier once having done the lab. I sometimes have an issue wrapping my head around join statements but I think this gave me better intuition for it. I didn't have anything particularly difficult with the assignment, just making sure that I completed all the requirements. Click <a target="_blank" href="docs/chowdhury_database.pdf">here</a></p>
            </div>

            <div className="section">
                <h3>HW 3 SPA</h3>
                <p>The module was quite easy, just updating my exist code's frontend onto React.js. Sometimes I'd have to debug a little to see any conflict errors between the different CSS stylesheets but other than that there was no too much hassle. I learned how different files can overwrite another which makes it simple to reuse and handle components.</p>
            </div>

            <div className="section">
                <h3>HW 4 JS Components</h3>
                <p>This module I had a little trouble understanding how to make the content generating function from scratch and placing components into the DOM element. However, I ended up figuring it out after some struggle. The styling is something I want to change in the future but I like the hover mechanic I added that adds a level of cleaness to the site.</p>
            </div>

            <div className="section">
                <h3>HW 5 Web API</h3>
                <p>This module had a lot of moving parts to make this work. I think what worked the best was the initial error checking. Knowing what errors meant what, I could reference the document I made whenever I were to run into trouble. Otherwise, it was just a matter of using the right credentials and remembering to do each step chronologically and correctly. To see my <strong>List Users API</strong> open up in a new tab, click <a href="webUser/getAll" target="_blank">here</a>. To see my <strong>List Concert API</strong> open up in a new tab, click <a href="concert/getAll" target="_blank">here</a>. Click <a target="_blank" href="docs/WebAPI_db_errors.pdf">here</a> to see my Web API error document</p>
            </div>

            <div className="section">
                <h3>HW 6 Show Data</h3>
                <p>This module was tricky to parse especially with the filtering and sorting functionality. I ran    into trouble with the implementation but eventually figured it out. The issue was the filtering and sorting not working in conjunction as well as misusing the wrong data types. If I were to redo this again, I would pay more attention to the data types from my database.</p>
            </div>

            <div className="section">
                <h3>HW 7 Log On</h3>
                <p>I found this module to be quite challenging, especially with the implementation of the login functionality. I had to ensure that the user credentials were properly validated and that the session management was handled correctly. It was a good learning experience in terms of understanding how to securely manage user sessions in a web application.</p>
            </div>

            <div className="section">
                <h3>HW 8 Insert</h3>
                <p>This module was focused on implementing the functionality to insert new data into the database. I had to ensure that the form validation was working correctly and that the data was being submitted and stored properly. It was a good exercise in understanding how to handle user input and interact with the backend API. The server side logic I had some trouble with but eventually figured it out.</p>
            </div>

            <div className="section">
                <h3>HW 9 Update</h3>
                <p>This module focused on updating current data in the database. I had to ensure that the form validation was working correctly and that the data was being submitted and stored properly. There was not anything particularly challenging about this module. It did help to reuse the code that I already had made, making the process a lot more simpler than on paper.</p>
            </div>

            <div className="section">
                <h3>HW 10 Delete</h3>
                <p>I thought this homework was very easy— just had to delete the element and call the delete API to confirm that it was deleted server-side. I didn't find anything particularly challenging about this module.</p>
            </div>

        </div>
    );
}