package model.concert;

import java.sql.PreparedStatement;
import java.sql.ResultSet;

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

    public static StringData findById(DbConn dbc, String id) {
        StringData sd = new StringData();

        if (id == null) {
            sd.errorMsg = "Cannot findById (concert): id is null";
            return sd;
        }

        Integer intId;
        try {
            intId = Integer.valueOf(id);
        } catch (Exception e) {
            sd.errorMsg = "Cannot findById (concert): URL parameter 'id' cannot be converted to an Integer.";
            return sd;
        }

        try {
            String sql = "SELECT concert_id, concert_title, image_url, ticket_price, user_rating, " +
                        "city_name, attendance, review, concert.web_user_id " +
                        "FROM concert JOIN web_user ON concert.web_user_id = web_user.web_user_id " +
                        "WHERE concert_id = ?";

            PreparedStatement stmt = dbc.getConn().prepareStatement(sql);
            stmt.setInt(1, intId);

            ResultSet results = stmt.executeQuery();

            if (results.next()) {
                sd.concert_id    = Format.fmtInteger(results.getObject("concert_id"));
                sd.concert_title = Format.fmtString(results.getObject("concert_title"));
                sd.image_url     = Format.fmtString(results.getObject("image_url"));
                sd.ticket_price  = Format.fmtDollar(results.getObject("ticket_price"));
                sd.user_rating   = Format.fmtInteger(results.getObject("user_rating"));
                sd.city_name     = Format.fmtString(results.getObject("city_name"));
                sd.attendance    = Format.fmtString(results.getObject("attendance"));
                sd.review        = Format.fmtString(results.getObject("review"));
                sd.web_user_id   = Format.fmtInteger(results.getObject("web_user_id")); // fixed: was "concert.web_user_id"
            } else {
                sd.errorMsg = "No concert found with ID: " + intId;
            }

            results.close();
            stmt.close();

        } catch (Exception e) {
            sd.errorMsg = "Exception thrown in model.concert.DbMods.findById(): " + e.getMessage();
        }

        return sd;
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

    public static StringData update(StringData inputData, DbConn dbc) {
        StringData errorMsgs = new StringData();
        errorMsgs = validate(inputData);

        if (errorMsgs.characterCount() > 0) {
            errorMsgs.errorMsg = "Please correct the errors below and try again.";
            return errorMsgs;
        }

        String sql = "UPDATE concert SET " +
                     "concert_title = ?, " +
                     "image_url = ?, " +
                     "ticket_price = ?, " +
                     "user_rating = ?, " +
                     "city_name = ?, " +
                     "attendance = ?, " +
                     "review = ?, " +
                     "web_user_id = ? " +
                     "WHERE concert_id = ?";

        PrepStatement pStatement = new PrepStatement(dbc, sql);

        pStatement.setString(1, inputData.concert_title.trim());
        pStatement.setString(2, inputData.image_url.trim());
        pStatement.setBigDecimal(3, Validate.convertDecimal(inputData.ticket_price));
        pStatement.setInt(4, Validate.convertInteger(inputData.user_rating));
        pStatement.setString(5, inputData.city_name.trim());
        pStatement.setString(6, inputData.attendance.trim());
        pStatement.setString(7, inputData.review.trim());
        pStatement.setInt(8, Validate.convertInteger(inputData.web_user_id));
        pStatement.setInt(9, Validate.convertInteger(inputData.concert_id));

        int numRows = pStatement.executeUpdate();

        errorMsgs.errorMsg = pStatement.getErrorMsg();
        if (errorMsgs.errorMsg.length() == 0) {
            if (numRows == 1) {
                errorMsgs.errorMsg = "";
            } else {
                errorMsgs.errorMsg = numRows + " rows updated when exactly 1 was expected.";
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