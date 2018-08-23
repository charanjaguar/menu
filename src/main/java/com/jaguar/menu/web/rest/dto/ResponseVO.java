package com.jaguar.menu.web.rest.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.io.Serializable;

/**
 * Created by aman on 04/10/15.
 */
@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class ResponseVO implements Serializable {
    private String displayMessage;
    private String code;
    private Long id;
}
