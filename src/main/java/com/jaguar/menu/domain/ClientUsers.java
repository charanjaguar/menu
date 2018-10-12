package com.jaguar.menu.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.persistence.*;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

@Entity
@Table(name="CLIENT_USERS")
@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class ClientUsers implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY )
    @Column(name="id", unique=true, nullable=false)
    private Long id;

    @Column(name = "client_code", nullable = false)
    private String clientCode;

    @Temporal(TemporalType.DATE)
    @Column(name = "date", length = 10)
    private Date date;

    @Column(name = "users_count")
    private Integer usersCount;

    @Column(name = "users", columnDefinition="clob")
    private String users;

    @Column(name = "balance_loan", precision = 15,scale = 2)
    private BigDecimal balanceLoan;

    @Column(name = "balance_instalment", precision = 15, scale = 2)
    private BigDecimal balanceInstalment;
}
