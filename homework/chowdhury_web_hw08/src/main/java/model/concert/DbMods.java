package model.concert;

import dbUtils.*;

public class DbMods {

    private static StringData validate(StringData inputData) {
        StringData errorMsgs = new StringData();

        errorMsgs.concert_titleErr = Validate.stringMsg(inputData.concert_title, 150, true);
        errorMsgs.image_urlErr     = Validate.stringMsg(inputData.image_url, 255, false);
        errorMsgs.ticket_priceErr  = Validate.decimalMsg(inputData.ticket_price, false);
        errorMsgs.user_ratingErr   = Validate.integerMsg(inputData.user_rating, false);
        errorMsgs.city_nameErr     = Validate.stringMsg(inputData.city_name, 80, false);
        errorMsgs.attendanceErr    = Validate.stringMsg(inputData.attendance, 20, false);
        errorMsgs.reviewErr        = Validate.stringMsg(inputData.review, 500, false);
        errorMsgs.web_user_idErr   = Validate.integerMsg(inputData.web_user_id, true);

        if (errorMsgs.web_user_idErr.length() > 0) {
            errorMsgs.web_user_idErr = "Please select a web user";
        }

        return errorMsgs;
    }

    public static StringData insert(StringData inputData, DbConn dbc) {
        StringData errorMsgs = new StringData();
        errorMsgs = validate(inputData);

        if (errorMsgs.characterCount() > 0) {
            errorMsgs.errorMsg = "Please correct the errors below and try again.";
            return errorMsgs;
        }

        String sql = "INSERT INTO concert " +
                    "(concert_title, image_url, ticket_price, user_rating, " +
                    "city_name, attendance, review, web_user_id) " +
                    "VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

        PrepStatement pStatement = new PrepStatement(dbc, sql);

        pStatement.setString(1, inputData.concert_title.trim());
        pStatement.setString(2, inputData.image_url.trim());
        pStatement.setBigDecimal(3, Validate.convertDecimal(inputData.ticket_price));
        pStatement.setInt(4, Validate.convertInteger(inputData.user_rating));
        pStatement.setString(5, inputData.city_name.trim());
        pStatement.setString(6, inputData.attendance.trim());
        pStatement.setString(7, inputData.review.trim());
        pStatement.setInt(8, Validate.convertInteger(inputData.web_user_id));

        int numRows = pStatement.executeUpdate();

        errorMsgs.errorMsg = pStatement.getErrorMsg();
        if (errorMsgs.errorMsg.length() == 0) {
            if (numRows == 1) {
                errorMsgs.errorMsg = "";
            } else {
                errorMsgs.errorMsg = numRows + " records were inserted when exactly 1 was expected.";
            }
        } else if (errorMsgs.errorMsg.contains("foreign key")) {
            errorMsgs.errorMsg = "Invalid Web User - " + pStatement.getErrorMsg();
        } else if (errorMsgs.errorMsg.contains("Duplicate entry")) {
            errorMsgs.errorMsg = "That concert title is already taken - " + pStatement.getErrorMsg();
        } else {
            errorMsgs.errorMsg = "Database error, please try again later - " + pStatement.getErrorMsg();
        }

        return errorMsgs;
    }
}