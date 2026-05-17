package model.concert;

import java.sql.PreparedStatement;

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

    public static StringData getById(String concertId, DbConn dbc) {
        StringData result = new StringData();
        String sql = "SELECT concert_id, concert_title, image_url, ticket_price, user_rating, " +
                    "city_name, attendance, review, concert.web_user_id, user_email " +
                    "FROM concert, web_user " +
                    "WHERE concert.web_user_id = web_user.web_user_id " +
                    "AND concert_id = ?";
        try {
            java.sql.PreparedStatement stmt = dbc.getConn().prepareStatement(sql);
            stmt.setInt(1, Validate.convertInteger(concertId));
            java.sql.ResultSet rs = stmt.executeQuery();
            if (rs.next()) {
                result.concert_id    = rs.getString("concert_id");
                result.concert_title = rs.getString("concert_title");
                result.image_url     = rs.getString("image_url");
                result.ticket_price  = rs.getString("ticket_price");
                result.user_rating   = rs.getString("user_rating");
                result.city_name     = rs.getString("city_name");
                result.attendance    = rs.getString("attendance");
                result.review        = rs.getString("review");
                result.web_user_id   = rs.getString("web_user_id");
                result.user_email    = rs.getString("user_email");
            } else {
                result.errorMsg = "No concert found with id " + concertId;
            }
            rs.close();
            stmt.close();
        } catch (Exception e) {
            result.errorMsg = "DB error in getById: " + e.getMessage();
        }
        return result;
    }

    public static StringData update(StringData updateData, DbConn dbc) {
        StringData errorMsgs = new StringData();
        errorMsgs = validate(updateData);

        // Also validate the concert_id itself for update
        if (Validate.integerMsg(updateData.concert_id, true).length() > 0) {
            errorMsgs.errorMsg = "Invalid concert ID for update.";
            return errorMsgs;
        }

        if (errorMsgs.characterCount() > 0) {
            errorMsgs.errorMsg = "Please correct the errors below and try again.";
            return errorMsgs;
        }

        String sql = "UPDATE concert SET concert_title = ?, image_url = ?, ticket_price = ?, " +
                    "user_rating = ?, city_name = ?, attendance = ?, review = ?, " +
                    "web_user_id = ? WHERE concert_id = ?";

        PrepStatement pStatement = new PrepStatement(dbc, sql);
        pStatement.setString(1, updateData.concert_title.trim());
        pStatement.setString(2, updateData.image_url.trim());
        pStatement.setBigDecimal(3, Validate.convertDecimal(updateData.ticket_price));
        pStatement.setInt(4, Validate.convertInteger(updateData.user_rating));
        pStatement.setString(5, updateData.city_name.trim());
        pStatement.setString(6, updateData.attendance.trim());
        pStatement.setString(7, updateData.review.trim());
        pStatement.setInt(8, Validate.convertInteger(updateData.web_user_id));
        pStatement.setInt(9, Validate.convertInteger(updateData.concert_id));

        int numRows = pStatement.executeUpdate();
        errorMsgs.errorMsg = pStatement.getErrorMsg();

        if (errorMsgs.errorMsg.length() == 0) {
            if (numRows != 1) {
                errorMsgs.errorMsg = numRows + " records were updated when exactly 1 was expected.";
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

    public static StringData delete(DbConn dbc, String userId) {

        StringData sd = new StringData();

        if (userId == null) {
            sd.errorMsg = "model.concert.DbMods.delete: " +
                    "cannot delete concert record because 'concert_id' is null";
            return sd;
        }

        sd.errorMsg = dbc.getErr();
        if (sd.errorMsg.length() > 0) { // cannot proceed, db error
            return sd;
        }

        try {

            String sql = "DELETE FROM concert WHERE concert_id = ?";

            // Compile the SQL (checking for syntax errors against the connected DB).
            PreparedStatement pStatement = dbc.getConn().prepareStatement(sql);

            // Encode user data into the prepared statement.
            pStatement.setString(1, userId);

            int numRowsDeleted = pStatement.executeUpdate();

            if (numRowsDeleted == 0) {
                sd.errorMsg = "Record not deleted - there was no record with concert_id " + userId;
            } else if (numRowsDeleted > 1) {
                sd.errorMsg = "Programmer Error: > 1 record deleted. Did you forget the WHERE clause?";
            }

        } catch (Exception e) {
            sd.errorMsg = "Exception thrown in model.concert.DbMods.delete(): " + e.getMessage();
        }

        return sd;
    }
}