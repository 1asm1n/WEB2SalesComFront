package br.edu.ufop.web.sales.controller;

import br.edu.ufop.web.sales.entity.Event;
import br.edu.ufop.web.sales.entity.Sale;
import br.edu.ufop.web.sales.repository.EventRepository;
import br.edu.ufop.web.sales.repository.SaleRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/sales")
@RequiredArgsConstructor
public class SaleController {

    private final SaleRepository saleRepository;
    private final EventRepository eventRepository;

    @PostMapping
    public ResponseEntity<Sale> create(@RequestBody Sale sale) {
        final Long eventId = sale.getEvent().getId();
        final Event event = eventRepository.findById(eventId).orElseThrow();

        final double ticketPrice = event.getTicketPrice();
        final int quantity = sale.getQuantity();

        sale.setTotalAmount(ticketPrice * quantity);
        sale.setStatus("EM_ABERTO");

        final Sale createdSale = saleRepository.save(sale);
        return ResponseEntity.ok(createdSale);
    }

    @GetMapping
    public ResponseEntity<List<Sale>> findAll() {
        final List<Sale> sales = saleRepository.findAll();
        return ResponseEntity.ok(sales);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Sale> findById(@PathVariable(value = "id") Long id) {
        final Sale sale = saleRepository.findById(id).orElseThrow();
        return ResponseEntity.ok(sale);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Sale> update(
            @PathVariable(value = "id") Long id,
            @RequestBody Sale sale
    ) {
        sale.setId(id);
        final Sale updatedSale = saleRepository.save(sale);
        return ResponseEntity.ok(updatedSale);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable(value = "id") Long id) {
        saleRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}