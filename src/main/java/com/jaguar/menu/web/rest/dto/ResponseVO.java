package com.jaguar.menu.web.rest.dto;

import java.io.Serializable;

/**
 * Created by aman on 04/10/15.
 */
public class ResponseVO implements Serializable {
    private String displayMessage;
    private String code;

    public String getDisplayMessage() {
        return displayMessage;
    }

    public void setDisplayMessage(String displayMessage) {
        this.displayMessage = displayMessage;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }
}
