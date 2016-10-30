package com.jaguar.menu.web.rest;

import com.codahale.metrics.annotation.Timed;
import com.jaguar.menu.domain.Menu;
import com.jaguar.menu.repository.MenuRepository;
import com.jaguar.menu.web.rest.dto.ResponseVO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.inject.Inject;
import javax.servlet.http.HttpServletResponse;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

/**
 * REST controller for managing Menu.
 */
@RestController
@RequestMapping("/app")
public class MenuResource {

    private final Logger log = LoggerFactory.getLogger(MenuResource.class);

    @Inject
    private MenuRepository menuRepository;

/**
     * POST  /rest/customeraddresss -> Create a new menu.
     */

    @RequestMapping(value = "/rest/menu",
            method = RequestMethod.POST,
            produces = "application/json")
    @Timed
    public ResponseEntity<ResponseVO> create(@RequestBody Menu menu) {
        log.debug("REST request to save Menu : {}", menu);
        ResponseVO responseVO = null;

        if(menu!=null){
            try{
                responseVO = new ResponseVO();

                menuRepository.save(menu);
                responseVO.setCode(menu.getCode());
                responseVO.setDisplayMessage("Saved Successfully");
                return new ResponseEntity<ResponseVO>(responseVO,HttpStatus.OK);

            }catch (Exception e){
                e.printStackTrace();
            }finally {
                menu = null;
            }
        }
        responseVO.setDisplayMessage("Nothing to Save");
        return new ResponseEntity<ResponseVO>(responseVO,HttpStatus.NO_CONTENT);
    }

/**
     * GET  /rest/menu -> get all the menu.
     */

    @RequestMapping(value = "/rest/menu",
            method = RequestMethod.GET,
            produces = "application/json")
    @Timed
    public List<Menu> getAll() {
        log.debug("REST request to get all Menu");
        //return convertToTreeFormat(menuRepository.findAll());
       return menuRepository.findAll();
    }


    /**
     * GET  /rest/menu/:id -> get the "id" menu.
     */

    @RequestMapping(value = "/rest/menu/{code}",
            method = RequestMethod.GET,
            produces = "application/json")
    @Timed
    public ResponseEntity<Menu> get(@PathVariable String code, HttpServletResponse response) {
        log.debug("REST request to get Menu : {}", code);
        Menu menu = menuRepository.findOne(code);
        if (menu == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(menu, HttpStatus.OK);
    }

/**
     * DELETE  /rest/menu/:id -> delete the "id" menu.
     */

    @RequestMapping(value = "/rest/menu/{code}",
            method = RequestMethod.DELETE,
            produces = "application/json")
    @Timed
    public void delete(@PathVariable String code) {
        log.debug("REST request to delete Menu : {}", code);
        menuRepository.delete(code);
    }

    private List<Menu> convertToTreeFormat(List<Menu> menus) {
        Iterator<Menu> menuIterator = null;
        List resultList = null;
        Menu menu = null;
        if(menus.size()!=0) {
            resultList = new ArrayList();
            try {
                menuIterator = menus.iterator();
                while (menuIterator.hasNext()){
                    menu = (Menu)menuIterator.next();
                    if(menu.getCode().equalsIgnoreCase(menu.getParentCode())){

                    }
                }
            }catch (Exception e){
                e.printStackTrace();
            }finally {
                menus = null;
            }
        }

        return null;
    }



}
