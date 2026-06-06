package com.example.tienda.controller;

import com.example.tienda.model.Compra;
import com.example.tienda.model.Producto;
import com.example.tienda.repository.CompraRepository;
import com.example.tienda.repository.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@RestController
public class CompraController {

    @Autowired
    private CompraRepository compraRepository;

    @Autowired
    private ProductoRepository productoRepository;

    @PostMapping("/compra")
    public String comprar(@RequestParam int productoId,
                          @RequestParam String productoNombre,
                          @RequestParam int cantidad,
                          @RequestParam String nombre,
                          @RequestParam String telefono,
                          @RequestParam String direccion,
                          @RequestParam String metodoPago) {

        Optional<Producto> productoOpt = productoRepository.findById(productoId);
        if (!productoOpt.isPresent()) return "error";

        Producto producto = productoOpt.get();
        if (producto.getStock() < cantidad) return "stock";

        // Actualizar stock
        producto.setStock(producto.getStock() - cantidad);
        productoRepository.save(producto);

        // Guardar compra
        Compra c = new Compra();
        c.setProductoId(productoId);
        c.setProductoNombre(productoNombre);
        c.setCantidad(cantidad);
        c.setTotal(producto.getPrecio().multiply(BigDecimal.valueOf(cantidad)));
        c.setNombre(nombre);
        c.setTelefono(telefono);
        c.setDireccion(direccion);
        c.setMetodoPago(metodoPago);
        compraRepository.save(c);

        return "ok";
    }

    @GetMapping("/compras")
    public List<Compra> listarCompras() {
        return compraRepository.findAll();
    }
}