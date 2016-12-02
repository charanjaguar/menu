package com.jaguar.menu.web.rest;

import com.codahale.metrics.annotation.Timed;
import com.jaguar.menu.domain.ClientMenu;
import com.jaguar.menu.repository.ClientMenuRepository;
import com.jaguar.menu.web.rest.dto.ClientMenuDTO;
import com.jaguar.menu.web.rest.dto.MenuDTO;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import javax.inject.Inject;
import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import javax.persistence.Query;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;
import java.util.Iterator;
import java.util.List;

/**
 * REST controller for managing ClientMenu.
 */
@RestController
@RequestMapping("/app")
@Transactional
public class ClientMenuResource {

    private final Logger log = LoggerFactory.getLogger(ClientMenuResource.class);

    @Inject
    private ClientMenuRepository clientMenuRepository;

    private static final int BYTES_DOWNLOAD = 1024;

    @PersistenceContext
    EntityManager em;

    /**
     * POST  /rest/customeraddresss -> Create a new appRole.
     */
    @RequestMapping(value = "/rest/clientMenu",
            method = RequestMethod.POST,
            produces = "application/json")
    @Timed
    public ResponseEntity<String> create(@RequestBody ClientMenuDTO clientMenuDTO) {
        log.debug("REST request to save ClientMenu : {}", clientMenuDTO);

        if (clientMenuDTO.getClientCode() != null) {

            Query query = null;
            String a = null;
            ClientMenu clientMenu = null;
            List menuItems = clientMenuDTO.getMenuCodes();
            try {
                a = "delete FROM ClientMenu cm WHERE cm.clientCode='" + clientMenuDTO.getClientCode()+"'";
                query = em.createQuery(a);
                query.executeUpdate();
                for(int i=0;i<menuItems.size();i++) {
                    clientMenu = new ClientMenu();
                    clientMenu.setClientCode(clientMenuDTO.getClientCode());
                    clientMenu.setMenuCode(menuItems.get(i).toString());
                    clientMenuRepository.save(clientMenu);
                }
                return new ResponseEntity<String>("" + clientMenu.getId(), HttpStatus.OK);

            } catch (Exception e) {
                e.printStackTrace();
            } finally {
                clientMenu = null;
            }
        }
        return new ResponseEntity<String>("", HttpStatus.NO_CONTENT);
    }

    /**
     * GET  /rest/clientMenu -> get all the clientMenu.
     */
    @RequestMapping(value = "/rest/clientMenu",
            method = RequestMethod.GET,
            produces = "application/json")
    @Timed
    public List<ClientMenu> getAll() {
        log.debug("REST request to get all CustomerAddresss");
        return clientMenuRepository.findAll();
    }

