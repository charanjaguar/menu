package com.jaguar.menu.web.rest;

import com.codahale.metrics.annotation.Timed;
import com.jaguar.menu.domain.Client;
import com.jaguar.menu.repository.ClientRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.inject.Inject;
import javax.servlet.http.HttpServletResponse;
import java.util.List;

/**
 * REST controller for managing Client.
 */
@RestController
@RequestMapping("/app")
public class ClientResource {

    private final Logger log = LoggerFactory.getLogger(ClientResource.class);

    @Inject
    private ClientRepository clientRepository;

    /**
     * POST  /rest/clients -> Create a new client.
     */
    @RequestMapping(value = "/rest/clients",
            method = RequestMethod.POST,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @Timed
    public void create(@RequestBody Client client) {
        log.debug("REST request to save Client : {}", client);
        clientRepository.save(client);
    }

    /**
     * GET  /rest/clients -> get all the clients.
     */
    @RequestMapping(value = "/rest/clients",
            method = RequestMethod.GET,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @Timed
    public List<Client> getAll() {
        log.debug("REST request to get all Clients");
        return clientRepository.findAllByOrderByClientCodeAsc();
    }

    /**
     * GET  /rest/clients/:id -> get the "id" client.
     */
    @RequestMapping(value = "/rest/clients/{code}",
            method = RequestMethod.GET,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @Timed
    public ResponseEntity<Client> get(@PathVariable String code, HttpServletResponse response) {
        log.debug("REST request to get Client : {}", code);
        Client client = clientRepository.findOne(code);
        if (client == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(client, HttpStatus.OK);
    }

    /**
     * DELETE  /rest/clients/:id -> delete the "id" client.
     */
    @RequestMapping(value = "/rest/clients/{code}",
            method = RequestMethod.DELETE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @Timed
    public void delete(@PathVariable String code) {
        log.debug("REST request to delete Client : {}", code);
        clientRepository.delete(code);
    }
}
