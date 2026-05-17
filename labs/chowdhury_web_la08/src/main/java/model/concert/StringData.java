package model.concert;
public class StringData {
    public String concert_id = "";     // auto-increment primary key
    public String concert_title = "";     // varChar 45, must be unique
    public String image_url = "";
    public String ticket_price = "";
    public String user_rating = "";
    public String city_name = "";
    public String attendance = "";
    public String review = "";
    public String web_user_id = "";
    public String user_email = ""; // not actually in the concert table, but we want to send it to the UI, so we put it here.
    public String errorMsg = "";      // not actually in the database, used by the app 
                                      // to convey success or failure.    
    // default constructor leaves all data members with empty string (Nothing null).
    public StringData() {
    }

    public int characterCount() {
        String s = this.concert_id + this.concert_title + this.image_url +
                this.ticket_price + this.user_rating + this.city_name +
                this.attendance + this.review + this.web_user_id + this.user_email;
        return s.length();
    }

    // not required, can be useful for debugging, e.g.,
    // System.println(sdObj.toString());
    public String toString() {
        return "Concert Id:" + this.concert_id
                + ", Concert Title: " + this.concert_title
                + ", Image URL: " + this.image_url
                + ", Ticket Price: " + this.ticket_price
                + ", User Rating: " + this.user_rating
                + ", City Name: " + this.city_name
                + ", Attendance: " + this.attendance
                + ", Review: " + this.review
                + ", Web User Id: " + this.web_user_id
                + ", User Email: " + this.user_email;
    }
}
