package com.jaguar.menu.repository;


import com.jaguar.menu.domain.Menu;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Spring Data JPA repository for the AccountCode entity.
 */
public interface MenuRepository extends JpaRepository<Menu, String> {

}
