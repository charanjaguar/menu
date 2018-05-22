package com.jaguar.menu.repository;

import com.jaguar.menu.domain.Client;
        import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Spring Data JPA repository for the Client entity.
 */
public interface ClientRepository extends JpaRepository<Client, String> {

    List<Client> findAllByOrderByClientCodeAsc();

}
