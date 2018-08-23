package com.jaguar.menu.web.rest;

import com.codahale.metrics.annotation.Timed;
import com.jaguar.menu.domain.ClientUsers;
import com.jaguar.menu.repository.ClientUsersRepository;
import com.jaguar.menu.web.rest.dto.ResponseVO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.inject.Inject;
import java.util.List;

@RestController
@RequestMapping("/app")
public class ClientUsersResource {

    private final Logger log = LoggerFactory.getLogger(ClientUsersResource.class);

    @Inject
    private ClientUsersRepository clientUsersRepository;


    @RequestMapping(value = "/rest/clientUsers",
        method = RequestMethod.POST,
        produces = MediaType.APPLICATION_JSON_VALUE)
    @Timed
    public ResponseEntity<ResponseVO> create(@RequestBody ClientUsers clientUsers) {
        log.debug("REST request to save clientUsers : {}", clientUsers);
        ResponseVO responseVO = new ResponseVO();
        if(clientUsers != null){
            try{
                clientUsers = clientUsersRepository.save(clientUsers);
                responseVO.setId(clientUsers.getId());
                responseVO.setDisplayMessage("client user updated successfully");
                return new ResponseEntity<>(responseVO, HttpStatus.OK);

            }catch (Exception e){
                e.printStackTrace();
                responseVO.setDisplayMessage(e.getMessage());
                return new ResponseEntity<>(responseVO, HttpStatus.EXPECTATION_FAILED);
            }

        }
        responseVO.setDisplayMessage("No Content");
        return new ResponseEntity<>(responseVO, HttpStatus.EXPECTATION_FAILED);

    }

    @RequestMapping(value = "/rest/clientUsers",
        method = RequestMethod.GET,
        produces = MediaType.APPLICATION_JSON_VALUE)
    @Timed
    public List<ClientUsers> getAll() {
        log.debug("REST request to get all clientUsers");
        return clientUsersRepository.findAllByOrderByClientCodeAsc();
    }


    @RequestMapping(value = "/rest/clientUsers/{id}",
        method = RequestMethod.GET,
        produces = MediaType.APPLICATION_JSON_VALUE)
    @Timed
    public ResponseEntity<ClientUsers> get(@PathVariable Long id) {
        log.debug("REST request to get Client user by id : {}", id);
        ClientUsers clientUsers = clientUsersRepository.findOne(id);
        if (clientUsers == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(clientUsers, HttpStatus.OK);
    }

    @RequestMapping(value = "/rest/clientUsers/{id}",
        method = RequestMethod.DELETE,
        produces = MediaType.APPLICATION_JSON_VALUE)
    @Timed
    public ResponseEntity<ResponseVO> delete(@PathVariable Long id) {
        log.debug("REST request to delete Client User : {}", id);
        ResponseVO responseVO = new ResponseVO();

        if(id != null){
            try{
                clientUsersRepository.delete(id);
                responseVO.setDisplayMessage("client user deleted successfully!!!");
                return new ResponseEntity<>(responseVO, HttpStatus.OK);
            }catch (Exception e){
                e.printStackTrace();
                responseVO.setDisplayMessage(e.getMessage());
                return new ResponseEntity<>(responseVO, HttpStatus.EXPECTATION_FAILED);
            }

        }
        responseVO.setDisplayMessage("No Content");
        return new ResponseEntity<>(responseVO, HttpStatus.EXPECTATION_FAILED);
    }
}
