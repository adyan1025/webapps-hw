package model.concert;

public class StringData {
    public String concert_id      = "";
    public String concert_title   = "";
    public String image_url       = "";
    public String ticket_price    = "";
    public String user_rating     = "";
    public String city_name       = "";
    public String attendance      = "";
    public String review          = "";
    public String web_user_id     = "";
    public String user_email      = "";

    public String concert_titleErr = "";
    public String image_urlErr     = "";
    public String ticket_priceErr  = "";
    public String user_ratingErr   = "";
    public String city_nameErr     = "";
    public String attendanceErr    = "";
    public String reviewErr        = "";
    public String web_user_idErr   = "";

    public String errorMsg        = "";

    public int characterCount() {
        String s = concert_titleErr + image_urlErr + ticket_priceErr +
                   user_ratingErr + city_nameErr + attendanceErr +
                   reviewErr + web_user_idErr;
        return s.length();
    }
}