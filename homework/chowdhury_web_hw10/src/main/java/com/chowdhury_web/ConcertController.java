package com.chowdhury_web;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.fasterxml.jackson.databind.ObjectMapper;

import model.concert.*;
import dbUtils.*;
import view.ConcertView;

@RestController
public class ConcertController {
    
    @RequestMapping(value = "/concert/getAll", produces = "application/json")
    public String getConcerts() {

        StringDataList list = new StringDataList(); // dbError empty, list empty
        DbConn dbc = new DbConn();
        list = ConcertView.getAllUsers(dbc);

        dbc.close(); // EVERY code path that opens a db connection must close it
                     // (or else you have a database connection leak).

        return Json.toJson(list); // convert sdl obj to JSON Format and return that.
    }

    @RequestMapping(value = "/concert/insert", params = {"jsonData"}, produces = "application/json")
    public String insert(@RequestParam("jsonData") String jsonInsertData) {
        StringData errorMsgs = new StringData();

        if ((jsonInsertData == null) || jsonInsertData.length() == 0) {
            errorMsgs.errorMsg = "Cannot insert. No concert data was provided in JSON format";
        } else {
            System.out.println("concert data for insert (JSON): " + jsonInsertData);
            try {
                ObjectMapper mapper = new ObjectMapper();
                StringData insertData = mapper.readValue(jsonInsertData, StringData.class);
                System.out.println("concert data for insert (java obj): " + insertData.toString());

                DbConn dbc = new DbConn();
                errorMsgs.errorMsg = dbc.getErr();
                if (errorMsgs.errorMsg.length() == 0) {
                    errorMsgs = DbMods.insert(insertData, dbc);
                }
                dbc.close();
            } catch (Exception e) {
                String msg = "Could not convert jsonData to model.concert.StringData obj: " +
                        jsonInsertData + " - or other error in controller for 'concert/insert': " +
                        e.getMessage();
                System.out.println(msg);
                errorMsgs.errorMsg += ". " + msg;
            }
        }
        return Json.toJson(errorMsgs);
    }

    @RequestMapping(value = "/concert/getById", params = { "concertId" }, produces = "application/json")
    public String getById(@RequestParam("concertId") String concertId) {
        StringData sd = new StringData();
        DbConn dbc = new DbConn();
        sd = DbMods.getById(concertId, dbc);
        dbc.close();
        return Json.toJson(sd);
    }

    @RequestMapping(value = "/concert/update", params = { "jsonData" }, produces = "application/json")
    public String update(@RequestParam("jsonData") String jsonUpdateData) {
        StringData errorData = new StringData();
        if ((jsonUpdateData == null) || jsonUpdateData.length() == 0) {
            errorData.errorMsg = "Cannot update. No concert data was provided in JSON format";
        } else {
            try {
                ObjectMapper mapper = new ObjectMapper();
                StringData updateData = mapper.readValue(jsonUpdateData, StringData.class);
                DbConn dbc = new DbConn();
                errorData = DbMods.update(updateData, dbc);
                dbc.close();
            } catch (Exception e) {
                errorData.errorMsg = "Unexpected error in controller for 'concert/update': " + e.getMessage();
            }
        }
        return Json.toJson(errorData);
    }

    @RequestMapping(value = "/concert/delete", params = {
            "concertId" }, produces = "application/json")
    public String delete(@RequestParam("concertId") String deleteConcertId) {
        StringData sd = new StringData();
        if (deleteConcertId == null) {
            sd.errorMsg = "Error: URL must be concert/getById?concertId=xx, where " +
                    "xx is the concert_id of the concert record to be deleted.";
        } else {
            DbConn dbc = new DbConn();
            sd = DbMods.delete(dbc, deleteConcertId);
            dbc.close(); // EVERY code path that opens a db connection must close it
            // (or else you have a database connection leak).
        }
        return Json.toJson(sd);
    }
}