    /**
     * GET  /rest/clientMenu/:id -> get the "id" clientMenu.
     */
    @RequestMapping(value = "/rest/clientMenu/{id}",
            method = RequestMethod.GET,
            produces = "application/json")
    @Timed
    public ResponseEntity<ClientMenu> get(@PathVariable Long id, HttpServletResponse response) {
        log.debug("REST request to get ClientMenu : {}", id);
        ClientMenu clientMenu = clientMenuRepository.findOne(id);
        if (clientMenu == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(clientMenu, HttpStatus.OK);
    }

    /**
     * DELETE  /rest/clientMenu/:id -> delete the "id" clientMenu.
     */
    @RequestMapping(value = "/rest/clientMenu/{id}",
            method = RequestMethod.DELETE,
            produces = "application/json")
    @Timed
    public void delete(@PathVariable Long id) {
        log.debug("REST request to delete ClientMenu : {}", id);
        clientMenuRepository.delete(id);
    }

    @RequestMapping(value = "/rest/clientAttachedMenu/{clientCode}",
                method = RequestMethod.GET,
                produces = "application/json")
    @Timed
    public List<ClientMenu> getClentMenuById(@PathVariable("clientCode") String clientCode){

        return clientMenuRepository.getByMenuClientCode(clientCode);
    }

    @RequestMapping(value="/rest/downLoadClientMenu/{clientCode}/{format}",
                    method = RequestMethod.GET,
    produces = "application/json")
    @Timed
    public void downLoadClientMenu(@PathVariable("clientCode")String clientCode, @PathVariable("format")String format, HttpServletResponse response,HttpServletRequest request){
        String content = null, fileName = null;
        File file = null;
        Writer writer = null;
        InputStream inputStream = null;
        OutputStream stream = null;
        String query= null;
        try{
            query = "select new com.jaguar.menu.web.rest.dto.MenuDTO(m.code,m.name,m.url,m.parentCode,m.parentUrl,m.menuType,m.description,m.modules,m.itemOrder,m.mobile,m.hotKey)" +
                " from ClientMenu c JOIN c.menu m where c.clientCode = ?1";
            List<MenuDTO> menus = em.createQuery(query).setParameter(1,clientCode).getResultList();
            if (format.equalsIgnoreCase("txt")) {
                fileName = "ClientMenu.txt";
                content = writeInsertCommand(menus);
            } else {
                fileName = "ClientMenu.json";
                content = writeJson(menus);
            }
            file = new File(request.getServletContext().getRealPath("/" + fileName));
            if(!file.exists()){
                file.createNewFile();
            }
            FileWriter fw = new FileWriter(file.getAbsoluteFile());
            BufferedWriter bw = new BufferedWriter(fw);
            //writer = new BufferedWriter(new FileWriter(file));
            bw.write(content);
            bw.close();
             stream = response.getOutputStream();
            stream.write(content.getBytes());
            response.setContentType("text/plain");
            response.setHeader("Content-Disposition", "attachment;filename=" + fileName);
        }catch (IOException ie){
            ie.printStackTrace();
        }finally {
            clientCode = null;
        }
    }

    private String writeInsertCommand(List<MenuDTO> menus) {
        String content = "delete from MENU;\n";
        Iterator iterator = menus.iterator();
        MenuDTO menuDTO = null;
        while (iterator.hasNext()){
            menuDTO =(MenuDTO)iterator.next();
            content = content + "insert into MENU (code,name,url,parent_code,parent_url,menu_type,description,modules,item_order,mobile,hot_key) values ('"+
                menuDTO.getCode()+"','"+menuDTO.getName()+"'," +
                ((menuDTO.getUrl() == null) ? "NULL,": "'"+menuDTO.getUrl()+"',") +
                ((menuDTO.getParentCode() == null) ? "NULL,": "'"+menuDTO.getParentCode()+"',") +
                ((menuDTO.getParentUrl() == null) ? "NULL,": "'"+menuDTO.getParentUrl()+"',") +
                ((menuDTO.getMenuType() == null) ? "NULL,": "'"+menuDTO.getMenuType()+"',") +
                ((menuDTO.getDescription() == null) ? "NULL,": "'"+menuDTO.getDescription()+"',") +
                ((menuDTO.getModules() == null) ? "NULL,": "'"+menuDTO.getModules()+"',") +
                menuDTO.getItemOrder() + "," +
                ((menuDTO.getMobile() == null) ? "NULL,": menuDTO.getMobile()+",") +
                ((menuDTO.getHotKey() == null) ? "NULL,": "'"+menuDTO.getHotKey()+"'") + ");\n";
            //System.out.println("content is***********"+content);
        }
        return content;
    }
    private String writeJson(List<MenuDTO> menus) {
        String content = "";
        Iterator iterator = menus.iterator();
        MenuDTO menuDTO = null;
        JSONArray dataOutMap = new JSONArray();
        try{

            while (iterator.hasNext()){
                menuDTO =(MenuDTO)iterator.next();
                JSONObject map = new JSONObject();
                map.put("code",menuDTO.getCode());
                map.put("name",menuDTO.getName());
                map.put("url",menuDTO.getUrl());
                map.put("parentCode",menuDTO.getParentCode());
                map.put("parentUrl",menuDTO.getParentUrl());
                map.put("menuType",menuDTO.getMenuType());
                map.put("description",menuDTO.getDescription());
                map.put("modules",menuDTO.getModules());
                map.put("itemOrder",menuDTO.getItemOrder());
                map.put("mobile",menuDTO.getMobile());
                map.put("hotKey",menuDTO.getHotKey());
                dataOutMap.add(map);
            }

            return dataOutMap.toJSONString();
        }catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

}
