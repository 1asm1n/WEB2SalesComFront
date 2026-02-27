package br.edu.ufop.web.sales.repository;

import br.edu.ufop.web.sales.entity.Sale;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface SaleRepository extends JpaRepository<Sale, Long> {


    List<Sale> findByStatus(String status);
    List<Sale> findByStatusContainingIgnoreCase(String status);


    List<Sale> findByEvent_Id(Long eventId);


    @Query(value = "SELECT s FROM Sale s WHERE s.totalAmount = :totalAmount")
    Optional<Sale> procurarPorTotal(@Param("totalAmount") Double totalAmount);





}