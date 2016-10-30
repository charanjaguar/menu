package com.jaguar.menu.repository;


import com.jaguar.menu.domain.ClientMenu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

/**
 * Spring Data JPA repository for the AccountCode entity.
 */
public interface ClientMenuRepository extends JpaRepository<ClientMenu, Long> {

    @Query("SELECT cm FROM ClientMenu cm where cm.clientCode=?1")
    List<ClientMenu> getByMenuClientCode(String clientCode);
}
