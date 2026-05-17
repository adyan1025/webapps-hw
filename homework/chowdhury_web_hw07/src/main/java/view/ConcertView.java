package view;

import java.sql.PreparedStatement;
import java.sql.ResultSet;

import model.concert.*;
import dbUtils.*;

public class ConcertView {
    public static StringDataList getAllUsers(DbConn dbc) {

        // sdl will be an empty array and DbError with "" 
        StringDataList sdl = new StringDataList(); 

        sdl.dbError = dbc.getErr(); // returns "" if connection is good, else db error msg.
        if (sdl.dbError.length() > 0) {
            return sdl; // cannot proceed, db error (and that's been recorded in return object).
        }
        
        // sd will have all of it's fields initialized to ""
        StringData sd = new StringData();
        
        try {
            String sql = "SELECT concert_id, concert_title, image_url, ticket_price, user_rating, city_name, attendance, review, concert.web_user_id, web_user.web_user_id, web_user.user_email "
                    + "FROM concert, web_user WHERE concert.web_user_id = web_user.web_user_id "
                    + "ORDER BY concert_id ";  // always order by something, not just random order.
            
            PreparedStatement stmt = dbc.getConn().prepareStatement(sql);
            ResultSet results = stmt.executeQuery();

            while (results.next()) {
                
                sd = new StringData();
                
                // the Format methods do not throw exceptions. If they find illegal data (like you 
                // tried to format a date as an integer), they return an error message (instead of 
                // returning the formatted value). So, you'll see these error messages right in the 
                // API output (JSON data) and/or you'll see it on the page in the UI.

                sd.concert_id = Format.fmtInteger(results.getObject("concert_id"));
                sd.concert_title = Format.fmtString(results.getObject("concert_title"));
                sd.image_url = Format.fmtString(results.getObject("image_url"));
                sd.ticket_price = Format.fmtDollar(results.getObject("ticket_price"));
                sd.user_rating = Format.fmtInteger(results.getObject("user_rating"));
                sd.city_name = Format.fmtString(results.getObject("city_name"));
                sd.attendance = Format.fmtString(results.getObject("attendance"));
                sd.review = Format.fmtString(results.getObject("review"));
                sd.web_user_id = Format.fmtInteger(results.getObject("concert.web_user_id"));
                sd.user_email = Format.fmtString(results.getObject("web_user.user_email"));
                sdl.add(sd);
            }
            results.close();
            stmt.close();
        } catch (Exception e) {
            sd.errorMsg = "Exception thrown in ConcertView.getAllUsers(): " + e.getMessage();
            sdl.add(sd);
        }
        return sdl;
    }
}
