package com.jaguar.menu.repository;

import com.jaguar.menu.domain.Client;
import com.jaguar.menu.domain.ClientUsers;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ClientUsersRepository extends JpaRepository<ClientUsers, Long> {

    List<ClientUsers> findAllByOrderByClientCodeAsc();

}
