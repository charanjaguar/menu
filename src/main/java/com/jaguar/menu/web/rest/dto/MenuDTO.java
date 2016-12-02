package com.jaguar.menu.web.rest.dto;

/**
 * Created by aman on 26/03/15.
 */
public class MenuDTO {
    private String code;
    private String name;
    private String url;
    private String parentCode;
    private String parentUrl;
    private String menuType;
    private String description;
    private String modules;
    private Integer itemOrder;
    private Boolean mobile;
    private String hotKey;

    public MenuDTO(String code, String name, String url, String parentCode, String parentUrl, String menuType, String description, String modules, Integer itemOrder, Boolean mobile, String hotKey) {
        this.code = code;
        this.name = name;
        this.url = url;
        this.parentCode = parentCode;
        this.parentUrl = parentUrl;
        this.menuType = menuType;
        this.description = description;
        this.modules = modules;
        this.itemOrder = itemOrder;
        this.mobile = mobile;
        this.hotKey = hotKey;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public String getParentCode() {
        return parentCode;
    }

    public void setParentCode(String parentCode) {
        this.parentCode = parentCode;
    }

    public String getParentUrl() {
        return parentUrl;
    }

    public void setParentUrl(String parentUrl) {
        this.parentUrl = parentUrl;
    }

    public String getMenuType() {
        return menuType;
    }

    public void setMenuType(String menuType) {
        this.menuType = menuType;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getModules() {
        return modules;
    }

    public void setModules(String modules) {
        this.modules = modules;
    }

    public Integer getItemOrder() {
        return itemOrder;
    }

    public void setItemOrder(Integer itemOrder) {
        this.itemOrder = itemOrder;
    }

    public Boolean getMobile() {
        return mobile;
    }

    public void setMobile(Boolean mobile) {
        this.mobile = mobile;
    }

    public String getHotKey() {
        return hotKey;
    }

    public void setHotKey(String hotKey) {
        this.hotKey = hotKey;
    }
}
