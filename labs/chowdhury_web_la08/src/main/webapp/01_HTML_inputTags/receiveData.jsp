
<%@page contentType="text/html" pageEncoding="UTF-8"%>

<%@page language="java" import="java.util.Enumeration" %>

<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>JSP Page</title>
        <style>
            body {
                font-family: sans-serif;
                line-height: 1.5rem;
                padding: 0.5rem;
                font-size: 0.9rem;
            }
            span {
                width: 25rem;
            }
        </style>
    </head>
    <body>
        <h1>Server Side Web Page</h1>
        <p>
            I wrote (and published) this page so that you could practice sending form data to a 
            Server Side Web Page (without you having to create and publish such a page). 
            This simple page just extracts all the parameters that you have sent to it and prints 
            their names and values on the page (list is shown at the bottom of this page).  
        </p>
        <p>
            A "Server Side Web Page" can do things that a (client side) HTML page cannot, e.g., 
            access a database. A Server Side Web Page runs on the server (building the page
            dynamically on the server), then it sends the page to the client. This page can be 
            an HTML Page (like this one) -- with user interface, or a page full of JSON data 
            (like some of the third party Web APIs that we called in the AJAX Tutorial). 
        </p>
        <p>
            If you want to test out posting form data to this Server Side Web Page, create 
            a &lt;form> with named &lt;input> tags and a submit button  -- like this: 
        </p>

        <pre>
    &lt;form method="post" action="https://cis-linux2.temple.edu/tomcat10/sallyk/receiveData.jsp">  
        Email &lt;input name="emailAddress"/> 
        &lt;br/>
        Your college &lt;input name="college"/>
        &lt;br/>
        &lt;input type="submit" value="An Actual Submit Button"> &nbsp; 
    &lt;form>       </pre>

        <p style="font-weight:bold">
            Here is the list of named input tags (you passed to this page), and their values: 
        </p>
        <ul>
            <%
                Enumeration eNum = request.getParameterNames();
                while (eNum.hasMoreElements()) {
                    String paramName = eNum.nextElement().toString();
                    out.println("<li>" + paramName + ": " + request.getParameter(paramName) + "</li>");
                }
            %>
        </ul>
    </body>
</html>
