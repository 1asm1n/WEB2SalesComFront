package br.edu.ufop.web.sales.repository;

import br.edu.ufop.web.sales.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface EventRepository extends JpaRepository<Event, Long> {


    List<Event> findByType(String type);
    List<Event> findByTypeContainingIgnoreCase(String type);


    List<Event> findByDescriptionContainingIgnoreCase(String description);


    List<Event> findByEventDateTimeBetween(LocalDateTime start, LocalDateTime end);


    @Query(value = "SELECT e FROM Event e WHERE e.ticketPrice = :ticketPrice")
    Optional<Event> procurarPorPreco(@Param("ticketPrice") Double ticketPrice);





}