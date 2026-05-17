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
    public String errorMsg = "";      // not actually in the database, used by the app 
                                      // to convey success or failure.    
}
